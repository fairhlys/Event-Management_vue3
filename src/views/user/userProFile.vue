<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus' // 假设已配置自动导入，否则需手动导入
import PageContainer from '@/components/PageContainer.vue'
import { useUserStore } from '@/stores'
import { userUpdateService } from '@/api/user'
// 表单 ref 和数据模型
const formRef = ref(null)
const formModel = ref({
  username: '', // 可通过 props 传入初始值，此处为空示例
  nickname: '',
  email: ''
})
const userInfo = useUserStore()
// 校验规则
const rules = reactive({
  nickname: [
    { required: true, message: '昵称不能为空', trigger: 'change' },
    { pattern:/^\S{2,10}$/, message: '昵称长度必须为 2-10 位', trigger: 'change' }
  ],
  email: [
    { required: true, message: '邮箱不能为空', trigger: 'change' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'change' }
  ]
})
onMounted(() => {
  console.log(userInfo.userInfo)
  formModel.value = userInfo.userInfo
})
// 提交方法：校验通过后处理（可 emit 事件或 API 调用）
const submitForm = async () => {
  try {
    userInfo.userInfo.nickname = formModel.value.nickname
    userInfo.userInfo.email = formModel.value.email
     await formRef.value.validate()
     const res = await userUpdateService(formModel.value)
    ElMessage.success(res.data.message)
    // 这里可以添加实际提交逻辑，例如 emit('submit', formModel) 或 axios.post
    // 示例：console.log('提交数据:', formModel)
  } catch (error) {
    console.log(error)
    ElMessage.warning('表单校验未通过，请检查输入')
  }
}
</script>
<template>
  <PageContainer title="基本资料">
    <!-- 生成表单内容 -->
     <el-form ref="formRef" :model="formModel" :rules="rules" label-width="auto">
    <el-form-item label="登录名称" >
      <el-input v-model="formModel.username"  disabled placeholder='' />
    </el-form-item>
    <el-form-item label="用户昵称" prop="nickname">
      <el-input v-model="formModel.nickname" placeholder="请输入用户昵称" />
    </el-form-item>
    <el-form-item label="用户邮箱" prop="email">
      <el-input v-model="formModel.email" placeholder="请输入用户邮箱" />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="submitForm">提交修改</el-button>
    </el-form-item>
  </el-form>
  </PageContainer>
</template>
