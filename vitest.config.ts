import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  test: {
    environment: 'node',
    // Ignora completamente a pasta de infraestrutura e foca apenas nos testes da app
    exclude: [
      '**/node_modules/**', 
      '**/tests/**', 
      '**/dist/**', 
      '**/.aiox-core/**',
      '**/.next/**'
    ],
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
})
