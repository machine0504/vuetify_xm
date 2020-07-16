import djq from '../../djq'
import component from './components'
import data from './data'

function isArrayFn(o) {
    return Object.prototype.toString.call(o) === '[object Array]';
}

function isObjectFn(o) {
    return Object.prototype.toString.call(o) === '[object Object]';
}

let getZyComponents = function (zy) {
    let res = {}
    for (let key in component) {
        res[zy + key] = component[key]
    }
    return res
}
//合并配置数据
let getZyData = function (zyData) {
    let res = data
    for (let key in zyData) {

        if (res[key] && zyData[key]) {
            if (isObjectFn(res[key])) {
                if (isObjectFn(zyData[key])) {
                    //对每个组件内部配置合并
                    for (let pageSetKey in zyData[key]) {
                        if (zyData[key][pageSetKey] && res[key][pageSetKey]) {

                            if (isObjectFn(zyData[key][pageSetKey])
                                && isObjectFn(res[key][pageSetKey])) {

                                res[key][pageSetKey] = {...res[key][pageSetKey], ...zyData[key][pageSetKey]}

                            } else if (isArrayFn(zyData[key][pageSetKey])
                                && isArrayFn(res[key][pageSetKey])) {

                                res[key][pageSetKey] = [...zyData[key][pageSetKey], ...res[key][pageSetKey]]

                            } else {
                                res[key][pageSetKey] = zyData[key][pageSetKey]
                            }
                        } else {
                            res[key][pageSetKey] = zyData[key][pageSetKey]
                        }
                    }

                } else {
                    res[key] = zyData[key]
                }
            } else if (isArrayFn(res[key])) {
                if (isArrayFn(zyData[key])) {
                    res[key] = [...zyData[key], ...res[key],]
                } else {
                    res[key] = zyData[key]
                }
            } else {
                res[key] = zyData[key]
            }
        } else if (zyData[key]) {
            res[key] = zyData[key]
        }
    }
    return res
}

export default {
    component: {
        ...getZyComponents('djq'),
    },
    djq: getZyData(djq)
}
