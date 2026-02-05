import axios from 'axios'
import { useUserStore } from '@/stores'
import router from '@/router';
import { ElMessage } from 'element-plus';
import { ElLoading } from 'element-plus'  // 手动导入服务（即使你用了 auto-import，这里建议显式导入以清晰）
let loadingInstance = null
let loadingCount = 0  // 计数器，防止多个请求同时结束时 loading 闪烁
const baseURL = 'https://big-event-vue-api-t.itheima.net'
const request = axios.create({
  baseURL,
  timeout: 1000,
  headers: {'X-Custom-Header': 'foobar'}
})
// 添加请求拦截器
request.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    if (config.showLoading !== false) {
      loadingCount++
      if (loadingCount === 1) {  // 第一个请求才创建
        loadingInstance = ElLoading.service({
          fullscreen: true,          // 全屏（默认）
          // target: document.querySelector('#app'),  // 或指定某个容器
          text: '加载中...',         // 可自定义
          background: 'rgba(0, 0, 0, 0.7)',
          // spinner: 'el-icon-loading',  // 自定义图标（可选）
        })
      }
    }
    const useStore = useUserStore()
    if(useStore.token) {
      config.headers.Authorization = useStore.token
    }
    return config;
  }, function (error) {
    loadingCount--
    if (loadingCount <= 0) {
      loadingInstance?.close()
      loadingCount = 0
    }
    // 对请求错误做些什么
    return Promise.reject(error);
  });

// 添加响应拦截器
request.interceptors.response.use(function (response) {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    loadingCount--
    if (loadingCount <= 0) {
      loadingInstance?.close()
      loadingCount = 0
    }
    if(response.data.code === 0) {
      return response
    }
     ElMessage({ message: response.data.message || '服务异常', type: 'error' })
    return Promise.reject(response.data)
  }, function (error) {
    // 超出 2xx 范围的状态码都会触发该函数。
    // 对响应错误做点什么
    // 错误的特殊情况 比如401权限不足，token过期
    if(error.response?.status === 401) {
      router.push('/login')
    }



    // 错误的默认情况
     ElMessage({ message:error.message || '服务异常', type: 'error' })
    return Promise.reject(error);
  });
export default request
export { baseURL }
