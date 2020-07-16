import baseconf from "@/common/baseurl.js";
import http from '@/common/http';
function getZjList(grqch,zjhm){
    if (baseconf.baseconf.login == "wanshitong"){
        //获取token
        http.post('/electronicPhotoLib/ahtl/getToken',{
            grqch:grqch,
            zjhm:zjhm
        }).then(res=>{
            console.log(res)
        })
    }else if(baseconf.baseconf.login == "amazon"){
        console.log('qwe')
        return false
    }else{
        console.log('asd')
        return false
    }
}
export{
    getZjList
}