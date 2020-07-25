import baseconf from "@/common/baseurl.js";
import http from '@/common/http';
import Vue from 'vue';
async function getZjList(userinfo, zjlbData,ywbh) {
    let listData=zjlbData
    if (baseconf.baseconf.login == "wanshitong") {
        //获取token
        await http.post('/electronicPhotoLib/ahtl/getToken', {
            grqch: userinfo.grqch,
            zjhm: userinfo.zjhm
        }).then(async res => {
            console.log(res)
            let token = res.token
            //证件验证
            let Croods = window.croods;
            if (Croods) {
                Croods.customPlugin({
                    action: 'CameraPlugin.zzAuthScan',
                    params: { name: userinfo.grqch, code: userinfo.zjhm, zzkToken: token },
                    success: res => {
                        Vue.prototype.$message.success('认证成功')
                        zjlbData.forEach(v => {
                            http.post('/electronicPhotoLib/ahtl/getPhoto', {
                                type: v.wjmc,
                                token: token,
                                grqch: userinfo.grqch,
                                lxdh: userinfo.lxdh
                            }).then(res => {
                                alert('wst' + res)
                                res.forEach((i,next)=>{
                                    http.post("/file/upload", {
                                        zjxh: v.wjxh,
                                        ywbh: ywbh,
                                        zjmc: v.wjmc,
                                        imgdata: i.dataStr
                                    }).then(res => {
                                        listData[next].uploadList.push(res)
                                    });
                                })
                            })
                        })
                        return listData
                    },
                    fail: msg => {
                        Vue.prototype.$message.error(msg)
                    }
                });
            }
        })
    } else if (baseconf.baseconf.login == "amazon") {
        return false
        //获取token
    } else {
        return false
    }
}
export {
    getZjList
}