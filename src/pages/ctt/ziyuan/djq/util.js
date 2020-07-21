import {queryXzqhList} from '@/apis/ctt-djq'
import validateRules from '@/common/validate-rules'

export const queryXZQHItem = ($vue) => {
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

export const formItems = [
    {
        text: '行政区划',
        value: 'xzqhxh',
        type: 'select',
        items: 'xzqhItems',
        noDataText: '没有数据可供选择',
        rules: validateRules.NOEmpty,
        disabled: false,
    },
    {
        text: '名称',
        value: 'djqmc',
        type: 'input',
        rules: validateRules.maxLength(100),
        counter: true,
        maxlength: 100,
    },
    {
        text: '面积',
        value: 'jdxzmj',
        type: 'input',
        rules: validateRules.mjRules,
        number: true,
        counter: true,
    },
    {
        text: '图元序号',
        value: 'jdxztyxh',
        type: 'input',
        rules: validateRules.maxLength(20),
        counter: true,
        number: true,
        maxlength: 20,

    },
    {
        text: '图元编码',
        value: 'jdxztybm',
        type: 'input',
        rules: validateRules.maxLength(20),
        counter: true,
        maxlength: 20,

    },
    {
        text: '登记单元代码',
        value: 'djqdjdydm',
        type: 'input',
        rules: validateRules.maxLength(9),
        maxlength: 9,
        counter: true,
        hideOnEdit: true,
    },
    {
        text: '代码',
        value: 'jdxzdm',
        type: 'input',
        rules: validateRules.maxLength(20),
        maxlength: 20,
        number: true,
        counter: true,
        hideOnEdit: true,
    },

    // {
    //     text: '矢量图',
    //     value: 'jdxzslt',
    //     type: 'file',
    //     rules: validateRules.NOEmpty,
    //     counter:true,
    // },
    // {
    //     text: '影像图',
    //     value: 'jdxzyxt',
    //     type: 'file',
    //     rules: validateRules.NOEmpty,
    //     counter:true,
    // },

    {
        text: '界限(要素)代码',
        value: 'jdxzjxdm',
        type: 'input',
        counter: true,
        maxlength: 15,
        rules: validateRules.maxLength(15),
    },
    // {
    //     text: '界限类型',
    //     value: 'jdxzjxlx',
    //     type: 'input',
    //     number: true,
    //     counter: true,
    //     maxlength: 11,
    //     rules: validateRules.intRules,
    // },
    // {
    //     text: '界限性质',
    //     value: 'jdxzjxxz',
    //     type: 'input',
    //     number: true,
    //     counter: true,
    //     maxlength: 11,
    //     rules: validateRules.intRules,
    // },
    {
        text: '文件名称',
        value: 'jdxzwjmc',
        type: 'input',
        counter: true,
        maxlength: 100,
        rules: validateRules.maxLength(100),
    },
]
