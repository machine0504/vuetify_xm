import http from '../common/http'

//保存合同成功，提示信息
export const SAVE_SUCCESS_MSG = "保存合同成功！";

//合同类型字典表
export const htlx = {
    zlht: 400001,
    dyjkht: 300001,
    dydbht: 300002,
    spxfht: 264801,
    spqfht: 263801,
    clfjyht_zxjy: 264602,
    clfjyht_jjjg: 264601,
    mmjjht: 11111,//todo
}

// 合同维护内容获取
export const queryContractDataByYwbh = (data) => {
    return new Promise(resolve => {
        http.post('/queryContractDataByYwbh', data).then((result) => {

            console.log('result', result)
            //处理结果防止null
            if (!result.ywbh) {
                result.ywbh = data.ywbh
            }
            if (!result.ywmcxh) {
                result.ywmcxh = data.ywmcxh
            }
            if (!result.jjjg) {
                result.jjjg = {}
            }
            if (!result.htnr) {
                result.htnr = {}
            }
            if (!result.ysxx) {
                result.ysxx = {}
            }
            if (!result.zrf || result.zrf.length === 0) {
                result.zrf = [{
                    zrfdlr: [{}]
                }]
            }else{
                for (let i = 0; i < result.zrf.length; i++) {
                    if (!result.zrf[i].zrfdlr) {
                        result.zrf[i].zrfdlr = [{}]
                    }
                }
            }
            if (!result.srf || result.srf.length === 0) {
                result.srf = [{
                    srfdlr: [{}]
                }]
            } else {
                for (let i = 0; i < result.srf.length; i++) {
                    if (!result.srf[i].srfdlr) {
                        result.srf[i].srfdlr = [{}]
                    }
                }
            }

            if (!result.zwr || result.zwr.length === 0) {
                result.zwr = [{
                    zwrdlr: [{}]
                }]
            }else{
                for (let i = 0; i < result.zwr.length; i++) {
                    if (!result.zwr[i].zwrdlr) {
                        result.zwr[i].zwrdlr = [{}]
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
export const createPreviewFile = (data) => http.post('/export/createPreviewFile', data, {
    headers: {
        "Content-Type": 'text/plain'
    }
})


window.localStorage.setItem('ycnr', '{}')

//读取预存数据
export const queryContractHistoryData = (htlx) => {
    return new Promise( resolve => {
        http.post('/queryContractHistoryData', {htlx}).then( resp => {
            if(!resp){
              resp = {}
            }
            if(!resp.ycnr){
                resp.ycnr = {}
            }
            resolve(resp)
        })
    })
}
// export const queryContractHistoryData = (htlx) =>{
//     return new Promise((resolve,reject) =>{
//         let yncrStr = window.sessionStorage.getItem('ycnr')
//         console.log('queryYcnr',yncrStr)
//         if(!yncrStr){
//             yncrStr = '{}'
//         }
//         console.log('queryYcnr1',yncrStr)
//         resolve({ycnr:JSON.parse(yncrStr)})
//     })
// }


//合同预存数据的保存
export const saveContractHistoryData = (htlx,ycnr) => http.post('/saveContractHistoryData',{htlx,ycnr})
// export const saveContractHistoryData = (htlx, ycnr) => {
//     return new Promise((resolve, reject) => {
//         console.log('saveYcnr', ycnr)
//         window.sessionStorage.setItem('ycnr', JSON.stringify(ycnr))
//         resolve()
//     })
// }
