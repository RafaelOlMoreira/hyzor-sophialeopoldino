import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Marca o documento como "pronto para reveal" antes do primeiro paint.
// Sem JS, a classe não é aplicada e o conteúdo aparece normalmente.
document.documentElement.classList.add('reveal-ready')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
