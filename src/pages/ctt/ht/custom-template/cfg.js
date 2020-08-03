export const INPUT_CLICK_HANDLER_NAME = '__ht_template_input_click_handler__'
export const INPUT_TYPE_FREE_INPUT = 'freeInput'
export const INPUT_TYPE_FREE_INPUT_WITH_HISTORY = 'freeInputWithHistory'
export const INPUT_TYPE_USE_YC_ITEMS = 'useYcItems'
export const INPUT_TYPE_USE_YW_INFO = 'useYwInfo'
export const INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT = 'useInfoAndFreeInput'

//模版编辑时颜色
export const colorFreeInput = 'red'
export const colorFreeInputWithHistory = 'red'
export const colorUseYwInfo = 'blue'
export const colorUseYcItems = 'blue'
export const colorUseYwInfoAndFreeInput = 'red'
//合同填写时颜色
export const colorEditable = 'red'
export const colorNonEditable = 'blue'


export const defaultInputConfig = {
    //输入框 id
    id: '',
    value: '',
    inputType: INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
    //业务内容
    valueText: '', //输入框显示的文本
    valueKey: {
        key: '',
        finished: false,
    },  //从业务数据获取数据的key
    //预存内容
    valueItems: [], //可选的值域
}

export const ywInfoQueryConfig = [
    {
        name: '转让方',
        id: 'zrf',
        children: [
            {name: '全称', id: 'zrf#0#zrfqch'},
            {name: '证件类型', id: 'zrf#0#zrfzjlb'},
            {name: '证件号码', id: 'zrf#0#zrfzjhm'},
            {name: '联系地址', id: 'zrf#0#zrflxdz'},
            {name: '联系电话', id: 'zrf#0#zrflxdh'},
            {name: '邮政编码', id: 'zrf#0#yzbm'},
            {name: '资质证号', id: 'zrf#0#zrfzzzh'},
            {name: '法人代表', id: 'zrf#0#zrffrdb'},
            {name: '法人代表联系电话', id: 'zrf#0#zrffrdblxdh'},
            {name: '委托人', id: 'zrf#0#zrfwtr'},
            {name: '委托人联系电话', id: 'zrf#0#zrfwtrlxdh'},
            {
                name: '代理人-1',
                id: 'zrf-dlr',
                children: [
                    {name: '类别', id: 'zrf#0#zrfdlr#0#dlrlb'},
                    {name: '全称', id: 'zrf#0#zrfdlr#0#dlrqch'},
                    {name: '证件类别', id: 'zrf#0#zrfdlr#0#dlrzjlb'},
                    {name: '证件号码', id: 'zrf#0#zrfdlr#0#dlrzjhm'},
                    {name: '联系电话', id: 'zrf#0#zrfdlr#0#dlrlxdh'},
                    {name: '联系地址', id: 'zrf#0#zrfdlr#0#dlrlxdz'},
                    {name: '邮政编码', id: 'zrf#0#zrfdlr#0#dlryzbm'},
                ]
            },
            {
                name: '代理人-2',
                id: 'zrf-dlr-1',
                children: [
                    {name: '类别', id: 'zrf#0#zrfdlr#1#dlrlb'},
                    {name: '全称', id: 'zrf#0#zrfdlr#1#dlrqch'},
                    {name: '证件类别', id: 'zrf#0#zrfdlr#1#dlrzjlb'},
                    {name: '证件号码', id: 'zrf#0#zrfdlr#1#dlrzjhm'},
                    {name: '联系电话', id: 'zrf#0#zrfdlr#1#dlrlxdh'},
                    {name: '联系地址', id: 'zrf#0#zrfdlr#1#dlrlxdz'},
                    {name: '邮政编码', id: 'zrf#0#zrfdlr#1#dlryzbm'},
                ]
            },
        ]
    },
    {
        name: '其他转让方1',
        id: 'zrf-1',
        children: [
            {name: '全称', id: 'zrf#1#zrfqch'},
            {name: '证件类型', id: 'zrf#1#zrfzjlb'},
            {name: '证件号码', id: 'zrf#1#zrfzjhm'},
            {name: '联系地址', id: 'zrf#1#zrflxdz'},
            {name: '联系电话', id: 'zrf#1#zrflxdh'},
            {name: '邮政编码', id: 'zrf#1#yzbm'},
            {name: '资质证号', id: 'zrf#1#zrfzzzh'},
            {name: '法人代表', id: 'zrf#1#zrffrdb'},
            {name: '法人代表联系电话', id: 'zrf#1#zrffrdblxdh'},
            {name: '委托人', id: 'zrf#1#zrfwtr'},
            {name: '委托人联系电话', id: 'zrf#1#zrfwtrlxdh'},
            {
                name: '代理人-1',
                id: 'zrf-1-dlr',
                children: [
                    {name: '类别', id: 'zrf#1#zrfdlr#0#dlrlb'},
                    {name: '全称', id: 'zrf#1#zrfdlr#0#dlrqch'},
                    {name: '证件类别', id: 'zrf#1#zrfdlr#0#dlrzjlb'},
                    {name: '证件号码', id: 'zrf#1#zrfdlr#0#dlrzjhm'},
                    {name: '联系电话', id: 'zrf#1#zrfdlr#0#dlrlxdh'},
                    {name: '联系地址', id: 'zrf#1#zrfdlr#0#dlrlxdz'},
                    {name: '邮政编码', id: 'zrf#1#zrfdlr#0#dlryzbm'},
                ]
            },
            {
                name: '代理人-2',
                id: 'zrf-1-dlr-1',
                children: [
                    {name: '类别', id: 'zrf#1#zrfdlr#1#dlrlb'},
                    {name: '全称', id: 'zrf#1#zrfdlr#1#dlrqch'},
                    {name: '证件类别', id: 'zrf#1#zrfdlr#1#dlrzjlb'},
                    {name: '证件号码', id: 'zrf#1#zrfdlr#1#dlrzjhm'},
                    {name: '联系电话', id: 'zrf#1#zrfdlr#1#dlrlxdh'},
                    {name: '联系地址', id: 'zrf#1#zrfdlr#1#dlrlxdz'},
                    {name: '邮政编码', id: 'zrf#1#zrfdlr#1#dlryzbm'},
                ]
            },
        ]
    },
    {
        name: '其他转让方2',
        id: 'zrf-2',
        children: [
            {name: '全称', id: 'zrf#2#zrfqch'},
            {name: '证件类型', id: 'zrf#2#zrfzjlb'},
            {name: '证件号码', id: 'zrf#2#zrfzjhm'},
            {name: '联系地址', id: 'zrf#2#zrflxdz'},
            {name: '联系电话', id: 'zrf#2#zrflxdh'},
            {name: '邮政编码', id: 'zrf#2#yzbm'},
            {name: '资质证号', id: 'zrf#2#zrfzzzh'},
            {name: '法人代表', id: 'zrf#2#zrffrdb'},
            {name: '法人代表联系电话', id: 'zrf#2#zrffrdblxdh'},
            {name: '委托人', id: 'zrf#2#zrfwtr'},
            {name: '委托人联系电话', id: 'zrf#2#zrfwtrlxdh'},
            {
                name: '代理人-1',
                id: 'zrf-2-dlr',
                children: [
                    {name: '类别', id: 'zrf#2#zrfdlr#0#dlrlb'},
                    {name: '全称', id: 'zrf#2#zrfdlr#0#dlrqch'},
                    {name: '证件类别', id: 'zrf#2#zrfdlr#0#dlrzjlb'},
                    {name: '证件号码', id: 'zrf#2#zrfdlr#0#dlrzjhm'},
                    {name: '联系电话', id: 'zrf#2#zrfdlr#0#dlrlxdh'},
                    {name: '联系地址', id: 'zrf#2#zrfdlr#0#dlrlxdz'},
                    {name: '邮政编码', id: 'zrf#2#zrfdlr#0#dlryzbm'},
                ]
            },
            {
                name: '代理人-2',
                id: 'zrf-2-dlr-1',
                children: [
                    {name: '类别', id: 'zrf#2#zrfdlr#1#dlrlb'},
                    {name: '全称', id: 'zrf#2#zrfdlr#1#dlrqch'},
                    {name: '证件类别', id: 'zrf#2#zrfdlr#1#dlrzjlb'},
                    {name: '证件号码', id: 'zrf#2#zrfdlr#1#dlrzjhm'},
                    {name: '联系电话', id: 'zrf#2#zrfdlr#1#dlrlxdh'},
                    {name: '联系地址', id: 'zrf#2#zrfdlr#1#dlrlxdz'},
                    {name: '邮政编码', id: 'zrf#2#zrfdlr#1#dlryzbm'},
                ]
            },
        ]
    },
    {
        name: '受让方',
        id: 'srf',
        children: [
            {name: '全称', id: 'srf#0#srfqch'},
            {name: '证件类型', id: 'srf#0#srfzjlb'},
            {name: '证件号码', id: 'srf#0#srfzjhm'},
            {name: '联系地址', id: 'srf#0#srflxdz'},
            {name: '联系电话', id: 'srf#0#srflxdh'},
            {name: '邮政编码', id: 'srf#0#srfyzbm'},
            {name: '国籍户籍所在地', id: 'srf#0#gjhjszd'},
            {name: '共有方式', id: 'srf#0#srfgyfs'},
            {name: '共有份额', id: 'srf#0#srfqlfe'},
            {
                name: '代理人-1',
                id: 'srf-dlr',
                children: [
                    {name: '类别', id: 'srf#0#srfdlr#0#dlrlb'},
                    {name: '全称', id: 'srf#0#srfdlr#0#dlrqch'},
                    {name: '证件类别', id: 'srf#0#srfdlr#0#dlrzjlb'},
                    {name: '证件号码', id: 'srf#0#srfdlr#0#dlrzjhm'},
                    {name: '联系电话', id: 'srf#0#srfdlr#0#dlrlxdh'},
                    {name: '联系地址', id: 'srf#0#srfdlr#0#dlrlxdz'},
                    {name: '邮政编码', id: 'srf#0#srfdlr#0#dlryzbm'},
                ]
            },
            {
                name: '代理人-2',
                id: 'srf-dlr-1',
                children: [
                    {name: '类别', id: 'srf#0#srfdlr#1#dlrlb'},
                    {name: '全称', id: 'srf#0#srfdlr#1#dlrqch'},
                    {name: '证件类别', id: 'srf#0#srfdlr#1#dlrzjlb'},
                    {name: '证件号码', id: 'srf#0#srfdlr#1#dlrzjhm'},
                    {name: '联系电话', id: 'srf#0#srfdlr#1#dlrlxdh'},
                    {name: '联系地址', id: 'srf#0#srfdlr#1#dlrlxdz'},
                    {name: '邮政编码', id: 'srf#0#srfdlr#1#dlryzbm'},
                ]
            },
        ]

    },
    {
        name: '其他受让方-1',
        id: 'srf-1',
        children: [
            {name: '全称', id: 'srf#1#srfqch'},
            {name: '证件类型', id: 'srf#1#srfzjlb'},
            {name: '证件号码', id: 'srf#1#srfzjhm'},
            {name: '联系地址', id: 'srf#1#srflxdz'},
            {name: '联系电话', id: 'srf#1#srflxdh'},
            {name: '邮政编码', id: 'srf#1#srfyzbm'},
            {name: '国籍户籍所在地', id: 'srf#1#gjhjszd'},
            {name: '共有方式', id: 'srf#1#srfgyfs'},
            {name: '共有份额', id: 'srf#1#srfqlfe'},
            {
                name: '代理人-1',
                id: 'srf-1-dlr',
                children: [
                    {name: '类别', id: 'srf#1#srfdlr#0#dlrlb'},
                    {name: '全称', id: 'srf#1#srfdlr#0#dlrqch'},
                    {name: '证件类别', id: 'srf#1#srfdlr#0#dlrzjlb'},
                    {name: '证件号码', id: 'srf#1#srfdlr#0#dlrzjhm'},
                    {name: '联系电话', id: 'srf#1#srfdlr#0#dlrlxdh'},
                    {name: '联系地址', id: 'srf#1#srfdlr#0#dlrlxdz'},
                    {name: '邮政编码', id: 'srf#1#srfdlr#0#dlryzbm'},
                ]
            },
            {
                name: '代理人-2',
                id: 'srf-1-dlr-1',
                children: [
                    {name: '类别', id: 'srf#1#srfdlr#1#dlrlb'},
                    {name: '全称', id: 'srf#1#srfdlr#1#dlrqch'},
                    {name: '证件类别', id: 'srf#1#srfdlr#1#dlrzjlb'},
                    {name: '证件号码', id: 'srf#1#srfdlr#1#dlrzjhm'},
                    {name: '联系电话', id: 'srf#1#srfdlr#1#dlrlxdh'},
                    {name: '联系地址', id: 'srf#1#srfdlr#1#dlrlxdz'},
                    {name: '邮政编码', id: 'srf#1#srfdlr#1#dlryzbm'},
                ]
            },
        ]

    },
    {
        name: '其他受让方-2',
        id: 'srf-2',
        children: [
            {name: '全称', id: 'srf#2#srfqch'},
            {name: '证件类型', id: 'srf#2#srfzjlb'},
            {name: '证件号码', id: 'srf#2#srfzjhm'},
            {name: '联系地址', id: 'srf#2#srflxdz'},
            {name: '联系电话', id: 'srf#2#srflxdh'},
            {name: '邮政编码', id: 'srf#2#srfyzbm'},
            {name: '国籍户籍所在地', id: 'srf#2#gjhjszd'},
            {name: '共有方式', id: 'srf#2#srfgyfs'},
            {name: '共有份额', id: 'srf#2#srfqlfe'},
            {
                name: '代理人-1',
                id: 'srf-2-dlr',
                children: [
                    {name: '类别', id: 'srf#2#srfdlr#0#dlrlb'},
                    {name: '全称', id: 'srf#2#srfdlr#0#dlrqch'},
                    {name: '证件类别', id: 'srf#2#srfdlr#0#dlrzjlb'},
                    {name: '证件号码', id: 'srf#2#srfdlr#0#dlrzjhm'},
                    {name: '联系电话', id: 'srf#2#srfdlr#0#dlrlxdh'},
                    {name: '联系地址', id: 'srf#2#srfdlr#0#dlrlxdz'},
                    {name: '邮政编码', id: 'srf#2#srfdlr#0#dlryzbm'},
                ]
            },
            {
                name: '代理人-2',
                id: 'srf-2-dlr-1',
                children: [
                    {name: '类别', id: 'srf#2#srfdlr#1#dlrlb'},
                    {name: '全称', id: 'srf#2#srfdlr#1#dlrqch'},
                    {name: '证件类别', id: 'srf#2#srfdlr#1#dlrzjlb'},
                    {name: '证件号码', id: 'srf#2#srfdlr#1#dlrzjhm'},
                    {name: '联系电话', id: 'srf#2#srfdlr#1#dlrlxdh'},
                    {name: '联系地址', id: 'srf#2#srfdlr#1#dlrlxdz'},
                    {name: '邮政编码', id: 'srf#2#srfdlr#1#dlryzbm'},
                ]
            },
        ]

    },
    {
        name: '经济机构',
        id: 'jjjg',
        children: [
            {name: '全称', id: 'jjjg#jjjgqch'},
            {name: '证件类别', id: 'jjjg#jjjgzjlb'},
            {name: '证件号码', id: 'jjjg#jjjgzjhm'},
            {name: '联系电话', id: 'jjjg#jjjglxdh'},
            {name: '联系地址', id: 'jjjg#jjjglxdz'},
            {name: '邮政编码', id: 'jjjg#jjjgyzbm'},
            {name: '法人代表', id: 'jjjg#jjjgfrdb'},
            {name: '法人联系电话', id: 'jjjg#jjjgfrdblxdh'},
            {name: '备案证明号', id: 'jjjg#jjjgbazmh'},
        ]
    },
    {
        name: '户信息',
        id: 'h',
        children: [
            {name: '坐落', id: 'h#zl'},
            {name: '建筑结构', id: 'h#jzjg'},
            {name: '规划用途', id: 'h#ghyt'},
            {name: '房屋类型', id: 'h#fwlx'},
            {name: '建筑面积', id: 'h#jzmj'},
            {name: '套内面积', id: 'h#tnmj'},
            {name: '分摊面积', id: 'h#ftmj'},
            {name: '总层数', id: 'h#zcs'},
            {name: '起始层', id: 'h#qsc'},
            {name: '地下层数', id: 'h#dxcs'},
            {name: '地上层数', id: 'h#dscs'},
            {name: '测绘结构', id: 'h#chjg'},
            {name: '层高', id: 'h#cg'},
            {name: '阳台数量', id: 'h#ytsl'},
            {name: '封闭阳台数量', id: 'h#fbytsl'},
            {name: '开放阳台数量', id: 'h#kfytsl'},
        ]
    }
]
