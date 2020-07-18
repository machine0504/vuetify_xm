import validateRules from '@/common/validate-rules'

export const queryDjqItem = ($vue) => {
    return new Promise((resolve, reject) => {
        $vue.$http.post("/businesszy/djq/querybycjr", {"query": {"issfyx": "1"}})
            .then(res => {
                let result = []
                if (res && res.rows && res.rows.length > 0) {
                    let itemList = res.rows
                    for (let item of itemList) {
                        result.push({
                            value: item.djqxh,
                            text: item.djqmc
                        })
                    }
                }
                console.log('地籍区Items',result)
                resolve(result)
            }).catch(err => {
            reject(err)
        })
    })
}

export const formItems = [
    {
        text: '地籍区',
        value: 'djqxh',
        type: 'select',
        items: 'djqItems',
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
        rules: validateRules.minLength(10),
        maxlength: 12,
        counter: 12,
        hint: '必填',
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
