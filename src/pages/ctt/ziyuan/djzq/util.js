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
                console.log('地籍区Items', result)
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
    },
    {
        text: '名称',
        value: 'djzqmc',
        type: 'input',
        rules: validateRules.maxLength(100),
        counter: true,
        maxlength: 100,
    },
    {
        text: '社区（街坊）/村组',
        value: 'sq',
        type: 'input',
        rules: validateRules.maxLength(100),
        counter: true,
        maxlength: 100,
    },
    {
        text: '面积',
        value: 'jfcmj',
        type: 'input',
        rules: validateRules.mjRules,
        counter: true,
        maxlength: 10,
    },
    {
        text: '图元序号',
        value: 'jfctyxh',
        type: 'input',
        rules: validateRules.intMaxLength(12),
        maxlength: 12,
        counter: true,
        number: true,
    },
    {
        text: '图元编码',
        value: 'jfctybm',
        type: 'input',
        rules: validateRules.maxLength(12),
        maxlength: 12,
        counter: true,
    },
    {
        text: '登记单元代码',
        value: 'djzqdjdydm',
        type: 'input',
        maxlength: 12,
        counter: true,
        hideOnEdit: true,
    },
    {
        text: '地籍子区代码',
        value: 'jfcdm',
        type: 'input',
        counter: true,
        maxlength: 3,
        rules: validateRules.intMaxLength(3),
        number: true,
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
        counter: true,
        maxlength: 10,
        rules: validateRules.maxLength(10),
    },
    // {
    //     text: '界限类型',
    //     value: 'jfcjxlx',
    //     type: 'input',
    //     number: true,
    //     counter: true,
    //     maxlength: 1,
    //     rules: validateRules.maxLength(1),
    // },
    // {
    //     text: '界限性质',
    //     value: 'jfcjxxz',
    //     type: 'input',
    //     number: true,
    //     counter: true,
    //     maxlength: 1,
    //     rules: validateRules.maxLength(1),
    // },
    {
        text: '文件名称',
        value: 'jfcwjmc',
        type: 'input',
        counter: true,
        maxlength: 100,
        rules: validateRules.maxLength(100),
    },
]
