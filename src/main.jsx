import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import favicon from './assets/myfavicon.ico' // Import favicon

// Dynamically add favicon
const link = document.createElement('link')
link.rel = 'icon'
link.type = 'image/x-icon'
link.href = favicon
document.head.appendChild(link)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
