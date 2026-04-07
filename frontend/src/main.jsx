import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import axios from 'axios'

// Set axios base URL for the backend
// In production on Vercel, the backend is prefixed with /_/backend
// In development, Vite proxy handles /api
const API_URL = import.meta.env.PROD ? '/_/backend' : '';
axios.defaults.baseURL = API_URL;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
