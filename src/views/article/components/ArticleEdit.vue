<script setup>
import { ref } from 'vue'
import channelSelect from './channelSelect.vue'
import {Plus } from '@element-plus/icons-vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { articlePublishService, artcleDetailService, articleUpdateService } from '@/api/articles'
import {  ElMessage } from 'element-plus'
import { baseURL } from '@/utils/request'
import { urlToFile } from '@/utils/img'
const drawer = ref(false)
const editor = ref()
const defaultDate = {
  cate_id: '',
  content: '',
  cover_img: '',
  title: '',
  state: '',
}
const emits = defineEmits(['success'])
const imageUrl = ref('')
const onSelectFile  = (uploadFile) => {
  console.log(uploadFile)
  imageUrl.value = URL.createObjectURL(uploadFile.raw)
  formModel.value.cover_img = uploadFile.raw
}
const formModel = ref({
...defaultDate
})
const open = async (row) => {
  drawer.value = true
  if (row) {
    const res = await artcleDetailService(row.id)
    formModel.value = res.data.data
    // 图片需要单独处理
    imageUrl.value = baseURL + formModel.value.cover_img
    // 需要将网络图片地址转换为file对象
    formModel.value.cover_img = await urlToFile(imageUrl.value, formModel.value.cover_img)
  } else {
    formModel.value = defaultDate
    imageUrl.value =''
    editor.value.setHTML('')
  }
}
const onPublish = async (state) => {
  formModel.value.state = state
  const fd = new FormData()
  for(let key in formModel.value) {
    fd.append(key, formModel.value[key])
  }
  if(formModel.value.id) {
    console.log('编辑',formModel.value)
    const res = await articleUpdateService(fd)
    ElMessage.success(res.data.message)
    drawer.value = false
    emits('success', 'edit')
  } else {
    console.log('添加')
    const res = await articlePublishService(fd)
    ElMessage.success(res.data.message)
    drawer.value = false
    emits('success', 'add')
  }
}
defineExpose({
  open
})
</script>
<template>
      <el-drawer
    v-model="drawer"
    :title="formModel.id ? '编辑文章': '添加文章'"
    size="40%"
  >
  <el-form :model="formModel" ref="formRef" label-width="100px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formModel.title" placeholder="请输入标题"></el-input>
      </el-form-item>
      <el-form-item label="文章分类" prop="cate_id">
        <channelSelect
          v-model="formModel.cate_id"
          width="100%"
        ></channelSelect>
      </el-form-item>
      <el-form-item label="文章封面" prop="cover_img">
        <el-upload
         class="avatar-uploader"
         :show-file-list="false"
         :auto-upload="false"
         :on-change="onSelectFile"
       >
         <img v-if="imageUrl" :src="imageUrl" class="avatar" />
         <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
       </el-upload>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <div class="editor">
          <QuillEditor ref="editor" theme="snow" v-model:content="formModel.content" content-type="html"></QuillEditor>
        </div>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onPublish('已发布')">发布</el-button>
        <el-button type="info" @click="onPublish('草稿')">草稿</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>
<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
      display: block;
    }
    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }
    .el-upload:hover {
      border-color: var(--el-color-primary);
    }
    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}
.editor {
  width: 100%;
  :deep(.ql-editor) {
    min-height: 200px;
  }
}
</style>
