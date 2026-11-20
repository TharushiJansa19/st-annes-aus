import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' lets the built site work from any folder on Hostinger (public_html or a subfolder)
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })
