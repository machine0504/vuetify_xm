import baseconf from "@/common/baseurl.js";
import http from '@/common/http';
import Vue from 'vue';
async function getZjList(userinfo) {
    if (baseconf.baseconf.login == "wanshitong") {
        //获取token
        await http.post('/electronicPhotoLib/ahtl/getToken', {
            grqch: userinfo.grqch,
            zjhm: userinfo.zjhm
        }).then(async res => {
            console.log(res)
            let token=res.token
            //证件验证
            let Croods = window.croods;
            if (Croods) {
                alert(999)
                Croods.customPlugin({
                    action: 'CameraPlugin.zzAuthScan',
                    params: { name: userinfo.grqch, code: userinfo.zjhm,zzkToken:token },
                    success: async res=> {
                        alert(111)
                        Vue.prototype.$message.success('认证成功')
                        await http.post('/electronicPhotoLib/ahtl/getPhoto',{
                            type:"身份证",
                            token:token,
                            grqch:userinfo.grqch,
                            zjhm:userinfo.zjhm
                        }).then(res=>{
                            alert('wst'+res)
                        })
                    },
                    fail: msg=> {
                        Vue.prototype.$message.error(msg)
                    }
                });
            }
        })
    } else if (baseconf.baseconf.login == "amazon") {
        alert('qwe')
        return false
        //获取token
    } else {
        console.log('asd')
        return false
    }
}
export {
    getZjList
}