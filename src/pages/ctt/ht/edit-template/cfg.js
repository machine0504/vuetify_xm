export const INPUT_CLICK_HANDLER_NAME = '__ht_template_input_click_handler__'
export const INPUT_TYPE_FREE_INPUT = 'freeInput'
export const INPUT_TYPE_FREE_INPUT_WITH_HISTORY = 'freeInputWithHistory'
export const INPUT_TYPE_USE_YW_INFO = 'useYwInfo'

export const WD_KEY_LB_CONTENT = '文本'
export const WD_KEY_LB_INPUT = '输入项'

export const WD_VALUE_LB = '文本'
export const WD_KEY_MC_CONTENT = 'content'

export const WD_VALUE_LY_FREE_INPUT = '自由输入'
export const WD_VALUE_LY_FREE_INPUT_WIDTH_HISTORY = '自由输入并使用历史信息'
export const WD_VALUE_LY_YWINFO = '使用申请项'


//模版编辑时颜色
export const colorFreeInput = 'red'
export const colorFreeInputWithHistory = 'red'
export const colorUseYwInfo = 'blue'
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
}

export const defaultContentWdKeyValue = {
    xh: undefined,
    keylb: WD_KEY_LB_CONTENT,
    keymc: WD_KEY_MC_CONTENT,
    keybm: '',
    valuelb: WD_VALUE_LB,
    valuely: '',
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

    let value = ''
    if (cfg.inputType === INPUT_TYPE_USE_YW_INFO && cfg.valueKey) {
        value = cfg.valueKey.key
    }

    return {
        xh: cfg.xh,
        keylb: WD_KEY_LB_INPUT,
        keymc: cfg.id,
        keybm: cfg.id,
        valuelb: WD_VALUE_LB,
        valuely,
        value,
    }
}

import {applyItems} from './ywinfoCfg'

export const keyValue2InputConfig = (htlx, kv) => {
    let inputType,valueKey,valueFinished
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



    let valueText = ''//todo 根据kv.valuely 获取预存数据中对应的中文

    return {
        xh: kv.xh,
        id: kv.keymc,
        value: kv.vlaue,
        inputType,
        valueText,
        valueKey: {
            key: valueKey || '',
            finished: !!valueFinished
        },  //从业务数据获取数据的key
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

export const pagePrint = (printCss, printHtml) => {
    const newWin = window.open('', 'newWindow');
    let html = `<html><head><meta charset="utf-8"><title>合同</title><style>${printCss}</style></head><body>${printHtml}</body></html>`
    console.log(html)
    newWin.document.write(html);
    newWin.print();
    newWin.close(); // 打印完成后关闭
}


