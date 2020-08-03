<template>
    <v-container fluid
                 class="pa-0">
        <!--顶部工具条-->
        <v-toolbar v-if="isEditMode"
                   style="position: fixed;left: 0;right: 0;"
                   dense
                   dark>
            <v-divider vertical></v-divider>

            <v-btn text
                   @click="formatBlockBthClick('<h1>')">
                <v-icon>mdi-format-header-1</v-icon>
            </v-btn>
            <v-btn text
                   @click="formatBlockBthClick('<h2>')">
                <v-icon>mdi-format-header-2</v-icon>
            </v-btn>
            <v-btn text
                   @click="formatBlockBthClick('<h3>')">
                <v-icon>mdi-format-header-3</v-icon>
            </v-btn>
            <v-btn text
                   @click="formatBlockBthClick('<h4>')">
                <v-icon>mdi-format-header-4</v-icon>
            </v-btn>
            <v-btn text
                   @click="formatBlockBthClick('<h5>')">
                <v-icon>mdi-format-header-5</v-icon>
            </v-btn>
            <v-btn text
                   @click="formatBlockBthClick('<h6>')">
                <v-icon>mdi-format-header-6</v-icon>
            </v-btn>
            <v-btn text
                   @click="formatBlockBthClick('<p>')">
                <v-icon>mdi-format-paragraph</v-icon>
            </v-btn>

            <v-divider vertical></v-divider>
            <v-btn text
                   @click="boldBtnClick">
                <v-icon>mdi-format-bold</v-icon>
            </v-btn>
            <!--       斜体     -->
            <!--            <v-btn text-->
            <!--                   @click="italicBtnClick">-->
            <!--                <v-icon>mdi-format-italic</v-icon>-->
            <!--            </v-btn>-->
            <!--中划线-->
            <!--            <v-btn text-->
            <!--                   @click="strikeThroughBtnClick">-->
            <!--                <v-icon>mdi-format-strikethrough</v-icon>-->
            <!--            </v-btn>-->
            <!--下划线-->
            <!--            <v-btn text-->
            <!--                   @click="underlineBtnClick">-->
            <!--                <v-icon>mdi-format-underline</v-icon>-->
            <!--            </v-btn>-->
            <!--下角标-->
            <!--            <v-btn text-->
            <!--                   @click="subscriptBtnClick">-->
            <!--                <v-icon>mdi-format-subscript</v-icon>-->
            <!--            </v-btn>-->
            <!--上角标-->
            <!--            <v-btn text-->
            <!--                   @click="superscriptBtnClick">-->
            <!--                <v-icon>mdi-format-superscript</v-icon>-->
            <!--            </v-btn>-->
            <!--清除格式-->
            <v-btn text
                   @click="removeFormatBtnClick">
                <v-icon>mdi-format-clear</v-icon>
            </v-btn>
            <v-divider vertical></v-divider>


            <v-btn text
                   @click="justifyLeftBtnClick">
                <v-icon>mdi-format-align-left</v-icon>
            </v-btn>
            <v-btn text
                   @click="justifyRightBtnClick">
                <v-icon>mdi-format-align-right</v-icon>
            </v-btn>

            <v-btn text
                   @click="justifyCenterBtnClick">
                <v-icon>mdi-format-align-center</v-icon>
            </v-btn>
            <v-btn text
                   @click="justifyFullBtnClick">
                <v-icon>mdi-format-align-justify</v-icon>
            </v-btn>
            <v-divider vertical></v-divider>
            <!--插入输入框按钮-->
            <v-btn @click="insertInputInParagraph"
                   text>
                <v-icon>mdi-function-variant</v-icon>
            </v-btn>
            <v-divider vertical></v-divider>
            <!--分页按钮-->
            <v-btn @click="insertPageBreakInParagraph"
                   text>
                <v-icon>mdi-format-page-break</v-icon>
            </v-btn>
            <v-divider vertical></v-divider>
            <!--开关编辑按钮-->
            <!--            <v-btn @click="isEdit = !isEdit"-->
            <!--                   text>-->
            <!--                <v-icon>{{ isEdit ? 'mdi-lock-open-variant-outline' : 'mdi-lock-outline' }}</v-icon>-->
            <!--            </v-btn>-->
            <v-divider vertical></v-divider>
        </v-toolbar>

        <!--内容编辑区域-->
        <div class="template-container">
            <div ref="page"
                 class="page">
                <div ref="pageContent"
                     class="page-content"
                     :contenteditable="isEdit && isEditMode"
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
                    <v-divider></v-divider>
                    <v-row class="flex mx-8">
                        <v-col cols="12">
                            <v-radio-group v-model="tmpInputConfig.inputType">
                                <v-radio :value="INPUT_TYPE_FREE_INPUT"
                                         label="自由输入"
                                         color="red"
                                         hide-details
                                ></v-radio>
                                <v-radio :value="INPUT_TYPE_FREE_INPUT_WITH_HISTORY"
                                         label="可自由输入有历史数据提示"
                                         color="red"
                                         hide-details
                                ></v-radio>
                                <v-radio :value="INPUT_TYPE_USE_YC_ITEMS"
                                         label="使用预存数据"
                                         color="red"
                                         hide-details
                                ></v-radio>
                                <v-radio :value="INPUT_TYPE_USE_YW_INFO"
                                         label="自动填写业务数据"
                                         color="red"
                                         hide-details
                                ></v-radio>
                                <v-radio :value="INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT"
                                         label="自动填写业务数据并可自由输入"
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
                    <v-divider></v-divider>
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

const INPUT_CLICK_HANDLER_NAME = '__ht_template_input_click_handler__'
const INPUT_TYPE_FREE_INPUT = 'freeInput'
const INPUT_TYPE_FREE_INPUT_WITH_HISTORY = 'freeInputWithHistory'
const INPUT_TYPE_USE_YC_ITEMS = 'useYcItems'
const INPUT_TYPE_USE_YW_INFO = 'useInfo'
const INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT = 'useInfoAndFreeInput'

export default {
    name: 'ht-template-editor',
    components: {
        DataSourceConfig,
        YcItemsConfig,
        ShowYcItems,
        ShowInput,
    },
    data() {
        return {
            INPUT_TYPE_FREE_INPUT,
            INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
            INPUT_TYPE_USE_YC_ITEMS,
            INPUT_TYPE_USE_YW_INFO,
            INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT,
            //控制每个记录的历史数据最大数量
            historyMaxLength : 10,
            //右下角按钮组控制展开
            floatBtnModel: false,
            //编辑开关
            isEdit: false,
            //控制toolbar及其他相关按钮显示
            isEditMode: false,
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
            ywInfo: {},
            history: {},
            //输入框在不同配置下的颜色
            colorFreeInput: 'red',
            colorUseYwInfo: 'blue',
            colorUseYcItems: 'blue',
            colorUseYwInfoAndFreeInput: 'red',
            //
            defaultBlankText: '&nbsp;&nbsp;&nbsp;&nbsp;'
        }
    },
    methods: {
        //测试打印 编辑区所有html
        getParagraphHtml() {
            console.log(this.getEditDom().innerHTML)
        },
        /**
         * 在编辑内容中插入输入框
         */
        insertInputInParagraph() {
            ++this.inputId
            let targetHtml = `<u class="page-input" id='${this.inputIdPrefix + this.inputId}' onclick="${INPUT_CLICK_HANDLER_NAME}('${this.inputIdPrefix + this.inputId}')" contenteditable="false" style="color:${this.colorFreeInput}">&nbsp;&nbsp;&nbsp;&nbsp;</u>`

            let range = window.getSelection().getRangeAt(0);
            // 删除选中文本
            range.deleteContents();
            // 插入文本
            let placeholder = `$@`
            range.insertNode(document.createTextNode(placeholder));

            let content = this.getEditDom()
            //插入的输入模版替换成元素
            content.innerHTML = content.innerHTML.replace(placeholder, targetHtml)
        },
        /**
         * 在编辑内容中插入分页符
         */
        insertPageBreakInParagraph() {
            let targetHtml = `</p><p class="page-break"><span contenteditable="false">--------------- 分 页 ---------------</span></p><p>`
            this.insertHtmlOnRange(targetHtml)
        },
        /**
         *  在光标处 或 选中内容 插入成html
         * */
        insertHtmlOnRange(targetHtml) {
            let range = window.getSelection().getRangeAt(0);
            // 删除选中文本
            range.deleteContents();
            // 插入文本
            let placeholder = '$@'
            range.insertNode(document.createTextNode(placeholder));

            //替换元素
            let content = this.getEditDom()
            content.innerHTML = content.innerHTML.replace(placeholder, targetHtml)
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
                dom.innerHTML = dom.innerHTML.replace(/[\n\r]/g, '<br>')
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
            return {
                //输入框 id
                id: inputId,
                value: '',
                inputType: 'freeInput',
                //业务内容
                valueText: '', //输入框显示的文本
                valueKey: '',  //从业务数据获取数据的key
                //预存内容
                valueItems: [], //可选的值域
            }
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
            this.tmpInputConfig = inputConfig
            if (this.isEditMode) {
                this.editInputConfigDialog = true
            } else {
                this.tmpInputValue = this.tmpInputConfig.value
                this.tmpInputHistory = this.history[inputId] || []
                if(inputConfig.inputType === this.INPUT_TYPE_FREE_INPUT_WITH_HISTORY){
                    this.tmpIsUseHistory = true
                }
                if (inputConfig.inputType !== this.INPUT_TYPE_USE_YW_INFO || inputConfig.inputType !== this.INPUT_TYPE_FREE_INPUT) {
                    this.tmpInputConfig = inputConfig
                    this.editInputValueDialog = true
                }
            }
        },
        /**
         *  配置输入框的对话框确定后的回调
         * */
        editInputTypeDialogSave() {
            //重新复制防止关闭后被覆盖
            let cfgObj = {...this.tmpInputConfig}
            this.inputCfgInfo[this.tmpInputConfig.id] = cfgObj
            let inputDom = document.getElementById(cfgObj.id)
            // console.log(inputDom)
            //在编辑默认模式下，所有输入框不可编辑
            inputDom.contentEditable = 'false'
            if (cfgObj.inputType === this.INPUT_TYPE_FREE_INPUT) {
                inputDom.style.color = this.colorFreeInput
                inputDom.innerHTML = '&nbsp;&nbsp;&nbsp;&nbsp;'

            } else if (cfgObj.inputType === this.INPUT_TYPE_USE_YW_INFO) {
                inputDom.style.color = this.colorUseYwInfo
                inputDom.innerHTML = `【${cfgObj.valueText}】`
            } else if (cfgObj.inputType === this.INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT) {
                inputDom.style.color = this.colorUseYwInfoAndFreeInput
                inputDom.innerHTML = `【${cfgObj.valueText}】`
            } else if (cfgObj.inputType === this.INPUT_TYPE_USE_YC_ITEMS) {
                inputDom.style.color = this.colorUseYcItems
                inputDom.innerHTML = `【点击选择】`
            }
            this.tmpInputConfig = {}
            this.editInputConfigDialog = false
        },

        /**
         *  输入框内容编辑的对话框确定后的回调
         * */
        editInputValueDialogSave() {
            //dom赋值并更新到配置信息中
            let inputDom = document.getElementById(this.tmpInputConfig.id)
            if (inputDom) {
                this.inputCfgInfo[this.tmpInputConfig.id].value = this.tmpInputValue
                inputDom.innerHTML =` ${this.tmpInputValue || this.defaultBlankText} `
            }
            //历史数据更新
            if(this.tmpIsUseHistory && this.tmpInputValue){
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
         *  toolbar 按钮click事件处理
         * @param value
         */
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
                // saveHistoryData(this.history)
            }
        },
        getEditDom() {
            let content = this.$refs.pageContent
            if (content instanceof Array) {
                content = content[0]
            }
            return content
        }
    },
    async mounted() {
        //设置编辑状态
        if (this.$route.params.operate === 'edit') {
            this.isEditMode = true
            this.isEdit = true
        }
        // 定义输入框点击事件
        window[INPUT_CLICK_HANDLER_NAME] = this.inputClickEventHandler
        //设置styleWithCSS
        document.execCommand('styleWithCSS', false, 'true')
        document.execCommand('defaultParagraphSeparator', false, 'p')

        let content = this.getEditDom()
        //绑定粘贴事件
        content.addEventListener('paste', this.onPasteIntoParagraph)

        //如果是非编辑模式，直接获取业务信息进行填充
        let templateId = this.$route.query.id  //模版id
        let ywbh = this.$route.query.ywbh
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
            let idNumbers = htIds.map((id) => +(id.replace('ht-input-', '')))
            this.inputId = Math.max(...idNumbers) + 1

            this.inputCfgInfo = {}
            // 根据已有的合同id 删除多余配置信息
            for (let htId of htIds) {
                if (resp.inputCfg[htId]) {
                    this.inputCfgInfo[htId] = resp.inputCfg[htId]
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

                //在填写合同内容时，查询业务信息初始化各个输入框,带入数据
                let htInputIds = queryTemplateResp.html.match(/ht-input-\d+/g);
                for (let inputId of htInputIds) {
                    let inputDomCfg = this.inputCfgInfo[inputId]
                    if (!inputDomCfg) {
                        inputDomCfg = this.getDefaultInputConfigObj(inputId)
                    }

                    let inputDom = document.getElementById(inputId)
                    if (inputDom) {
                        //设置输入框的可编辑状态
                        if (inputDomCfg.inputType == INPUT_TYPE_FREE_INPUT || inputDomCfg.inputType === INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT) {
                            inputDom.contentEditable = 'true'
                        } else {
                            inputDom.contentEditable = 'false'
                        }

                        //自动带入业务数据信息
                        if (inputDomCfg.inputType === INPUT_TYPE_USE_YW_INFO || inputDomCfg.inputType === INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT) {
                            let keys = inputDomCfg.valueKey.split("#")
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
                                inputDom.innerText = targetValue + ''
                            } else {
                                inputDomCfg.value = undefined
                            }


                        } else if (inputDomCfg.inputType === INPUT_TYPE_FREE_INPUT_WITH_HISTORY) {
                            if (history && history[inputId]) {
                                let text = history[inputId]
                                if (text instanceof Array) {
                                    text = text[0]
                                }
                                if (text) {
                                    inputDom.innerText = text
                                    inputDomCfg.historyValue = text
                                } else {
                                    inputDomCfg.historyValue = undefined
                                }
                            }
                        }
                    }
                }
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
