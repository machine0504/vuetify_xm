/*eslint-disable*/
//带拦截模式
import axios from 'axios'
import qs from 'qs'
export default function http(config={}){
    let service=axios.create({
        baseURL:'http://192.168.0.60:8082'
    })
    //拦截器
    service.interceptors.request.use(config=>{
        // if(config.method==='post'){
        //     config.data=qs.stringify(config.data)
        // }
        if(config.method==='file'){
            config.method='post'
            if(config.data&&config.data instanceof Object){
                let params=new FormData()
                for(let key in config.data){
                    params.append(key,config.data[key])
                }
                config.data=params
            }
            config.data=params
        }
    }
    return config
},(error)=>{
    Vue.prototype.$loading.hide()
    return Promise.reject(error)
});
//响应之后
service.interceptors.response.use(response=>{
    Vue.prototype.$loading.hide()
    //权限认证
    console.log(response)
    //是否权限认证的接口 这里与后台约定接口返回数据
    if(response.config.url==='/detailsimg'){
        if(response.data.code!==200){
            window.location.href='http://www.baidu.com'
        }
    }
    return response
},error=>{
    Vue.prototype.$loading.hide()
    return Promise.reject(error)
})

export default service
