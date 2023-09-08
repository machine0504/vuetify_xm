import {
    getWdListByWdlbforYw,
    newQueryContractHistoryData_noloadingAndErrorMsg,
    queryContractBaseData_noLoadingAndErrorMsg,
    queryContractDataByYwbh_noLoadingAndErrorMsg,
    queryWdkeyandvalueByWdbm_noLoadingAndErrorMsg,
    saveContractData_noLoadingAndErrorMsg
} from '@/apis/ctt-ht'
import {
    defaultInputConfig,
    INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
    INPUT_TYPE_USE_YW_INFO, keyValue2CheckboxConfig,
    keyValue2InputConfig, keyValue2SwitchConfig,
    WD_KEY_LB_CHECKBOX,
    WD_KEY_LB_CONTENT,
    WD_KEY_LB_INPUT, WD_KEY_LB_SWITCH,
    WD_KEY_MC_CONTENT,
} from '@/pages/ctt/ht/edit-template/cfg'
import {ywInfoTranslate} from '@/pages/ctt/ht/edit-template/ywinfoCfg'
import {http_no_response, http_noLoadingAndErrorMsg} from '@/common/http'


function ywPdfPushTrigger(ywbh, wdbm,tbupload) {
    let pdfUrl = `${window.baseConfig.baseUrl}/downloadContractByYwxhAndHtlx?ywbh=${ywbh}&htlx=${wdbm}&tbupload=${tbupload}&justupload=1`
    http_no_response.get(pdfUrl).then(() => {
        console.log('pdf success')
    })
}

function createHtmlFile(ywbh, wdbm) {
		http_no_response.post('/createHtmlFileByYwbhAnaHtlx',{"ywbh":ywbh,"htlx":wdbm,"justupload":1}).then(res=>{
		 console.log('pdf success')
	})
}

let saveContractOnInit = async (wdbm, ywInfo, ywbh) => {
    let newEditDom =  document.getElementById(wdbm.substr(0,17))

    if(!newEditDom||!newEditDom.innerHTML||newEditDom.innerHTML===''){
        if(!editDom||!editDom.innerHTML||editDom.innerHTML===''){
            return
        }else{
            newEditDom=editDom
        }
    }

    let Base64 = require('js-base64').Base64
    let tmpYwInfo = {
        htnr: Base64.encode(newEditDom.innerHTML),
        inputCfg: ywInfo.inputCfg,
        checkboxCfgInfo: ywInfo.checkboxCfgInfo,
        switchCfgInfo: ywInfo.switchCfgInfo,
        ywbh: ywbh,
        htlx: wdbm,
    }
    let resp = await saveContractData_noLoadingAndErrorMsg(tmpYwInfo)
    if (resp) {
        console.log('保存成功')
    }
}

/**
 *  设置输入框显示文本
 */
let setInputDomInnerText = (dom, text) => {
    // console.log('设置内容',dom,text)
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
            || inputConfig.valueKey.key === 'ydr#dlrqm'
			|| inputConfig.valueKey.key === 'jdr#fddlrqm');

}


/**
 * 判断是签名输入框
 */
function isQRCodeInput(inputConfig) {
    return inputConfig && inputConfig && inputConfig.inputType === INPUT_TYPE_USE_YW_INFO &&
        (inputConfig.valueKey.key === 'hd#mmhtewm'
            ||inputConfig.valueKey.key === 'hd#mmhtewm_yc'
            || inputConfig.valueKey.key === 'hd#dyhtewm'
            || inputConfig.valueKey.key === 'hd#jkhtewm'
            || inputConfig.valueKey.key === 'hd#zlhtewm'
            || inputConfig.valueKey.key === 'hd#dbhtewm'
            || inputConfig.valueKey.key === 'hd#tghtewm')
}

function sortedByDate(a, b) {
    let res = a.date.localeCompare(b.date)
    if (res > 0) {
        return -1
    } else if (res < 0) {
        return 1
    } else {
        return b.frequence - a.frequence
    }
}

function digitUppercase(n){
    if(!n){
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

let initHtContentInputText = async (htnrHtml, ywInfo, wdbm, ywbh, onlyYwInfo = false,tbupload) => {
    let history = {}
    if (!onlyYwInfo) {
        history = await newQueryContractHistoryData_noloadingAndErrorMsg(wdbm,ywbh)
        history.privateData = history.privateData || {}
        history.publicData = history.publicData || {}
    }

    // let baseUrl = window.location.href.split('#')[0]
    let baseUrl = window.baseConfig.baseUrl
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
            inputDomCfg = {...defaultInputConfig, valueKey: {...defaultInputConfig.valueKey}, id: inputId}
            ywInfo.inputCfg[inputId] = inputDomCfg
        }

        //自动带入业务数据信息
        let inputDom = document.getElementById(inputId)
        if (inputDom) {
            // console.log('替换输入框',inputId)
            if (inputDomCfg.inputType === INPUT_TYPE_USE_YW_INFO) {
                let qzdwid=""
                let qzdwidKey=""
                if(inputDomCfg.valueKey.key.indexOf("#qm")!=-1){//签名
                    qzdwidKey="qzdwid"
                }
                let keys = inputDomCfg.valueKey.key.split("#")
                let targetValue = ywInfo
                let isFindValue = true
                for (let oneKey of keys) {
                    targetValue = targetValue[oneKey]
                    if(qzdwidKey&&qzdwidKey!=""&&qzdwid==""){
                        qzdwid=targetValue[qzdwidKey]
                    }
                    if (!targetValue) {
                        isFindValue = false
                        break
                    }
                }
                /*if (isSignInput(inputDomCfg)) {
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
                                inputDom.innerHTML = `<img class="sign-img print-display-none" src=""/>`
                            }
                        } else if (inputDomCfg.value.indexOf('#') === -1) {
                            inputDom.innerHTML = `<img class="sign-img" src="${inputDomCfg.value}" />`
                        } else {
                            inputDom.innerHTML = `<img class="sign-img print-display-none" src=""/>`
                        }
                    } else {
                        //签名都从后台操作
                        inputDom.innerHTML = `<img class="sign-img print-display-none" src=""/>`
                    }

                 */
                if (isSignInput(inputDomCfg)) {
                    console.log('sineinputDomCfg',inputDomCfg)
                    var classVal = inputDom.getAttribute("class");
                    classVal = classVal.concat(" text-link");
                    inputDom.setAttribute("class",classVal );
                    let qzdwidHtml='<span class="sign-qzdwid"></span>'
                    if(qzdwidKey&&qzdwidKey!=""){
                        console.log('qzdwid',qzdwid)
                        qzdwid="签章-"+(qzdwid?qzdwid:'')
                        qzdwidHtml='<span class="sign-qzdwid">'+qzdwid+'</span><br>'
                    }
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
                                // inputDom.innerHTML = `<span class="sign-tip" ></span>`
                                inputDom.innerHTML = `<img class="sign-img print-display-none" src="${baseUrl + '/img/signArea-holder.png'}"/>`
                            }
                        } else if(inputDomCfg.value.indexOf('#') === -1){
                            inputDom.innerHTML = `<img class="sign-img" src="${inputDomCfg.value}" />`
                        } else {
                            inputDom.innerHTML = `<img class="sign-img print-display-none" src="${baseUrl + '/img/signArea-holder.png'}"/>`
                        }
                    } else {
                        //签名都从后台操作
                        inputDom.innerHTML = `<img class="sign-img print-display-none" src="${baseUrl + '/img/signArea-holder.png'}"/>`
                    }
                    inputDom.innerHTML =qzdwidHtml+ inputDom.innerHTML
                } else if (isQRCodeInput(inputDomCfg)) {
                    inputDomCfg.value = targetValue || inputDomCfg.value
                    if (inputDomCfg.value && inputDomCfg.value.indexOf('#') === -1) {
                        if(inputDomCfg.value && inputDomCfg.value.indexOf('_yc') !== -1){
                            inputDom.innerHTML = `<img class="qrcode-img  qrcode-img-none" src="${inputDomCfg.value}" />`
                        }else {
                            inputDom.innerHTML = `<img class="qrcode-img" src="${inputDomCfg.value}" />`
                        }
                    } else {
                        inputDom.innerHTML = `<img class="qrcode-img print-display-none" src=""/>`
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
                // console.log('history',inputId,onlyYwInfo)
                if (onlyYwInfo) {
                    continue
                }
                if (!inputDomCfg.value && history && history.privateData && history.privateData[inputId]) {
                    let text = history.privateData[inputId]
                    if (text instanceof Array) {
                        //按照时间排序
                        text = text.sort(sortedByDate)
                        text = text[0] || {}
                        text = text.value
                    } else {
                        text = ''
                    }
                    inputDomCfg.value = text
                    // console.log('set',inputDom,text)
                    setInputDomInnerText(inputDom, text)
                } else {
                    // console.log('set',inputDom,inputDomCfg.value)
                    setInputDomInnerText(inputDom, inputDomCfg.value)
                }
            } else {
                if (onlyYwInfo) {
                    continue
                }
                setInputDomInnerText(inputDom, inputDomCfg.value)
            }
        }else{
            console.log(`${inputId} 对应dom未找到`)
        }
    }
    //保存合同信息
    await saveContractOnInit(wdbm, ywInfo, ywbh)
    ywPdfPushTrigger(ywbh, wdbm,tbupload)
	//createHtmlFile(ywbh, wdbm)
}

let editDom;

/**
 * 合同展示页面初始化
 */
let contractInitOnMounted = async (wdbm, ywbh,mustqm,tbupload) => {
    editDom =  document.getElementById('tmp-contract-content-div')
    if (editDom) {
        editDom.remove()
    }
    editDom = document.createElement('div')
    editDom.style.display = 'none'
    editDom.id = 'tmp-contract-content-div'
    document.body.appendChild(editDom)


    //查业务以保存的信息
    let ywInfo = await queryContractDataByYwbh_noLoadingAndErrorMsg({
        ywbh: ywbh,
        htlx: wdbm,
    })

    console.log('ywInfo', ywInfo)
    //如果已经有保存信息，直接加载，否则查询模版信息后初始化
    if (ywInfo.htnr && (ywInfo.inputCfg || ywInfo.checkboxCfgInfo || ywInfo.switchCfgInfo)) {
        console.log('已经保存过，不再初始化')
        ywInfo.inputCfg = ywInfo.inputCfg || {}
        editDom.innerHTML = ywInfo.htnr

        let applyInfo = await queryContractBaseData_noLoadingAndErrorMsg(wdbm, ywbh,mustqm)
        console.log('baseData', applyInfo)
        applyInfo = ywInfoTranslate(wdbm, applyInfo)
        console.log(applyInfo)
        ywInfo = {...ywInfo, ...applyInfo}

        //保存后依然带入申请数据
        await initHtContentInputText(editDom.innerHTML, ywInfo, wdbm, ywbh, true,tbupload)
    } else {
        console.log('首次初始化')
        let resp = await queryWdkeyandvalueByWdbm_noLoadingAndErrorMsg(wdbm)
        console.log(resp)
        if (!resp || !resp.wdbm || !resp.wdlb) {
            console.log(`未找到${wdbm}相对应的文档数据`)
            return
        }
        resp.keyvalue = resp.keyvalue || []

        let applyInfo = await queryContractBaseData_noLoadingAndErrorMsg(wdbm, ywbh,mustqm)
        console.log('baseData', applyInfo)
        applyInfo = ywInfoTranslate(wdbm, applyInfo)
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

        await initHtContentInputText(editDom.innerHTML, ywInfo, wdbm, ywbh,false,tbupload)
    }

    if (editDom) {
        editDom.remove()
        editDom = null
    }
}

//异步更新合同+输出
let timer = (ywbh) => {
    setTimeout(async () => {
        let wdbmList = await http_noLoadingAndErrorMsg.post('v1/business/queryWdbmlistForYw', {
            ywbh
        })
        wdbmList = wdbmList || {}
        wdbmList = wdbmList.wdbm
        wdbmList = wdbmList || []

        console.log(wdbmList)
        let mustqm=false
        for (let wdbm of wdbmList) {
            console.log(wdbm)
            if(wdbm){
                try {
                    await contractInitOnMounted(wdbm, ywbh,mustqm,0)
                    mustqm=false
                }catch (err){
                    console.log(err)
                }
            }
        }
    },0)
}
export const updateContractContent = timer

//同步更新合同+输出
let timer_tb = async (ywbh,justsqb='' ) => {

    let wdbmList = await http_noLoadingAndErrorMsg.post('v1/business/queryWdbmlistForYwTb', {
        ywbh,justsqb
    })
    wdbmList = wdbmList || {}
    wdbmList = wdbmList.wdbm
    wdbmList = wdbmList || []

    console.log(wdbmList)
    let mustqm = false
    for (let wdbm of wdbmList) {
        console.log(wdbm)
        if (wdbm) {
            try {
                await contractInitOnMounted(wdbm, ywbh, mustqm,1)
                mustqm = false
            } catch (err) {
                console.log(err)
            }
        }
    }

}
export const updateContractContentTb = timer_tb

//同步更新文档+输出
let wd_tb = async (ywbh) => {
	let justwd='justwd'
    let wdbmList = await http_noLoadingAndErrorMsg.post('v1/business/queryWdbmTb', {
        ywbh,justwd
    })
    wdbmList = wdbmList || {}
    wdbmList = wdbmList.wdbm
    wdbmList = wdbmList || []

    console.log(wdbmList)
    let mustqm = false
    for (let wdbm of wdbmList) {
        console.log(wdbm)
        if (wdbm) {
            try {
                await contractInitOnMounted(wdbm, ywbh, mustqm,1)
                mustqm = false
            } catch (err) {
                console.log(err)
            }
        }
    }

}
export const updateWdTb = wd_tb

//异步更新输出
let export_yb = (ywbh,justht) => {
    setTimeout(async () => {
        let wdbmList = await http_noLoadingAndErrorMsg.post('v1/business/queryWdbmlistForYw', {
            ywbh,justht
        })
        wdbmList = wdbmList || {}
        wdbmList = wdbmList.wdbm
        wdbmList = wdbmList || []
        //console.log('export_yb',wdbmList)
        if(window.baseConfig.versionType.indexOf('盐城') !== -1||window.baseConfig.versionType.indexOf('连云港') !== -1){
            let mustqm = false
            for (let wdbm of wdbmList) {
                if (wdbm&&wdbm.indexOf('HTMB-MMHT-CLFW') !== -1) {
                    //console.log(wdbm)
                    try {
                        await contractInitOnMounted(wdbm, ywbh, mustqm,0)
                        mustqm = false
                    } catch (err) {
                        //console.log(err)
                    }
                }
            }
        }
    },0)
}
export const updateExportYb = export_yb

//同步更新输出
let export_tb = async (ywbh) => {

    let wdbmList = await http_noLoadingAndErrorMsg.post('v1/business/queryWdbmlistForYwTb', {
        ywbh
    })
    wdbmList = wdbmList || {}
    wdbmList = wdbmList.wdbm
    wdbmList = wdbmList || []
    //console.log('export_tb',wdbmList)
    if(window.baseConfig.versionType.indexOf('盐城') !== -1||window.baseConfig.versionType.indexOf('连云港') !== -1){
        let mustqm = false
        for (let wdbm of wdbmList) {
            if (wdbm&&wdbm.indexOf('HTMB-MMHT-CLFW') !== -1) {
                //console.log(wdbm)
                try {
                    await contractInitOnMounted(wdbm, ywbh, mustqm,1)
                    mustqm = false
                } catch (err) {
                    //console.log(err)
                }
            }
        }
    }
}
export const updateExportTb = export_tb


//同步更新人证识别信息
let rzsbxx_tb = async (ywbh) => {
    let justrzsb='justrzsb'
    let wdbmList = await http_noLoadingAndErrorMsg.post('v1/business/queryWdbmlistForYwTb', {
        ywbh,justrzsb
    })
}
export const updateRzsbxxTb = rzsbxx_tb