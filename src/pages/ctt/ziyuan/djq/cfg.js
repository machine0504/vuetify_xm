
export default {
    component: {
        List: () => import('./List'),
        Feedback: () => import('./List'),
        Approve: () => import('./List'),
        Merge: () => import('./List'),
        Split: () => import('./List'),
    },
    //资源名称小写
    name: 'djq',

    List: {
        searchCol: 'djqxh',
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
                        click: () => {
                        },
                        icon: 'mdi-pencil',
                        text: '编辑',
                    },
                    {
                        color: 'primary',
                        click: () => {
                        },
                        icon: 'mdi-delete',
                        text: '删除',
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
        navButtons:[
            {
                text:'层列表',
                icon:'mdi-locker-multiple',
                show:true,
            },
            {
                text:'填写',
                icon:'mdi-clipboard-arrow-right',
                click:(page) => {
                   page.$emit('update:component','Feedback')
                },
                show:(page) => {
                    return page.ywxh==7973 || page.ywxh==7983 || page.ywxh==7993 || page.ywxh==8003 || page.ywxh==8013
                },
            },
            {
                text:'审核',
                icon:'mdi-clipboard-arrow-right',
                click: (page) => {
                    page.$emit('update:component','Approve')
                },
                show:(page) => {
                    return  page.ywxh==7978 || page.ywxh==7988 || page.ywxh==7998 || page.ywxh==8008 || page.ywxh==8018
                },
            },
            {
                text:'反馈',
                icon:'mdi-clipboard-check',
                click: (page) => {
                    page.$emit('update:component','Feedback')
                },
                show:true,
            },
        ]
    },
    Feedback: this.List,
    Approve: this.List,
    Merge: this.List,
    Split: this.List,

}
