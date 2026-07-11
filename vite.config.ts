import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths";

const base = '/projects/tripmate/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [
    react({
      babel: {
        plugins: [
          'react-dev-locator',
        ],
      },
    }),
    tsconfigPaths(),
  ],
  server: {
    proxy: {
      [`${base}api`]: {
        target: 'http://127.0.0.1:9091',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(`${base}api`, '/api'),
      }
    }
  }
})
