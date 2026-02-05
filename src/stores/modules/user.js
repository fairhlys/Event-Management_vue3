import { defineStore } from "pinia"
import { ref } from 'vue'
import { userGetUserInfo } from "@/api/user"
// 用户模块 token setToken removeToken
export const useUserStore = defineStore('user', () => {
  const token = ref('')
  const setToken = (newToken) => {
    token.value = newToken
  }
  const removeToken = () => {
    token.value = ''
  }
  const userInfo = ref({})
  const getUser = async () => {
    const res = await userGetUserInfo()
    userInfo.value = res.data.data
  }
  const setUser = (obj) => {
    userInfo.value = obj
  }
  return { token, setToken, getUser, userInfo,setUser }
}, {
  persist: true
})
