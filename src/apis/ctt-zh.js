// II系统登录注册相关接口
import http from '../common/http'


//幢新建保存
export const zh1Save = (data) => http.post('/businesszy/zh1/save',data)

//幢列表查询
export const getZh1ByCjr = (data) => http.post('/businesszy/zh1/querybycjr',data)

//幢条件查询
export const getZh1ByTj = (data) => http.post('/businesszy/zh1/query',data)