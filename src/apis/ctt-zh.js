// II系统登录注册相关接口
import http from '../common/http'


//幢新建保存
export const zh1Save = (data) => http.post('/businesszy/zh1/save',data)

// export const getZh1Save = (data) => http.post('/zh1/getZh1',data)