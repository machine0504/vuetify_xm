<template>
    <v-container fluid
                 v-resize="onResize"
                 class="pa-0">
        <!--顶部工具条-->
        <template-toolbar v-if="isAdminMode || isEditMode"
                          style="position: fixed;left: 0;right: 0;"></template-toolbar>
        <!--内容编辑区域-->
        <div class="template-container">
            <div ref="page"
                 class="page"
                 :class="{'no-edit': !isDomEdit}">
                <!--                <v-touch @pinchend="pageContentPinchEndHandler"-->
                <!--                         @swipeup="pageContentSwipeUpAndDown"-->
                <!--                         @swipedown="pageContentSwipeUpAndDown">-->

                <div ref="pageContent"
                     class="page-content"
                     :class="{'mobile-page': !isBiggerThanA4}"
                     :contenteditable="isDomEdit"
                     :style="{minHeight: A4PxHeight + 'px',fontSize : baseFontSie + 'pt'}"
                     @input="onInputToParagraph"
                     @touchstart="pageContentTouchStartHandler"
                     @touchend="pageContentTouchEndHandler"
                     @touchcancel="pageContentTouchCancelHandler"
                     @touchmove="pageContentTouchMoveHandler">
                </div>
                <!--                </v-touch>-->
            </div>
        </div>

        <!--输入框编辑dialog-->
        <v-dialog v-model="editInputConfigDialog"
                  v-if="isEditMode || isAdminMode"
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
            <v-btn v-if="isDomEdit"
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
            <v-btn fab
                   dark
                   color="indigo"
                   @click="getParagraphHtml">
                日志
            </v-btn>

        </v-speed-dial>

        <!--输入框提示信息-->
        <v-dialog v-model="editInputValueDialog"
                  v-if="!isDomEdit"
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

        <!--非标准点击后添加内容(增删段落，编辑内容)-->
        <v-dialog v-model="noStandardEditDialog"
                  v-if="isEditMode">
            <v-card>
                <v-card-text class="pa-0">
                    <v-btn @click="noStandardTemplateAddParagraph(true)">
                        <v-icon>mdi-format-align-left</v-icon>
                        上添加
                    </v-btn>
                    <v-btn @click="noStandardTemplateAddParagraph(false)">
                        <v-icon>mdi-format-align-left</v-icon>
                        下添加
                    </v-btn>
                </v-card-text>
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
    updateHtTemplate
} from '@/apis/ctt-ht'
import printCss from '../printCss'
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
        ShowYcItems,
        ShowInput,
    },
    props: {
        //是否开启编辑
        isEditMode: Boolean,
        //是否全局编辑
        isAdminMode: Boolean,
        //标准合同id ，用于非标准合同创建时，查询标准合同内容
        standardTemplateId: [String, Number],
        //合同类型
        htlx: [String, Number],
        //模版ID
        templateId: [String, Number],
        //模版名称
        templateName: String,
        //业务编号
        ywbh: String,
        //上传的fileHtml
        fileHtml: String,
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
            ywInfo: {},
            history: {},
            //A4页面宽度
            A4PxWidth: 0,
            A4PxHeight: 0,
            isBiggerThanA4: true,
            //设置基础字体大小，用于实现缩放 单位 pt
            baseFontSie: 12,
            //缓存手指触发触发信息
            store: {
                scale: 1
            },
            fontChangeTimer: null,
            //编辑非标准合同时，缓存标准标准合同段落数量，保存时校验方式删除
            // standardTemplateChildDomNumber: 0,
            //非标准下添加新内容
            noStandardEditDialog: false,
            noStandardTemplateClickDom: null,
        }
    },
    computed: {
        isDomEdit() {
            return this.isAdminMode
        }
    },
    watch: {
        noStandardEditDialog(val) {
            if (!val && this.noStandardTemplateClickDom) {
                this.noStandardTemplateClickDom.classList.remove('no-standard-select')
                this.noStandardTemplateClickDom = null
            }
        }
    },
    methods: {
        //测试打印 编辑区所有html
        getParagraphHtml() {
            console.log(this.getEditDom().innerHTML)
        },
        /**
         * 双指缩放
         * */
        pageContentTouchStartHandler(event) {
            let touches = event.touches;
            let events = touches[0];
            let events2 = touches[1];

            // event.preventDefault();

            // 第一个触摸点的坐标
            this.store.pageX = events.pageX;
            this.store.pageY = events.pageY;

            this.store.moveable = true;

            if (events2) {
                this.store.pageX2 = events2.pageX;
                this.store.pageY2 = events2.pageY;
            }

            this.store.originScale = this.store.scale || 1;

        },
        pageContentTouchEndHandler(event) {
            this.store.moveable = false;

            delete this.store.pageX2;
            delete this.store.pageY2;

        },
        pageContentTouchCancelHandler(event) {
            this.store.moveable = false;

            delete this.store.pageX2;
            delete this.store.pageY2;

        },
        pageContentTouchMoveHandler(event) {
            if (!this.store.moveable) {
                return;
            }

            // event.preventDefault();

            let touches = event.touches;
            let events = touches[0];
            let events2 = touches[1];
            // 双指移动
            if (events2) {
                // 第2个指头坐标在touchmove时候获取
                if (!this.store.pageX2) {
                    this.store.pageX2 = events2.pageX;
                }
                if (!this.store.pageY2) {
                    this.store.pageY2 = events2.pageY;
                }

                // 获取坐标之间的举例
                let getDistance = function (start, stop) {
                    return Math.hypot(stop.x - start.x, stop.y - start.y);
                };
                // 双指缩放比例计算
                let zoom = getDistance({
                        x: events.pageX,
                        y: events.pageY
                    }, {
                        x: events2.pageX,
                        y: events2.pageY
                    }) /
                    getDistance({
                        x: this.store.pageX,
                        y: this.store.pageY
                    }, {
                        x: this.store.pageX2,
                        y: this.store.pageY2
                    });
                // 应用在元素上的缩放比例
                let newScale = this.store.originScale * zoom;
                // 最大缩放比例限制
                if (newScale > 3) {
                    newScale = 3;
                }
                // 记住使用的缩放值
                this.store.scale = newScale;
                console.log(newScale)
                // this.baseFontSie = this.baseFontSie * newScale
            }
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
         * @param event
         */
        inputClickEventHandler(event) {
            let inputId = event
            if (event instanceof Event) {
                inputId = event.target['id']
                let classList = event.target.classList
                console.log('classList',classList)


            }else{
               let dom =  document.getElementById(inputId)
                let classList = dom.classList
                console.log('classList',classList)
            }
            let inputConfig = this.inputCfgInfo[inputId]
            if (!inputConfig) {
                inputConfig = this.getDefaultInputConfigObj(inputId)
                this.inputCfgInfo[inputId] = inputConfig
            }
            if (this.isAdminMode || this.isEditMode) {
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
         * 非标准添加click操作
         */
        noStandardTemplateContentDblClickHandler(event) {
            console.log(event)
            this.$confirm('是否删除', [{text: '取消'}, {
                text: '确定', onPress() {
                    event.target.remove()
                }
            }])
        },
        /**
         * 非标准添加click操作
         */
        noStandardTemplateContentClickHandler(event) {
            console.log(event)
            this.noStandardEditDialog = true
            this.noStandardTemplateClickDom = event.target
            this.noStandardTemplateClickDom.classList.add('no-standard-select')
        },

        /**
         * 非标准添加click btn 操作
         */
        noStandardTemplateAddParagraph(isBefore) {
            let dom = document.createElement('div')
            dom.classList.add('no-standard')
            dom.contentEditable = 'true'
            dom.innerHTML = '<br>'
            dom.addEventListener('dblclick',this.noStandardTemplateContentDblClickHandler)
            if (isBefore) {
                this.noStandardTemplateClickDom.parentNode.insertBefore(dom, this.noStandardTemplateClickDom)
            } else {
                let existingNode = this.noStandardTemplateClickDom
                // 获取现有节点的父元素
                const parent = existingNode.parentNode;

                // 如果父元素中的最后一个子元素 等于 现有的节点
                if (parent.lastChild === existingNode) {
                    // 把现有节点放入父元素子节点后面
                    // appendChild在子节点后面追加一个元素
                    parent.appendChild(dom);
                } else {
                    // .nextSibling 该属性返回指定节点后的第一个节点
                    // insertBefore 第一个参数插入的节点对象，第二参数可选，在其之前插入子节点，如果不传，则在结尾插入。
                    parent.insertBefore(dom, existingNode.nextSibling);
                }
            }
            this.noStandardEditDialog = false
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
            if (this.isDomEdit) {
                let dom = this.getEditDom()

                // let allStandardTemplateDom = 0
                // for (let childDom of this.getEditDom().childNodes) {
                //     if ('standard' === childDom.getAttribute('ht')) {
                //         allStandardTemplateDom++
                //     }
                // }
                // if (allStandardTemplateDom !== this.standardTemplateChildDomNumber) {
                //     this.$message.error('标准合同不可删除')
                //     return
                // }

                dom.innerHTML = dom.innerHTML.replace(/[\n\r]/g, '<br>').replace(/<p><\/p>/g, '')
                updateHtTemplate(this.templateId, this.htlx, this.templateName, {
                    html: this.getEditDom().innerHTML,
                    inputCfg: this.inputCfgInfo
                }).then(() => {
                    this.$message.success('保存成功')
                })
            } else {
                this.ywInfo.htnr = this.getEditDom().innerHTML
                this.ywInfo.inputCfg = this.inputCfgInfo
                saveContractData(this.ywInfo).then(() => {
                    this.$message.success('保存成功')
                })
                saveContractHistoryData(this.htlx, this.history)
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
            document.execCommand('defaultParagraphSeparator', false, 'div')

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
        }
    },
    async mounted() {
        let A4Px = getA4Px()
        this.A4PxHeight = A4Px.height
        this.A4PxWidth = A4Px.width
        this.isBiggerThanA4 = window.innerWidth >= this.A4PxWidth
        let content = this.initEditContent()

        //如果是非编辑模式，直接获取业务信息进行填充
        if (this.isAdminMode || this.isEditMode) {
            //查询模版配置信息
            let resp = await queryHtTemplateById(this.templateId)
            console.log(resp)
            let editContentHtml, editInputCfg
            //如果是编辑非标准合同，第一次初始化时，查询标准合同内容并标识为不可编辑,并记录标准合同的字段数量，保存时校验，防止编辑删除字段
            if (true) {
                // if(!this.isAdminMode && !resp.mbnr.html && this.standardTemplateId){
                let standardTemplateResp = await queryHtTemplateById(this.standardTemplateId)
                editContentHtml = standardTemplateResp.mbnr.html
                editInputCfg = standardTemplateResp.mbnr.inputCfg
                content.innerHTML = editContentHtml
                //对所有节点增加 ht="standard"
                for (let childDom of content.childNodes) {
                    childDom.setAttribute('ht', 'standard')
                }

            } else {
                editContentHtml = resp.mbnr.html
                editInputCfg = resp.mbnr.inputCfg
                //加载已有的内容
                content.innerHTML = editContentHtml
            }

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

            //查询所有节点统计所有 标准模版 dom 数量,并设置位不可编辑
            // this.standardTemplateChildDomNumber = 0
            for (let childDom of this.getEditDom().childNodes) {
                if ('standard' == childDom.getAttribute('ht')) {
                    // childDom.contentEditable = 'false'
                    childDom.addEventListener('click', this.noStandardTemplateContentClickHandler)
                    // this.standardTemplateChildDomNumber++
                }
            }
        } else {
            let history = await queryContractHistoryData(this.htlx)

            let ywInfo = await queryContractDataByYwbh({
                ywbh: this.ywbh,
                htlx: this.htlx,
            })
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
        }
    },
    created() {
        // this.fontChangeTimer = setInterval(() => {
        //     this.baseFontSie = this.baseFontSie * this.store.scale
        // },1000)
    },
    destroyed() {
        // clearInterval(this.fontChangeTimer)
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
    padding: 20px 20px 20px 20px !important;
}

.no-edit {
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
            //font-size: 12pt;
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
                //font-size: 10pt;
                font-size: .83pt;
                text-align: center;
                page-break-after: always;
                margin: 30px 0 30px 0;

                span {
                    display: inline-block;
                }
            }

            div {
                padding: 0;
                margin: 0;
                //font-size: 12pt;
            }

            p {
                padding: 0;
                margin: 0;
                text-indent: 2rem;
                //font-size: 12pt;
            }

            h1 {
                padding: 0;
                margin: 0;
                //font-size: 42pt;
                font-size: 3.5rem;
            }

            h2 {
                padding: 0;
                margin: 0;
                //font-size: 36pt;
                font-size: 3rem;
            }

            h3 {
                padding: 0;
                margin: 0;
                //font-size: 26pt;
                font-size: 2.17rem;
            }

            h4 {
                padding: 0;
                margin: 0;
                //font-size: 22pt;
                font-size: 1.83rem;
            }

            h5 {
                padding: 0;
                margin: 0;
                //font-size: 18pt;
                font-size: 1.5rem;
            }

            h6 {
                padding: 0;
                margin: 0;
                //font-size: 14pt;
                font-size: 1.7rem;
            }

            .no-standard {
                background-color: lightgreen;
                outline: none;
            }

            .no-standard-select {
                border: solid 1px green;
            }
        }
    }
}

</style>
