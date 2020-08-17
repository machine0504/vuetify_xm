<template>
    <v-container fluid
                 v-resize="onResize"
                 class="pa-0">
        <!--顶部工具条-->
        <template-toolbar style="position: fixed;left: 0;right: 0;"></template-toolbar>
        <!--内容编辑区域-->
        <div :class="isBiggerThanA4? 'template-container' : ''">
            <div ref="page"
                 :class="isBiggerThanA4 ? 'page': ''">
                <div ref="pageContent"
                     class="page-content"
                     :class="{'mobile-page-content': !isBiggerThanA4}"
                     :contenteditable="true"
                     style="outline: none;"
                     :style="{minHeight: A4PxHeight + 'px'}">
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
                                        :text.sync="tmpInputConfig.valueText"
                                        :htlx="htlx"></data-source-config>
                    <yc-items-config v-if="tmpInputConfig.inputType === INPUT_TYPE_USE_YC_ITEMS"
                                     v-model="tmpInputConfig.valueItems"></yc-items-config>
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
                   @click="saveOtherBtnClick">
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

        <!--选择模版dialog-->
        <v-dialog v-model="isShowTemplateSelectDialog"
                  persistent
                  max-width="500">
            <v-card>
                <v-card-title>选择模版</v-card-title>
                <v-card-text class="pa-0">
                    <v-divider></v-divider>
                    <v-radio-group v-model="radioSelected"
                                   class="pa-0 ma-0"
                                   style="max-height: 250px;overflow: auto">
                        <v-radio
                            v-for="(item ,index ) in htTemplateList"
                            :key="index"
                            :value="index"
                            class="px-8 pt-4"
                        >
                            <template #label>
                                {{ item.htmc }}
                                <v-chip color="pink"
                                        small
                                        class="ml-2"
                                        @click="deleteTemplate(item.id)">
                                    删除
                                </v-chip>
                            </template>
                        </v-radio>
                    </v-radio-group>
                    <v-divider></v-divider>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn v-show="!isInputNewTemplate"
                           color="primary"
                           class="mr-4"
                           @click="isShowTemplateSelectDialog  = false">
                        新增空白模版
                    </v-btn>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="templateSelectDialogBtnHandler">
                        使用选中模版
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>

        <!--保存、另存为dialog-->
        <v-dialog v-model="isShowNewTemplateNameDialog"
                  persistent
                  max-width="500">
            <v-card>
                <v-card-title>保存模版</v-card-title>
                <v-card-text class="pa-0">
                    <v-divider></v-divider>
                    <v-text-field
                        v-model="newTemplateName"
                        class="px-2"
                        hide-details
                        prefix="模版名称："></v-text-field>
                    <v-divider></v-divider>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="isShowNewTemplateNameDialog  = false">
                        取消
                    </v-btn>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="newTemplateNameDialogBtnHandler">
                        确认
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>


    </v-container>
</template>

<script>
import {
    queryHtTemplateById,
    updateHtTemplate,
    createHtTemplate,
    deleteHtTemplate,
    queryHtTemplateList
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
    colorUseYcItems,
    colorUseYwInfoAndFreeInput,
    colorUseYwInfo,
    colorFreeInput,
    defaultInputConfig,
    colorFreeInputWithHistory,
    getA4Px, pagePrint
} from '@/pages/ctt/ht/custom-template/cfg'

export default {
    name: 'ht-template-editor',
    components: {
        TemplateToolbar,
        DataSourceConfig,
        YcItemsConfig,
    },
    data() {
        return {
            INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
            INPUT_TYPE_FREE_INPUT,
            INPUT_TYPE_USE_YC_ITEMS,
            INPUT_TYPE_USE_YW_INFO,
            INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT,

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
            //A4页面宽度
            A4PxWidth: 0,
            A4PxHeight: 0,
            isBiggerThanA4: true,

            //传递到content界面属性
            //合同类型
            htlx: '',
            //模版ID
            templateId: '',
            //模版名称
            templateName: '',
            //控制页面
            isShowTemplateSelectDialog: false,
            isInputNewTemplate: false,
            radioSelected: '',
            htTemplateList: [],

            //保存、另存为填写模版名称dialog
            isShowNewTemplateNameDialog: false,
            //input model
            newTemplateName: '',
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
         *  打印按钮
         */
        printBtnClick() {
            pagePrint(printCss, this.getEditDom().innerHTML)
        },
        /**
         *  保存按钮
         */
        saveBtnClick() {
            if (this.templateId && this.templateName) {
                console.log('update', this.getEditDom().innerHTML)
                updateHtTemplate(this.templateId, this.htlx, this.templateName, {
                    html: this.getEditDom().innerHTML,
                    inputCfg: this.inputCfgInfo
                }).then(() => {
                    this.$message.success('保存成功')
                })
            } else {
                this.isShowNewTemplateNameDialog = true
            }
        },
        newTemplateNameDialogBtnHandler() {
            if (this.newTemplateName) {
                createHtTemplate(this.htlx, this.newTemplateName, {
                    html: this.getEditDom().innerHTML,
                    inputCfg: this.inputCfgInfo
                }).then(data => {
                    this.templateName = data.htmc
                    this.templateId = data.id
                    this.isShowNewTemplateNameDialog = false
                    this.newTemplateName = ''
                    this.$message.success('保存成功')
                })
            } else {
                this.$message.error('请输入模版名称')
            }
        },
        /**
         *  另存为 按钮点击事件
         */
        saveOtherBtnClick() {
            this.isShowNewTemplateNameDialog = true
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

        templateSelectDialogBtnHandler() {
            this.templateId = this.htTemplateList[this.radioSelected].id
            this.templateName = this.htTemplateList[this.radioSelected].htmc
            this.isShowTemplateSelectDialog = false
            this.initTemplateByTemplateId()
        },
        createNewTemplate() {
            if (this.newTemplateName) {
                createHtTemplate(this.htlx, this.newTemplateName, {html: '', inputCfg: {}}).then(data => {
                    this.templateId = data.id
                    this.templateName = data.htmc
                    this.isShowTemplateEdit = true
                })
            } else {
                this.$message.error('请填写模版标题')
            }
        },
        deleteTemplate(id) {
            deleteHtTemplate(id).then(data => {
                this.queryHtTemplateList()
            })
        },
        queryHtTemplateList() {
            //查询合同模版列表
            queryHtTemplateList(this.htlx).then(data => {
                if (!(data instanceof Array) || data.length === 0) {
                    //直接显示
                    this.initTemplateByTemplateId()
                } else {
                    this.htTemplateList = data
                    this.isShowTemplateSelectDialog = true
                }
            })
        },
        /**
         *  保存、另存为 填写名称dialog确定后回调
         */
        newTemplateNameDialogSaveBtnHandler() {
            this.saveBtnClick()
        },
        /**
         *  根据模版ID初始化编辑界面
         * @returns {Promise<void>}
         */
        async initTemplateByTemplateId() {
            let content = this.initEditContent()
            //查询模版配置信息
            if (this.templateId) {
                let resp = await queryHtTemplateById(this.templateId)
                console.log(resp)
                let editContentHtml, editInputCfg

                editContentHtml = resp.mbnr.html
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
            }
        }
    },
    mounted() {
        //获取A4 像素大小
        let A4Px = getA4Px()
        this.A4PxHeight = A4Px.height
        this.A4PxWidth = A4Px.width
        this.isBiggerThanA4 = window.innerWidth >= this.A4PxWidth


        //路由获取参数信息
        this.htlx = this.$route.query.htlx
        this.templateId = this.$route.query.id
        this.templateName = this.$route.query.name

        if (!this.templateId) {
            this.queryHtTemplateList()
        } else {
            this.initTemplateByTemplateId()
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


.mobile-page-content {
    padding: 60px 20px 20px 20px !important;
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
