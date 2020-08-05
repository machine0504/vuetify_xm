<template>
    <v-container fluid
                 v-resize="onResize"
                 class="pa-0">
        <!--顶部工具条-->
        <template-toolbar v-if="isEditMode"
                          style="position: fixed;left: 0;right: 0;"></template-toolbar>
        <!--内容编辑区域-->
        <div class="template-container">
            <div ref="page"
                 class="page"
                 :class="{'mobile-page': !isBiggerThanA4}">
                <div ref="pageContent"
                     class="page-content"

                     :contenteditable="isEditMode"
                     @input="onInputToParagraph">
                </div>
            </div>
        </div>

        <!--输入框编辑dialog-->
        <v-dialog v-model="editInputConfigDialog"
                  v-if="isEditMode"
                  persistent
                  max-width="500">
            <v-card>
                <v-card-title class="headline">输入项配置</v-card-title>
                <v-card-text class="pa-0">
                    <v-divider class="mb-2"></v-divider>
                    <v-row class="flex mx-8"
                           style="border: solid 1px rgba(0,0,0,0.2)">
                        <v-col cols="12">
                            <v-radio-group v-model="tmpInputConfig.inputType"
                                           hide-details
                                           class="my-0 pt-0 mx-4">
                                <v-radio :value="INPUT_TYPE_FREE_INPUT"
                                         label="自由输入"
                                         color="red"
                                         hide-details
                                ></v-radio>
                                <v-radio :value="INPUT_TYPE_FREE_INPUT_WITH_HISTORY"
                                         label="自由输入+数据提示"
                                         color="red"
                                         hide-details
                                ></v-radio>
                                <!--                                <v-radio :value="INPUT_TYPE_USE_YC_ITEMS"-->
                                <!--                                         label="使用预存数据"-->
                                <!--                                         color="red"-->
                                <!--                                         hide-details-->
                                <!--                                ></v-radio>-->
                                <!--                                <v-radio :value="INPUT_TYPE_USE_YW_INFO"-->
                                <!--                                         label="自动填写业务数据"-->
                                <!--                                         color="red"-->
                                <!--                                         hide-details-->
                                <!--                                ></v-radio>-->
                                <v-radio :value="INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT"
                                         label="填写业务数据"
                                         color="red"
                                         hide-details
                                ></v-radio>
                            </v-radio-group>
                        </v-col>
                    </v-row>
                    <data-source-config v-if="tmpInputConfig.inputType === INPUT_TYPE_USE_YW_INFO ||tmpInputConfig.inputType === INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT "
                                        v-model="tmpInputConfig.valueKey"
                                        :text.sync="tmpInputConfig.valueText"></data-source-config>
                    <yc-items-config v-if="tmpInputConfig.inputType === INPUT_TYPE_USE_YC_ITEMS"
                                     v-model="tmpInputConfig.valueItems"></yc-items-config>
                    <v-divider class="mt-2"></v-divider>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="editInputConfigDialog = false">取消
                    </v-btn>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="editInputTypeDialogSave">确认
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>

        <!-- 右下角浮动按钮  -->
        <v-speed-dial
            v-model="floatBtnModel"
            bottom
            right
            fixed
            direction="top"
            @click.stop="operation = !operation"
            :open-on-hover="$vuetify.breakpoint.mdAndUp"
            transition="slide-y-reverse-transition"
        >
            <template v-slot:activator>
                <v-btn
                    v-model="floatBtnModel"
                    color="blue darken-2"
                    dark
                    fab
                >
                    <v-icon v-if="floatBtnModel">mdi-close</v-icon>
                    <v-icon v-else>mdi-plus</v-icon>
                </v-btn>
            </template>
            <v-btn fab
                   dark
                   color="green"
                   @click="saveBtnClick">
                保存
            </v-btn>
            <v-btn fab
                   dark
                   color="indigo"
                   @click="printBtnClick">
                打印
            </v-btn>
            <v-btn fab
                   dark
                   color="indigo"
                   @click="getParagraphHtml">
                日志
            </v-btn>

        </v-speed-dial>

        <!--输入框提示信息-->
        <v-dialog v-model="editInputValueDialog"
                  v-if="!isEditMode"
                  persistent
                  max-width="500">
            <v-card>
                <v-card-title class="headline">输入内容</v-card-title>
                <v-card-text class="pa-0">
                    <v-divider></v-divider>
                    <show-yc-items v-if="tmpInputConfig.inputType === INPUT_TYPE_USE_YC_ITEMS"
                                   v-model="tmpInputValue"
                                   :items="tmpInputConfig.valueItems"></show-yc-items>
                    <show-input v-if="tmpInputConfig.inputType !== INPUT_TYPE_USE_YC_ITEMS"
                                v-model="tmpInputValue"
                                :use-history="tmpIsUseHistory"
                                :history="tmpInputHistory"></show-input>
                    <v-divider></v-divider>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="editInputValueDialog = false">取消
                    </v-btn>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="editInputValueDialogSave">确认
                    </v-btn>
                </v-card-actions>
            </v-card>

        </v-dialog>
    </v-container>
</template>

<script>
import {
    queryHistoryData,
    saveHistoryData,
    saveHtTemplate,
    queryTemplate,
    queryYwInfoData,
    saveYwData
} from '@/apis/ctt-ht'
import printCss from './printCss'
import YcItemsConfig from '@/pages/ctt/ht/custom-template/components/YcItemsConfig'
import DataSourceConfig from '@/pages/ctt/ht/custom-template/components/DataSourceConfig'
import ShowYcItems from '@/pages/ctt/ht/custom-template/components/ShowYcItems'
import ShowInput from '@/pages/ctt/ht/custom-template/components/ShowInput'
import TemplateToolbar from '@/pages/ctt/ht/custom-template/components/TemplateToolbar'

import {
    INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
    INPUT_TYPE_FREE_INPUT,
    INPUT_TYPE_USE_YC_ITEMS,
    INPUT_TYPE_USE_YW_INFO,
    INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT,
    INPUT_CLICK_HANDLER_NAME,
    colorUseYcItems,
    colorUseYwInfoAndFreeInput,
    colorUseYwInfo,
    colorFreeInput,
    defaultInputConfig,
    colorNonEditable,
    colorEditable, colorFreeInputWithHistory, getA4WidthPx
} from '@/pages/ctt/ht/custom-template/cfg'

export default {
    name: 'ht-template-editor',
    components: {
        TemplateToolbar,
        DataSourceConfig,
        YcItemsConfig,
        ShowYcItems,
        ShowInput,
    },
    props: {
        isEditMode: Boolean,
        htlx: [String, Number],
        templateId: [String, Number],
        ywbh: String,
        //合同填写，是否需要初始化
        init: Boolean,
        //合同内容(第一次使用是为空)
        htnr: {
            type: String,
            default: ''
        },
        ywInfoObj: {
            type: Object,
            default() {
                return {}
            }
        },
        history: {
            type: Object,
            default() {
                return {}
            }
        },
        //
        inputCfg: {
            type: Object,
            default() {
                return {}
            }
        }
    },
    data() {
        return {
            INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
            INPUT_TYPE_FREE_INPUT,
            INPUT_TYPE_USE_YC_ITEMS,
            INPUT_TYPE_USE_YW_INFO,
            INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT,
            //控制每个记录的历史数据最大数量
            historyMaxLength: 10,
            //右下角按钮组控制展开
            floatBtnModel: false,
            //控制toolbar及其他相关按钮显示
            // isEditMode: false,
            //模版中输入框计数ID,自增防止重复
            inputId: 0,
            inputIdPrefix: 'ht-input-',
            //存储个输入框的配置信息
            inputCfgInfo: {},
            //存储当前操作的输入框的配置信息（dialog使用）
            tmpInputConfig: {},
            //控制dialog显示(输入框配置信息)
            editInputConfigDialog: false,
            //控制dialog显示(输入框预存信息)
            editInputValueDialog: false,
            //非编辑模式下使用dialog输入数据时的临时数据
            tmpInputValue: '',
            tmpInputHistory: [],
            tmpIsUseHistory: false,
            //填写合同时字段
            // ywInfo: {},
            // history: {},
            //A4页面宽度
            a4WidthPx: 0,
            isBiggerThanA4: true,
        }
    },
    methods: {
        //测试打印 编辑区所有html
        getParagraphHtml() {
            console.log(this.getEditDom().innerHTML)
        },

        /**
         * 剪切板粘贴事件
         * */
        onPasteIntoParagraph(e) {
            e.preventDefault();
            let contentOnBlur = (e.originalEvent || e).clipboardData.getData('text');
            // console.log(contentOnBlur)
            if (contentOnBlur) {
                document.execCommand('insertText', false, contentOnBlur);
                let dom = this.getEditDom()
                dom.innerHTML = dom.innerHTML.replace(/[\n\r]/g, '<br>') //去掉换行符
            }
        },
        /**
         *  编辑输入时事件
         * */
        onInputToParagraph({target: {firstChild}}) {
            let dom = this.getEditDom()
            if (firstChild && firstChild.nodeType === 3) {
                document.execCommand('formatBlock', false, `<p>`)
            } else if (dom.innerHTML === '<br>') {
                dom.innerHTML = ''
            }
        },

        /**
         * 获取默认的输入框配置参数对象
         *
         * */
        getDefaultInputConfigObj(inputId) {
            return {...defaultInputConfig, valueKey: {...defaultInputConfig.valueKey}, id: inputId}
        },
        /**
         * 单击输入框后显示 编辑变量 对话框 或者输入选择对话框
         * @param inputId
         */
        inputClickEventHandler(event) {
            let inputId = event
            if (event instanceof Event) {
                inputId = event.target['id']
            }
            let inputConfig = this.inputCfgInfo[inputId]
            if (!inputConfig) {
                inputConfig = this.getDefaultInputConfigObj(inputId)
                this.inputCfgInfo[inputId] = inputConfig
            }
            if (this.isEditMode) {
                this.tmpInputConfig = inputConfig
                this.editInputConfigDialog = true
            } else if (inputConfig.inputType !== INPUT_TYPE_USE_YW_INFO) {
                this.tmpInputConfig = inputConfig
                this.tmpInputValue = this.tmpInputConfig.value
                this.tmpInputHistory = this.history[inputId] || []
                if (inputConfig.inputType === INPUT_TYPE_FREE_INPUT_WITH_HISTORY) {
                    this.tmpIsUseHistory = true
                }

                this.tmpInputConfig = inputConfig
                this.editInputValueDialog = true
            }
        },
        /**
         *  配置输入框的对话框确定后的回调
         * */
        editInputTypeDialogSave() {
            //校验配置的参数
            if (this.tmpInputConfig.inputType === INPUT_TYPE_USE_YW_INFO
                || this.tmpInputConfig.inputType === INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT) {
                if (!this.tmpInputConfig.valueKey.finished) {
                    this.$message.error('请选择数据源')
                    return
                }
            } else if (this.tmpInputConfig.inputType === INPUT_TYPE_USE_YC_ITEMS) {
                if (!this.tmpInputConfig.valueItems || !this.tmpInputConfig.valueItems.length) {
                    this.$message.error('请输入预存数据')
                    return
                }
            }

            //重新复制防止关闭后被覆盖
            let cfgObj = {...this.tmpInputConfig}
            this.inputCfgInfo[this.tmpInputConfig.id] = cfgObj
            let inputDom = document.getElementById(cfgObj.id)
            console.log(cfgObj)
            //在编辑默认模式下，所有输入框不可编辑
            if (inputDom) {
                inputDom.contentEditable = 'false'
                this.setInputDomInnerText(inputDom, this.getTextOnInputInEditMod(cfgObj))
                inputDom.style.color = this.getColorOnInputInEditMod(cfgObj)
            }
            this.tmpInputConfig = {}
            this.editInputConfigDialog = false
        },

        /**
         *  获取编辑模式下输入框显示的文本
         * */
        getTextOnInputInEditMod(cfgObj) {
            console.log(cfgObj)
            let text = ''
            switch (cfgObj.inputType) {
                case INPUT_TYPE_FREE_INPUT :
                    text = '【自由输入】';
                    break;
                case INPUT_TYPE_FREE_INPUT_WITH_HISTORY :
                    text = '【自由输入+历史提示】';
                    break;
                case INPUT_TYPE_USE_YC_ITEMS :
                    text = `【${cfgObj.valueItems.join('/')}】`;
                    break;
                case INPUT_TYPE_USE_YW_INFO :
                    text = `【${cfgObj.valueText}】`;
                    break;
                case INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT :
                    text = `【${cfgObj.valueText}】`;
                    break;
            }
            return text
        },
        /**
         *  获取编辑模式下输入框颜色
         */
        getColorOnInputInEditMod(cfgObj) {
            let color = ''
            switch (cfgObj.inputType) {
                case INPUT_TYPE_FREE_INPUT :
                    color = colorFreeInput;
                    break;
                case INPUT_TYPE_FREE_INPUT_WITH_HISTORY :
                    color = colorFreeInputWithHistory;
                    break;
                case INPUT_TYPE_USE_YC_ITEMS :
                    color = colorUseYcItems;
                    break;
                case INPUT_TYPE_USE_YW_INFO :
                    color = colorUseYwInfo;
                    break;
                case INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT :
                    color = colorUseYwInfoAndFreeInput;
                    break;
            }
            return color
        },
        /**
         *  输入框内容编辑的对话框确定后的回调
         * */
        editInputValueDialogSave() {
            //dom赋值并更新到配置信息中
            let inputDom = document.getElementById(this.tmpInputConfig.id)
            if (inputDom) {
                this.inputCfgInfo[this.tmpInputConfig.id].value = this.tmpInputValue
                this.setInputDomInnerText(inputDom, this.tmpInputValue)
            }
            //历史数据更新
            if (this.tmpIsUseHistory && this.tmpInputValue) {
                let itemIndex = this.tmpInputHistory.indexOf(this.tmpInputValue)
                if (itemIndex !== 0) {
                    if (itemIndex !== -1) {
                        this.tmpInputHistory.splice(itemIndex, 1)
                    }
                    this.tmpInputHistory.unshift(this.tmpInputValue)

                    //限制长度
                    if (this.tmpInputHistory.length > this.historyMaxLength) {
                        this.tmpInputHistory = this.tmpInputHistory.slice(0, this.historyMaxLength)
                    }
                    // console.log('resItems',resItems)
                    this.history[this.tmpInputConfig.id] = this.tmpInputHistory
                }
            }
            //还原状态
            this.tmpInputValue = ''
            this.tmpInputHistory = []
            this.tmpIsUseHistory = false
            this.tmpInputConfig = {}
            this.editInputValueDialog = false
        },
        /**
         *  打印按钮
         */
        printBtnClick() {
            let content = this.getEditDom()
            let printHtml = content.innerHTML
            const newWin = window.open('', 'newWindow');
            let html = `<html><head><meta charset="utf-8"><title>合同</title><style>${printCss}</style></head><body>${printHtml}</body></html>`
            console.log(html)
            newWin.document.write(html);
            newWin.print();
            newWin.close(); // 打印完成后关闭
        },
        /**
         *  保存按钮
         */
        saveBtnClick() {
            if (this.isEditMode) {
                let dom = this.getEditDom()
                dom.innerHTML = dom.innerHTML.replace(/[\n\r]/g, '<br>')
                saveHtTemplate(this.getEditDom().innerHTML, this.inputCfgInfo).then(res => {
                    this.$message.success('保存成功')
                })
            } else {
                let html = this.getEditDom().innerHTML
                this.ywInfo.htnr = html
                this.ywInfo.inputCfg = this.inputCfgInfo
                saveYwData(html).then(resp => {
                    this.$message.success('保存成功')
                })
                saveHistoryData(this.history)
            }
        },
        /**
         *  获取编辑区域的dom
         */
        getEditDom() {
            let content = this.$refs.pageContent
            if (content instanceof Array) {
                content = content[0]
            }
            return content
        },
        /**
         *  设置输入框显示文本
         */
        setInputDomInnerText(dom, text) {
            if (text) {
                dom.innerHTML = `&nbsp;${text}&nbsp;`
            } else {
                dom.innerHTML = '&nbsp;&nbsp;&nbsp;&nbsp;'
            }
        },

        /**
         *  计算当前页面宽度啊
         *
         */
        onResize() {
            // console.log( window.innerWidth,this.a4WidthPx)
            this.isBiggerThanA4 = window.innerWidth >= this.a4WidthPx
        },

        /**
         * 初始化编辑区域相关属性及事件
         */
        initEditContent() {
            // 定义输入框点击事件
            window[INPUT_CLICK_HANDLER_NAME] = this.inputClickEventHandler
            //设置styleWithCSS
            document.execCommand('styleWithCSS', false, 'true')
            document.execCommand('defaultParagraphSeparator', false, 'p')

            let content = this.getEditDom()
            //绑定粘贴事件
            content.addEventListener('paste', this.onPasteIntoParagraph)
            return content
        },

        /**
         *  初始化合同内容中的数据数据（合同第一次填写时使用）
         */
        initHtContentInputText(htnrHtml, ywInfo) {
            //在填写合同内容时，查询业务信息初始化各个输入框,带入数据
            let htInputIds = htnrHtml.match(/ht-input-\d+/g);
            if (htInputIds && htInputIds instanceof Array && htInputIds.length > 0) {
                //循环所有输入框
                if (htInputIds && htInputIds instanceof Array && htInputIds.length) {
                    for (let inputId of htInputIds) {
                        let inputDomCfg = this.inputCfgInfo[inputId]
                        if (!inputDomCfg) {
                            inputDomCfg = this.getDefaultInputConfigObj(inputId)
                        }


                        let inputDom = document.getElementById(inputId)
                        if (inputDom) {
                            //设置输入框的可编辑状态
                            inputDom.contentEditable = 'false'
                            //设置输入框颜色
                            if (inputDomCfg.inputType === INPUT_TYPE_USE_YW_INFO) {
                                inputDom.style.color = colorNonEditable
                            } else {
                                inputDom.style.color = colorEditable
                            }

                            //自动带入业务数据信息
                            if (inputDomCfg.inputType === INPUT_TYPE_USE_YW_INFO || inputDomCfg.inputType === INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT) {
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
                                if (isFindValue) {
                                    inputDomCfg.value = targetValue
                                    this.setInputDomInnerText(inputDom, targetValue)
                                } else {
                                    inputDomCfg.value = undefined
                                    this.setInputDomInnerText(inputDom)
                                }

                            } else if (inputDomCfg.inputType === INPUT_TYPE_FREE_INPUT_WITH_HISTORY) {
                                if (history && history[inputId]) {
                                    let text = history[inputId]
                                    if (text instanceof Array) {
                                        text = text[0]
                                    }
                                    inputDomCfg.value = text
                                    this.setInputDomInnerText(inputDom, text)
                                } else {
                                    this.setInputDomInnerText(inputDom)
                                }
                            } else {
                                this.setInputDomInnerText(inputDom)
                            }
                        }
                    }
                }
            }
        }
    },
    async mounted() {
        this.a4WidthPx = getA4WidthPx()
        this.isBiggerThanA4 = window.innerWidth >= this.a4WidthPx
        let content = this.initEditContent()
        //如果是非编辑模式，直接获取业务信息进行填充
        if (this.isEditMode) {
            //查询模版配置信息
            let resp = await queryTemplate()
            if (!resp) {
                resp = {}
            }
            if (!resp.html) {
                resp.html = ''
            }
            if (!resp.inputCfg) {
                resp.inputCfg = {}
            }
            //加载已有的内容
            content.innerHTML = resp.html

            //筛选所有输入框的id，重置 id的计数器
            let htIds = resp.html.match(/ht-input-\d+/g);
            if (htIds && htIds instanceof Array && htIds.length > 0) {
                if (htIds && htIds instanceof Array && htIds.length) {
                    let idNumbers = htIds.map((id) => +(id.replace('ht-input-', '')))
                    this.inputId = Math.max(...idNumbers) + 1

                    this.inputCfgInfo = {}
                    // 根据已有的合同id 删除多余配置信息
                    for (let htId of htIds) {
                        if (resp.inputCfg[htId]) {
                            this.inputCfgInfo[htId] = resp.inputCfg[htId]
                        }
                    }
                }
            }

        } else {
            let history = await queryHistoryData()
            let ywInfo = await queryYwInfoData()
            this.ywInfo = ywInfo
            this.history = history

            //如果已经有保存信息，直接加载，否则查询模版信息后初始化
            if (ywInfo.htnr && ywInfo.inputCfg) {
                console.log('已经保存过，不再初始化')
                this.inputCfgInfo = ywInfo.inputCfg
                this.getEditDom().innerHTML = ywInfo.htnr

            } else {
                console.log('首次初始化')
                let queryTemplateResp = await queryTemplate();
                this.inputCfgInfo = queryTemplateResp.inputCfg
                this.getEditDom().innerHTML = queryTemplateResp.html

                this.initHtContentInputText(queryTemplateResp.html, ywInfo)
            }
        }
    }
};
</script>
<style lang="scss">

$ht_template-font-family: SimSun;
$ht-template-page-line-height: 2.25;
$ht-template-container-background-color: #888888;
$ht-template-page-height: 297mm;
$ht-template-page-width: 210mm;
$ht-template_page-padding-top: 2.54cm;
$ht-template_page-padding-bottom: 2.54cm;
$ht-template_page-padding-left: 3cm;
$ht-template_page-padding-right: 3cm;

.mobile-page {
    margin: 10px 0 10px 0 !important;

    .page-content {
        padding: 20px 20px 20px 20px !important;
    }
}

.template-container {
    display: flex;
    justify-content: center;
    box-sizing: content-box;
    overflow: auto;
    height: 100%;
    padding: 0;
    margin: 0;
    background-color: $ht-template-container-background-color;

    .page {
        box-sizing: content-box;
        width: $ht-template-page-width;
        min-height: $ht-template-page-height;
        padding: 0;
        margin: 60px 0 15px 0;
        background-color: #FFFFFF;

        .page-content {
            margin: 0;
            padding: $ht-template_page-padding-top $ht-template_page-padding-right $ht-template_page-padding-bottom $ht-template_page-padding-left;
            font-size: 12pt;
            font-family: $ht_template-font-family;
            line-height: $ht-template-page-line-height;
            min-height: 1.25rem;
            outline: none;

            .page-input {
                color: red;
                outline: none;
                display: inline-block;
                text-indent: 0;

                p {
                    text-indent: 0;
                }
            }

            .page-break {
                color: #bbbbbb;
                font-size: 10pt;
                text-align: center;
                page-break-after: always;
                margin: 30px 0 30px 0;

                span {
                    display: inline-block;
                }
            }

            p {
                padding: 0;
                margin: 0;
                text-indent: 2rem;
                font-size: 12pt;
            }

            h1 {
                padding: 0;
                margin: 0;
                font-size: 42pt;
            }

            h2 {
                padding: 0;
                margin: 0;
                font-size: 36pt;
            }

            h3 {
                padding: 0;
                margin: 0;
                font-size: 26pt;
            }

            h4 {
                padding: 0;
                margin: 0;
                font-size: 22pt;
            }

            h5 {
                padding: 0;
                margin: 0;
                font-size: 18pt;
            }

            h6 {
                padding: 0;
                margin: 0;
                font-size: 14pt;
            }

        }
    }
}

</style>
