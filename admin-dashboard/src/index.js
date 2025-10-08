// This file sets up the entry point for the admin dashboard application, rendering the main App component and enabling service workers for offline capabilities.

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/admin.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);