import {
    queryContractBaseData,
    queryContractDataByYwbh,
    saveContractData
} from '@/apis/ctt-ht'
import {
    INPUT_CLICK_HANDLER_NAME,
    INPUT_TYPE_USE_YW_INFO,
} from '@/pages/ctt/ht/edit-template/cfg'
import {ywInfoTranslate} from '@/pages/ctt/ht/edit-template/ywinfoCfg'


let saveContractOnInit = async (ywInfo) => {
    ywInfo.htnr = editDom.innerHTML
    let resp = await saveContractData(ywInfo)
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

let isSignInput = (inputConfig) =>{
    if (inputConfig.valueKey.key === 'jdr#qm' || inputConfig.valueKey.key === 'ydr#qm'
        || inputConfig.valueKey.key === 'jdr#wtdlrqm' || inputConfig.valueKey.key === 'ydr#wtdlrqm') {
        return true
    }
    return false
}

let initHtContentInputText = async (htnrHtml, ywInfo, onlyYwInfo = false) => {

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
        if (inputDomCfg.inputType === INPUT_TYPE_USE_YW_INFO) {
            let inputDom = editDom.getElementById(inputId)
            if (inputDom) {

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
                            let html = ''
                            for (let base64 of inputDomCfg.value) {
                                html += `<img class="sign-img" src="${base64}"  onclick="${INPUT_CLICK_HANDLER_NAME}('${inputId}')"/>`
                            }
                            inputDom.innerHTML = html
                        } else {
                            inputDom.innerHTML = `<img class="sign-img" src="${inputDomCfg.value}" />`
                        }
                    } else {
                        //签名都从后台操作，此处直接为空
                        inputDom.innerHTML = `<span class="sign-tip" >点击进行签名</span>`
                    }
                } else {
                    if (isFindValue) {
                        inputDomCfg.value = targetValue
                        setInputDomInnerText(inputDom, targetValue)
                    } else {
                        inputDomCfg.value = inputDomCfg.value || undefined //todo
                        setInputDomInnerText(inputDom)
                    }
                }
            }
        }
    }
    //保存合同信息
    await saveContractOnInit(ywInfo)
}

let editDom = document.createElement('div')

/**
 * 合同展示页面初始化
 */
let contractInitOnMounted = async (wdbm,ywbh) => {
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
        await initHtContentInputText(ywInfo.htnr, ywInfo, true)
    }
}

export const updateContractContent = contractInitOnMounted
