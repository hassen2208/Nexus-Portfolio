#!/usr/bin/env python3
"""Convert dense single-mesh Meshy GLBs to lighter, native WebGL GLBs.

No external dependencies beyond numpy and Pillow. Attribute-aware spatial clustering
reduces duplicate/over-dense triangles while protecting UV/normal discontinuities.
Outputs still use standard GLB 2.0, without runtime decoder extensions.

Example:
  python scripts/optimize_meshy_rooms.py analytics-input.glb public/models/nexus-analytics-hub-web.glb
"""
from __future__ import annotations
import argparse
import copy
import io
import json
import math
import os
import struct
from pathlib import Path

import numpy as np
from PIL import Image

COMPONENT_DTYPE={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8}


def open_glb(path):
    with open(path,'rb') as file:
        magic,version,length=struct.unpack('<4sII', file.read(12))
        if magic!=b'glTF' or version!=2 or length!=path.stat().st_size:
            raise ValueError('Expected valid GLB version 2')
        json_length,kind=struct.unpack('<I4s',file.read(8))
        if kind!=b'JSON': raise ValueError('Missing JSON chunk')
        gltf=json.loads(file.read(json_length))
        bin_length,kind=struct.unpack('<I4s',file.read(8))
        if kind!=b'BIN\0':raise ValueError('Missing BIN chunk')
        data=file.read(bin_length)
        if len(data)!=bin_length:raise ValueError('Truncated BIN chunk')
    return gltf,data


def accessor_array(gltf,bin_data,index):
    accessor=gltf['accessors'][index]
    bv=gltf['bufferViews'][accessor['bufferView']]
    t={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[accessor['type']]
    dtype=COMPONENT_DTYPE[accessor['componentType']]
    start=bv.get('byteOffset',0)+accessor.get('byteOffset',0)
    shape=(accessor['count'],) if t==1 else (accessor['count'],t)
    stride=bv.get('byteStride',np.dtype(dtype).itemsize*t)
    return np.ndarray(shape,dtype=dtype,buffer=bin_data,offset=start,
                      strides=(stride,) if t==1 else (stride,np.dtype(dtype).itemsize))


def pack_glb(gltf,buffers,path):
    data=bytearray()
    views=[]
    for chunk,target in buffers:
        while len(data)%4: data.append(0)
        offset=len(data)
        data.extend(chunk)
        v={'buffer':0,'byteOffset':offset,'byteLength':len(chunk)}
        if target: v['target']=target
        views.append(v)
    while len(data)%4:data.append(0)
    gltf['bufferViews']=views
    gltf['buffers']=[{'byteLength':len(data)}]
    text=json.dumps(gltf,ensure_ascii=True,separators=(',',':')).encode('utf8')
    text+=b' ' * ((-len(text))%4)
    total=12+8+len(text)+8+len(data)
    with open(path,'wb') as stream:
        stream.write(struct.pack('<4sII',b'glTF',2,total))
        stream.write(struct.pack('<I4s',len(text),b'JSON'))
        stream.write(text)
        stream.write(struct.pack('<I4s',len(data),b'BIN\0'))
        stream.write(data)


def optimize(input_path,output_path,grid=100,uv_bins=64,normal_bins=4,texture_size=1024,jpeg_quality=80):
    gltf,bin_data=open_glb(input_path)
    assert len(gltf['meshes'])==1 and len(gltf['meshes'][0]['primitives'])==1, 'Expected single-mesh Meshy input'
    prim=gltf['meshes'][0]['primitives'][0]
    attrs=prim['attributes']
    pos=accessor_array(gltf,bin_data,attrs['POSITION']).astype(np.float32,copy=False)
    normals=accessor_array(gltf,bin_data,attrs['NORMAL']).astype(np.float32,copy=False)
    has_uv = 'TEXCOORD_0' in attrs
    uv=(accessor_array(gltf,bin_data,attrs['TEXCOORD_0']).astype(np.float32,copy=False) if has_uv else np.zeros((len(pos),2),dtype=np.float32))
    idx=accessor_array(gltf,bin_data,prim['indices']).astype(np.uint32,copy=False)
    orig_tris=idx.size//3

    mins=pos.min(axis=0)
    extent=pos.max(axis=0)-mins
    if np.any(extent<=1e-8):raise ValueError('Degenerate scene bounds')
    # Three independent attribute boundaries prevent accidental welding across texture islands
    # and sharply different surface orientations.
    key=np.column_stack((
        np.floor((pos-mins)/extent*grid).astype(np.int16),
        np.floor(np.clip(uv,0,1)*uv_bins).astype(np.int16),
        np.floor(np.clip((normals+1)*.5,0,1)*normal_bins).astype(np.int16)
    ))
    _,remap=np.unique(key,axis=0,return_inverse=True)
    count=int(remap.max())+1
    hist=np.bincount(remap,minlength=count)

    def mean_components(values):
        return np.column_stack([np.bincount(remap,weights=values[:,i],minlength=count)/hist for i in range(values.shape[1])]).astype(np.float32)
    reduced_pos=mean_components(pos)
    reduced_uv=mean_components(uv)
    reduced_norm=mean_components(normals)
    reduced_norm/=np.maximum(np.linalg.norm(reduced_norm,axis=1,keepdims=True),1e-7)

    faces=remap[idx.reshape(-1,3)]
    mask=(faces[:,0]!=faces[:,1])&(faces[:,0]!=faces[:,2])&(faces[:,1]!=faces[:,2])
    faces=faces[mask]
    # Remove duplicate triangles after merging, retaining original winding.
    _,unique_index=np.unique(np.sort(faces,axis=1),axis=0,return_index=True)
    faces=faces[np.sort(unique_index)]

    # Preserve only referenced vertex clusters.
    used=np.unique(faces)
    remap_used=np.full(count,-1,np.int32)
    remap_used[used]=np.arange(len(used),dtype=np.int32)
    faces=remap_used[faces].astype(np.uint32)
    reduced_pos=reduced_pos[used]
    reduced_norm=reduced_norm[used]
    reduced_uv=reduced_uv[used]
    face_count=len(faces)

    # PNG not necessary: the supplied Meshy textures are opaque 2048 JPEGs.
    image_bytes=[]
    for image in gltf.get('images',[]):
        bv=gltf['bufferViews'][image['bufferView']]
        raw=bin_data[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']]
        with Image.open(io.BytesIO(raw)) as im:
            im=im.convert('RGB')
            im.thumbnail((texture_size,texture_size), Image.Resampling.LANCZOS)
            b=io.BytesIO()
            im.save(b,format='JPEG',quality=jpeg_quality,optimize=True,subsampling=0)
            image_bytes.append(b.getvalue())

    # glTF 2.0 core attributes, with no Draco/Meshopt runtime dependencies.
    buf_parts=[
        (faces.tobytes(),34963),
        (reduced_pos.astype('<f4').tobytes(),34962),
        (np.rint(np.clip(reduced_norm,-1,1)*127).astype('i1').tobytes(),34962),
    ]
    if has_uv:
        buf_parts.append((np.rint(np.clip(reduced_uv,0,1)*65535).astype('<u2').tobytes(),34962))
    texture_buffer_offset=len(buf_parts)
    buf_parts.extend((b,None) for b in image_bytes)

    metadata=copy.deepcopy(gltf)
    metadata['asset']={'version':'2.0','generator':'NEXUS attribute-aware spatial-clustering optimizer (Python/Numpy/Pillow)'}
    metadata.pop('extensionsUsed',None)
    metadata.pop('extensionsRequired',None)
    metadata['accessors']=[
      {'bufferView':0,'componentType':5125,'count':int(faces.size),'type':'SCALAR'},
      {'bufferView':1,'componentType':5126,'count':len(reduced_pos),'type':'VEC3',
       'min':reduced_pos.min(axis=0).tolist(),'max':reduced_pos.max(axis=0).tolist()},
      {'bufferView':2,'componentType':5120,'normalized':True,'count':len(reduced_norm),'type':'VEC3'},
    ]
    if has_uv:
        metadata['accessors'].append({'bufferView':3,'componentType':5123,'normalized':True,'count':len(reduced_uv),'type':'VEC2'})
    metadata['meshes'][0]['primitives'][0]['attributes']={'POSITION':1,'NORMAL':2}
    if has_uv: metadata['meshes'][0]['primitives'][0]['attributes']['TEXCOORD_0']=3
    metadata['meshes'][0]['primitives'][0]['indices']=0
    for i,im in enumerate(metadata.get('images',[])):
        im.clear()
        im.update({'bufferView':i+texture_buffer_offset,'mimeType':'image/jpeg'})
    metadata['meshes'][0]['name']=output_path.stem
    metadata['extras']={
        'sourceVertices':int(len(pos)),'sourceTriangles':int(orig_tris),
        'optimizedVertices':int(len(reduced_pos)),'optimizedTriangles':int(face_count),
        'quality':{'grid':grid,'uvBins':uv_bins,'normalBins':normal_bins,'textures':texture_size}
    }
    output_path.parent.mkdir(parents=True,exist_ok=True)
    pack_glb(metadata,buf_parts,output_path)
    report={
        'name':input_path.name,
        'sourceMB':round(input_path.stat().st_size/1048576,2),
        'optimizedMB':round(output_path.stat().st_size/1048576,2),
        'sourceVertices':len(pos),'optimizedVertices':len(reduced_pos),
        'sourceTriangles':orig_tris,'optimizedTriangles':face_count,
        'sizeReductionPercent':round((1-output_path.stat().st_size/input_path.stat().st_size)*100,1),
        'trianglesReductionPercent':round((1-face_count/orig_tris)*100,1)
    }
    print(json.dumps(report,ensure_ascii=False,indent=2))
    return report

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('source',type=Path)
    parser.add_argument('output',type=Path)
    parser.add_argument('--grid',type=int,default=100)
    parser.add_argument('--uv-bins',type=int,default=64)
    parser.add_argument('--normal-bins',type=int,default=4)
    parser.add_argument('--texture-size',type=int,default=1024)
    args=parser.parse_args()
    optimize(args.source,args.output,args.grid,args.uv_bins,args.normal_bins,args.texture_size)
