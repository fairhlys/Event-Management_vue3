<script setup>
import { ref } from 'vue'
const zIndex = ref(3000)
const size = ref('small')
import zhCn from 'element-plus/es/locale/lang/zh-cn'

</script>

<template>
  <el-config-provider :z-index="zIndex" :size="size" :locale="zhCn">
    <router-view></router-view>
  </el-config-provider>
</template>

<style scoped>
</style>
