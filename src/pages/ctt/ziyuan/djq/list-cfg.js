import {queryXZQHItem} from '@/pages/ctt/ziyuan/djq/util'

let List = {
    searchLabel: '输入层地籍区序号,精确查询',
    tableHeaders: [
        {
            text: '地籍区序号',
            value: 'djqxh',
            align: 'center',
            hide:true,
            key:true,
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
        // {
        //     text: '子区信息',
        //     value: 'djzqcount',
        //     align: 'center',
        //     width: 80,
        // },
        {
            text: '操作',
            value: 'actions',
            align: 'center',
            sortable: false,
            width: 280,
            actions: [
                {
                    text: '详细',
                    show: true,
                    click($vue, item) {
                        $vue.$parent.goTo('detail', true, {bussInfoItems: [item], xzqhItems: $vue.params.xzqhItems,ywbh: item.ywbh})
                    },
                },
                {
                    text: '变更',
                    show($vue, item) {
                        return $vue.ywxh == $vue.hddy.bgtx
                    },
                    click($vue, item) {
                        $vue.$parent.goTo('change', true, {bussInfoItems: [item]})
                    },
                },
                {
                    text: '拆分',
                    show($vue, item) {
                        return $vue.ywxh == $vue.hddy.cftx
                    },
                    click($vue, item) {
                        let bussInfo = {
                            old: [item],
                            new: [{...item},{...item}]
                        }
                        $vue.$parent.goTo('split', true, {bussInfo,xzqhItems: $vue.params.xzqhItems})
                    },
                },
                {
                    text: '注销',
                    show($vue, item) {
                        return $vue.ywxh == $vue.hddy.zxtx
                    },
                    click($vue, item) {
                        $vue.$parent.goTo('cancel', true, {bussInfoItems: [item]})
                    },
                },
            ]
        },
    ],
    pageData: {
        xzqhItems:queryXZQHItem,
    },
}

let FillIn = {
    tableHeaders: [
        {text: '业务编号', value: 'ywbh', align: 'center'},
        {text: '创建者', value: "cjrmc", align: 'center'},
        {text: '申请时间', value: "cjsj", align: 'center'},
        {text: '业务状态', value: "ztmc", align: 'center'},
        {text: '步骤名称', value: 'bzmc', align: 'center'},
        {
            text: '操作',
            value: 'actions',
            align: 'center',
            sortable: false,
            actions: [
                {
                    text: '提交',
                    show($vue, item) {
                        return item.zt === 0
                    },
                    click($vue, item) {
                        $vue.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
                            $vue.$message.success($vue.$CT.OPER_SUCCESS)
                            $vue.resetTable = true
                        })
                    },
                },
                {
                    text: '详细',
                    show: true,
                    click($vue, item) {
                        if($vue.ywxh == $vue.hddy.cftx){
                            $vue.$parent.goTo('ywSplitEdit', true, {ywbh: item.ywbh})
                        }else if($vue.ywxh == $vue.hddy.hbtx){
                            $vue.$parent.goTo('ywMergeEdit', true,{ywbh: item.ywbh})
                        }else{
                            $vue.$parent.goTo('ywDetailEdit', true, {ywbh: item.ywbh})
                        }
                    },
                }
            ]
        },
    ]
}

let Approve = {
    tableHeaders: [
        {text: '业务编号', value: 'ywbh', align: 'center'},
        {text: '创建者', value: "cjrmc", align: 'center'},
        {text: '申请时间', value: "cjsj", align: 'center'},
        {text: '业务状态', value: "ztmc", align: 'center'},
        {text: '步骤名称', value: 'bzmc', align: 'center'},
        {
            text: '操作',
            value: 'actions',
            align: 'center',
            sortable: false,
            actions: [
                {
                    text: '回退',
                    show($vue, item) {
                        return item.zt === 0 && item.hdwzh != '首活动'
                    },
                    click($vue, item) {
                        $vue.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
                            $vue.$message.success($vue.$CT.OPER_SUCCESS)
                            $vue.resetTable = true
                        })
                    },
                },
                {
                    text: '提交',
                    show($vue, item) {
                        return item.zt === 0
                    },
                    click($vue, item) {
                        $vue.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
                            $vue.$message.success($vue.$CT.OPER_SUCCESS)
                            $vue.resetTable = true
                        })
                    },
                },
                {
                    text: '详细',
                    show: true,
                    click($vue, item) {
                        if($vue.ywxh == $vue.hddy.cftx){
                            $vue.$parent.goTo('ywSplit', true, {ywbh: item.ywbh})
                        }else if($vue.ywxh == $vue.hddy.hbtx){
                            $vue.$parent.goTo('ywMerge', true,{ywbh: item.ywbh})
                        }else {
                            $vue.$parent.goTo('ywDetail', true, {ywbh: item.ywbh})
                        }
                    },
                }
            ]
        },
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
        {
            text: '操作',
            value: 'actions',
            align: 'center',
            sortable: false,
            actions: [
                {
                    text: '详细',
                    show:true,
                    click($vue, item) {
                        if($vue.ywxh == $vue.hddy.cftx){
                            $vue.$parent.goTo('ywSplit', true, {ywbh: item.ywbh})
                        }else if($vue.ywxh == $vue.hddy.hbtx){
                            $vue.$parent.goTo('ywMerge', true,{ywbh: item.ywbh})
                        }else {
                            $vue.$parent.goTo('ywDetail', true, {ywbh: item.ywbh})
                        }
                    },
                }
            ]
        },
    ],
}



export default {
    /*注册页面配置*/
    List,
    Feedback,
    Approve,
    FillIn,
}
