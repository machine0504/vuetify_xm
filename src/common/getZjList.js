import baseconf from "@/common/baseurl.js";
import http from '@/common/http';
import Vue from 'vue';
async function getZjList(userinfo, zjlbData, ywbh) {
    let listData = zjlbData
    if (baseconf.baseconf.client == 'tls') {
        //获取token
        await http.post('/electronicPhotoLib/ahtl/getToken', {
              grqch: userinfo.grqch,
              zjhm: userinfo.zjhm
        }).then(res => {
            let token = res.token
            //证件验证
            let Croods = window.croods;
            if (Croods) {
                Croods.customPlugin({
                    action: 'CameraPlugin.zzAuthScan',
                    params: { name: userinfo.grqch, code: userinfo.zjhm, zzkToken: token },
                    success: res => {
                         Vue.prototype.$message.success('认证成功')
                         zjlbData.forEach((v, next) => {
                                http.post('/electronicPhotoLib/ahtl/getPhoto', {
                                type:  v.wjmc,
                                token: token,
                                grqch: userinfo.grqch,
                                lxdh:  userinfo.lxdh
                            },{errorHandle:false}).then( res => {
                                if (res.length > 0) {
                                    res.forEach(i => {
                                            http.post("/file/upload", {
                                            zjxh: v.wjxh,
                                            ywbh: ywbh,
                                            zjmc: v.wjmc,
                                            imgdata: i.dataStr
                                        }).then(res => {
                                            listData[next].uploadList.push(res)
                                        });
                                    })
                                }else{
                                    return false
                                }
                            })
                        })
                        return listData
                    },
                    fail: msg => {
                        Vue.prototype.$message.error('请上传资料')
                        return listData
                    }
                });
            }
        })
    } else if (baseconf.baseconf.client == "amazon") {
        return listData
        //获取token
    } else {
        return listData
    }
}
export {
    getZjList
}