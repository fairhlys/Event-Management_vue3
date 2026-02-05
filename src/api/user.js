import request from '@/utils/request'
// 注册接口
export const userRegisterService = ( { username, password, repassword } ) => {
  return request.post('/api/reg',{
    username, password, repassword
  })
}
export const userLoginService = ({ username, password }) => {
  return request.post('/api/login', {
    username,
    password
  })
}
export const userGetUserInfo = () => {
  return request.get('/my/userinfo')
}
export const userUpdateService = ({id,nickname,username,email}) => {
  return request.put('/my/userinfo',{
    id,
    nickname,
    username,
    email
  })
}
export const userAvatarService = (avatar) => {
  return request.patch('/my/update/avatar',{
    avatar
  })
}
export const userUpdatePassword = ({old_pwd, new_pwd, re_pwd}) => {
  return request.patch('/my/updatepwd',{
    old_pwd,
    new_pwd,
    re_pwd
  }
  )
}
