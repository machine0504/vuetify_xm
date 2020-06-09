/*eslint-disable*/
//带拦截模式
import axios from 'axios'
import qs from 'qs'
export default function http(config={}){
    let service=axios.create({
        baseURL:'http://59.203.208.238:8099/ii-ui'
    })
    //拦截器
    service.interceptors.request.use(config=>{
        console.log(config)
        //参数类型为form时使用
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
        }
        return config
    },(error)=>{
        return Promise.reject(error)
    });
    //响应之后
    service.interceptors.response.use(response=>{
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
        return Promise.reject(error)
    })
    return service.request(config).then(res=>res.data)
}