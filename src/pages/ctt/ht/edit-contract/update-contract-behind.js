import {
    getWdListByWdlbforYw, newQueryContractHistoryData,
    queryContractBaseData,
    queryContractDataByYwbh, queryWdkeyandvalueByWdbm,
    saveContractData
} from '@/apis/ctt-ht'
import {
    INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
    INPUT_TYPE_USE_YW_INFO, keyValue2CheckboxConfig,
    keyValue2InputConfig, keyValue2SwitchConfig,
    WD_KEY_LB_CHECKBOX,
    WD_KEY_LB_CONTENT,
    WD_KEY_LB_INPUT, WD_KEY_LB_SWITCH,
    WD_KEY_MC_CONTENT,
} from '@/pages/ctt/ht/edit-template/cfg'
import {ywInfoTranslate} from '@/pages/ctt/ht/edit-template/ywinfoCfg'


let saveContractOnInit = async (wdbm,ywInfo,ywbh) => {
    let tmpYwInfo = {
        htnr: editDom.innerHTML,
        inputCfg: ywInfo.inputCfg,
        checkboxCfgInfo : ywInfo.checkboxCfgInfo,
        switchCfgInfo: ywInfo.switchCfgInfo,
        ywbh: ywbh,
        htlx: wdbm,
    }
    let resp = await saveContractData(tmpYwInfo)
    if (resp) {
        console.log('保存成功')
    }
}

/**
 *  设置输入框显示文本
 */
let setInputDomInnerText = (dom, text) => {
    if (text) {
        dom.innerHTML = `&nbsp;${text}&nbsp;`
    } else {
        dom.innerHTML = `&nbsp;&nbsp;/&nbsp;&nbsp;`
    }
}

/**
 * 判断是签名输入框
 */
function isSignInput(inputConfig) {
    return inputConfig && inputConfig && inputConfig.inputType === INPUT_TYPE_USE_YW_INFO &&
        (inputConfig.valueKey.key === 'jdr#qm'
            || inputConfig.valueKey.key === 'ydr#qm'
            || inputConfig.valueKey.key === 'jdr#dlrqm'
            || inputConfig.valueKey.key === 'ydr#dlrqm');

}

/**
 * 判断是签名输入框
 */
function isQRCodeInput(inputConfig) {
    return inputConfig && inputConfig && inputConfig.inputType === INPUT_TYPE_USE_YW_INFO &&
        (inputConfig.valueKey.key === 'hd#mmhtewm'
            || inputConfig.valueKey.key === 'hd#dyhtewm'
            || inputConfig.valueKey.key === 'hd#jkhtewm'
            || inputConfig.valueKey.key === 'hd#zlhtewm'
            || inputConfig.valueKey.key === 'hd#dbhtewm'
            || inputConfig.valueKey.key === 'hd#tghtewm')
}

let initHtContentInputText = async (htnrHtml, ywInfo, wdbm, ywbh,onlyYwInfo = false) => {
    let history = {}
    if(!onlyYwInfo) {
        history = await newQueryContractHistoryData(wdbm)
        history.privateData = history.privateData || {}
        history.publicData = history.publicData || {}
    }

    const  baseUrl = window.location.href.split('#')[0]
    //在填写合同内容时，查询业务信息初始化各个输入框,带入数据
    let htInputIds = []
    if (htnrHtml) {
        htInputIds = htnrHtml.match(/ht-input-\d+/g);
        htInputIds = new Set(htInputIds)
    }
    console.log(htInputIds)

    //循环所有输入框
    for (let inputId of htInputIds) {
        let inputDomCfg = ywInfo.inputCfg[inputId]
        if (!inputDomCfg) {
            continue
        }

        //自动带入业务数据信息
        let inputDom = editDom.getElementsByTagName(inputId)
        if (inputDom) {
            if (inputDomCfg.inputType === INPUT_TYPE_USE_YW_INFO) {
                let keys = inputDomCfg.valueKey.key.split("#")
                let targetValue = ywInfo
                let isFindValue = true
                for (let oneKey of keys) {
                    targetValue = targetValue[oneKey]
                    if (!targetValue) {
                        isFindValue = false
                        break
                    }
                }
                if (isSignInput(inputDomCfg)) {
                    //签名字段特殊处理
                    inputDomCfg.value = targetValue || inputDomCfg.value
                    if (inputDomCfg.value) {
                        if (inputDomCfg.value instanceof Array) {
                            if (inputDomCfg.value.length > 0) {
                                let html = ''
                                for (let base64 of inputDomCfg.value) {
                                    html += `<img class="sign-img" src="${base64}"/>`
                                }
                                inputDom.innerHTML = html
                            } else {
                                inputDom.innerHTML = `<img class="sign-img print-display-none" src="${baseUrl + '/img/signArea-holder.png'}"/>`
                            }
                        } else {
                            inputDom.innerHTML = `<img class="sign-img" src="${inputDomCfg.value}" />`
                        }
                    } else {
                        //签名都从后台操作
                        inputDom.innerHTML = `<img class="sign-img print-display-none" src="${baseUrl + '/img/signArea-holder.png'}"/>`
                    }
                }else if(isQRCodeInput(inputDomCfg)){
                    inputDomCfg.value = targetValue || inputDomCfg.value
                    if(inputDomCfg.value){
                        inputDom.innerHTML =  `<img class="qrcode-img" src="${inputDomCfg.value}" />`
                    }else{
                        inputDom.innerHTML = `<img class="qrcode-img print-display-none" src="${baseUrl + '/img/QRCode-holder.png'}"/>`
                    }
                } else {
                    if (isFindValue) {
                        inputDomCfg.value = targetValue
                        setInputDomInnerText(inputDom, targetValue)
                    } else {
                        inputDomCfg.value = inputDomCfg.value || ''
                        setInputDomInnerText(inputDom)
                    }
                }

            } else if (inputDomCfg.inputType === INPUT_TYPE_FREE_INPUT_WITH_HISTORY) {
                if (onlyYwInfo) {
                    continue
                }
                if (!inputDomCfg.value && this.history && this.history.privateData && this.history.privateData[inputId]) {
                    let text = this.history.privateData[inputId]
                    if (text instanceof Array) {
                        //按照时间排序
                        text = text.sort(this.sortedByDate)
                        text = text[0] || {}
                        text = text.value
                    } else {
                        text = ''
                    }
                    inputDomCfg.value = text
                    setInputDomInnerText(inputDom, text)
                } else {
                    setInputDomInnerText(inputDom, inputDomCfg.value)
                }
            } else {
                if (onlyYwInfo) {
                    continue
                }
                setInputDomInnerText(inputDom, inputDomCfg.value)
            }
        }
    }
    //保存合同信息
    await saveContractOnInit(wdbm,ywInfo,ywbh)
}

let editDom;

/**
 * 合同展示页面初始化
 */
let contractInitOnMounted = async (wdlb, ywbh) => {
    editDom = editDom || document.getElementById('tmp-contract-content-div')
    if(editDom) {
        editDom.remove()
    }
    editDom = document.createElement('div')
    editDom.style.display = 'none'
    editDom.id = 'tmp-contract-content-div'
    document.body.appendChild(editDom)


    const wdList = await getWdListByWdlbforYw(wdlb, ywbh)
    // if (wdList && wdList instanceof Array && wdList.length === 1) {
    if (wdList && wdList instanceof Array && Number(wdList.length) > 0) {
        const wdbm = wdList[0].wdbm
        //查业务以保存的信息
        let ywInfo = await queryContractDataByYwbh({
            ywbh: ywbh,
            htlx: wdbm,
        })

        console.log('ywInfo', ywInfo)
        //如果已经有保存信息，直接加载，否则查询模版信息后初始化
        if (ywInfo.htnr && (ywInfo.inputCfg || ywInfo.checkboxCfgInfo || ywInfo.switchCfgInfo)) {
            console.log('已经保存过，不再初始化')
            ywInfo.inputCfg = ywInfo.inputCfg || {}
            editDom.innerHTML = ywInfo.htnr

            let applyInfo = await queryContractBaseData(wdbm, ywbh)
            console.log('baseData', applyInfo)
            applyInfo = ywInfoTranslate(ywInfo.wdlb, applyInfo)
            console.log(applyInfo)
            ywInfo = {...ywInfo, ...applyInfo}

            //保存后依然带入申请数据
            await initHtContentInputText(ywInfo.htnr, ywInfo,wdbm, ywbh,true)
        } else {
            console.log('首次初始化')
            let resp = await queryWdkeyandvalueByWdbm(wdbm)
            console.log(resp)
            if (!resp || !resp.wdbm || !resp.wdlb) {
                console.log(`未找到${wdbm}相对应的文档数据`)
                return
            }
            resp.keyvalue = resp.keyvalue || []

            let applyInfo = await queryContractBaseData(wdbm, ywbh)
            console.log('baseData', applyInfo)
            applyInfo = ywInfoTranslate(resp.wdlb, applyInfo)
            console.log(applyInfo)
            ywInfo = {...ywInfo, ...applyInfo}

            let editContentHtml = ''
            let editInputCfg = {}
            let editCheckboxCfg = {}
            let editSwitchCfg = {}
            for (let keyValueObj of resp.keyvalue) {
                if (keyValueObj.keymc === WD_KEY_MC_CONTENT && keyValueObj.keylb === WD_KEY_LB_CONTENT) {
                    editContentHtml = keyValueObj.value
                } else if (keyValueObj.keylb === WD_KEY_LB_INPUT) {
                    editInputCfg[keyValueObj.keybm] = keyValue2InputConfig(keyValueObj)
                } else if (keyValueObj.keylb === WD_KEY_LB_CHECKBOX) {
                    editCheckboxCfg[keyValueObj.keybm] = keyValue2CheckboxConfig(keyValueObj)
                } else if (keyValueObj.keylb === WD_KEY_LB_SWITCH) {
                    editSwitchCfg[keyValueObj.keybm] = keyValue2SwitchConfig(keyValueObj)
                }
            }

            //加载已有的内容
            ywInfo.inputCfg = editInputCfg
            ywInfo.checkboxCfgInfo = editCheckboxCfg
            ywInfo.switchCfgInfo = editSwitchCfg
            editDom.innerHTML = editContentHtml

            await initHtContentInputText(editContentHtml, ywInfo,wdbm,ywbh)
        }
    }
    if(editDom){
        editDom.remove()
        editDom = null
    }
}

export const updateContractContent = contractInitOnMounted
