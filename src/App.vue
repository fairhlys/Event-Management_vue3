<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from './stores'
const router = useRouter()
const goList = () => {
  router.push('/list')
}
const userStore = useUserStore()
</script>

<template>
  <router-view></router-view>
  <hr>
  <hr>
  <hr>
  <div>我是app
    <el-button @click="$router.push('/home')">跳首页</el-button>
    <el-button @click="goList">跳转列表</el-button>
    <p>{{ userStore.token }}</p>
    <el-button @click="userStore.setToken('string')">登录</el-button>
    <el-button @click="userStore.removeToken">注册</el-button>
  </div>
</template>

<style scoped>
</style>
