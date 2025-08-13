import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs';

// https://vite.dev/config/
export default defineConfig({
    server: {
        https: {
            key: fs.readFileSync('./localhost-key.pem'),
            cert: fs.readFileSync('./localhost.pem'),
          }      
    },
    plugins: [
        react(),
        tailwindcss()
    ],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: '.src/setupTests.ts'
    }
})
