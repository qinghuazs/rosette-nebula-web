import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  // 让同一构建也能生成离线预览，WebGL 在 file:// 下直接用内嵌的纹理。
  build: { assetsInlineLimit: 100_000 },
})
