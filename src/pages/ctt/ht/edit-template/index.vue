<template>
    <v-sheet>
        <v-sheet color="editor"
                 class="mx-3"
                 elevation="1">
            <v-sheet class="py-2 px-2"
                     elevation="0"
                     color="grey lighten-3"
                     style="visibility: hidden;display: flex;flex-wrap: wrap;margin-top: 6px"
                     light>
                <v-btn v-for="i in toolbarBtnNumber"
                       :key="i"
                       icon>
                    <v-icon color="primary">{{ toolbarHandler.h1.icon }}</v-icon>
                </v-btn>
            </v-sheet>
            <v-sheet class="py-2 px-2 toolbar"
                     style="flex-wrap: wrap;display: flex"
                     elevation="0"
                     light>
                <v-select v-model="selectionParagraphFontFamily"
                          :items="fontFamilyItems"
                          style="width: 70px"
                          hide-details
                          dense
                          flat
                          @change="onFontFamilySelectChange"></v-select>
                <v-select v-model="selectionParagraphFontSize"
                          :items="fontSizeItems"
                          style="width: 70px"
                          hide-details
                          dense
                          flat
                          @change="onFontSizeSelectChange"></v-select>
                <v-divider vertical ></v-divider>
                <v-btn icon
                       @click="toolbarHandler.h1.click"
                       :disabled="!isEditable">
                    <v-icon color="primary">{{ toolbarHandler.h1.icon }}</v-icon>
                </v-btn>

                <v-btn icon
                       @click="toolbarHandler.h2.click"
                       :disabled="!isEditable">
                    <v-icon color="primary">{{ toolbarHandler.h2.icon }}</v-icon>
                </v-btn>
                <v-btn icon
                       @click="toolbarHandler.h3.click"
                       :disabled="!isEditable">
                    <v-icon color="primary">{{ toolbarHandler.h3.icon }}</v-icon>
                </v-btn>
                <v-divider vertical></v-divider>
                <v-btn icon
                       @click="toolbarHandler.p.click"
                       :disabled="!isEditable">
                    <v-icon color="primary">{{ toolbarHandler.p.icon }}</v-icon>
                </v-btn>
                <v-divider vertical></v-divider>
                <v-btn icon
                       @click="toolbarHandler.bold.click"
                       :disabled="!isEditable">
                    <v-icon color="primary">{{ toolbarHandler.bold.icon }}</v-icon>
                </v-btn>
                <v-btn icon
                       @click="toolbarHandler.italic.click"
                       :disabled="!isEditable">
                    <v-icon color="primary">{{ toolbarHandler.italic.icon }}</v-icon>
                </v-btn>
                <v-btn icon
                       @click="toolbarHandler.clear.click"
                       :disabled="!isEditable">
                    <v-icon color="primary">{{ toolbarHandler.clear.icon }}</v-icon>
                </v-btn>
                <v-divider vertical></v-divider>

                <v-btn icon
                       @click="toolbarHandler.alignLeft.click"
                       :disabled="!isEditable">
                    <v-icon color="primary">{{ toolbarHandler.alignLeft.icon }}</v-icon>
                </v-btn>

                <v-btn icon
                       @click="toolbarHandler.alignCenter.click"
                       :disabled="!isEditable">
                    <v-icon color="primary">{{ toolbarHandler.alignCenter.icon }}</v-icon>
                </v-btn>

                <v-btn icon
                       @click="toolbarHandler.alignRight.click"
                       :disabled="!isEditable">
                    <v-icon color="primary">{{ toolbarHandler.alignRight.icon }}</v-icon>
                </v-btn>
                <v-divider vertical></v-divider>
                <v-btn icon
                       @click="onIndentIncreaseBtnClick"
                       :disabled="!isEditable">
                    <v-icon color="primary">mdi-format-indent-increase</v-icon>
                </v-btn>
                <v-btn icon
                       @click="onIndentDecreaseBtnClick"
                       :disabled="!isEditable">
                    <v-icon color="primary">mdi-format-indent-decrease</v-icon>
                </v-btn>
                <v-divider vertical></v-divider>
                <v-btn icon
                       @click="insertPageBreakInParagraph"
                       :disabled="!isEditable">
                    <v-icon color="primary">mdi-format-page-break</v-icon>
                </v-btn>
                <v-btn icon
                       @click="insertHtInputIntoParagraph"
                       :disabled="!isEditable">
                    <v-icon color="primary">mdi-form-textbox</v-icon>
                </v-btn>
                <!--                <v-btn icon-->
                <!--                       @click="insertSignAreaInParagraph"-->
                <!--                       :disabled="!isEditable">-->
                <!--                    <v-icon color="primary">mdi-fingerprint</v-icon>-->
                <!--                </v-btn>-->
                <v-divider vertical></v-divider>
                <v-btn icon
                       @click="getEditorHtml"
                       :disabled="!isEditable">
                    <v-icon color="primary">mdi-file-pdf-outline</v-icon>
                </v-btn>
                <v-btn icon
                       @click="printBtnClick"
                       :disabled="!isEditable">
                    <v-icon color="primary">mdi-printer</v-icon>
                </v-btn>

            </v-sheet>

            <!--内容编辑区域-->
            <div ref="pageContent"
                 class="page-content"
                 :contenteditable="isEditable ? 'true' : 'false'"
                 @keydown="onContentDivSelect"
                 @click="onContentDivSelect"
                 @input="onInputToParagraph">
            </div>
        </v-sheet>
        <!--输入框编辑dialog-->
        <v-dialog v-model="editInputConfigDialog"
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
                                         label="读取历史数据"
                                         color="red"
                                         hide-details
                                ></v-radio>
                                <v-radio :value="INPUT_TYPE_USE_YW_INFO"
                                         label="读取申请数据"
                                         color="red"
                                         hide-details
                                ></v-radio>
                            </v-radio-group>
                        </v-col>
                    </v-row>
                    <data-source-config v-if="tmpInputConfig.inputType === INPUT_TYPE_USE_YW_INFO  "
                                        v-model="tmpInputConfig.valueKey"
                                        :text.sync="tmpInputConfig.valueText"
                                        :htlx="htlx"></data-source-config>
                    <v-divider class="mt-2"></v-divider>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <!--                    <v-btn color="primary"-->
                    <!--                           class="mr-4"-->
                    <!--                           @click="editInputConfigDialog = false">取消-->
                    <!--                    </v-btn>-->
                    <v-btn color="primary"
                           class="mr-4"
                           @click="editInputTypeDialogSave">确认
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>

        <v-btn v-if="isEditable"
               @click="saveBtnClick"
               fixed
               fab
               bottom
               right
               dark
               color="primary">
            保存
        </v-btn>
    </v-sheet>
</template>

<script>
import {
    INPUT_TYPE_FREE_INPUT,
    INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
    INPUT_TYPE_USE_YW_INFO,
    INPUT_CLICK_HANDLER_NAME,
    toolbarHandler,
    WD_KEY_MC_CONTENT,
    WD_KEY_LB_CONTENT,
    WD_KEY_LB_INPUT,
    keyValue2InputConfig,
    inputConfig2KeyValue,
    defaultContentWdKeyValue,
    fontFamilyItems,
    fontSizeItems,
} from '@/pages/ctt/ht/edit-template/cfg'
import {
    colorFreeInput,
    colorFreeInputWithHistory,
    colorUseYwInfo,
    defaultInputConfig,
    pagePrint
} from '@/pages/ctt/ht/edit-template/cfg'
import printCss from '@/pages/ctt/ht/edit-template/printCss'
import {updateWd, queryWdkeyandvalueByWdbm} from '@/apis/ctt-ht'
import DataSourceConfig from '@/pages/ctt/ht/edit-template/components/DataSourceConfig'


export default {
    name: "editTemplate",
    components: {
        DataSourceConfig
    },
    data() {
        return {
            toolbarHandler,
            INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
            INPUT_TYPE_FREE_INPUT,
            INPUT_TYPE_USE_YW_INFO,
            //控制是否可编辑
            isEditable: false,
            //toolbar按钮数量
            toolbarBtnNumber: 20,
            //toolbar上显示字体及大小
            selectionParagraphFontFamily: 'SimSun',
            selectionParagraphFontSize: '16px',
            fontFamilyItems,
            fontSizeItems,
            tmpSelectionParagraphNode: null,
            //模版ID对应wdbm
            templateId: '',
            //合同类型对应 wjlx
            htlx: '',
            //右下角按钮组控制展开
            floatBtnModel: false,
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
            //缓存查到的html对应keyValue对象
            contentKeyValueObj: null,
            //缓存文档信息
            wdObj: null,
        }
    },
    methods: {
        getEditorHtml() {
            console.log(this.html)
        },
        //监听编辑区域select时间，实时获取字体样式信息
        onContentDivSelect(){
            // console.log('select')
            let pNode = this.getSelectionParagraph()
            // console.log(pNode)
            if(pNode){
                this.tmpSelectionParagraphNode = pNode
                let fontFamily = this.getDomStyle(pNode,'fontFamily')
                let fontSize = this.getDomStyle(pNode,'fontSize')
                this.selectionParagraphFontSize = fontSize
                this.selectionParagraphFontFamily = fontFamily

                console.log('style',fontFamily,fontSize)
            }
        },
        //设置字体大小
        onFontSizeSelectChange(){
            let pNode = this.getSelectionParagraph()
            pNode = pNode || this.tmpSelectionParagraphNode
            if(pNode){
                pNode.style.fontSize = this.selectionParagraphFontSize
            }
        },
        //设置字体
        onFontFamilySelectChange(){
            let pNode = this.getSelectionParagraph()
            pNode = pNode || this.tmpSelectionParagraphNode
            if(pNode){
                pNode.style.fontFamily = this.selectionParagraphFontFamily
            }
        },
        //缩进
        onIndentDecreaseBtnClick() {
            let pNode = this.getParentParagraphNode(window.getSelection().anchorNode)
            console.log(pNode)
            if (pNode) {
                pNode.classList.remove('text-indent')
            }
        },
        onIndentIncreaseBtnClick() {
            let pNode = this.getParentParagraphNode(window.getSelection().anchorNode)
            if (pNode) {
                pNode.classList.add('text-indent')
            }
        },
        /**
         * 获取dom的内联样式
         */
        getDomStyle(dom,name){
            return window.getComputedStyle?getComputedStyle(dom , null)[name]:dom.currentStyle[name];
        },
        /**
         * 获取光标所在的段落dom对象
         */
        getSelectionParagraph(){
            if(window.getSelection() && window.getSelection().anchorNode){
                return this.getParentParagraphNode(window.getSelection().anchorNode)
            }
            return null
        },
        getParentParagraphNode(node) {
            let parent = node.parentElement
            if(parent){
                if (parent.nodeName === 'P') {
                    return parent
                } else if (parent.nodeName === 'DIV') {
                    return null
                } else {
                    return this.getParentParagraphNode(parent)
                }
            }
            return  null

        },
        /**
         * 在编辑内容中插入分页符
         */
        insertPageBreakInParagraph() {
            if (!this.isEditable) {
                return
            }
            //获取父节点的名称
            let parentElementName = window.getSelection().anchorNode.parentElement.nodeName
            let targetHtml = `<div class="page-break" contenteditable="false"><span contenteditable="false">--------------- 分 页 ---------------</span></div><p><br></p>`
            if (parentElementName !== 'DIV') {
                targetHtml = `</${parentElementName}>${targetHtml}<${parentElementName}>`
            }
            let range = window.getSelection().getRangeAt(0);
            // 删除选中文本
            range.deleteContents();

            // 插入文本
            let placeholder = '@$@'
            range.insertNode(document.createTextNode(placeholder));

            //替换元素
            let content = this.getEditDom()
            console.log(content.innerHTML.replace(placeholder, targetHtml))
            content.innerHTML = content.innerHTML.replace(placeholder, targetHtml)
        },

        /**
         * 插入图片
         */
        insertSignAreaInParagraph() {
            if (!this.isEditable) {
                return
            }
            //获取父节点的名称
            let parentElementName = window.getSelection().anchorNode.parentElement.nodeName
            let targetHtml = `<img class="fingerprint" src="https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=2774391408,3578926483&fm=26&gp=0.jpg"></img>`
            if (parentElementName !== 'DIV') {
                targetHtml = `</${parentElementName}>${targetHtml}<${parentElementName}>`
            }
            let range = window.getSelection().getRangeAt(0);
            // 删除选中文本
            range.deleteContents();

            // 插入文本
            let placeholder = '@$@'
            range.insertNode(document.createTextNode(placeholder));

            //替换元素
            let content = this.getEditDom()
            console.log(content.innerHTML.replace(placeholder, targetHtml))
            content.innerHTML = content.innerHTML.replace(placeholder, targetHtml)
        },


        insertHtInputIntoParagraph() {
            ++this.inputId
            let inputId = this.inputId
            let inputIdPrefix = this.inputIdPrefix
            //根据默认输入框配置，获取输入框的 颜色 显示内容
            let color = this.getColorOnInputInEditMod(defaultInputConfig)
            let inputText = this.getTextOnInputInEditMod(defaultInputConfig)

            let targetHtml = `<u class="page-input " id='${inputIdPrefix + inputId}' onclick="${INPUT_CLICK_HANDLER_NAME}('${inputIdPrefix + inputId}')" contenteditable="false" style="color:${color}">${inputText}</u>`

            let range = window.getSelection().getRangeAt(0);
            // 删除选中文本
            range.deleteContents();
            // document.execCommand('insertHtml',false,targetHtml)
            let span = document.createElement('span')
            span.innerHTML = targetHtml
            range.insertNode(span.childNodes[0])
            window.getSelection().empty()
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
         * 获取默认的输入框配置参数对象
         *
         * */
        getDefaultInputConfigObj(inputId) {
            return {...defaultInputConfig, valueKey: {...defaultInputConfig.valueKey}, id: inputId}
        },
        /**
         * 单击输入框后显示 编辑变量 对话框 或者输入选择对话框
         * @param event
         */
        inputClickEventHandler(event) {
            if (!this.isEditable) {
                return
            }
            let inputId = event
            if (event instanceof Event) {
                inputId = event.target['id']
            } else {
                let dom = document.getElementById(inputId)
                let classList = dom.classList
                console.log('classList', classList)
            }
            let inputConfig = this.inputCfgInfo[inputId]
            if (!inputConfig) {
                inputConfig = this.getDefaultInputConfigObj(inputId)
                this.inputCfgInfo[inputId] = inputConfig
            }

            this.tmpInputConfig = inputConfig
            this.editInputConfigDialog = true
        },
        /**
         *  配置输入框的对话框确定后的回调
         * */
        editInputTypeDialogSave() {
            //校验配置的参数
            if (this.tmpInputConfig.inputType === INPUT_TYPE_USE_YW_INFO) {
                if (!this.tmpInputConfig.valueKey.finished) {
                    this.$message.error('请选择数据源')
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
                    text = '【读取历史数据】';
                    break;
                case INPUT_TYPE_USE_YW_INFO :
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
                case INPUT_TYPE_USE_YW_INFO :
                    color = colorUseYwInfo;
                    break;
            }
            return color
        },

        /**
         *  打印按钮
         */
        printBtnClick() {
            pagePrint(printCss, this.getEditDom().innerHTML)
        },
        /**
         *  保存按钮
         */
        saveBtnClick() {
            if (this.templateId) {
                console.log('update', this.getEditDom().innerHTML)

                let keyValueList = []
                //添加html
                keyValueList.push({...this.contentKeyValueObj, value: this.getEditDom().innerHTML})

                //添加inputCfg
                for (let key in this.inputCfgInfo) {
                    keyValueList.push(inputConfig2KeyValue(this.inputCfgInfo[key]))
                }
                let wdObj = {...this.wdObj, keyvalue: keyValueList}
                updateWd(wdObj).then(resp => {
                    this.$message.success('保存成功')
                })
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
                dom.innerHTML = `${text}`
            } else {
                dom.innerHTML = '&nbsp;&nbsp;&nbsp;&nbsp;'
            }
        },
        /**
         *  编辑输入时事件
         * */
        onInputToParagraph({target: {firstChild}}) {
            console.log('input')
            let dom = this.getEditDom()
            if (firstChild && firstChild.nodeType === 3) {
                document.execCommand('formatBlock', false, `<p>`)
            } else if (dom.innerHTML === '<br>') {
                dom.innerHTML = ''
            }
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
    },
    async mounted() {
        //路由获取参数信息
        this.templateId = this.$route.query.wdbm
        console.log(this.templateId)

        let content = this.initEditContent()
        //查询模版配置信息
        if (this.templateId) {
            let resp = await queryWdkeyandvalueByWdbm(this.templateId)
            console.log('resp', resp)

            resp = resp || {}
            this.wdObj = resp
            this.htlx = resp.wdlb

            //根据报文判断是否可编辑
            if (resp.zt === 0 && resp.hdwzh === '首活动') {
                this.isEditable = true
            }

            resp.keyvalue = resp.keyvalue || []
            let editContentHtml = ''
            let editInputCfg = {}
            for (let keyValueObj of resp.keyvalue) {
                if (keyValueObj.keymc === WD_KEY_MC_CONTENT && keyValueObj.keylb === WD_KEY_LB_CONTENT) {
                    editContentHtml = keyValueObj.value
                    //缓存
                    this.contentKeyValueObj = keyValueObj
                } else if (keyValueObj.keylb === WD_KEY_LB_INPUT) {
                    editInputCfg[keyValueObj.keymc] = keyValue2InputConfig(this.htlx, keyValueObj)
                }
            }

            //初次加载没有内容节点
            if (!this.contentKeyValueObj) {
                this.contentKeyValueObj = {...defaultContentWdKeyValue}
            }

            //加载已有的内容
            content.innerHTML = editContentHtml

            //筛选所有输入框的id，重置 id的计数器
            let htIds = [];
            if (editContentHtml) {
                htIds = editContentHtml.match(/ht-input-\d+/g);
                htIds = [...new Set(htIds)]
            }
            console.log(htIds)
            if (htIds && htIds.length) {
                let idNumbers = htIds.map((id) => +(id.replace('ht-input-', '')))
                this.inputId = Math.max(...idNumbers) + 1
            }
            console.log(htIds)
            this.inputCfgInfo = {}
            // 根据已有的合同id 删除多余配置信息
            for (let htId of htIds) {
                // console.log(htId,resp.mbnr.inputCfg)
                if (editInputCfg[htId]) {
                    this.inputCfgInfo[htId] = editInputCfg[htId]
                }
            }
        } else {
            this.$message.error('未获取到文档编码')
        }

    },
}
</script>

<style lang="scss">

.editor {
    min-height: 400px;
    margin-top: 3px;

    .toolbar {
        position: fixed;
        left: 12px;
        right: 12px;
        top: 55px;
        background-color: #DCE775;
    }

    .page-content {
        height: 100%;
        padding: 20px;
        margin: 0;
        outline: none;
        font-size: 12pt;
        font-family: SimSun;
        line-height: 1.5;
        min-height: 300px;

        .text-indent {
            text-indent: 2rem;
        }

        .page-break {
            margin: 0 !important;
            padding: 0;
            color: #bbbbbb;
            font-size: 10pt;
            text-align: center;
            margin: 30px 0 30px 0;
        }

        .fingerprint {
            width: 100px;
            height: 100px;
        }

        p {
            margin: 0;
            padding: 0;
            font-size: 12pt;
        }

        h1 {
            margin: 0;
            padding: 0;
            font-size: 42pt;
        }

        h2 {
            margin: 0;
            padding: 0;
            font-size: 36pt;
        }

        h3 {
            margin: 0;
            padding: 0;
            font-size: 26pt;
        }
    }
}
</style>
