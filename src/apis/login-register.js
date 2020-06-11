// II系统登录注册相关接口
//http://52.81.9.94:19081/cd-dev/ii/ii/blob/dev-20200603/doc/II%E7%B3%BB%E7%BB%9F%E7%99%BB%E5%BD%95%E6%B3%A8%E5%86%8C%E7%9B%B8%E5%85%B3%E6%8E%A5%E5%8F%A3%E6%96%87%E6%A1%A3-TAN.md
import http from '../common/http'

//此接口使用rap2测试， 不用时可直接删掉
http.defaults.baseURL = 'http://rap2.taobao.org:38080/app/mock/252769'
http.defaults.headers['Content-Type'] = 'application/json'

// 提交用户注册资料
export const register = (data) => http.post('/newuser/register',data)
