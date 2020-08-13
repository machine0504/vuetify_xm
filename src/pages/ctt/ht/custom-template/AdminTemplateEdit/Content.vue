<template>
    <v-container fluid
                 v-resize="onResize"
                 class="pa-0">
        <!--顶部工具条-->
        <template-toolbar style="position: fixed;left: 0;right: 0;"
                          :is-has-content="isHasContent"></template-toolbar>
        <!--内容编辑区域-->
        <div :class="isBiggerThanA4? 'template-container' : ''">
            <div ref="page"
                 :class="{'page': isBiggerThanA4}">

                <div ref="pageContent"
                     class="page-content"
                     :class="{'mobile-page': !isBiggerThanA4}"
                     :contenteditable="true"
                     style="outline: none;"
                     :style="{minHeight: A4PxHeight + 'px'}"
                     @keydown="keyDownEventHandler"
                     @input="onInputToParagraph">
                </div>

            </div>
        </div>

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
                                <!--                                <v-radio :value="INPUT_TYPE_USE_YC_ITEMS"-->
                                <!--                                         label="读取预存数据"-->
                                <!--                                         color="red"-->
                                <!--                                         hide-details-->
                                <!--                                ></v-radio>-->
                                <v-radio :value="INPUT_TYPE_USE_YW_INFO"
                                         label="读取申请数据"
                                         color="red"
                                         hide-details
                                ></v-radio>
                                <!--                                <v-radio :value="INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT"-->
                                <!--                                         label="读取申请数据"-->
                                <!--                                         color="red"-->
                                <!--                                         hide-details-->
                                <!--                                ></v-radio>-->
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
            <v-btn v-if="false"
                   fab
                   dark
                   color="green"
                   @click="saveBtnClick">
                另存为
            </v-btn>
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
            <v-btn v-if="false"
                   fab
                   dark
                   color="indigo"
                   @click="getParagraphHtml">
                日志
            </v-btn>

        </v-speed-dial>
    </v-container>
</template>

<script>
import {
    queryHtTemplateById,
    updateHtTemplate, createHtTemplate
} from '@/apis/ctt-ht'
import printCss from './printCss'
import YcItemsConfig from '@/pages/ctt/ht/custom-template/components/YcItemsConfig'
import DataSourceConfig from '@/pages/ctt/ht/custom-template/components/DataSourceConfig'
import TemplateToolbar from '@/pages/ctt/ht/custom-template/components/TemplateToolbarSimple'

import {
    INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
    INPUT_TYPE_FREE_INPUT,
    INPUT_TYPE_USE_YC_ITEMS,
    INPUT_TYPE_USE_YW_INFO,
    INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT,
    INPUT_CLICK_HANDLER_NAME,
    INPUT_TYPE_MONEY_NUMBER_UPPERCASE,
    INPUT_TYPE_USE_YC_ITEMSAndFreeInput,
    colorUseYcItems,
    colorUseYwInfoAndFreeInput,
    colorUseYwInfo,
    colorFreeInput,
    defaultInputConfig,
    colorNonEditable,
    colorEditable, colorFreeInputWithHistory, getA4Px
} from '@/pages/ctt/ht/custom-template/cfg'

export default {
    name: 'ht-template-editor',
    components: {
        TemplateToolbar,
        DataSourceConfig,
        YcItemsConfig,
    },
    props: {
        //合同类型
        htlx: [String, Number],
        //模版ID
        templateId: [String, Number],
        //模版名称
        templateName: String,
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
            //A4页面宽度
            A4PxWidth: 0,
            A4PxHeight: 0,
            isBiggerThanA4: true,
            //是否有内容
            isHasContent: false,
        }
    },
    methods: {
        //测试打印 编辑区所有html
        getParagraphHtml() {
            console.log(this.getEditDom().innerHTML)
        },

        /**
         * 增加键盘按钮事件
         */
        keyDownEventHandler(e) {
            // console.log(e)
            //限制回车换行
            if (e.key === 'Enter') {
                // console.log('enter')
                // e.preventDefault();
            }
        },

        /**
         * 剪切板粘贴事件
         * */
        onPasteIntoParagraph(e) {
            e.preventDefault();
            // let contentOnBlur = (e.originalEvent || e).clipboardData.getData('text');
            // // console.log(contentOnBlur)
            // if (contentOnBlur) {
            //     document.execCommand('insertText', false, contentOnBlur);
            //     let dom = this.getEditDom()
            //     dom.innerHTML = dom.innerHTML.replace(/[\n\r]/g, '<br>') //去掉换行符
            // }
        },
        /**
         *  编辑输入时事件
         * */
        // onInputToParagraph({target: {firstChild}}) {
        //
        //     let dom = this.getEditDom()
        //     if (firstChild && firstChild.nodeType === 3) {
        //         document.execCommand('formatBlock', false, `<p>`)
        //     } else if (dom.innerHTML === '<br>') {
        //         dom.innerHTML = ''
        //     }
        // },
        onInputToParagraph(e) {
            // e.preventDefault();
            // document.execCommand('undo',false,null)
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
                    text = '【读取历史数据】';
                    break;
                case INPUT_TYPE_USE_YC_ITEMS :
                    text = `【${cfgObj.valueItems.join('】【')}】`;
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

            let dom = this.getEditDom()
            console.log('save', dom.innerHTML)
            updateHtTemplate(this.templateId, this.htlx, this.templateName, {
                html: this.getEditDom().innerHTML,
                inputCfg: this.inputCfgInfo
            }).then(() => {
                this.$message.success('保存成功')
            })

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
         *  计算当前页面宽度啊
         *
         */
        onResize() {
            // console.log( window.innerWidth,this.a4WidthPx)
            this.isBiggerThanA4 = window.innerWidth >= this.A4PxWidth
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
        //获取A4 像素大小
        let A4Px = getA4Px()
        this.A4PxHeight = A4Px.height
        this.A4PxWidth = A4Px.width
        this.isBiggerThanA4 = window.innerWidth >= this.A4PxWidth


        let content = this.initEditContent()


        //查询模版配置信息
        let resp = await queryHtTemplateById(this.templateId)
        console.log(resp)
        let editContentHtml, editInputCfg

        editContentHtml = resp.mbnr.html
        if (editContentHtml) {
            this.isHasContent = true
        } else {
            this.isHasContent = false
        }
        editInputCfg = resp.mbnr.inputCfg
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
    },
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
    padding: 20px 20px 20px 20px !important;
    width: 100% !important;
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
            //padding: 20px;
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
            }
        }
    }
}

</style>
