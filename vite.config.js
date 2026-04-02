import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  base: "./", // 关键配置，兼容Cloudflare Pages静态资源路径
  plugins: [vue()],
  
  // 路径别名
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  
  // 构建配置
  build: {
    // 输出目录
    outDir: 'dist',
    
    // 资源内联限制
    assetsInlineLimit: 4096,
    
    // 代码分割
    rollupOptions: {
      output: {
        // 手动代码分割
        manualChunks: {
          // 将echarts单独打包，减少主包体积
          'echarts-vendor': ['echarts'],
          // Element Plus组件库
          'element-plus-vendor': ['element-plus'],
          // Vue核心
          'vue-vendor': ['vue', 'vue-router']
        }
      }
    },
    
    // 压缩配置
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  },
  
  // 开发服务器配置（仅本地开发使用）
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  
  // 预览配置
  preview: {
    port: 4173,
    host: true
  }
})
