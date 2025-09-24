// LEARNING NOTE: This is where React starts - the entry point to your app
import React from 'react';
import ReactDOM from 'react-dom/client';
import  App from './App';
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)