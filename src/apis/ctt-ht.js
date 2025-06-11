import http from '../common/http'
import {http_noLoadingAndErrorMsg} from '../common/http'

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
    //连云港
    clf_lyg:264604,
    //铜陵
    clf_tl:264605,
}

// 合同维护内容获取
export const queryContractDataByYwbh = (data) => {
    return new Promise((resolve,reject) => {
        http_noLoadingAndErrorMsg.post('/queryContractDataByYwbh', data).then((result) => {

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

// 合同校验内容获取
export const queryContractValidate = (data) => {
    return new Promise((resolve,reject) => {
        http_noLoadingAndErrorMsg.post('/queryContractValidate', data).then((result) => {
            console.log('result', result)
            resolve(result)
        }).catch(error => {
            reject(error)
        })
    })
}

export const queryContractDataByYwbh_noLoadingAndErrorMsg = (data) => {
    return new Promise((resolve,reject) => {
        http_noLoadingAndErrorMsg.post('/queryContractDataByYwbh', data).then((result) => {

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
export const saveContractData = (data) => http_noLoadingAndErrorMsg.post('/saveContractData', data)
export const saveContractData_noLoadingAndErrorMsg = (data) => http_noLoadingAndErrorMsg.post('/saveContractData', data)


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

//word转html
export const contractWordToHtml = (fileName,base64file) => http.post('/contractWordToHtml',{fileName,base64file})


//查询合同的基本信息
export const queryContractBaseData  = (htlx,ywbh) => http_noLoadingAndErrorMsg.post('/queryContractBaseData',{htlx,ywbh})

export const queryContractBaseData_noLoadingAndErrorMsg  = (htlx,ywbh,mustqm) => http_noLoadingAndErrorMsg.post('/queryContractBaseData',{htlx,ywbh,mustqm})


/**
 * 根据文档编码查询文档内容
 * @param wdbm
 * @returns {Promise<AxiosResponse<any>>}
 * {
    "type": "success",
    "data": {
               "xh": 1229,
               "wdlb": "存量房合同(自行交易)",
               "wdmc": "存量房网签自行交易合同",
               "wdbm": "264601",
               "ywbh": "2020082000001",
               "ywxh": "16226",
               "hdwz": "首活动",
               "hdmc": "填写",
               "zt":0,
               "keyvalue":[{
                   "xh": 1229,
                   "keylb": "文本",
                   "keymc": "存量房网签自行交易合同文本",
                   "keybm": "264601",
                   "valuelb": "文本",
                   "valuely": "业务",
                   "value": "合同文本内容"
              }]"
    }
  }

 */
export const queryWdkeyandvalueByWdbm = (wdbm) => http_noLoadingAndErrorMsg.post('/wd/queryWdkeyandvalueByWdbm',{wdbm})
export const queryWdkeyandvalueByWdbm_noLoadingAndErrorMsg = (wdbm) => http_noLoadingAndErrorMsg.post('/wd/queryWdkeyandvalueByWdbm',{wdbm})


export const queryWdkeyandvalueByWdbmOnYwZx = (wdbm) => http_noLoadingAndErrorMsg.post('/wd/queryWdkeyandvalueByWdbmZx',{wdbm,isone : 'isone',query: {ywxh: 16255,zt:0}})


//保存文档key和value
export const updateWd = (obj) => http.post('/wd/addWd',obj)
//更新文档key和value
export const changeWd = (obj) => http.post('/wd/changeWd',obj)

//根据文档类别查询文档列表
export const getWdListByWdlbforYw = (wdlb,ywbh,jcqf,htbh)=> http_noLoadingAndErrorMsg.post('/wd/getWdListByWdlbforYw',{wdlb,ywbh,jcqf,htbh})

//新的查询合同历史数据接口
export const newQueryContractHistoryData = (wdbm,ywbh) => http_noLoadingAndErrorMsg.post('/newQueryContractHistoryData', {mbbm:wdbm,ywbh:ywbh})

export const newQueryContractHistoryData_noloadingAndErrorMsg = (wdbm,ywbh) => http_noLoadingAndErrorMsg.post('/newQueryContractHistoryData', {mbbm:wdbm,ywbh:ywbh})


//新的保存合同历史数据接口
export const newSaveContractHistoryData = (data) => http.post('/newSaveContractHistoryData', {
    ...data,
    mbsl: 10,
    mbcfsl: 2,
    mbsjc: 30
})



// 合同字段获取
export const queryContractColByYwbh = (data) => {
    return new Promise((resolve,reject) => {
        http.post('/queryContractColByYwbh', data).then((result) => {
            console.log('result', result)
            resolve(result)
        }).catch(error => {
            reject(error)
        })
    })
}
// 合同字段保存
export const saveContractColData = (data) => http.post('/saveContractColData', data)

