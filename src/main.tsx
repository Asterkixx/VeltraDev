import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Marca que hay JS: las animaciones de entrada solo ocultan contenido cuando
// pueden ejecutarse. Sin JS, el HTML pre-renderizado queda visible.
document.documentElement.classList.add('js')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
