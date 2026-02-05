<script setup>
import { User, Lock } from '@element-plus/icons-vue'
import { ref, watch } from 'vue'
import { userRegisterService, userLoginService } from '@/api/user'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores'
const isRegister = ref(false)
const form = ref()
const router = useRouter()
const userstore = useUserStore()
const memrise = ref(false)
const register = async () => {
  // 注册成功之前，先进行校验
  await form.value.validate()
  console.log('开始注册请求')
  const res = await userRegisterService(formModel.value)
  ElMessage({ message: res.data.message , type: 'success' })
  isRegister.value = false

}
const login = async () => {
  await form.value.validate()
  const res = await userLoginService(formModel.value)
  console.log(res)
  ElMessage.success(res.data.message)
  if (memrise.value) {
    userstore.setToken(res.data.token)
  }
  router.push('/')
}
//整个需要提交的数据对象
const formModel = ref({
  username:'',
  password:'',
  repassword:''
})
watch(isRegister,()=>{
  formModel.value = {
    username:'',
    password:'',
    repassword:''
  }
})
const rules = {
   username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 10, message: '长度必须在3到10个字符', trigger: 'change' },
  ],
  password: [
    {
      required: true,
      message: '请输入密码',
      trigger: 'blur',
    },
    {
      pattern:/^\S{6,15}$/,
      message: '密码必须是6-15位的非空字符',
      trigger: 'change'
    }
  ],
  repassword: [
     {
      required: true,
      message: '请输入密码',
      trigger: 'blur',
    },
    {
      pattern:/^\S{6,15}$/,
      message: '密码必须是6-15位的非空字符',
      trigger: 'change'
    },
    {
      validator: (rule, value, callback) => {
        if (value !== formModel.value.password) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback() //校验成功也要callback
        }
      },
      trigger:'blur'
    }
  ]
}
</script>

<template>

  <el-row class="login-page">
    <!-- el-row将一行（整个页面分为了24列）分为24份，el-col表示列 :span=12表示占12份 -->
    <el-col :span="12" class="bg"></el-col>
    <el-col :span="6" :offset="3" class="form">
      <!-- :span="6" :offset="3"表示占6份，但是左侧margin3份，得到了居中的效果 -->
   <!-- 注册相关表单 -->
      <el-form ref="form" size="large" autocomplete="off" v-if="isRegister" :model="formModel" :rules="rules">
        <el-form-item>
          <!-- el-from是整个表单组件 el-form-item是表单的一行 -->
          <h1>注册</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input :prefix-icon="User" placeholder="请输入用户名" v-model="formModel.username"></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            :prefix-icon="Lock"
            type="password"
            placeholder="请输入密码"
            v-model="formModel.password"
          ></el-input>
        </el-form-item>
        <el-form-item prop="repassword">
          <el-input
            :prefix-icon="Lock"
            type="password"
            placeholder="请输入再次密码"
            v-model="formModel.repassword"
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-button class="button" type="primary" auto-insert-space @click="register">
            注册
          </el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = false">
            ← 返回
          </el-link>
        </el-form-item>
      </el-form>
      <el-form ref="form" size="large" autocomplete="off" :model="formModel" :rules="rules" v-else>
        <el-form-item>
          <h1>登录</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input :prefix-icon="User" placeholder="请输入用户名" v-model="formModel.username"></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            name="password"
            :prefix-icon="Lock"
            type="password"
            placeholder="请输入密码"
            v-model="formModel.password"
          ></el-input>
        </el-form-item>
        <el-form-item class="flex">
          <div class="flex">
            <el-checkbox v-model= "memrise" >记住我</el-checkbox>
            <el-link type="primary" :underline="false">忘记密码？</el-link>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button class="button" type="primary" auto-insert-space @click="login" >登录</el-button
          >
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = true">
            注册 →
          </el-link>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
.login-page {
  height: 100vh;
  background-color: #fff;
  .bg {
    background: url('@/assets/logo.png') no-repeat 60% center / 240px auto,
      url('@/assets/login_bg.jpg') no-repeat center / cover;
    border-radius: 0 20px 20px 0;
  }
  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    user-select: none;
    .title {
      margin: 0 auto;
    }
    .button {
      width: 100%;
    }
    .flex {
      width: 100%;
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>
