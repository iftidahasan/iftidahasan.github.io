import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SpaceBackground from './SpaceBackground'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="relative min-h-screen z-0 overflow-hidden">
      <SpaceBackground />
      <App />
    </div>
  </StrictMode>,
)
