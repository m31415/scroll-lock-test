import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    host: true, // Allows access from network (useful for testing on iPhone)
    port: 5173
  }
})
