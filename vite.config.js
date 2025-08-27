import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
})

module.exports = {
  theme: {
    extend: {},
  },
  corePlugins: {
    preflight: true,
  },
  future: {
    // ✅ Force Tailwind to use old RGB color values
    disableColorOpacityUtilitiesByDefault: true,
  }
}
