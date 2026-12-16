import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' gera caminhos relativos nos assets, para que o build estatico
// funcione tanto na raiz do dominio quanto em um subdiretorio da hospedagem.
export default defineConfig({
  plugins: [react()],
  base: './',
})
