import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { TemaProvider } from './contexts/TemaContext'
import './index.css'
import App from './App.jsx'

// Ponto de entrada: coloca o App dentro da <div id="root"> do index.html.
// BrowserRouter liga as rotas (endereços) e TemaProvider deixa o tema disponível no site todo.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <TemaProvider>
        <App />
      </TemaProvider>
    </BrowserRouter>
  </StrictMode>,
)
