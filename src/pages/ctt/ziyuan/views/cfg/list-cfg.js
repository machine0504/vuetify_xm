import {zy_querybycjrdwmc, zyyw_querylistBydwmc, zyBusinessDelete} from '@/apis/ctt-yw/zy'

let navButtons = [
    {
        text($vue) {
            return $vue.zyName + '列表'
        },
        icon: 'mdi-locker-multiple',
        show: true,
        value: 'List',
        click($vue) {
            $vue.$parent.goTo('List', false)
        },
    },
    {
        text: '填写',
        icon: 'mdi-clipboard-arrow-right',
        value: 'FillIn',
        click($vue) {
            $vue.$parent.goTo('FillIn')
        },
        show($vue) {
            return $vue.ywxh == $vue.hddy.xjtx || $vue.ywxh == $vue.hddy.zxtx || $vue.ywxh == $vue.hddy.bgtx || $vue.ywxh == $vue.hddy.hbtx || $vue.ywxh == $vue.hddy.cftx
        },
    },
    {
        text: '审核',
        icon: 'mdi-clipboard-arrow-right',
        value: 'Approve',
        click($vue) {
            $vue.$parent.goTo('Approve')
        },
        show($vue) {
            return $vue.ywxh == $vue.hddy.bgsh || $vue.ywxh == $vue.hddy.cfsh || $vue.ywxh == $vue.hddy.hbsh || $vue.ywxh == $vue.hddy.xjsh || $vue.ywxh == $vue.hddy.zxsh
        },
    },
    {
        text: '反馈',
        icon: 'mdi-clipboard-check',
        value: 'Feedback',
        click($vue) {
            $vue.$parent.goTo('Feedback')
        },
        show: true,
    },
]

let title = ($vue) => {
    let ywxh = $vue.ywxh
    let name = $vue.cfg.name
    if (ywxh == $vue.hddy.xjtx) {
        return name + '新建申请'
    }
    if (ywxh == $vue.hddy.xjsh) {
        return name + '新建审核'
    }
    if (ywxh == $vue.hddy.bgtx) {
        return name + '变更申请'
    }
    if (ywxh == $vue.hddy.bgsh) {
        return name + '变更审核'
    }
    if (ywxh == $vue.hddy.zxtx) {
        return name + '注销申请'
    }
    if (ywxh == $vue.hddy.zxsh) {
        return name + '注销审核'
    }
    if (ywxh == $vue.hddy.hbtx) {
        return name + '合并申请'
    }
    if (ywxh == $vue.hddy.hbsh) {
        return name + '合并审核'
    }
    if (ywxh == $vue.hddy.cftx) {
        return name + '拆分申请'
    }
    if (ywxh == $vue.hddy.cfsh) {
        return name + '拆分审核'
    }
    return name
}
let List = {
    title,
    showSearch: true,
    showHbBtn($vue) {
        return $vue.ywxh == $vue.hddy.hbtx
    },
    hbBtnClick($vue) {
        if (!$vue.selectedItems.length || $vue.selectedItems.length < 2) {
            $vue.$message.error(`待合并${$vue.zyName}不能少于2个,请确认!`)
            return false
        } else if ($vue.selectedItems.length >= 5) {
            $vue.$message.error(`目前待合并${$vue.zyName}最多为5个,请确认!`);
            return false
        } else {
            console.log('打印下合并数据', $vue.selectedItems)
            // $vue.$store.commit('CTTYw/zy/clearOrigins')
            // $vue.$store.commit('CTTYw/zy/setOrigins',$vue.selectedItems)
            let bussInfo = {
                old: $vue.selectedItems,
                new: [{...$vue.selectedItems[0]}]
            }
            let params = {}
            for (let key in $vue.cfg.pageData) {
                if ($vue.params[key]) {
                    params[key] = $vue.params[key]
                }
            }
            params.ywbh = null
            params.bussInfo = bussInfo
            $vue.$parent.goTo('merge', true, params)
        }
    },
    tableHeaders: [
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
                    color: 'green lighten-4',
                    click($vue, item) {
                        let params = {}
                        for (let key in $vue.cfg.pageData) {
                            if ($vue.params[key]) {
                                params[key] = $vue.params[key]
                            }
                        }
                        // console.log('params', params)
                        params.ywbh = null
                        params.bussInfoItems = [item]
                        $vue.$parent.goTo('detail', true, params)
                    },
                },
                {
                    text: '变更',
                    color: 'blue lighten-4',
                    show($vue, item) {
                        return $vue.ywxh == $vue.hddy.bgtx
                    },
                    click($vue, item) {
                        let bussInfo = {
                            old: [item],
                            new: [{...item}]
                        }
                        let params = {}
                        for (let key in $vue.cfg.pageData) {
                            if ($vue.params[key]) {
                                params[key] = $vue.params[key]
                            }
                        }
                        params.ywbh = null
                        params.bussInfo = bussInfo
                        $vue.$parent.goTo('change', true, params)
                    },
                },
                {
                    text: '拆分',
                    color: 'blue lighten-4',
                    show($vue, item) {
                        return $vue.ywxh == $vue.hddy.cftx
                    },
                    click($vue, item) {
                        let bussInfo = {
                            old: [item],
                            new: [{...item}, {...item}]
                        }
                        let params = {}
                        for (let key in $vue.cfg.pageData) {
                            if ($vue.params[key]) {
                                params[key] = $vue.params[key]
                            }
                        }
                        params.ywbh = null
                        params.bussInfo = bussInfo
                        $vue.$parent.goTo('split', true, params)
                    },
                },
                {
                    text: '注销',
                    color: 'blue lighten-4',
                    show($vue, item) {
                        return $vue.ywxh == $vue.hddy.zxtx
                    },
                    click($vue, item) {
                        let params = {}
                        for (let key in $vue.cfg.pageData) {
                            if ($vue.params[key]) {
                                params[key] = $vue.params[key]
                            }
                        }
                        params.ywbh = null
                        params.bussInfoItems = [item]
                        $vue.$parent.goTo('cancel', true, params)
                    },
                },
            ]
        },
    ],
    tableShowSelect($vue) {
        return $vue.ywxh == $vue.hddy.hbtx
    },
    tableQueryByPage(pageNo, perPageNum, $vue) {
        let params = {}
        if ($vue.search) {
            params[$vue.cfg.searchColumn] = $vue.search
        }
        return zy_querybycjrdwmc($vue.zy, pageNo, perPageNum, params)
    },
    showXjBtn($vue) {
        return $vue.ywxh == $vue.hddy.xjtx
    },
    xjBtnClick($vue) {
        $vue.$parent.goTo('create', true)
    },
    navButtons,
}


let Approve = {
    title,
    navButtons,
    tableQueryByPage: (pageNo, perPageNum, $vue) => {
        let ywxh = $vue.ywxh
        let postData = {}
        postData.zt = 0
        return zyyw_querylistBydwmc(ywxh, $vue.zy, pageNo, perPageNum, postData)
    },
    tableHeaders: [
        {
            text: '操作',
            value: 'actions',
            align: 'center',
            sortable: false,
            actions: [
                {
                    text: '回退',
                    color: 'red lighten-4',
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
                    color: 'blue lighten-4',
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
                    color: 'blue lighten-4',
                    show: true,
                    click($vue, item) {
                        if ($vue.ywxh == $vue.hddy.cfsh) {
                            $vue.$parent.goTo('ywSplit', true, {ywbh: item.ywbh}, 'approve')
                        } else if ($vue.ywxh == $vue.hddy.hbsh) {
                            $vue.$parent.goTo('ywMerge', true, {ywbh: item.ywbh,}, 'approve')
                        } else if ($vue.ywxh == $vue.hddy.bgsh) {
                            $vue.$parent.goTo('ywChange', true, {ywbh: item.ywbh,}, 'approve')
                        } else {
                            $vue.$parent.goTo('ywDetail', true, {ywbh: item.ywbh}, 'approve')
                        }
                    },
                }
            ]
        },
    ],
    showXjBtn($vue) {
        return $vue.ywxh == $vue.hddy.xjtx
    },
}


let FillIn = {
    ...Approve,
    tableHeaders: [
        {
            text: '操作',
            value: 'actions',
            align: 'center',
            sortable: false,
            actions: [
                {
                    text: '删除',
                    color: 'red lighten-4',
                    show($vue, item) {
                        return true
                    },
                    click($vue, item) {
                        $vue.$confirm("确认删除?", [
                            {
                                text: "取消",
                                onPress: () => {
                                    console.log("取消");
                                }
                            },
                            {
                                text: "确认",
                                onPress: () => {
                                    //调用删除接口
                                    zyBusinessDelete($vue.zy, item.ywbh).then(resp => {
                                        $vue.$message.success($vue.$CT.OPER_SUCCESS)
                                        $vue.resetTable = true
                                    }).catch((error) => {
                                        $vue.$message.error(error)
                                    });
                                }
                            }
                        ]);
                    },
                },
                {
                    text: '提交',
                    color: 'blue lighten-4',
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
                    color: 'blue lighten-4',
                    show: true,
                    click($vue, item) {
                        if ($vue.ywxh == $vue.hddy.cftx) {
                            $vue.$parent.goTo('ywSplitEdit', true, {ywbh: item.ywbh}, 'fillIn')
                        } else if ($vue.ywxh == $vue.hddy.hbtx) {
                            $vue.$parent.goTo('ywMergeEdit', true, {ywbh: item.ywbh}, 'fillIn')
                        } else if ($vue.ywxh == $vue.hddy.bgtx) {
                            $vue.$parent.goTo('ywChangeEdit', true, {ywbh: item.ywbh}, 'fillIn')
                        } else if ($vue.ywxh == $vue.hddy.zxtx) {
                            $vue.$parent.goTo('ywDetail', true, {ywbh: item.ywbh}, 'fillIn')
                        } else {
                            $vue.$parent.goTo('ywDetailEdit', true, {ywbh: item.ywbh}, 'fillIn')

                        }
                    },
                }
            ]
        },
    ],
}

let Feedback = {
    title,
    navButtons,
    tableQueryByPage: (pageNo, perPageNum, $vue) => {
        let postData = {}
        let ywxh = $vue.ywdl//业务大类
        return zyyw_querylistBydwmc(ywxh, $vue.zy, pageNo, perPageNum, postData)
    },
    tableHeaders: [
        {
            text: '操作',
            value: 'actions',
            align: 'center',
            sortable: false,
            actions: [
                {
                    text: '详细',
                    color: 'blue lighten-4',
                    show: true,
                    click($vue, item) {
                        if ($vue.ywxh == $vue.hddy.cftx || $vue.ywxh == $vue.hddy.cfsh) {
                            $vue.$parent.goTo('ywSplit', true, {ywbh: item.ywbh}, 'feedback')
                        } else if ($vue.ywxh == $vue.hddy.hbtx || $vue.ywxh == $vue.hddy.hbsh) {
                            $vue.$parent.goTo('ywMerge', true, {ywbh: item.ywbh}, 'feedback')
                        } else if ($vue.ywxh == $vue.hddy.bgtx || $vue.ywxh == $vue.hddy.bgsh) {
                            $vue.$parent.goTo('ywChange', true, {ywbh: item.ywbh}, 'feedback')
                        } else {
                            $vue.$parent.goTo('ywDetail', true, {ywbh: item.ywbh}, 'feedback')
                        }
                    },
                }
            ]
        },
    ],
    showXjBtn($vue) {
        return $vue.ywxh == $vue.hddy.xjtx
    },
}

export default {
    /*注册页面配置*/
    List,
    Feedback,
    Approve,
    FillIn,

}
