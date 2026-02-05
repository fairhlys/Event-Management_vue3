<script setup>
import { ArticleAddArticle, AticleEditArticle } from '@/api/articles'
import { ElMessage } from 'element-plus'
import { ref, defineExpose, inject } from 'vue'
const dialogVisible = ref(false)
const getChannelList = inject('getChannelList')
const form = ref()
// 组件对外暴露一个方法open，基于open传来的参数，区分添加还是编辑
const open = (row) => {
  dialogVisible.value = true
  formModel.value = {...row}
}
const formModel = ref({
  cate_name: '',
  cate_alias: ''
})
const rules = {
  cate_name:[{
    required: true,
    message:'请输入分类名称',
    trigger: 'blur'
  },{
    pattern: /^\S{1,10}$/,
    message: '分类名必须是1-10位的非空字符',
    trigger: 'change'
  }],
  cate_alias:[{
    required: true,
    message:'请输入分类别名',
    trigger: 'blur'
  },{
    pattern: /^[a-zA-Z0-9]{1,15}$/,
    message: '别名必须是1-15位的字母或数字',
    trigger: 'change'
  }]
}
const submit = async () =>{
  await form.value.validate()
  dialogVisible.value = false
  let res = {}
  if(!formModel.value.id){
    res = await ArticleAddArticle(formModel.value)
  } else {
    res = await AticleEditArticle(formModel.value)
  }
  ElMessage.success(`${res.data.message}`)
  getChannelList()
}
defineExpose({
  open
})
</script>
<template>
  <el-dialog
      v-model="dialogVisible"
      :title="formModel.id ? '编辑类名' : '添加类名'"
      width="500">
      <el-form :model="formModel" label-position="top" label-width="100px" size="large" :rules="rules" ref="form">
        <el-form-item label='分类名称' prop="cate_name">
          <el-input placeholder="请输入分类名称" v-model="formModel.cate_name"></el-input>
        </el-form-item>
        <el-form-item label="分类别名" prop="cate_alias">
          <el-input placeholder="请输入分类别名" v-model="formModel.cate_alias"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submit">
            确认
          </el-button>
        </div>
      </template>
    </el-dialog>
</template>
