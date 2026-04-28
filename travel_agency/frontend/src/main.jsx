import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { initScrollReveal, initTilt } from './animations.js';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Boot motion system after first paint
requestAnimationFrame(() => {
  initScrollReveal();
  initTilt();
});
