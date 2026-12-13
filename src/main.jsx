// Ponto de entrada da aplicação: liga o React ao <div id="root"> do index.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fontes dentro do próprio projeto (pacotes @fontsource), sem pedir nada ao Google.
// Archivo = títulos e textos; JetBrains Mono = rótulos, números e botões (cara de "painel técnico").
import '@fontsource-variable/archivo'
import '@fontsource-variable/jetbrains-mono'

import './styles.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
