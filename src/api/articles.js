import request from "@/utils/request"
export const ArticleGetService = (id) => {
  return request.get('/my/cate/list')
}
export const ArticleAddArticle = ({ cate_name, cate_alias }) => {
  return request.post('/my/cate/add',{
    cate_name,
    cate_alias
  })
}
export const AticleEditArticle = ({id, cate_name, cate_alias}) =>{
  return request.put('/my/cate/info', {
    id,
    cate_name,
    cate_alias
  })
}
export const ArticleDelArticle = (id) => {
  return request.delete('/my/cate/del',{
    params: {
      id
    }
  })
}
export const ArticleDetailList = ( { pagenum, pagesize, cate_id, state }) => {
  return request.get('/my/article/list', {
    params: {
      pagenum,
      pagesize,
      cate_id,
      state
    }
  })
}
export const articlePublishService = (data) => {
  return request.post('/my/article/add',data)
}
export const artcleDetailService = (id) => {
  return request.get('/my/article/info',{
    params: {
      id
    }
  })
}
export const articleUpdateService = (data) => {
  return request.put('/my/article/info', data)
}
export const articleDeleteService = (id) => {
  return request.delete('/my/article/info',{
    params:{
      id
    }
  })
}
