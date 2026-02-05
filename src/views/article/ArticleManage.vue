<script setup>
import { Edit, Delete } from '@element-plus/icons-vue'
import { ref,onMounted } from 'vue'
import channelSelect from './components/channelSelect.vue'
import { ArticleDetailList, articleDeleteService } from '@/api/articles'
import { formatTime } from '@/utils/format'
import ArticleEdit from './components/ArticleEdit.vue'
import { ElMessage } from 'element-plus'
const articleList = ref()
const total = ref(0)
const ArtEdit = ref()
const params = ref({
      pagenum:1,
      pagesize:5,
      cate_id: '',
      state:''
})
const getArticleList = async () => {
  const res = await ArticleDetailList(params.value)
  articleList.value = res.data.data
  total.value = res.data.total
  console.log(res)
}
const onEdit = (row) => {
  console.log('row',row)
  ArtEdit.value.open(row)
}
const onDel = async (row) => {
  console.log(row)
  const res = await articleDeleteService(row.id)
  ElMessage.success(res.data.message)
  getArticleList()
}
onMounted(() => {
  getArticleList()
})

const onSizeChange = (size) => {
  console.log('当前每页条数',size)
  params.value.pagenum = 1
  params.value.pagesize = size
  getArticleList()
}
const onCurrentChange = (page) => {
  console.log(page)
  params.value.pagenum = page
  getArticleList()
}
const onSearch = () => {
  params.value.pagenum = 1
  getArticleList()
}
const onReset = () => {
  params.value.cate_id = ''
  params.value.pagenum = 1
  params.value.state = null
  getArticleList()
}
const onAddArticle = () => {
  ArtEdit.value.open()
}
const onSuccess = ($event) => {
  if ($event === 'add') {
    params.value.pagenum = Math.ceil((total.value + 1) / params.value.pagesize)
  }
  getArticleList()

}
</script>
<template>
  <page-container title="文章管理">
    <template #extra>
      <el-button type="primary" @click="onAddArticle">添加文章</el-button>
    </template>
    <!-- 表单区域 -->
     <el-form inline size="default" class="demo-form-inline">
      <el-form-item label="文章分类">
        <channelSelect v-model="params.cate_id"></channelSelect>
      </el-form-item>
      <el-form-item label="发布状态">
        <el-select placeholder="请选择">
          <el-option label="已发布" value="已发布"></el-option>
          <el-option label="草稿" value="草稿"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item >
        <el-button type="primary" style="margin-left: 280px" @click="onSearch">搜索</el-button>
        <el-button @click="onReset">重置</el-button>
      </el-form-item>
     </el-form>
    <!-- 表格区域 -->
     <el-table :data="articleList">
      <el-table-column prop="title" label="文章标题">
        <template #default="{ row }">
          <el-link type="primary" :underline="false" >{{ row.title }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="cate_name" label="分类"></el-table-column>
      <el-table-column prop="pub_date" label="发表时间">
        <template #default="{ row }">
            {{ formatTime(row.pub_date) }}
        </template>
      </el-table-column>
      <el-table-column prop="state" label="状态"></el-table-column>
      <el-table-column label="操作">
        <template #default="{ row }">
          <el-button circle plain type="primary" :icon="Edit" @click="onEdit(row)"></el-button>
          <el-button circle plain type="danger"  :icon="Delete" @click="onDel(row)"></el-button>
        </template>
      </el-table-column>
     </el-table>
     <el-pagination
      v-model:current-page="params.pagenum"
      v-model:page-size="params.pagesize"
      :page-sizes="[2, 3, 5, 10]"
      :size="size"
      :background="true"
      layout="jumper,total, sizes, prev, pager, next"
      :total="total"
      @size-change="onSizeChange"
      @current-change="onCurrentChange"
    />
<ArticleEdit ref="ArtEdit" @success="onSuccess" ></ArticleEdit>
  </page-container>
</template>
<style lang="scss" scoped>
.demo-form-inline .el-input {
  --el-input-width: 220px;
}

.demo-form-inline .el-select {
  --el-select-width: 220px;
}
</style>
