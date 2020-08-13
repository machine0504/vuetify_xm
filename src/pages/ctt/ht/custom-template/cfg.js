import printCss from '@/pages/ctt/ht/custom-template/AdminTemplateEditOnePage/printCss'

export const INPUT_CLICK_HANDLER_NAME = '__ht_template_input_click_handler__'
export const INPUT_TYPE_FREE_INPUT = 'freeInput'
export const INPUT_TYPE_FREE_INPUT_WITH_HISTORY = 'freeInputWithHistory'
export const INPUT_TYPE_USE_YC_ITEMS = 'useYcItems'
export const INPUT_TYPE_USE_YC_ITEMSAndFreeInput = 'useYcItemsAndFreeInput'
export const INPUT_TYPE_USE_YW_INFO = 'useYwInfo'
export const INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT = 'useYwInfoAndFreeInput'
export const INPUT_TYPE_MONEY_NUMBER_UPPERCASE = 'moneyNumberUppercase'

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
    },
    {
        name:'合同号',
        id: 'htbh'
    },
    {
        name:'业务编号',
        id: 'ywbh'
    }
]

let toolbarFun = {
    formatBlockBthClick(value) {
        document.execCommand('formatBlock', false, value)
    },
    boldBtnClick() {
        document.execCommand('bold', false, null)
    },
    italicBtnClick() {
        document.execCommand('italic', false, null)
    },
    underlineBtnClick() {
        document.execCommand('underline', false, null)
    },
    strikeThroughBtnClick() {
        document.execCommand('strikeThrough', false, null)
    },
    subscriptBtnClick() {
        document.execCommand('subscript', false, null)
        if (document.queryCommandState('subscript')) {
            document.execCommand('fontSize', false, 1)
        } else {
            document.execCommand('removeFormat', false, null)
        }
    },
    superscriptBtnClick() {
        document.execCommand('superscript', false, null)
        if (document.queryCommandState('superscript')) {
            document.execCommand('fontSize', false, 1)
        } else {
            document.execCommand('removeFormat', false, null)
        }
    },
    removeFormatBtnClick() {
        document.execCommand('removeFormat', false, null)
        document.execCommand('formatBlock', false, '<div>')
    },
    justifyCenterBtnClick() {
        document.execCommand('justifyCenter', false, null)
    },
    justifyLeftBtnClick() {
        document.execCommand('justifyLeft', false, null)
    },
    justifyRightBtnClick() {
        document.execCommand('justifyRight', false, null)
    },
    justifyFullBtnClick() {
        document.execCommand('justifyFull', false, null)
    },
}

let toolbarOptions = {
    h1: {
        tip: '标题1',
        icon: 'mdi-format-header-1',
        click() {
            toolbarFun.formatBlockBthClick('<h1>')
        }
    },
    h2: {
        tip: '标题2',
        icon: 'mdi-format-header-2',
        click() {
            toolbarFun.formatBlockBthClick('<h2>')
        }
    },
    h3: {
        tip: '标题3',
        icon: 'mdi-format-header-3',
        click() {
            toolbarFun.formatBlockBthClick('<h3>')
        }
    },
    h4: {
        tip: '标题4',
        icon: 'mdi-format-header-4',
        click() {
            toolbarFun.formatBlockBthClick('<h4>')
        }
    },
    h5: {
        tip: '标题5',
        icon: 'mdi-format-header-5',
        click() {
            toolbarFun.formatBlockBthClick('<h5>')
        }
    },
    h6: {
        tip: '标题6',
        icon: 'mdi-format-header-6',
        click() {
            toolbarFun.formatBlockBthClick('<h6>')
        }
    },
    p: {
        tip: '段落',
        icon: 'mdi-format-paragraph',
        click() {
            toolbarFun.formatBlockBthClick('<p>')
        }
    },
    text: {
        tip: '段落',
        icon: 'mdi-format-text ',
        click() {
            toolbarFun.formatBlockBthClick('<h7>')
        }
    },
    bold: {
        tip: '加粗',
        icon: 'mdi-format-bold',
        click() {
            toolbarFun.boldBtnClick()
        }
    },
    italic: {
        tip: '斜体',
        icon: 'mdi-format-italic',
        click() {
            toolbarFun.italicBtnClick()
        }
    },
    strikeThrough: {
        tip: '中划线',
        icon: 'mdi-format-strikethrough',
        click() {
            toolbarFun.strikeThroughBtnClick()
        }
    },
    underline: {
        tip: '下划线',
        icon: 'mdi-format-underline',
        click() {
            toolbarFun.underlineBtnClick()
        }
    },
    subscript: {
        tip: '下角标',
        icon: 'mdi-format-subscript',
        click() {
            toolbarFun.subscriptBtnClick()
        }
    },
    superscript: {
        tip: '上角标',
        icon: 'mdi-format-superscript',
        click() {
            toolbarFun.superscriptBtnClick()
        }
    },
    clear: {
        tip: '清除格式',
        icon: 'mdi-format-clear',
        click() {
            toolbarFun.removeFormatBtnClick()
        }
    },
    alignLeft: {
        tip: '左对齐',
        icon: 'mdi-format-align-left',
        click() {
            toolbarFun.justifyLeftBtnClick()
        }
    },
    alignRight: {
        tip: '右对齐',
        icon: 'mdi-format-align-right',
        click() {
            toolbarFun.justifyRightBtnClick()
        }
    },
    alignCenter: {
        tip: '居中对齐',
        icon: 'mdi-format-align-center',
        click() {
            toolbarFun.justifyCenterBtnClick()
        }
    },
    alignJustify: {
        tip: '平铺',
        icon: 'mdi-format-align-justify',
        click() {
            toolbarFun.justifyFullBtnClick()
        }
    },
    filedInput: {
        tip: '文本域',
        icon: 'mdi-form-textbox',
        click($vue) {
            $vue.insertInputInParagraph()
        }
    },
    pageBreak: {
        tip: '分页',
        icon: 'mdi-format-page-break',
        click($vue) {
            $vue.insertPageBreakInParagraph()
        }
    },
}

export const toolbarHandler = toolbarOptions

export const smallToolbar = [
    "divider",
    {
        btn: toolbarOptions.h1,
        child: [
            toolbarOptions.h1,
            toolbarOptions.h2,
            toolbarOptions.h3,
            toolbarOptions.h4,
            toolbarOptions.h5,
            toolbarOptions.h6,
            toolbarOptions.p,
        ]
    },
    "divider",
    {
        btn: toolbarOptions.bold,
        child: [
            toolbarOptions.clear,
        ]
    },
    "divider",
    {
        btn: toolbarOptions.alignCenter,
        child: [
            toolbarOptions.alignLeft,
            toolbarOptions.alignRight,
            toolbarOptions.alignCenter,
            toolbarOptions.alignJustify,
        ]
    },
    "divider",
    toolbarOptions.filedInput,
    toolbarOptions.pageBreak,
    "divider",
]

export const middleToolbar = [
    "divider",
    {
        btn: toolbarOptions.h1,
        child: [
            toolbarOptions.h1,
            toolbarOptions.h2,
            toolbarOptions.h3,
            toolbarOptions.h4,
            toolbarOptions.h5,
            toolbarOptions.h6,
            toolbarOptions.p,
        ]
    },
    "divider",
    toolbarOptions.p,
    "divider",
    toolbarOptions.bold,
    toolbarOptions.clear,
    "divider",
    {
        btn: toolbarOptions.alignCenter,
        child: [
            toolbarOptions.alignLeft,
            toolbarOptions.alignRight,
            toolbarOptions.alignCenter,
            toolbarOptions.alignJustify,
        ]
    },
    "divider",
    toolbarOptions.filedInput,
    toolbarOptions.pageBreak,
    "divider",
]

export const fullToolbar = [
    "divider",
    toolbarOptions.h1,
    toolbarOptions.h2,
    toolbarOptions.h3,
    toolbarOptions.h4,
    toolbarOptions.h5,
    toolbarOptions.h6,
    toolbarOptions.p,
    "divider",
    toolbarOptions.bold,
    toolbarOptions.clear,
    "divider",
    toolbarOptions.alignLeft,
    toolbarOptions.alignRight,
    toolbarOptions.alignCenter,
    toolbarOptions.alignJustify,
    "divider",
    toolbarOptions.filedInput,
    toolbarOptions.pageBreak,
    "divider",
]


export const getA4Px = () => {

    let pageDpi = null

    function mm2px(mm) {
        let dpi = pageDpi || getDPI();
        let pixel = parseFloat(mm) / 25.4 * dpi[0]; //只计算x轴的dPI
        return (parseInt(pixel))
    }

    function getDPI() {
        let arrDPI = [];
        if (window.screen.deviceXDPI != undefined) {//ie 9
            arrDPI[0] = window.screen.deviceXDPI;
            arrDPI[1] = window.screen.deviceYDPI;
        } else {//chrome firefox
            let tmpNode = document.createElement("DIV");
            tmpNode.style.cssText = "width:1in;height:1in;position:absolute;left:0px;top:0px;z-index:99;visibility:hidden";
            document.body.appendChild(tmpNode);
            arrDPI[0] = parseInt(tmpNode.offsetWidth);
            arrDPI[1] = parseInt(tmpNode.offsetHeight);
            tmpNode.parentNode.removeChild(tmpNode);

        }
        pageDpi = arrDPI
        return arrDPI;
    }

    return {width: mm2px(210), height: mm2px(297)}
}

export const digitUppercase = (n) => {
    if (!n) {
        return ''
    }
    let fraction = ['角', '分'];
    let digit = [
        '零', '壹', '贰', '叁', '肆',
        '伍', '陆', '柒', '捌', '玖'
    ];
    let unit = [
        ['元', '万', '亿'],
        ['', '拾', '佰', '仟']
    ];
    let head = n < 0 ? '欠' : '';
    n = Math.abs(n);
    let s = '';
    let i = 0;
    for (; i < fraction.length; i++) {
        s += (digit[Math.floor(n * 10 * Math.pow(10, i)) % 10] + fraction[i]).replace(/零./, '');
    }
    s = s || '整';
    n = Math.floor(n);
    for (i = 0; i < unit[0].length && n > 0; i++) {
        var p = '';
        for (var j = 0; j < unit[1].length && n > 0; j++) {
            p = digit[n % 10] + unit[1][j] + p;
            n = Math.floor(n / 10);
        }
        s = p.replace(/(零.)*零$/, '').replace(/^$/, '零') + unit[0][i] + s;
    }
    return head + s.replace(/(零.)*零元/, '元')
        .replace(/(零.)+/g, '零')
        .replace(/^整$/, '零元整');
}


function fake_click(obj) {
    let ev = document.createEvent("MouseEvents");
    ev.initMouseEvent(
        "click", true, false, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null
    );
    obj.dispatchEvent(ev);
}

function download(name, data) {
    console.log(name, data)
    let urlObject = window.URL || window.webkitURL || window;

    let downloadData = new Blob([data]);

    let save_link = document.createElementNS("http://www.w3.org/1999/xhtml", "a")
    save_link.href = urlObject.createObjectURL(downloadData);
    save_link.download = name;
    fake_click(save_link);
}

//调用方法
export const InnerHtmlSave = download


export const readFileContent = (file) => {
    return new Promise((resolve,reject) => {
        console.log(file)
        let name = file.name;//读取选中文件的文件名
        let size = file.size;//读取选中文件的大小
        console.log("文件名:" + name + "大小:" + size);

        let reader = new FileReader();//这是核心,读取操作就是由它完成.
        // reader.readAsText(file);//读取文件的内容,也可以读取文件的URL
        reader.readAsDataURL(file)

        reader.onload = function () {
            //当读取完成后回调这个函数,然后此时文件的内容存储到了result中,直接操作即可
            // console.log(this.result);
            resolve({name,size,data:this.result})
        }
        reader.onerror = function (err){
            reject(err)
        }
    })

}

export const pagePrint = (printCss,printHtml) => {
    const newWin = window.open('', 'newWindow');
    let html = `<html><head><meta charset="utf-8"><title>合同</title><style>${printCss}</style></head><body>${printHtml}</body></html>`
    console.log(html)
    newWin.document.write(html);
    newWin.print();
    newWin.close(); // 打印完成后关闭
}


