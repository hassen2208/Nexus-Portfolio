import { configureTextBuilder } from 'troika-three-text';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

configureTextBuilder({ defaultFontURL: '/fonts/nexus.woff' });
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
