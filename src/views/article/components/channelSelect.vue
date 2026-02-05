<script setup>
import { ArticleGetService } from '@/api/articles'
import { ref, onMounted } from 'vue'
const channelList = ref([])
const getChannelList = async () => {
  const res = await ArticleGetService()
  channelList.value= res.data.data
}
 defineProps({
  modelValue: {
    type: [Number,String]
  },
  width: {
    type: String
  }
})
const emit = defineEmits(['update:modelValue'])
onMounted(() => {
  getChannelList()
})
</script>
<template>
  <el-select :style="{width}"  :modelValue="modelValue" @update:modelValue="emit('update:modelValue',$event)">
    <el-option v-for="item in channelList" :key="item.id" :label='item.cate_name' :value="item.id"></el-option>
  </el-select>
</template>
