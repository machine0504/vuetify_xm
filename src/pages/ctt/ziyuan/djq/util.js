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

export const  formItems = [
    {
        text: '行政区划',
        value: 'xzqhxh',
        type: 'select',
        items: 'xzqhItems',
        noDataText: '未匹配到信息,请切换关键字',
        rules: validateRules.NOEmpty,
        disabled: false,
        hint: '必填',
    },
    {
        text: '名称',
        value: 'djqmc',
        type: 'input',
        hint: '必填',
        rules: validateRules.NOEmpty,
        counter: true,
    },
    // {
    //     text: '街道办/乡镇',
    //     value: 'jdb',
    //     type: 'input',
    //     hint: '必填',
    //     rules: validateRules.NOEmpty,
    //     counter: true,
    // },
    {
        text: '面积',
        value: 'jdxzmj',
        type: 'input',
        hint: '必填',
        rules: validateRules.NOEmpty,
        counter: true,
        number: true,
    },
    {
        text: '图元序号',
        value: 'jdxztyxh',
        type: 'input',
        rules: validateRules.NOEmpty,
        hint: '必填',
        counter: true,
        number: true,
    },
    {
        text: '图元编码',
        value: 'jdxztybm',
        type: 'input',
        rules: validateRules.NOEmpty,
        hint: '必填',
        counter: true,
        number: true,
    },
    {
        text: '登记单元代码',
        value: 'djqdjdydm',
        type: 'input',
        rules: validateRules.minLength(7),
        maxlength: 9,
        counter: 9,
        nullable: true,
        hint: '必填',
    },
    {
        text: '代码',
        value: 'jdxzdm',
        type: 'input',
        counter: true,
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
    },
    {
        text: '界限类型',
        value: 'jdxzjxlx',
        type: 'input'
    },
    {
        text: '界限性质',
        value: 'jdxzjxxz',
        type: 'input'
    },
    {
        text: '文件名称',
        value: 'jdxzwjmc',
        type: 'input'
    },
]
