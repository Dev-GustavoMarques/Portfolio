// Configuração do Vite: a ferramenta que roda o servidor de desenvolvimento (npm run dev)
// e gera a versão final do site (npm run build).
import { defineConfig } from 'vite'
// Plugin que ensina o Vite a entender JSX (a sintaxe do React).
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
