import {zy_querybycjr, zyyw_querylist} from '@/apis/ctt-yw/zy'
import hddy from './hddy-cfg'
import {queryXzqhList} from '@/apis/ctt-djq'

let navButtons = [
    {
        text: '地籍区列表',
        icon: 'mdi-locker-multiple',
        show: true,
        value: 'List',
        click($vue){
            $vue.$parent.goTo('List', false)
        },
    },
    {
        text: '填写',
        icon: 'mdi-clipboard-arrow-right',
        value: 'FillIn',
       click($vue){
            $vue.$parent.goTo('FillIn')
        },
        show($vue){
            return $vue.ywxh == hddy.xjtx || $vue.ywxh == hddy.zxtx || $vue.ywxh == hddy.bgtx || $vue.ywxh == hddy.hbtx || $vue.ywxh == hddy.cftx
        },
    },
    {
        text: '审核',
        icon: 'mdi-clipboard-arrow-right',
        value: 'Approve',
       click($vue){
            $vue.$parent.goTo('Approve')
        },
        show($vue){
            return $vue.ywxh == hddy.bgsh || $vue.ywxh == hddy.cfsh || $vue.ywxh == hddy.hbsh || $vue.ywxh == hddy.xjsh || $vue.ywxh == hddy.zxsh
        },
    },
    {
        text: '反馈',
        icon: 'mdi-clipboard-check',
        value: 'Feedback',
       click($vue){
            $vue.$parent.goTo('Feedback')
        },
        show: true,
    },
]

let xzqhItems = ($vue) =>{
    return new Promise((resolve, reject) => {
        queryXzqhList().then(resp => {
            console.log('查询行政区区划',resp)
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

let title = ($vue) => {
    let ywxh = $vue.ywxh
    let name = $vue.cfg.name
    if (ywxh == hddy.xjtx) {
        return name + '新建申请'
    }
    if (ywxh == hddy.xjsh) {
        return name + '新建审核'
    }
    if (ywxh == hddy.bgtx) {
        return name + '变更申请'
    }
    if (ywxh == hddy.bgsh) {
        return name + '变更审核'
    }
    if (ywxh == hddy.zxtx) {
        return name + '注销申请'
    }
    if (ywxh == hddy.zxsh) {
        return name + '注销审核'
    }
    if (ywxh == hddy.hbtx) {
        return name + '合并申请'
    }
    if (ywxh == hddy.hbsh) {
        return name + '合并审核'
    }
    if (ywxh == hddy.cftx) {
        return name + '拆分申请'
    }
    if (ywxh == hddy.cfsh) {
        return name + '拆分审核'
    }
    return name
}
let List = {
    title,
    showSearch: true,
    searchLabel: '输入层地籍区序号,精确查询',
    showHbBtn($vue) {
        return $vue.ywxh == hddy.hbtx
    },
    hbBtnClick($vue) {
        $vue.$parent.goTo('Split', true, {bussInfoItems: $vue.selectedItems})
    },
    tableShowSelect($vue) {
        return $vue.ywxh == hddy.hbtx || $vue.ywxh == hddy.cftx
    },
    tableHeaders: [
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
            translate: ''
        },
        {
            text: '登记单元代码',
            value: 'djqdjdydm',
            align: 'center',
            width: 200,
        },
        {
            text: '街道办/乡镇',
            value: 'jdb',
            align: 'center',
            width: 250,
        },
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
        {
            text: '子区信息',
            value: 'djzqcount',
            align: 'center',
            width: 80,
        },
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
                        $vue.$parent.goTo('Detail', true, {bussInfoItems: [item]})
                    },
                },
                {
                    text: '变更',
                    show($vue, item) {
                        return $vue.ywxh == hddy.bgtx
                    },
                    click($vue, item) {
                        $vue.$parent.goTo('Change', true, {bussInfoItems: [item]})
                    },
                },
                {
                    text: '拆分',
                    show($vue, item) {
                        return $vue.ywxh == hddy.cftx
                    },
                    click($vue, item) {
                        $vue.$parent.goTo('Split', true, {bussInfoItems: [item]})
                    },
                },
                {
                    text: '注销',
                    show($vue, item) {
                        return $vue.ywxh == hddy.zxtx
                    },
                    click($vue, item) {
                        $vue.$parent.goTo('Cancel', true, {bussInfoItems: [item]})
                    },
                },
            ]
        },
    ],
    tableQueryByPage(pageNo, perPageNum, $vue) {
        let params = {}
        if ($vue.search) {
            params.djqxh = $vue.search
        }
        return zy_querybycjr($vue.zy, pageNo, perPageNum, params)
    },
    pageData: {
        xzqhItems,
    },
    showXjBtn($vue){
        return $vue.ywxh == hddy.xjtx
    },
    xjBtnClick($vue){
        $vue.$parent.goTo('create',true)
    },
    navButtons,
}


let Approve = {
    title,
    navButtons,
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
                            this.$message.success(this.$CT.OPER_SUCCESS)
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
                            this.$message.success(this.$CT.OPER_SUCCESS)
                            $vue.resetTable = true
                        })
                    },
                },
                {
                    text: '详细',
                    show($vue, item) {
                        return $vue.ywxh == hddy.zxtx
                    },
                    click($vue, item) {
                        $vue.$parent.goTo('Detail', true, {bussInfoItems: [item]})
                    },
                }
            ]
        },
    ],
    tableQueryByPage: (pageNo, perPageNum, $vue) => {
        //todo
        let ywxh = $vue.ywxh
        let postData = {}
        postData.zt = 0
        return zyyw_querylist(ywxh, $vue.zy, pageNo, perPageNum, postData)
    },
}


let FillIn = Approve

let Feedback = {
    title,
    navButtons,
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
                    text: '回退',
                    show($vue, item) {
                        return item.zt === 0 && item.hdwzh != '首活动'
                    },
                    click($vue, item) {
                        $vue.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
                            this.$message.success(this.$CT.OPER_SUCCESS)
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
                            this.$message.success(this.$CT.OPER_SUCCESS)
                            $vue.resetTable = true
                        })
                    },
                },
                {
                    text: '详细',
                    show($vue, item) {
                        return $vue.ywxh == hddy.zxtx
                    },
                    click($vue, item) {
                        $vue.$parent.goTo('Detail', true, {bussInfoItems: [item]})
                    },
                }
            ]
        },
    ],
    tableQueryByPage: (pageNo, perPageNum, $vue) => {
        //todo
        let postData = {}
        let ywxh = $vue.ywdl//业务大类

        return zyyw_querylist(ywxh, $vue.zy, pageNo, perPageNum, postData)
    },
}

export const queryXZQHItem = xzqhItems

export default {
    /*注册页面配置*/
    List,
    Feedback,
    Approve,
    FillIn,

}
