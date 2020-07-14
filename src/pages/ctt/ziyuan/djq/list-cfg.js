import {zy_querybycjr, zyyw_querylist} from '@/apis/ctt-yw/zy'
import hddy from './hddy-cfg'

let navButtons = [
    {
        text: '地籍区列表',
        icon: 'mdi-locker-multiple',
        show: true,
        value: 'List',
        click: ($vue) => {
            $vue.goTo('List', false)
        },
    },
    {
        text: '填写',
        icon: 'mdi-clipboard-arrow-right',
        value: 'FillIn',
        click: ($vue) => {
            $vue.goTo('FillIn')
        },
        show: ($vue) => {
            return $vue.ywxh == hddy.xjtx || $vue.ywxh == hddy.zxtx || $vue.ywxh == hddy.bgtx || $vue.ywxh == hddy.hbtx || $vue.ywxh == hddy.cftx
        },
    },
    {
        text: '审核',
        icon: 'mdi-clipboard-arrow-right',
        value: 'Approve',
        click: ($vue) => {
            $vue.goTo('Approve')
        },
        show: ($vue) => {
            return $vue.ywxh == hddy.bgsh || $vue.ywxh == hddy.cfsh || $vue.ywxh == hddy.hbsh || $vue.ywxh == hddy.xjsh || $vue.ywxh == hddy.zxsh
        },
    },
    {
        text: '反馈',
        icon: 'mdi-clipboard-check',
        value: 'Feedback',
        click: ($vue) => {
            $vue.goTo('Feedback')
        },
        show: true,
    },
]


let List = {
    title:'地籍区列表',
    showSearch: true,
    searchLabel: '输入层地籍区序号,精确查询',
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
                    color: 'primary',
                    click: (item) => {
                    },
                    icon: 'mdi-pencil',
                    text: '编辑',
                },
                {
                    color: 'primary',
                    click: (item) => {
                    },
                    icon: 'mdi-delete',
                    text: '删除',
                },
                {
                    color: 'primary',
                    click: (item) => {
                    },
                    icon: 'mdi-more',
                    text: '详细',
                }
            ]
        },
    ],
    tableQueryByPage: (pageNo, perPageNum, $vue) => {
        let params = {}
        if ($vue.search) {
            params.djqxh = $vue.search
        }
        return zy_querybycjr('djq', pageNo, perPageNum, params)
    },
    navButtons,
}


let Approve = {
    navButtons,
    tableHeaders: [
        {text: '业务编号', value: 'ywbh', align: 'center'},
        {text: '创建者', value: "cjrmc", align: 'center'},
        {text: '申请时间', value: "cjsj", align: 'center'},
        {text: '业务状态', value: "ztmc", align: 'center'},
        {text: '步骤名称', value: 'bzmc', align: 'center'},
        {text: '幢坐落', value: 'zl', align: 'center'},
        {
            text: '操作',
            value: 'actions',
            align: 'center',
            sortable: false,
            actions: [
                {
                    color: 'primary',
                    click: () => {
                    },
                    icon: 'mdi-pencil',
                    text: '回退',
                },
                {
                    color: 'primary',
                    click: () => {
                    },
                    icon: 'mdi-delete',
                    text: '提交',
                },
                {
                    color: 'primary',
                    click: () => {
                    },
                    icon: 'mdi-more',
                    text: '详细',
                }
            ]
        },
    ],
    tableQueryByPage: (pageNo, perPageNum, $vue) => {
        //todo
        let ywxh = $vue.ywxh
        let postData = {}
        postData.zt = 0
        return zyyw_querylist(ywxh, 'djq', pageNo, perPageNum, postData)
    },
}


let Feedback = {
    navButtons,
    tableHeaders: [
        {text: '业务编号', value: 'ywbh', align: 'center'},
        {text: '创建者', value: "cjrmc", align: 'center'},
        {text: '申请时间', value: "cjsj", align: 'center'},
        {text: '办结时间', value: "wcsj", align: 'center'},
        {text: '业务状态', value: "ztmc", align: 'center'},
        {text: '步骤名称', value: 'bzmc', align: 'center'},
        {text: '幢坐落', value: 'zl', align: 'center'},
        {
            text: '操作',
            value: 'actions',
            align: 'center',
            sortable: false,
            actions: [
                {
                    color: 'primary',
                    click: () => {
                    },
                    icon: 'mdi-pencil',
                    text: '回退',
                },
                {
                    color: 'primary',
                    click: () => {
                    },
                    icon: 'mdi-delete',
                    text: '提交',
                },
                {
                    color: 'primary',
                    click: () => {
                    },
                    icon: 'mdi-more',
                    text: '详细',
                }
            ]
        },
    ],
    tableQueryByPage: (pageNo, perPageNum, $vue) => {
        //todo
        let postData = {}
        let ywxh = $vue.ywdl//业务大类

        return zyyw_querylist(ywxh, 'djq', pageNo, perPageNum, postData)
    },
}

let component = () => import('../views/List')

export default {
    /*注册组件*/
    component: {
        List: component,
        Feedback: component,
        FillIn: component,
        Approve: component,
    },

    /*注册页面配置*/
    List,
    Feedback,
    Approve,
    FillIn: Approve,
    Merge: List,
    Split: List,
}
