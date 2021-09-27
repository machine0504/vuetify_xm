// II系统登录注册相关接口
//http://52.81.9.94:19081/cd-dev/ii/ii/blob/dev-20200603/doc/II%E7%B3%BB%E7%BB%9F%E7%99%BB%E5%BD%95%E6%B3%A8%E5%86%8C%E7%9B%B8%E5%85%B3%E6%8E%A5%E5%8F%A3%E6%96%87%E6%A1%A3-TAN.md
import http from '../common/http'
import Vue from 'vue'

// 登录

export const loginApi = (data) => http.post('/sys/login/login',{...data,...{account:Vue.prototype.$bit.sm2EncryptionFn(data.account),password:Vue.prototype.$bit.sm2EncryptionFn(data.password)},...{DLSHI:window.dlshi?window.dlshi:'',DLQX:window.dlqx?window.dlqx:''}})
//修改密码发送验证码
export const getNoteCode = (data) => http.post('/v1/user/sendVerificationCode',data)
//验证短信验证码
export const checkNoteCode = (data) => http.post('/v1/user/validateVerificationCode',data)
//修改密码
export const changePassworldApi = (data) => http.post('/v1/user/account/resetPasswordByPhone',data)

export const ChongQingLogin = (data) => http.post('/sys/login/loginWithSMSCodeAndUsernameAndPass',{uuid:data.uuid,code:data.code,...{account:Vue.prototype.$bit.sm2EncryptionFn(data.account),password:Vue.prototype.$bit.sm2EncryptionFn(data.password)},...{DLSHI:window.dlshi?window.dlshi:'',DLQX:window.dlqx?window.dlqx:''}})