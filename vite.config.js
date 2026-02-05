// vite.config.ts
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import ElementPlus from 'unplugin-element-plus/vite'  // ← 新增这一行

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    ElementPlus({}),  // ← 加这里，默认就注入 css，按需加载
    // 如果你想用 sass 源码（后续自定义主题时有用），可以改成：
    // ElementPlus({ useSource: true }),

    AutoImport({
      imports: ['vue'],
      resolvers: [
        ElementPlusResolver(),  // 自动 import ElMessage / ElNotification 等
      ],
    }),
    Components({
      resolvers: [
        ElementPlusResolver({
          // 可以保留或删除 importStyle: 'sass'，因为 unplugin-element-plus 会接管
          // importStyle: 'sass',
        }),
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
