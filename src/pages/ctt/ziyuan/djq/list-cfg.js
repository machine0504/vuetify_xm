import {queryXZQHItem} from '@/pages/ctt/ziyuan/djq/util'

let List = {
    searchLabel: '输入层地籍区序号,精确查询',
    searchColumn: 'djqxh',
    tableHeaders: [
        {
            text: '地籍区序号',
            value: 'djqxh',
            align: 'center',
            hide: true,
            key: true,
            width: 150,
        },
        {
            text: '地籍区名称',
            value: 'djqmc',
            align: 'center',
            width: 150,
        },
        {
            text: '行政区划',
            value: 'xzqhxh',
            align: 'center',
            width: 150,
            translate: 'xzqhItems'
        },
        {
            text: '登记单元代码',
            value: 'djqdjdydm',
            align: 'center',
            width: 200,
        },
        // {
        //     text: '街道办/乡镇',
        //     value: 'jdb',
        //     align: 'center',
        //     width: 250,
        // },
        {
            text: '地籍区代码',
            value: 'jdxzdm',
            align: 'center',
            width: 150,
        },
        {
            text: '地籍区面积',
            value: 'jdxzmj',
            align: 'center',
            width: 100,
        },
    ],
    pageData: {
        xzqhItems: queryXZQHItem,
    },
}

let FillIn = {
    tableHeaders: [
        {text: '业务编号', value: 'ywbh', align: 'center'},
        {text: '创建者', value: "cjrmc", align: 'center'},
        {text: '申请时间', value: "cjsj", align: 'center'},
        {text: '业务状态', value: "ztmc", align: 'center'},
        {text: '步骤名称', value: 'bzmc', align: 'center'},
        // {
        //     text: '地籍区名称', value: 'djqmc', align: 'center',
        //     translate(value,item) {
        //         return value
        //     }
        // },
    ]
}

let Approve = {
    tableHeaders: [
        {text: '业务编号', value: 'ywbh', align: 'center'},
        {text: '创建者', value: "cjrmc", align: 'center'},
        {text: '申请时间', value: "cjsj", align: 'center'},
        {text: '业务状态', value: "ztmc", align: 'center'},
        {text: '步骤名称', value: 'bzmc', align: 'center'},
        // {text: '地籍区名称', value: 'djqmc', align: 'center'},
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
        // {text: '地籍区名称', value: 'djqmc', align: 'center'},
    ],
}


export default {
    /*注册页面配置*/
    List,
    Feedback,
    Approve,
    FillIn,
}
