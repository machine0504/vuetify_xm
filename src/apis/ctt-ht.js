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
}

// 合同维护内容获取
export const queryContractDataByYwbh = (data) => {
    return new Promise((resolve,reject) => {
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
            } else {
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
            } else {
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
        }).catch(error => {
            reject(error)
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


//读取预存数据
export const queryContractHistoryData = (htlx) => {
    return new Promise(resolve => {
        http.post('/queryContractHistoryData', {htlx}).then(resp => {
            if (!resp) {
                resp = {}
            }
            if (!resp.ycnr) {
                resp.ycnr = {}
            }
            resolve(resp)
        })
    })
}


//合同预存数据的保存
export const saveContractHistoryData = (htlx, ycnr) => http.post('/saveContractHistoryData', {htlx, ycnr})


//查询合同模版
export const queryHtTemplateList = (htlx, pageSize = 1000, pageNo = 1) =>
    http.post('/queryContractTemplateList', {
    htlx,
    pageSize,
    pageNo
})


//获取合同模版具体内容
export const queryHtTemplateById = (id) => {
    return new Promise((resolve,reject) => {
        http.post('/queryContractTemplateById', {id}).then( resp => {
            if (!resp) {
                resp = {}
            }
            if (!resp.mbnr) {
                resp.mbnr = {}
            }
            if (!resp.mbnr.inputCfg) {
                resp.mbnr.inputCfg = {}
            }
            if (!resp.mbnr.html) {
                resp.mbnr.html = ''
            }
            resolve(resp)
        }).catch(error => {
            reject(error)
        })
    })
}

//保存合同模版
export const updateHtTemplate = (id,htlx,htmc,mbnr) => http.post('/saveContractTemplateData',{id,htlx,htmc,mbnr})

//创建新的模版
export const createHtTemplate = (htlx,htmc,mbnr) => http.post('/saveContractTemplateData',{htlx,htmc,mbnr})

//删除合同模版
export const deleteHtTemplate = (id) => http.post('/deleteContractTemplateData',{id})


//待删

window.localStorage.setItem('ycnr', '{}')


//自动编辑合同模版
//
// let ywxh = {
//     mbxjtx: 1, //状态1 模版完全编辑
//     mbxjsp: 2,  //状态2 样式不可调整，状态显示 替换字段名称
//     mbbgtx: 1,
//     mbbgsp: 2,
//     mbzxtx: 2,
//     mbxzsp: 2,
//
//     httx: 3, //状态3 初始化时替换输入框值
// }
//
// //2 保存模版html
// export const saveHtTemplate = (html, inputCfg) => {
//     return new Promise((resolve, reject) => {
//         console.log('保存合同模版', html)
//         window.localStorage.setItem('ht-template', html)
//         console.log('输入框配置', inputCfg)
//         window.localStorage.setItem('ht-input-cfg', JSON.stringify(inputCfg))
//         resolve()
//     })
// }
//
// //3 读取模版html 若果模版不存在，根据cloneId自动创建后返回
// export const queryTemplate = (id, cloneId) => {
//     return new Promise((resolve, reject) => {
//         let html = window.localStorage.getItem('ht-template')
//         console.log('读取合同模版', html)
//         let inputCfg = window.localStorage.getItem('ht-input-cfg')
//         if (!inputCfg) {
//             inputCfg = '{}'
//         }
//         console.log('读取输入框配置信息', inputCfg)
//         resolve({html, inputCfg: JSON.parse(inputCfg)})
//     })
// }
//
// //4 保存历史数据
// export const saveHistoryData = (ycnr) => {
//     return new Promise((resolve, reject) => {
//         console.log('saveYcnr', ycnr)
//         window.localStorage.setItem('ycnr', JSON.stringify(ycnr))
//         resolve()
//     })
// }
// //5 读取历史数据
// export const queryHistoryData = (htlx) => {
//     return new Promise((resolve, reject) => {
//         let yncrStr = window.localStorage.getItem('ycnr')
//         console.log('queryYcnr', yncrStr)
//         if (!yncrStr) {
//             yncrStr = '{}'
//         }
//         console.log('queryYcnr1', yncrStr)
//         resolve({ycnr: JSON.parse(yncrStr)})
//     })
// }
//
// //6 读取业务信息
// export const queryYwInfoData = (ywbh) => {
//     return new Promise((resolve, reject) => {
//         let ywInfo = window.localStorage.getItem('ht-ywInfo')
//         if (!ywInfo) {
//             ywInfo = {
//                 "ywbh": 2020022600002,
//                 "htlx": 3101,
//                 "zrf": [{
//                     "zrfqch": "张三",
//                     "zrflxdz": "皮条胡同",
//                     "zrflxdh": "02986666666",
//                     "zrfyzbm": "719000",
//                     "zrfzjhm": "1223333MM12321",
//                     "zrfzzzh": "12312311212",
//                     "zrffrdb": "张三",
//                     "zrffrdblxdh": "15999999999",
//                     "zrfwtr": "李四",
//                     "zrfwtrlxdh": "15999999999"
//                 }],
//                 "srf": [{
//                     "srfqch": "链家房地产开发有限公司",
//                     "srflxdz": "人民西路33号创业大厦12d",
//                     "srflxdh": "02986666666",
//                     "srfyzbm": "719000",
//                     "srfzjhm": "61022020300331231312312",
//                     "srfzjlb": "居民身份证",
//                     "srfgyfs": "共同共有",
//                     "srfqlfe": "40%",
//                     "gjhjszd": "中国",
//                     "srfdlr": [{
//                         "dlrlb": "委托代理人",
//                         "dlrqch": "王五",
//                         "dlrzjlb": "居民身份证",
//                         "dlrzjhm": "61022020300331231312312",
//                         "dlrlxdh": "12311111111",
//                         "dlrlxdz": "矿山路雅荷四季城15号楼1303室",
//                         "dlryzbm": "7190000"
//                     }]
//
//
//                 }],
//                 "jjjg": {
//                     "dwxh": 1223,
//                     "jjjgqch": "全有房产经纪有限公司",
//                     "jjjgzjlb": "社会统一征信代码",
//                     "jjjgzjhm": "1233122M12312",
//                     "jjjglxdh": "15399999999",
//                     "jjjglxdz": "人民路33号",
//                     "jjjgyzbm": "719200",
//                     "jjjgfrdb": "张三",
//                     "jjjgfrdblxdh": "15599999999",
//                     "jjjgbazmh": "21312MM"
//                 },
//                 "h": [{
//                     "qsc": 5,
//                     "zl": "建邺区人民路33号幸福家园15号楼1501室",
//                     "jzjg": "钢混结构",
//                     "ghyt": "一般住宅",
//                     "fwlx": "市场化商品房",
//                     "jzmj": 78.10,
//                     "tnjzmj": 70.10,
//                     "ftjzmj": 8.00,
//                     "zcs": 28,
//                     "dscs": 28,
//                     "dxcs": 0,
//                     "chjg": "方正测绘有限公司",
//                     "cg": 2.8,
//                     "ytsl": 2,
//                     "fbytsl": 1,
//                     "kfytsl": 1
//                 }],
//                 "htnr": "", //html字符串
//                 "inputCfg": {}
//             }
//         } else {
//             ywInfo = JSON.parse(ywInfo)
//         }
//         console.log('ywInfo', ywInfo)
//         resolve(ywInfo)
//         resolve(
//         )
//     })
// }
//
// export const saveYwData = (ywInfo) => {
//     return new Promise((resolve, reject) => {
//         console.log('saveYwInfo', ywInfo)
//         window.localStorage.setItem('ht-ywInfo', JSON.stringify(ywInfo))
//         resolve()
//     })
// }
