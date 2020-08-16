<template>
    <v-container fluid
                 v-resize="onResize"
                 class="pa-0">
        <!--内容编辑区域-->
        <div :class="isBiggerThanA4? 'template-container' : ''">
            <div ref="page"
                 class="no-toolbar"
                 :class="{'page': isBiggerThanA4}">
                <div ref="pageContent"
                     class="page-content"
                     :class="{'mobile-page': !isBiggerThanA4}"
                     :contenteditable="false"
                     :style="{minHeight: A4PxHeight + 'px'}">
                </div>
            </div>
        </div>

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

        <!--输入框提示信息-->
        <v-dialog v-model="editInputValueDialog"
                  persistent
                  max-width="500">
            <v-card>
                <v-card-title >输入内容</v-card-title>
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

        <!--模版选择dialog-->
        <v-dialog v-model="isShowTemplateSelectDialog"
                  persistent
                  max-width="500">
            <v-card>
                <v-card-title >选择模版</v-card-title>
                <v-card-text class="pa-0">
                    <v-divider></v-divider>
                    <v-radio-group v-if="!errorMsg"
                                   v-model="radioSelected"
                                   class="pa-0 ma-0"
                                   style="max-height: 250px;overflow: auto">
                        <v-radio
                            v-for="(item ,index ) in htTemplateList"
                            :key="index"
                            :label="item.htmc"
                            :value="index"
                            class="px-8 pt-4"
                        ></v-radio>
                    </v-radio-group>
                    <div class="py-4 px-8"
                         v-else>
                        {{ errorMsg }}
                    </div>
                    <v-divider></v-divider>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="primary"
                           class="mr-4"
                           :disabled="errorMsg !== ''"
                           @click="OkBtnClick">
                        确认
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-container>
</template>

<script>
import {
    queryContractHistoryData,
    saveContractHistoryData,
    saveContractData,
    queryContractDataByYwbh,
    queryHtTemplateById,
    queryHtTemplateList, queryContractBaseData
} from '@/apis/ctt-ht'
import printCss from './printCss'
import YcItemsConfig from '@/pages/ctt/ht/custom-template/components/YcItemsConfig'
import DataSourceConfig from '@/pages/ctt/ht/custom-template/components/DataSourceConfig'
import ShowYcItems from '@/pages/ctt/ht/custom-template/components/ShowYcItems'
import ShowInput from '@/pages/ctt/ht/custom-template/components/ShowInput'

import {
    INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
    INPUT_TYPE_FREE_INPUT,
    INPUT_TYPE_USE_YC_ITEMS,
    INPUT_TYPE_USE_YW_INFO,
    INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT,
    INPUT_CLICK_HANDLER_NAME,
    INPUT_TYPE_MONEY_NUMBER_UPPERCASE,
    INPUT_TYPE_USE_YC_ITEMSAndFreeInput,
    defaultInputConfig,
    colorNonEditable,
    colorEditable, getA4Px, pagePrint
} from '@/pages/ctt/ht/custom-template/cfg'
import {ywInfoTranslate} from '@/pages/ctt/ht/custom-template/ywinfoCfg'

export default {
    name: 'ht-editor',
    components: {
        ShowYcItems,
        ShowInput,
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
            //模版中输入框计数ID前缀
            inputIdPrefix: 'ht-input-',
            //存储个输入框的配置信息
            inputCfgInfo: {},
            //存储当前操作的输入框的配置信息（dialog使用）
            tmpInputConfig: {},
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
            //合同模版选择相关变量
            //合同类型
            htlx: '',
            //业务编号
            ywbh: '',
            //模版ID
            templateId: '',
            //模版名称
            templateName: '',
            isShowTemplateSelectDialog: false,
            radioSelected: '',
            htTemplateList: [],
            errorMsg: '',
            //无值时占位符
            placeholder: '/',
        }
    },
    computed: {},
    methods: {
        //测试打印 编辑区所有html
        getParagraphHtml() {
            console.log(this.getEditDom().innerHTML)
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
            }
            let inputConfig = this.inputCfgInfo[inputId]
            if (!inputConfig) {
                inputConfig = this.getDefaultInputConfigObj(inputId)
                this.inputCfgInfo[inputId] = inputConfig
            }
            if (inputConfig.inputType !== INPUT_TYPE_USE_YW_INFO) {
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
            pagePrint(printCss,this.getEditDom().innerHTML)
        },
        /**
         *  保存按钮
         */
        saveBtnClick() {
            this.ywInfo.htnr = this.getEditDom().innerHTML
            this.ywInfo.inputCfg = this.inputCfgInfo
            saveContractData(this.ywInfo).then(() => {
                this.$message.success('保存成功')
            })
            saveContractHistoryData(this.htlx, this.history)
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
                dom.innerHTML = `&nbsp;&nbsp;${this.placeholder}&nbsp;&nbsp;`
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
         *  初始化合同内容中的数据数据（合同第一次填写时使用）
         */
        initHtContentInputText(htnrHtml, ywInfo) {
            //在填写合同内容时，查询业务信息初始化各个输入框,带入数据
            let htInputIds = []
            if (htnrHtml) {
                htInputIds = htnrHtml.match(/ht-input-\d+/g);
                htInputIds = new Set(htInputIds)
            }
            console.log(htInputIds)

            //循环所有输入框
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
                        if (this.history && this.history[inputId]) {
                            let text = this.history[inputId]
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
        },
        /**
         * 合同展示页面初始化
         */
        async contractInitOnMounted() {
            //绑定click事件
            window[INPUT_CLICK_HANDLER_NAME] = this.inputClickEventHandler

            let history = await queryContractHistoryData(this.htlx)
            // let ywInfo = await queryContractDataByYwbh({
            //     ywbh: this.ywbh,
            //     htlx: this.htlx,
            // })
           let ywInfo =  await queryContractBaseData(this.htlx,this.ywbh)
            console.log('baseData',ywInfo)
            ywInfo = ywInfoTranslate(this.htlx,ywInfo)
            console.log(ywInfo)

            this.ywInfo = ywInfo
            this.history = history.ycnr

            //如果已经有保存信息，直接加载，否则查询模版信息后初始化
            if (ywInfo.htnr && ywInfo.inputCfg) {
                console.log('已经保存过，不再初始化')
                this.inputCfgInfo = ywInfo.inputCfg
                this.getEditDom().innerHTML = ywInfo.htnr

            } else {
                console.log('首次初始化')
                let queryTemplateResp = await queryHtTemplateById(this.templateId);
                this.inputCfgInfo = queryTemplateResp.mbnr.inputCfg
                this.getEditDom().innerHTML = queryTemplateResp.mbnr.html

                this.initHtContentInputText(queryTemplateResp.mbnr.html, ywInfo)
            }
        },
        /**
         *  模版选择dialog确定按钮
         */
        OkBtnClick() {
            this.templateId = this.htTemplateList[this.radioSelected].id
            this.isShowTemplateSelectDialog = false
            //原有合同初始化
            this.contractInitOnMounted()
        }
    },
    async mounted() {
        let A4Px = getA4Px()
        this.A4PxHeight = A4Px.height
        this.A4PxWidth = A4Px.width
        this.isBiggerThanA4 = window.innerWidth >= this.A4PxWidth

        this.htlx = this.$route.query.htlx
        this.ywbh = this.$route.query.ywbh
        this.templateId = this.$route.query.id
        if(this.templateId){
            await this.contractInitOnMounted()
        }else{
            //查询合同模版列表
            queryHtTemplateList(this.htlx).then(data => {
                if (!(data instanceof Array) || data.length === 0) {
                    this.errorMsg = '没有可用的合同模版'
                } else {
                    this.htTemplateList = data
                }
                this.isShowTemplateSelectDialog = true
            }).catch(() => {
                this.errorMsg = '没有可用的合同模版'
                this.isShowTemplateSelectDialog = true
            })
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
}

.no-toolbar {
    margin: 10px 0 10px 0 !important;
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
            }
        }
    }
}

</style>
