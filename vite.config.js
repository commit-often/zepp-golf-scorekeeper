import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { getDesignWidth } from '@zos/preview/helper'

export default defineConfig({
  root: 'src',
  plugins: [vue()],
  preview: {
    env: 'simulator'
  },
  build: {
    outDir: '../dist',
    lib: {
      entry: 'index.js',
      formats: ['es']
    }
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
