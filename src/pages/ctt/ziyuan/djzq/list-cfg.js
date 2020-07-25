import {queryDjqItem} from './util'

let List = {
    searchLabel: '输入层地籍子区序号,精确查询',
    searchColumn:'djzqxh',
    tableHeaders: [
        {
            text: '地籍子区序号',
            value: 'djzqxh',
            align: 'center',
            hide:true,
            key:true,
            width: 150,
        },
        {
            text: '地籍子区名称',
            value: 'djzqmc',
            align: 'center',
            width: 150,
        },
        {
            text: '地籍区名称',
            value: 'djqxh',
            align: 'center',
            translate:'djqItems',
            width: 150,
        },
        {
            text: '社区（街坊）/村组',
            value: 'sq',
            align: 'center',
            width: 150,
        },
        {
            text: '地籍子区面积',
            value: 'jfcmj',
            align: 'center',
            width: 150,
        },
        {
            text: '地籍子区登记单元代码',
            value: 'djzqdjdydm',
            align: 'center',
            width: 150,
        },
        {
            text: '地籍子区代码',
            value: 'jfcdm',
            align: 'center',
            width: 150,
        },
        // {
        //     text: '地籍子区文件名称',
        //     value: 'jfcwjmc',
        //     align: 'center',
        //     width: 150,
        // },
    ],
    pageData: {
        djqItems:queryDjqItem,
    },
}

let FillIn = {
    tableHeaders: [
        {text: '业务编号', value: 'ywbh', align: 'center'},
        {text: '创建者', value: "cjrmc", align: 'center'},
        {text: '申请时间', value: "cjsj", align: 'center'},
        {text: '业务状态', value: "ztmc", align: 'center'},
        {text: '步骤名称', value: 'bzmc', align: 'center'},
        // {text: '地籍子区名称', value: 'djzqmc', align: 'center'},
    ]
}

let Approve = {
    tableHeaders: [
        {text: '业务编号', value: 'ywbh', align: 'center'},
        {text: '创建者', value: "cjrmc", align: 'center'},
        {text: '申请时间', value: "cjsj", align: 'center'},
        {text: '业务状态', value: "ztmc", align: 'center'},
        {text: '步骤名称', value: 'bzmc', align: 'center'},
        // {text: '地籍子区名称', value: 'djzqmc', align: 'center'},
    ]
}


let Feedback = {
    tableHeaders: [
        {text: '业务编号', value: 'ywbh', align: 'center'},
        {text: '创建者', value: "cjrmc", align: 'center'},
        {text: '申请时间', value: "cjsj", align: 'center'},
        {text: '办结时间', value: "wcsj", align: 'center'},
        {text: '业务状态', value: "ztmc", align: 'center'},
        {text: '步骤名称', value: 'bzmc', align: 'center'},
        // {text: '地籍子区名称', value: 'djzqmc', align: 'center'},
    ],
}



export default {
    /*注册页面配置*/
    List,
    Feedback,
    Approve,
    FillIn,
}
