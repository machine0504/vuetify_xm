export const INPUT_CLICK_HANDLER_NAME = '__ht_template_input_click_handler__'
export const CHECKBOX_CLICK_HANDLER_NAME = '__ht_template_checkbox_click_handler'
export const SWITCH_CLICK_HANDLER_NAME = '__ht_template_switch_click_handler'
export const PICTURE_CLICK_HANDLER_NAME='__ht_template_picture_click_handler__'
export const PICTURE_CHANGE_HANDLER_NAME='__ht_template_picture_change_handler__'
export const PICTURE_DELETE_HANDLER_NAME='__ht_template_picture_delete_handler__'
export const INPUT_TYPE_FREE_INPUT = 'freeInput'
export const INPUT_TYPE_FREE_INPUT_WITH_HISTORY = 'freeInputWithHistory'
export const INPUT_TYPE_USE_YW_INFO = 'useYwInfo'
export const INPUT_TYPE_CHECKBOX = 'checkbox'
export const INPUT_TYPE_SWITCH = 'switch'

export const WD_KEY_LB_CONTENT = '文本'
export const WD_KEY_LB_INPUT = '输入项'
export const WD_KEY_LB_CHECKBOX = '复选框'
export const WD_KEY_LB_SWITCH = '是/否'

export const WD_VALUE_LB = '文本'
export const WD_VALUE_LB_CHECKBOX = '布尔值'
export const WD_VALUE_LB_SWITCH = '布尔值'
export const WD_KEY_MC_CONTENT = 'ht-content'
export const WD_KEY_BM_CONTENT = 'ht-content'

export const WD_VALUE_LY_CONTENT = '固定文本'
export const WD_VALUE_LY_FREE_INPUT = '自由输入'
export const WD_VALUE_LY_FREE_INPUT_WIDTH_HISTORY = '历史信息'
export const WD_VALUE_LY_YWINFO = '申请项'
export const WD_VALUE_LY_CHECKBOX = '复选框'
export const WD_VALUE_LY_SWITCH = '是/否'


// //模版编辑时颜色
// export const colorCheckbox = 'red'
// export const colorFreeInput = 'red'
// export const colorFreeInputWithHistory = 'red'
// export const colorUseYwInfo = 'blue'
// //合同填写时颜色
// export const colorEditable = 'red'
// export const colorNonEditable = 'blue'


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
}

export const defaultCheckboxConfig = {
    //输入框 id
    id: '',
    value: false,
}

export const defaultSwitchConfig = {
    //输入框 id
    id: '',
    value: false,
}

export const defaultContentWdKeyValue = {
    xh: undefined,
    keylb: WD_KEY_LB_CONTENT,
    keymc: WD_KEY_MC_CONTENT,
    keybm: WD_KEY_BM_CONTENT,
    valuelb: WD_VALUE_LB,
    valuely: WD_VALUE_LY_CONTENT,
    value: '',

}

export const inputConfig2KeyValue = (cfg) => {
    let valuely
    switch (cfg.inputType) {
        case INPUT_TYPE_FREE_INPUT :
            valuely = WD_VALUE_LY_FREE_INPUT;
            break;
        case INPUT_TYPE_USE_YW_INFO :
            valuely = WD_VALUE_LY_YWINFO;
            break;
        default:
            valuely = WD_VALUE_LY_FREE_INPUT_WIDTH_HISTORY;
    }

    let value = cfg.value || ''
    let keymc = cfg.id
    if (cfg.inputType === INPUT_TYPE_USE_YW_INFO && cfg.valueKey) {
        value = cfg.valueKey.key
        keymc = cfg.valueKey.key
    }


    return {
        xh: cfg.xh,
        keylb: WD_KEY_LB_INPUT,
        keymc,
        keybm: cfg.id,
        valuelb: WD_VALUE_LB,
        valuely,
        value,
    }
}

export const checkboxConfig2KeyValue = (cfg) => {
    return {
        xh: cfg.xh,
        keylb: WD_KEY_LB_CHECKBOX,
        keymc: cfg.id,
        keybm: cfg.id,
        valuelb: WD_VALUE_LB_CHECKBOX,
        valuely: WD_VALUE_LY_CHECKBOX,
        value: cfg.value,
    }
}
export const switchConfig2KeyValue = (cfg) => {
    return {
        xh: cfg.xh,
        keylb: WD_KEY_LB_SWITCH,
        keymc: cfg.id,
        keybm: cfg.id,
        valuelb: WD_VALUE_LB_SWITCH,
        valuely: WD_VALUE_LY_SWITCH,
        value: cfg.value,
    }
}

export const keyValue2InputConfig = (kv) => {
    let inputType, valueKey, valueFinished
    switch (kv.valuely) {
        case WD_VALUE_LY_FREE_INPUT:
            inputType = INPUT_TYPE_FREE_INPUT;
            break;
        case WD_VALUE_LY_YWINFO:
            inputType = INPUT_TYPE_USE_YW_INFO
            valueKey = kv.value
            valueFinished = true;
            break;
        default:
            inputType = INPUT_TYPE_FREE_INPUT_WITH_HISTORY;
    }

    return {
        xh: kv.xh,
        id: kv.keybm,
        value: kv.value,
        inputType,
        valueText: '',
        valueKey: {
            key: valueKey || '',
            finished: !!valueFinished
        },  //从业务数据获取数据的key
    }
}


export const keyValue2CheckboxConfig = (kv) => {
    return {
        xh: kv.xh,
        id: kv.keybm,
        value: kv.value,
    }
}

export const keyValue2SwitchConfig = (kv) => {
    return {
        xh: kv.xh,
        id: kv.keybm,
        value: kv.value,
    }
}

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
        document.execCommand('formatBlock', false, 'p')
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
    undoBtnClick() {
        document.execCommand('undo', false, null)
    },
    redoBtnClick() {
        document.execCommand('redo', false, null)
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
    undo: {
        tip: '撤销',
        icon: 'mdi-undo-variant',
        click() {
            toolbarFun.undoBtnClick()
        }
    },
    redo: {
        tip: '重做',
        icon: 'mdi-redo-variant',
        click() {
            toolbarFun.redoBtnClick()
        }
    }
}

export const toolbarHandler = toolbarOptions

export const pagePrint = (printCss, printHtml) => {
    const newWin = window.open('', 'newWindow');
    let html = `<html><head><meta charset="utf-8"><title>文档</title><style>${printCss}</style></head><body>${printHtml}</body></html>`
    console.log(html)
    newWin.document.write(html);
    setTimeout(() => {
        newWin.print();
        newWin.close(); // 打印完成后关闭
    },250)
}


export const fontFamilyItems = [
    {text: '宋体', value: 'SimSun'},
    {text: '仿宋', value: 'FangSong'},
    {text: '黑体', value: 'SimHei'},
    {text: '楷体', value: 'KaiTi'},
    {text: '隶书', value: 'LiSu'},
]

export const fontSizeItems = [
	{text: '小六', value: '8px'},
	{text: '六号', value: '10px'},
	{text: '小五', value: '12px'},
    {text: '五号', value: '14px'},
    {text: '小四', value: '16px'},
    {text: '四号', value: '18.7px'},
    {text: '小三', value: '20px'},
    {text: '三号', value: '21.3px'},
    {text: '小二', value: '24px'},
    {text: '二号', value: '29.3px'},
    {text: '小一', value: '32px'},
    {text: '一号', value: '34.7px'},
    {text: '小初', value: '48px'},
    {text: '初号', value: '56px'},
    {text: '特号', value: '71.7px'},
    {text: '大特号', value: '83.7px'},
]


export const inputCfgInfoList ={}
export const checkboxCfgInfoList ={}
export const switchCfgInfoList ={}
export const historyList ={}

export const htisEditableList ={}