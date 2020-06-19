import http from '../common/http'

// 合同维护内容获取
export const queryContractDataByYwbh = (data) => {
    return new Promise(resolve => {
        http.post('/queryContractDataByYwbh', data).then((result) => {

            console.log('result',result)
            //处理结果防止null
            if(!result.ywbh){
                result.ywbh = data.ywbh
            }
            if(!result.ywmcxh){
                result.ywmcxh = data.ywmcxh
            }
            if (!result.jjjg) {
                result.jjjg = {}
            }
            if (!result.htnr) {
                result.htnr = {}
            }
            if (!result.zrf || result.zrf.length === 0) {
                result.zrf = [{}]
            }
            if (!result.srf || result.srf.length === 0) {
                result.srf = [{
                    srfdlr:[{}]
                }]
            } else {
                for (let i = 0; i < result.srf.length; i++) {
                    if (!result.srf[i].srfdlr) {
                        result.srf[i].srfdlr = [{}]
                    }
                }
            }

            if (!result.h || result.h.length === 0) {
                result.h = [{}]
            }

            resolve(result)
        })
    })

}


//合同保存
export const saveContractData = (data) => http.post('/saveContractData', data)


//合同预览
export const createPreviewFile = (data) => http.post('/export/createPreviewFile', data,{
    headers:{
        "Content-Type": 'text/plain'
    }
})
