<script setup>
import { ArticleGetService, ArticleDelArticle } from '@/api/articles';
import { Delete, Edit } from '@element-plus/icons-vue';
import { ref, onMounted, provide } from 'vue'
import ChannelEdit from '@/views/article/components/ChannelEdit.vue'
import { ElMessage, ElMessageBox } from 'element-plus';
const channelList = ref([])
const dialog = ref()
const getChannelList = async () => {
  const res = await ArticleGetService()
  channelList.value = res.data.data
  console.log(channelList.value)
}
const onEditChannel = async (row) => {
  dialog.value.open(row)
}
const onDelChannel = async (row) => {
 await ElMessageBox.confirm(
  '确定要删除吗?',
    '温馨提示',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    })
 const res = await ArticleDelArticle(row.id)
 ElMessage(res.data.message)
 getChannelList()
}
const addCategory = () => {
  console.log(dialog)
  dialog.value.open()
}
onMounted(() => {
  getChannelList()
})
provide('getChannelList', getChannelList)
</script>
<template>
  <page-container title="文章分类">
    <template #extra>
      <el-button type="primary" @click="addCategory">添加分类</el-button>
    </template>
    <el-table :data="channelList" style="width: 100%;">
      <el-table-column type="index" label="序号" width="100"></el-table-column>
      <el-table-column prop="cate_name" label="分类名称" width=""></el-table-column>
      <el-table-column prop="cate_alias" label="分类别名" width=""></el-table-column>
      <el-table-column prop="id" label="操作" width="100">
        <template #default="{ row }">
          <el-button @click="onEditChannel(row)" :icon="Edit" circle type="primary"  plain></el-button>
          <el-button @click="onDelChannel(row)" :icon="Delete" circle type="danger" plain></el-button>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty description="没有数据哦" />
      </template>
    </el-table>
    <ChannelEdit ref="dialog"></ChannelEdit>
  </page-container>
</template>
