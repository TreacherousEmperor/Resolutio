import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// Globální styly musí být načtené před komponentami, aby je styly stránek mohly přepsat.
import './styles/global.css'
import './styles/components.css'
import { ApiKeyProvider } from './context/ApiKeyContext.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ApiKeyProvider>
        <App />
      </ApiKeyProvider>
    </BrowserRouter>
  </StrictMode>,
)
