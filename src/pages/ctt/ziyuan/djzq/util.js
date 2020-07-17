import {queryXzqhList} from '@/apis/ctt-djq'
import validateRules from '@/common/validate-rules'
//todo
export const queryDjqItem = ($vue) => {
    return new Promise((resolve, reject) => {
        queryXzqhList().then(resp => {
            console.log('查询行政区区划', resp)
            let result = []
            for (let item of resp.rows) {
                let text = item.qxmc
                if (item.sh2mc) {
                    text = item.sh2mc + '-' + text
                }
                if (item.sh1mc) {
                    text = item.sh1mc + '-' + text
                }
                result.push({
                    value: item.xzqhxh,
                    text: text
                })
            }
            resolve(result)
        }).catch(err => {
            reject(err)
        })
    })
}

export const  formItems = [
    {
        text: '地籍区',
        value: 'djqxh',
        type: 'select',
        items: 'djqItems',
        noDataText: '没有数据可供选择',
        rules: validateRules.NOEmpty,
        disabled: false,
        hint: '必填',
    },

    {
        text: '名称',
        value: 'djzqmc',
        type: 'input',
        hint: '必填',
        rules: validateRules.NOEmpty,
        counter: true,
    },
    {
        text: '社区（街坊）/村',
        value: 'sq',
        type: 'input',
        hint: '必填',
        rules: validateRules.NOEmpty,
        counter: true,
    },
    {
        text: '面积',
        value: 'jfcmj',
        type: 'input',
        hint: '必填',
        rules: validateRules.NOEmpty,
        counter: true,
        number: true,
    },
    {
        text: '图元序号',
        value: 'jfctyxh',
        type: 'input',
        rules: validateRules.NOEmpty,
        hint: '必填',
        counter: true,
        number: true,
    },
    {
        text: '图元编码',
        value: 'jfctybm',
        type: 'input',
        rules: validateRules.NOEmpty,
        hint: '必填',
        counter: true,
        number: true,
    },
    {
        text: '登记单元代码',
        value: 'djzqdjdydm',
        type: 'input',
        rules: validateRules.nullableAndMinLength(10),
        maxlength: 12,
        counter: 12,

    },
    {
        text: '代码',
        value: 'jfcdm',
        type: 'input',
        counter: true,
    },
    // {
    //     text: '矢量图',
    //     value: 'jfcslt',
    //     type: 'file',
    //     rules: validateRules.NOEmpty,
    //     counter:true,
    // },
    // {
    //     text: '影像图',
    //     value: 'jfcyxt',
    //     type: 'file',
    //     rules: validateRules.NOEmpty,
    //     counter:true,
    // },

    {
        text: '界限(要素)代码',
        value: 'jfcjxdm',
        type: 'input',
    },
    {
        text: '界限类型',
        value: 'jfcjxlx',
        type: 'input'
    },
    {
        text: '界限性质',
        value: 'jfcjxxz',
        type: 'input'
    },
    {
        text: '文件名称',
        value: 'jfcwjmc',
        type: 'input'
    },
]
