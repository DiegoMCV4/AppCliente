import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

// Default to dark theme; user can toggle it in the UI (stored in localStorage)
try {
  const saved = localStorage.getItem('theme')
  if (saved === 'light') {
    // nothing, keep light
  } else {
    document.body.classList.add('theme-dark')
  }
} catch {}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
