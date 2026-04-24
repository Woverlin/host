import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
  const isBuild = command === 'build';
  
  return {
    base: '/host/',
    plugins: [
      react(),
      federation({
        name: 'host',
        remotes: {
          remote1: isBuild ? 'https://Woverlin.github.io/remote1/assets/remoteEntry.js' : 'http://localhost:5001/remote1/assets/remoteEntry.js',
          remote2: isBuild ? 'https://Woverlin.github.io/remote2/assets/remoteEntry.js' : 'http://localhost:5002/remote2/assets/remoteEntry.js',
        },
        shared: ['react', 'react-dom']
      })
    ],
    build: {
      modulePreload: false,
      target: 'esnext',
      minify: false,
      cssCodeSplit: false
    },
    server: {
      port: 5000,
      strictPort: true,
    },
    preview: {
      port: 5000,
      strictPort: true,
    }
  }
})
