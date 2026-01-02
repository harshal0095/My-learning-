
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("Fatal: Root element not found");
} else {
  try {
    const root = createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (error) {
    console.error("React Rendering Error:", error);
    rootElement.innerHTML = `<div style="padding: 40px; text-align: center; font-family: sans-serif;">
      <h1 style="color: #e11d48;">Initialization Error</h1>
      <p style="color: #64748b;">The application failed to start. Please check the browser console for details.</p>
      <button onclick="window.location.reload()" style="padding: 10px 20px; background: #4f46e5; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold;">Reload Application</button>
    </div>`;
  }
}
