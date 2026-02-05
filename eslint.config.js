import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'

export default defineConfig([
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,js,mjs,jsx}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },
   {
     name: 'app/disable-no-undef-for-auto-import',
     rules: {
     'no-undef': 'off',   // 关闭 no-undef（最简单，推荐）
     // 或者更精细，只关闭在 .vue 文件里（保留在纯 .js/.ts 里的检查）
     // 'no-undef': ['error', { varsIgnorePattern: '^El[A-Z]' }] // 只忽略 El 开头的
     },
    },

  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],

  ...pluginOxlint.configs['flat/recommended'],

  skipFormatting,
])
