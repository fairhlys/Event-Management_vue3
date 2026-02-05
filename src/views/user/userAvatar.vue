<script setup>
// 导入默认头像图片和 Vue 的响应式引用功能
import defaultAvatar from '@/assets/avatar.jpg'
import { ref } from 'vue'
// 导入 Element Plus UI 库的消息提示组件
import { ElMessage } from 'element-plus'
import { Plus, Upload } from '@element-plus/icons-vue'
import { userAvatarService} from '@/api/user.js'
import { useUserStore } from '@/stores/modules/user.js'

const {
  userInfo: { user_pic },
  getUser

} = useUserStore()
// 定义一个响应式变量用于存储头像预览的 URL
const avatarPreview = ref(user_pic)
// 定义一个响应式引用，用于访问文件输入元素
const fileInput = ref(null)

// 定义一个函数用于触发文件输入的点击事件
const triggerFileInput = () => {
  fileInput.value.click()
}

// 定义一个函数处理文件选择变更事件
const handleFileChange = (event) => {
  const file = event.target.files[0] // File对象
  if (!file) return // 如果没有文件被选中，则直接返回

  const reader = new FileReader() // 创建一个 FileReader 用于读取文件
  // 相当于定义一个函数，函数触发在reader.readAsDataURL
  reader.onload = (e) => {
    console.log(e)
    // console.log(e.target.result)
    avatarPreview.value = e.target.result // 当文件读取完成时，更新 avatarPreview 的值
    console.log(avatarPreview.value)
  }
  reader.readAsDataURL(file) // 以 Data URL 的形式读取文件内容
}

// 定义一个异步函数用于上传头像
const uploadAvatar = async () => {
  if (!avatarPreview.value) {
    ElMessage.error('请先选择一张图片') // 如果没有选择图片，则显示错误消息
    return
  }
  await userAvatarService(avatarPreview.value)
  // 这里应该是上传头像到服务器的代码
  ElMessage.success('头像上传成功') // 模拟上传成功，显示成功消息
  getUser()
}
</script>

<template>
  <page-container title="更换头像">
    <template #default>
      <div class="avatar-upload">
        <el-image
          class="avatar"
          fit="cover"
          :src="avatarPreview || defaultAvatar"
        ></el-image>
        <input type="file" ref="fileInput" @change="handleFileChange" hidden />
        <el-button
          @click="triggerFileInput"
          style="width: 120px;"
          :icon="Plus"
        >
          选择图片
        </el-button>
        <el-button type="primary"
          @click="uploadAvatar"
          style="width: 120px"
          :icon="Upload"
        >
          上传头像
        </el-button>
      </div>
    </template>
  </page-container>
</template>

<style lang="scss" scoped>
.avatar-upload {
  .avatar {
    width: 250px;
    height: 250px;
    margin-bottom: 10px;
    background-color: grey;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    color: white;
  }
}
</style>
