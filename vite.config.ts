import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel deployment config
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, (process as any).cwd(), '');
  return {
    plugins: [react()],
    define: {
      // Pass the API_KEY from build environment to the browser code
      'process.env.API_KEY': JSON.stringify(env.API_KEY || process.env.API_KEY)
    }
  }
})