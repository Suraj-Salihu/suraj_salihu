import { env } from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: env.GITHUB_ACTIONS ? '/suraj_salihu/' : '/',
  plugins: [react()],
  server: {
    // Allows /admin to work on direct load / refresh in dev
    historyApiFallback: true,
  },
})
