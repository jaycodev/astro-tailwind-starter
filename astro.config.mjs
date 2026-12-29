import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, svgoOptimizer } from 'astro/config'

export default defineConfig({
  experimental: {
    svgOptimizer: svgoOptimizer(),
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@/': path.resolve('./src') + '/',
      },
    },
  },
})
