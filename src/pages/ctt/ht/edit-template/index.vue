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
                <v-select style="max-width: 70px"
                          hide-details
                          dense
                          flat></v-select>
                <v-select style="max-width: 70px"
                          hide-details
                          dense
                          flat></v-select>
                <v-divider vertical></v-divider>
                <toolbar-btn text="标题1"></toolbar-btn>
                <toolbar-btn text="标题2"></toolbar-btn>
                <toolbar-btn text="标题3"></toolbar-btn>
                <toolbar-btn text="段落"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn :icon="toolbarHandler.bold.icon"></toolbar-btn>
                <toolbar-btn :icon="toolbarHandler.italic.icon"></toolbar-btn>
				<toolbar-btn :icon="toolbarHandler.underline.icon"></toolbar-btn>
                <toolbar-btn :icon="toolbarHandler.clear.icon"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn :icon="toolbarHandler.alignLeft.icon"></toolbar-btn>
                <toolbar-btn :icon="toolbarHandler.alignCenter.icon"></toolbar-btn>
                <toolbar-btn :icon="toolbarHandler.alignRight.icon"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn icon="mdi-format-indent-increase"></toolbar-btn>
                <toolbar-btn icon="mdi-format-indent-decrease"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn :icon="toolbarHandler.undo.icon"></toolbar-btn>
                <toolbar-btn :icon="toolbarHandler.redo.icon"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn icon="mdi-format-list-checks"></toolbar-btn>
                <toolbar-btn icon="mdi-toggle-switch"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn icon="mdi-table"></toolbar-btn>
                <toolbar-btn icon="mdi-form-textbox"></toolbar-btn>
                <toolbar-btn icon="mdi-format-page-break"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn icon="mdi-file-pdf-outline"></toolbar-btn>
                <toolbar-btn icon="mdi-printer"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn icon="mdi-comment-question-outline"></toolbar-btn>
            </v-sheet>
            <v-sheet class="py-2 px-2 toolbar"
                     style="flex-wrap: wrap;display: flex"
                     elevation="0"
                     light>
                <v-select v-model="selectionParagraphFontFamily"
                          :items="fontFamilyItems"
                          style="max-width: 70px"
                          hide-details
                          dense
                          flat
                          :disabled="!isEditable"
                          @click="clearSelectionCache"
                          @change="onFontFamilySelectChange"></v-select>
                <v-select v-model="selectionParagraphFontSize"
                          :items="fontSizeItems"
                          style="max-width: 70px"
                          hide-details
                          dense
                          flat
                          :disabled="!isEditable"
                          @click="clearSelectionCache"
                          @change="onFontSizeSelectChange"></v-select>
                <v-divider vertical></v-divider>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.h1.tip"
                             text="标题1"
                             :active="selectionNodeName === 'H2'"
                             @click="toolbarBtnClickWithFreshSelection(toolbarHandler.h2.click)"></toolbar-btn>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.h2.tip"
                             text="标题2"
                             :active="selectionNodeName === 'H4'"
                             @click="toolbarBtnClickWithFreshSelection(toolbarHandler.h4.click)"></toolbar-btn>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.h3.tip"
                             text="标题3"
                             :active="selectionNodeName === 'H5'"
                             @click="toolbarBtnClickWithFreshSelection(toolbarHandler.h5.click)"></toolbar-btn>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.p.tip"
                             text="段落"
                             :active="selectionNodeName === 'P'"
                             @click="toolbarBtnClickWithFreshSelection(toolbarHandler.p.click)"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.bold.tip"
                             :icon="toolbarHandler.bold.icon"
                             @click="toolbarHandler.bold.click"></toolbar-btn>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.italic.tip"
                             :icon="toolbarHandler.italic.icon"
                             @click="toolbarHandler.italic.click"></toolbar-btn>
				<toolbar-btn :disabled="!isEditable"
				             :tip="toolbarHandler.underline.tip"
				             :icon="toolbarHandler.underline.icon"
				             @click="toolbarHandler.underline.click"></toolbar-btn>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.clear.tip"
                             :icon="toolbarHandler.clear.icon"
                             @click="toolbarHandler.clear.click"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.alignLeft.tip"
                             :icon="toolbarHandler.alignLeft.icon"
                             :active="selectionAlign === 'left' || selectionAlign === 'start' "
                             @click="toolbarBtnClickWithFreshSelection(toolbarHandler.alignLeft.click)"></toolbar-btn>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.alignCenter.tip"
                             :icon="toolbarHandler.alignCenter.icon"
                             :active="selectionAlign === 'center'"
                             @click="toolbarBtnClickWithFreshSelection(toolbarHandler.alignCenter.click)"></toolbar-btn>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.alignRight.tip"
                             :icon="toolbarHandler.alignRight.icon"
                             :active="selectionAlign === 'right'  || selectionAlign === 'end'"
                             @click="toolbarBtnClickWithFreshSelection(toolbarHandler.alignRight.click)"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn :disabled="!isEditable"
                             tip="缩进"
                             icon="mdi-format-indent-increase"
                             @click="onIndentIncreaseBtnClick"></toolbar-btn>
                <toolbar-btn :disabled="!isEditable"
                             tip="取消缩进"
                             icon="mdi-format-indent-decrease"
                             @click="onIndentDecreaseBtnClick"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.undo.tip"
                             :icon="toolbarHandler.undo.icon"
                             @click="toolbarHandler.undo.click"></toolbar-btn>
                <toolbar-btn :disabled="!isEditable"
                             :tip="toolbarHandler.redo.tip"
                             :icon="toolbarHandler.redo.icon"
                             @click="toolbarHandler.redo.click"></toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn icon="mdi-format-list-checks"
                             tip="复选框"
                             @click="insertCheckboxIntoContent"
                             :disabled="!isEditable">
                </toolbar-btn>
                <toolbar-btn icon="mdi-toggle-switch"
                             tip="是/否"
                             @click="insertSwitchIntoContent"
                             :disabled="!isEditable">
                </toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn icon="mdi-table"
                             tip="表格"
                             @click="openTableInsertDialog"
                             :disabled="!isEditable">
                </toolbar-btn>
                <toolbar-btn icon="mdi-form-textbox"
                             tip="输入框"
                             @click="insertHtInputIntoParagraph"
                             :disabled="!isEditable">
                </toolbar-btn>
                <toolbar-btn icon="mdi-image"
                             tip="图片"
                             @click="insertHtPictureIntoParagraph"
                             :disabled="!isEditable">
                </toolbar-btn>
                <toolbar-btn icon="mdi-format-page-break"
                             tip="分页"
                             @click="insertPageBreakInParagraph"
                             :disabled="!isEditable">
                </toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn icon="mdi-file-pdf-outline"
                             tip="PDF预览"
                             @click="pdfBtnClick"
                             :disabled="!isEditable">
                </toolbar-btn>
                <toolbar-btn icon="mdi-printer"
                             tip="打印"
                             @click="printBtnClick"
                             :disabled="!isEditable">
                </toolbar-btn>
                <v-divider vertical></v-divider>
                <toolbar-btn icon="mdi-comment-question-outline"
                             tip="帮助说明"
                             @click="helperDialogModel = true">
                </toolbar-btn>

            </v-sheet>

            <!--内容编辑区域-->
            <div ref="pageContent"
                 class="page-content"
                 :contenteditable="isEditable ? 'true' : 'false'"
                 @keyup="onContentDivSelect"
                 @click="onContentDivSelect"
                 @input="onInputToParagraph">
            </div>
        </v-sheet>


        <!--帮助说明dialog-->
        <v-dialog v-model="helperDialogModel"
                  max-width="350">
            <v-card>
                <v-card-title class="headline">
                    说明
                </v-card-title>
                <v-divider></v-divider>
                <v-card-text class="py-0"
                             style="overflow-y:auto">
                    <helper-list></helper-list>
                </v-card-text>
                <v-divider></v-divider>
                <v-card-actions>

                    <v-btn color="green"
                           text
                           class="ml-4"
                           @click="$router.push('/help/wd')">
                        更多视频教程
                        <v-icon>mdi-video</v-icon>
                    </v-btn>
                    <v-spacer></v-spacer>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="helperDialogModel = false">关闭
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>

        <!--删除分页符dialog-->
        <v-dialog v-model="deletePageBreakDialogModel"
                  max-width="350">
            <v-card>
                <v-card-title>
                    确定删除这个分页符？
                </v-card-title>
                <v-divider></v-divider>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="deletePageBreakDialogModel = false">取消
                    </v-btn>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="deletePageBreakDialogSaveBtn">确定
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>

        <!--输入框编辑dialog-->
        <v-dialog v-model="editInputConfigDialog"
                  max-width="1000">
            <v-card>
                <v-card-title class="headline">输入项配置</v-card-title>
                <v-card-text class="pa-0">
                    <v-divider class="mb-2"></v-divider>
                    <v-row class="flex mx-8"
                           style="border: solid 1px rgba(0,0,0,0.2)">
                        <v-col cols="12">
                            <v-radio-group v-model="tmpInputConfig.inputType"
                                           hide-details
                                           class="my-0 pt-0 mx-4"
                                            @change="tmpInputConfigRadioChange">
                                <v-radio :value="INPUT_TYPE_FREE_INPUT"
                                         label="自由输入"
                                         color="red"
                                         hide-details
                                         v-if="freeinput"
                                ></v-radio>
                                <v-radio :value="INPUT_TYPE_FREE_INPUT_WITH_HISTORY"
                                         label="读取历史数据"
                                         color="red"
                                         hide-details
                                         v-if="historyinput"
                                ></v-radio>
                                <v-radio :value="INPUT_TYPE_USE_YW_INFO"
                                         label="读取申请数据"
                                         color="red"
                                         hide-details
                                         v-if="useywinput"
                                ></v-radio>
                            </v-radio-group>
                        </v-col>
                    </v-row>
                    <data-source-config v-if="tmpInputConfigInputType === INPUT_TYPE_USE_YW_INFO  "
                                        v-model="tmpInputConfig.valueKey"
                                        :text.sync="tmpInputConfig.valueText"
                                        :htlx="htlx"></data-source-config>
                    <v-row v-if="tmpInputConfigInputType !== INPUT_TYPE_USE_YW_INFO "
                           class="mx-8">
                        <v-col class="px-0">
                            <v-textarea v-model="tmpInputConfig.value"
                                          outlined
                                          auto-grow
                                          single-line
                                          clearable
                                          hide-details
                                          prefix="默认值："></v-textarea>
                        </v-col>
                    </v-row>
                    <v-divider class="mt-2"></v-divider>
                </v-card-text>
                <v-card-actions>
                    <v-btn color="error"
                           class="ml-4"
                           v-if="deleteinput"
                           @click="deleteHtInput">删除
                    </v-btn>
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

        <!--插入表格dialog-->
        <v-dialog v-model="insertTableDialogModel"
                  max-width="300">
            <v-card>
                <v-card-title class="headline">输入项配置</v-card-title>
                <v-card-text class="ma-0 py-0">
                    <v-row>
                        <v-col cols="12">
                            <v-slider
                                v-model="rowNumInInsertTableDialog"
                                min="1"
                                max="20"
                                dense
                                hide-details
                                :label="'行数 '+ rowNumInInsertTableDialog"
                            ></v-slider>
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col cols="12">
                            <v-slider
                                v-model="columnNumInInsertTableDialog"
                                min="1"
                                max="20"
                                dense
                                hide-details
                                :label="'列数 ' + columnNumInInsertTableDialog"
                            ></v-slider>
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col cols="12">
                            <v-switch
                                v-model="isShowTableBorderInInsertTableDialog"
                                dense
                                hide-details
                                :label="isShowTableBorderInInsertTableDialog ? '显示边框' : '隐藏边框' "
                                class="mt-0"
                            ></v-switch>
                        </v-col>
                    </v-row>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="cancelTableInsert">取消
                    </v-btn>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="insertTableIntoContent">确认
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>

        <!--保存按钮-->
        <v-btn v-if="isEditable||caninput"
               @click="saveBtnClick"
               style=""
               fixed
               fab
               bottom
               right
               dark
               class="btn_fab_r_2"
               color="primary">
            保存
        </v-btn>
        <!--返回按钮-->
        <!--        <v-btn @click="routerBack"-->
        <!--               fixed-->
        <!--               fab-->
        <!--               bottom-->
        <!--               right-->
        <!--               dark-->
        <!--               color="red">-->
        <!--            返回-->
        <!--        </v-btn>-->
    </v-sheet>
</template>

<script>
import './icon/iconfont.css'
import {
    INPUT_TYPE_FREE_INPUT,
    INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
    INPUT_TYPE_USE_YW_INFO,
    INPUT_CLICK_HANDLER_NAME,
    CHECKBOX_CLICK_HANDLER_NAME,
    PICTURE_CLICK_HANDLER_NAME,
    PICTURE_CHANGE_HANDLER_NAME,
    PICTURE_DELETE_HANDLER_NAME,
    toolbarHandler,
    WD_KEY_MC_CONTENT,
    WD_KEY_LB_CONTENT,
    WD_KEY_LB_INPUT,
    keyValue2InputConfig,
    inputConfig2KeyValue,
    defaultContentWdKeyValue,
    fontFamilyItems,
    fontSizeItems,
    WD_KEY_LB_CHECKBOX,
    checkboxConfig2KeyValue,
    switchConfig2KeyValue,
    keyValue2CheckboxConfig,
    keyValue2SwitchConfig,
    SWITCH_CLICK_HANDLER_NAME,
    WD_KEY_LB_SWITCH,
} from '@/pages/ctt/ht/edit-template/cfg'
import {
    defaultInputConfig,
    pagePrint
} from '@/pages/ctt/ht/edit-template/cfg'
import printCss from '@/pages/ctt/ht/edit-template/printCss'
import {changeWd,updateWd, queryWdkeyandvalueByWdbm,queryWdkeyandvalueByWdbmOnYwZx} from '@/apis/ctt-ht'
import DataSourceConfig from '@/pages/ctt/ht/edit-template/components/DataSourceConfig'
import ToolbarBtn from '@/pages/ctt/ht/edit-template/components/ToolbarBtn'
import HelperList from '@/pages/ctt/ht/edit-template/components/HelperList'


export default {
    name: "editTemplate",
    components: {
        HelperList,
        ToolbarBtn,
        DataSourceConfig
    },
    data() {
        const baseUrl = window.location.href.split('#')[0]
        return {
            baseUrl,
            toolbarHandler,
            INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
            INPUT_TYPE_FREE_INPUT,
            INPUT_TYPE_USE_YW_INFO,
            //控制是否可编辑
            isEditable: false,
            //toolbar上显示字体及大小
            selectionNodeName: '',
            selectionAlign: '',
            selectionIndent: '',
            selectionParagraphFontFamily: 'SimSun',
            selectionParagraphFontSize: '16px',
            fontFamilyItems,
            fontSizeItems,
            tmpSelectionParagraphNode: null,
            tmpSelection: null,
            //模版ID对应wdbm
            templateId: '',
            //合同类型对应 wjlx
            htlx: '',
            //右下角按钮组控制展开
            floatBtnModel: false,
            //模版中输入框计数ID,自增防止重复
            inputId: 0,
            inputIdPrefix: 'ht-input-',
            checkboxId: 0,
            checkboxPrefix: 'ht-checkbox-',
            switchId: 0,
            switchPrefix: 'ht-switch-',
            pictureIdPrefix: 'ht-picture-',
            //存储个输入框的配置信息
            inputCfgInfo: {},
            checkboxCfgInfo: {},
            switchCfgInfo: {},
            //存储当前操作的输入框的配置信息（dialog使用）
            tmpInputConfig: {},
            tmpInputConfigInputType: INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
            //控制dialog显示(输入框配置信息)
            editInputConfigDialog: false,
            //控制dialog显示(输入框预存信息)
            editInputValueDialog: false,
            //缓存查到的html对应keyValue对象
            contentKeyValueObj: null,
            //缓存文档信息
            wdObj: null,
            //添加表格时 行数和列数
            rowNumInInsertTableDialog: 2,
            columnNumInInsertTableDialog: 2,
            isShowTableBorderInInsertTableDialog: true,
            insertTableDialogModel: false,
            //帮助说明dialog控制
            helperDialogModel: false,
            //删除分页符dialog控制
            deletePageBreakDialogModel: false,
            tmpPageBreakDom: null,
            //删除table dialog控制
            deleteTableDialogModel: false,
            tmpTableDom: null,
            //是否可填写
            caninput: false,
            freeinput:true,
            historyinput:true,
            useywinput:true,
            deleteinput:true,
            grInfo:{},
        }
    },
    methods: {
        tmpInputConfigRadioChange(){
            this.tmpInputConfig.value = ''
            this.tmpInputConfigInputType = this.tmpInputConfig.inputType
        },
        getEditorHtml() {
            console.log(this.html)
        },
        /**
         * 分页符点击事件
         */
        pageBreakClickHandler(event) {
            // console.log(event)
            this.tmpPageBreakDom = event.target
            this.deletePageBreakDialogModel = true
        },
        /**
         * 删除分页符dialog确定
         */
        deletePageBreakDialogSaveBtn() {
            this.tmpPageBreakDom.remove()
            this.tmpPageBreakDom = null
            this.deletePageBreakDialogModel = false
        },
        /**
         * 删除分页符dialog取消
         */
        deletePageBreakDialogCancelBtn() {
            this.tmpPageBreakDom = null
            this.deletePageBreakDialogModel = false
        },
        /**
         * 删除table dialog确定
         */
        deleteTableDialogSaveBtn() {

        },

        /**
         * 清除选中缓存
         */
        clearSelectionCache() {
            // console.log('clear')
            setTimeout(() => {
                //console.log('clearDone')
                this.tmpSelection = null
            }, 0)
        },

        /**
         * 按钮触发，并刷新选中对象
         */
        toolbarBtnClickWithFreshSelection(click) {
            click()
            this.onContentDivSelect()
        },
        //监听编辑区域select时间，实时获取字体样式信息
        onContentDivSelect() {
            // console.log('select')
            setTimeout(() => {
                // console.log('selectDone')
                if (!this.isEditable) {
                    return
                }

                let pNode = this.getSelectionParagraph()
                // console.log(pNode)
                if (pNode) {
                    this.tmpSelection = window.getSelection()
                    this.tmpSelectionParagraphNode = pNode
                    const fontFamily = this.getDomStyle(pNode, 'fontFamily')
                    const fontSize = this.getDomStyle(pNode, 'fontSize')
                    const nodeName = pNode.nodeName
                    const textAlign = this.getDomStyle(pNode, 'textAlign')
                    // const indent = this.getDomStyle(pNode,'textIndent')
                    this.selectionParagraphFontSize = fontSize
                    this.selectionParagraphFontFamily = fontFamily
                    this.selectionNodeName = nodeName
                    this.selectionAlign = textAlign

                    console.log('style', fontFamily, fontSize, nodeName, textAlign)
                }
            }, 0)
        },
        //设置字体大小
        onFontSizeSelectChange() {
            let pNode = this.getSelectionParagraph()
            pNode = pNode || this.tmpSelectionParagraphNode
            if (pNode) {
                pNode.style.fontSize = this.selectionParagraphFontSize
            }
        },
        //设置字体
        onFontFamilySelectChange() {
            let pNode = this.getSelectionParagraph()
            pNode = pNode || this.tmpSelectionParagraphNode
            if (pNode) {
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
        getDomStyle(dom, name) {
            return window.getComputedStyle ? getComputedStyle(dom, null)[name] : dom.currentStyle[name];
        },
        /**
         * 获取光标所在的段落dom对象
         */
        getSelectionParagraph() {
            if (window.getSelection() && window.getSelection().anchorNode) {
                return this.getParentParagraphNode(window.getSelection().anchorNode)
            }
            return null
        },
        getParentParagraphNode(node) {
            let parent = node.parentElement
            if (parent) {
                if (parent.nodeName === 'P'
                    || parent.nodeName === 'H1'
                    || parent.nodeName === 'H2'
                    || parent.nodeName === 'H3'
                    || parent.nodeName === 'H4'
                    || parent.nodeName === 'H5'
                    || parent.nodeName === 'H6') {
                    return parent
                } else if (parent.nodeName === 'DIV') {
                    if (parent.classList.contains('page-content')
                        || parent.classList.contains('cell')) {
                        return parent
                    }
                    return null
                } else {
                    return this.getParentParagraphNode(parent)
                }
            }
            return null

        },
        /**
         * 在文档中插入checkbox
         */
        insertCheckboxIntoContent() {
            if (!this.isEditable) {
                return
            }
            if (!this.tmpSelection) {
                this.$message.warning('请点击插入位置出现光标后，再点击此按钮'+" 006ZX")
                return
            }

            ++this.checkboxId
            console.log(this.checkboxId)
            //根据默认输入框配置，获取输入框的 颜色 显示内容
            let color = this.getColorOnInputInEditMod(defaultInputConfig)

            let targetHtml = `<span class="${color} iconfont icon-checkbox" id='${this.checkboxPrefix + this.checkboxId}' onclick="${CHECKBOX_CLICK_HANDLER_NAME}('${this.checkboxPrefix + this.checkboxId}')" contenteditable="false"></span>&nbsp;`

            let range = this.tmpSelection.getRangeAt(0);
            // 删除选中文本
            range.deleteContents();
            let span = document.createElement('span')
            span.innerHTML = targetHtml
            range.insertNode(span.childNodes[0])
            window.getSelection().empty()
        },
        /**
         * 在文档中插入 switch
         */
        insertSwitchIntoContent() {
            if (!this.isEditable) {
                return
            }
            if (!this.tmpSelection) {
                this.$message.warning('请点击插入位置出现光标后，再点击此按钮'+" 006ZX")
                return
            }

            ++this.switchId
            // console.log(this.switchId)

            let targetHtml = `<span id='${this.switchPrefix + this.switchId}' onclick="${SWITCH_CLICK_HANDLER_NAME}('${this.switchPrefix + this.switchId}')" contenteditable="false"><span class="print-display-none iconfont icon-switch-off"></span><span>否</span></span>&nbsp;`

            let range = this.tmpSelection.getRangeAt(0);
            // 删除选中文本
            range.deleteContents();
            let span = document.createElement('span')
            span.innerHTML = targetHtml
            range.insertNode(span.childNodes[0])
            window.getSelection().empty()
        },
        /**
         *  在文档中插入table
         */
        openTableInsertDialog() {
            if (!this.isEditable) {
                return
            }
            if (!this.tmpSelection) {
                this.$message.warning('请点击插入位置出现光标后，再点击此按钮'+" 006ZX")
                return
            }
            this.insertTableDialogModel = true
        },
        cancelTableInsert() {
            this.rowNumInInsertTableDialog = 2
            this.columnNumInInsertTableDialog = 2
            this.isShowTableBorderInInsertTableDialog = true
            this.insertTableDialogModel = false
        },
        insertTableIntoContent() {
            //关闭dialog
            this.insertTableDialogModel = false

            this.rowNumInInsertTableDialog = +this.rowNumInInsertTableDialog
            this.columnNumInInsertTableDialog = +this.columnNumInInsertTableDialog
            // console.log(this.rowNumInInsertTableDialog < 1, this.columnNumInInsertTableDialog < 1)
            if (!this.isEditable || !this.tmpSelection || this.rowNumInInsertTableDialog < 1 || this.columnNumInInsertTableDialog < 1) {
                this.rowNumInInsertTableDialog = 2
                this.columnNumInInsertTableDialog = 2
                this.isShowTableBorderInInsertTableDialog = true
                return
            }

            let cellBorder = ''
            if (!this.isShowTableBorderInInsertTableDialog) {
                cellBorder = 'no-border'
            }

            //获取父节点的名称
            let parentElementName = this.tmpSelection.anchorNode.parentElement.nodeName
            const oneCell = `<div class="cell ${cellBorder}"><p><br></p></div>`
            let oneRow = ''
            for (let i = 0; i < this.columnNumInInsertTableDialog; i++) {
                oneRow += oneCell
            }
            oneRow = '<div class="row">' + oneRow + '</div>'
            let table = ''
            for (let i = 0; i < this.rowNumInInsertTableDialog; i++) {
                table += oneRow
            }
            table = '<div class="table">' + table + '</div>'

            console.log('tableHtml', table)
            let targetHtml = table
            if (parentElementName !== 'DIV') {
                targetHtml = `</${parentElementName}>${targetHtml}<${parentElementName}>`
            }
            let range = this.tmpSelection.getRangeAt(0);
            // 删除选中文本
            range.deleteContents();

            // 插入文本
            let placeholder = '@$@'
            range.insertNode(document.createTextNode(placeholder));

            //替换元素
            let content = this.getEditDom()
            let html = content.innerHTML.replace(placeholder, targetHtml)
            content.innerHTML = this.cleanUpHtml(html)
            if (content.lastChild.nodeName === 'DIV') {
                let pNode = document.createElement('p')
                pNode.innerHTML = '<br>'
                content.appendChild(pNode)
            }

            //恢复默认值
            this.rowNumInInsertTableDialog = 2
            this.columnNumInInsertTableDialog = 2
            this.isShowTableBorderInInsertTableDialog = true
        },
        /**
         * 在编辑内容中插入分页符
         */
        insertPageBreakInParagraph() {
            if (!this.isEditable) {
                return
            }
            if (!this.tmpSelection) {
                this.$message.warning('请点击插入位置出现光标后，再点击此按钮'+" 006ZX")
                return
            }
            // console.log('selectionNode', window.getSelection(), window.getSelection().baseNode)
            //获取父节点的名称
            let parentElementName = this.tmpSelection.anchorNode.parentElement.nodeName
            let targetHtml = `<div class="page-break" contenteditable="false"><span contenteditable="false">--------------- 分 页 ---------------</span></div>`
            // if(window.getSelection().anchorNode)
            if (parentElementName !== 'DIV') {
                targetHtml = `</${parentElementName}>${targetHtml}<${parentElementName}>`
            }
            let range = this.tmpSelection.getRangeAt(0);
            // 删除选中文本
            range.deleteContents();

            // 插入文本
            let placeholder = '@$@'
            range.insertNode(document.createTextNode(placeholder));

            //替换元素
            let content = this.getEditDom()
            let html = content.innerHTML.replace(placeholder, targetHtml)
            content.innerHTML = this.cleanUpHtml(html)
            if (content.lastChild.nodeName === 'DIV') {
                let pNode = document.createElement('p')
                pNode.innerHTML = '<br>'
                content.appendChild(pNode)
            }

            //添加分页的点击事件
            let domList = document.getElementsByClassName('page-break')
            for (let dom of domList) {
                dom.removeEventListener('click', this.pageBreakClickHandler, false)
                dom.addEventListener('click', this.pageBreakClickHandler, false)
            }
        },

        /**
         * 插入图片
         */
        // insertSignAreaInParagraph() {
        //     if (!this.isEditable || !this.tmpSelection) {
        //         return
        //     }
        //     //获取父节点的名称
        //     let parentElementName = this.tmpSelection.anchorNode.parentElement.nodeName
        //     let targetHtml = `<img class="fingerprint" src="https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=2774391408,3578926483&fm=26&gp=0.jpg"></img>`
        //     if (parentElementName !== 'DIV') {
        //         targetHtml = `</${parentElementName}>${targetHtml}<${parentElementName}>`
        //     }
        //     let range = this.tmpSelection.getRangeAt(0);
        //     // 删除选中文本
        //     range.deleteContents();
        //
        //     // 插入文本
        //     let placeholder = '@$@'
        //     range.insertNode(document.createTextNode(placeholder));
        //
        //     //替换元素
        //     let content = this.getEditDom()
        //     console.log(content.innerHTML.replace(placeholder, targetHtml))
        //     content.innerHTML = content.innerHTML.replace(placeholder, targetHtml)
        // },

        /**
         * 插入输入框
         */
        insertHtInputIntoParagraph() {
            if (!this.isEditable) {
                return
            }
            if (!this.tmpSelection) {
                this.$message.warning('请点击插入位置出现光标后，再点击此按钮'+" 006ZX")
                return
            }

            ++this.inputId
            let inputId = this.inputId
            let inputIdPrefix = this.inputIdPrefix
            //根据默认输入框配置，获取输入框的 颜色 显示内容
            let color = this.getColorOnInputInEditMod(defaultInputConfig)
            let inputText = this.getTextOnInputInEditMod(defaultInputConfig)

            let targetHtml = `<u class="page-input ${color}" id='${inputIdPrefix + inputId}' onclick="${INPUT_CLICK_HANDLER_NAME}('${inputIdPrefix + inputId}')" contenteditable="false" >${inputText}</u>`

            let range = this.tmpSelection.getRangeAt(0);
            // 删除选中文本
            range.deleteContents();
            // document.execCommand('insertHtml',false,targetHtml)
            let span = document.createElement('span')
            span.innerHTML = targetHtml
            range.insertNode(span.childNodes[0])
            window.getSelection().empty()
        },

        insertHtPictureIntoParagraph() {
			console.log('=========================insertHtPictureIntoParagraph',this.isEditable)
            if (!this.isEditable) {
                return
            }
            if (!this.tmpSelection) {
                this.$message.warning('请点击插入位置出现光标后，再点击此按钮'+" 006ZX")
                return
            }

            ++this.inputId
            let inputId = this.inputId
            let inputIdPrefix = this.pictureIdPrefix
            let fileIdPrefix = inputIdPrefix + inputId+"_file"
            let spanIdPrefix = inputIdPrefix + inputId+"_span"
            let imagesIdPrefix = inputIdPrefix + inputId+"_images"
            //根据默认输入框配置，获取输入框的 颜色 显示内容
            let color = 'color-picsc'
            let inputText = `<span class="picture_sc" id='${spanIdPrefix}' onclick="${PICTURE_CLICK_HANDLER_NAME}('${inputIdPrefix + inputId}')">上传图片</span><input type="file" id='${fileIdPrefix}' style="display: none;"  accept="image/*"  onchange="${PICTURE_CHANGE_HANDLER_NAME}('${inputIdPrefix + inputId}')" /> <div  id='${imagesIdPrefix}'></div>`
            let targetHtml = `<u class="page-input ${color}" id='${inputIdPrefix + inputId}'  contenteditable="false" >${inputText}</u>`

            let range = this.tmpSelection.getRangeAt(0);
            // 删除选中文本
            range.deleteContents();
            // document.execCommand('insertHtml',false,targetHtml)
            let span = document.createElement('span')
            span.innerHTML = targetHtml
            range.insertNode(span.childNodes[0])
            window.getSelection().empty()
        },
        /**
         * 选中图片时的处理
         * @param {*} fileObj input file元素
         * @param {*} el //选中后用于显示图片的元素ID
         * @param {*} btnel //未选中图片时显示的按钮区域ID
         */
        onFileChangeEventHandler(event){
			console.log('=========================onFileChangeEventHandler',this.isEditable)
            /* if (!this.isEditable) {
                return
            } */
            let inputId = event
            if (event instanceof Event) {
                inputId = event.target['id']
            }
            let windowURL = window.URL || window.webkitURL
            let dataURL
            let fileId=inputId+"_file"
            let fileObj=document.getElementById(fileId)
            if (fileObj && fileObj.files && fileObj.files[0]) {
                console.log('fileObj',fileObj.files)
                dataURL = windowURL.createObjectURL(fileObj.files[0])

                // 生成一个文件读取的对象
                const reader = new FileReader();
                reader.onload = ( (ev) => {
                    // base64码
                    let imgbase64 =ev.target.result;//或e.target都是一样的

                    let strLength = imgbase64.length;
                    let fileLength = parseInt(strLength - (strLength / 8) * 2);
                    // 由字节转换为KB
                    let size  = (fileLength/ 1024/1024).toFixed(2);
                    console.log('imgsize',size)
                    if(size>2){
                        this.$message.warning('图片不能超过2M'+" 006ZX")
                        return
                    }
                    let idx = new Date().getTime();
                    let imgIdPrefix = inputId+"_img_"+idx
                    let imgDeleteIdPrefix = inputId+"_imgdelete_"+idx
                    let imgHtml=`<div id='${imgDeleteIdPrefix}'><span  onclick="${PICTURE_DELETE_HANDLER_NAME}('${imgDeleteIdPrefix}')" class="fj-img-delete">删除</span>
                               <img id='${imgIdPrefix}' class="fj-img" src="${imgbase64}"  /><br><br></div>`
                    let imagesId=inputId+"_images"
                    let imagesDom = document.getElementById(imagesId)
                    imagesDom.innerHTML = imagesDom.innerHTML+imgHtml
                })
                //发起异步读取文件请求，读取结果为data:url的字符串形式，
                reader.readAsDataURL(fileObj.files[0]);
            }
        },
        fileDeleteEventHandler(event){
			console.log('=========================fileDeleteEventHandler',this.isEditable)
            /* if (!this.isEditable) {
                return
            } */
            let imgDeleteIdPrefix = event
            if (event instanceof Event) {
                imgDeleteIdPrefix = event.target['id']
            }
            let imgDelete=document.getElementById(imgDeleteIdPrefix)
            imgDelete.remove()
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
        pictureClickEventHandler(event) {
			console.log('=========================pictureClickEventHandler',this.caninput)
            if(!this.caninput){
                if (!this.isEditable) {
                    return
                }
            }
            let inputId = event
            if (event instanceof Event) {
                inputId = event.target['id']
            } else {
                let dom = document.getElementById(inputId)
                let classList = dom.classList
                console.log('classList', classList)
            }
            let filedom = document.getElementById(inputId+"_file")
            filedom.click()
            console.log('filedom', filedom)
            console.log('filedomid', filedom.id)
        },
        /**
         * 单击输入框后显示 编辑变量 对话框 或者输入选择对话框
         * @param event
         */
        inputClickEventHandler(event) {
            if(!this.caninput){
                if (!this.isEditable) {
                    return
                }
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
            if(this.caninput){
                if(inputConfig.inputType === INPUT_TYPE_USE_YW_INFO){
                    return
                }
                this.useywinput=false
                //this.deleteinput=false
                if(inputConfig.inputType ===INPUT_TYPE_FREE_INPUT ){
                    this.freeinput=true
                    this.historyinput=false
                }
                if(inputConfig.inputType === INPUT_TYPE_FREE_INPUT_WITH_HISTORY){
                    this.freeinput=false
                    this.historyinput=true
                }
            }

            this.tmpInputConfig = {...inputConfig,valueKey: {...inputConfig.valueKey}}
            if(this.tmpInputConfig.value){
                this.tmpInputConfig.value=this.tmpInputConfig.value.replace(/<br>/g, '\n').replace(/&#12288;/g, '&nbsp;&nbsp;&nbsp;').replace(/&nbsp;/g, ' ')
            }
            this.tmpInputConfigInputType = inputConfig.inputType
            this.editInputConfigDialog = true
        },
        /**
         * 单击复选框后处理事件
         * @param event
         */
        checkboxClickEventHandler(event) {
            if(!this.caninput){
                if (!this.isEditable) {
                    return
                }
            }
            let checkboxId = event
            if (event instanceof Event) {
                checkboxId = event.target['id']
            }
            let dom = document.getElementById(checkboxId)
            let checkboxConfig = this.checkboxCfgInfo[checkboxId]
            if (checkboxConfig && checkboxConfig.value) {
                dom.classList.remove('icon-checkbox-fill')
                dom.classList.add('icon-checkbox')
                this.checkboxCfgInfo[checkboxId] = {id: checkboxId, value: false}
            } else {
                dom.classList.remove('icon-checkbox')
                dom.classList.add('icon-checkbox-fill')
                this.checkboxCfgInfo[checkboxId] = {id: checkboxId, value: true}
            }
        },
        /**
         * 单击复选框后处理事件
         * @param event
         */
        switchClickEventHandler(event) {
            if(!this.caninput){
                if (!this.isEditable) {
                    return
                }
            }
            let switchId = event
            if (event instanceof Event) {
                switchId = event.target['id']
            }
            let dom = document.getElementById(switchId).getElementsByTagName('span')
            if (dom[0] && dom[1]) {
                let switchConfig = this.switchCfgInfo[switchId]
                if (switchConfig && switchConfig.value) {
                    dom[0].classList.remove('icon-switch-on')
                    dom[0].classList.add('icon-switch-off')
                    dom[1].innerHTML = '否'
                    this.switchCfgInfo[switchId] = {id: switchId, value: false}
                } else {
                    dom[0].classList.remove('icon-switch-off')
                    dom[0].classList.add('icon-switch-on')
                    dom[1].innerHTML = '是'
                    this.switchCfgInfo[switchId] = {id: switchId, value: true}
                }
            }
        },
        /**
         * 删除输入框按钮回调
         */
        deleteHtInput() {
            let inputDom = document.getElementById(this.tmpInputConfig.id)
            inputDom.remove()
            delete this.inputCfgInfo[this.tmpInputConfig.id]
            this.tmpInputConfig = {}
            this.tmpInputConfigInputType = INPUT_TYPE_FREE_INPUT_WITH_HISTORY
            this.editInputConfigDialog = false
        },
        /**
         *  配置输入框的对话框确定后的回调
         * */
        editInputTypeDialogSave() {
            //校验配置的参数
            if (this.tmpInputConfig.inputType === INPUT_TYPE_USE_YW_INFO) {
                if (!this.tmpInputConfig.valueKey.finished) {
                    this.$message.error('请选择数据源'+" 006ZX")
                    return
                }
            }

            this.inputCfgInfo[this.tmpInputConfig.id] =  this.tmpInputConfig
            let inputDom = document.getElementById( this.tmpInputConfig.id)
                //在编辑默认模式下，所有输入框不可编辑
                if (inputDom) {
                    inputDom.contentEditable = 'false'
                    if(this.caninput&&this.tmpInputConfig.value&&this.tmpInputConfig.value!==''){
                        let repTmpInputValue=this.tmpInputConfig.value
                        repTmpInputValue=repTmpInputValue.replace(/\n/g, '<br>').replace(/ /g, '&nbsp;').replace(/&nbsp;&nbsp;&nbsp;/g, '&#12288;')
                        this.inputCfgInfo[this.tmpInputConfig.id] = {
                            ...this.inputCfgInfo[this.tmpInputConfig.id],
                            value: repTmpInputValue
                        }
                        this.setInputDomInnerText(inputDom, repTmpInputValue,true)
                    }else {
                        this.setInputDomInnerText(inputDom, this.getTextOnInputInEditMod(this.tmpInputConfig))
                    }
                    inputDom.classList.remove('color-orange')
                    inputDom.classList.remove('color-blue')
                    inputDom.classList.add(this.getColorOnInputInEditMod(this.tmpInputConfig))
                }
                this.tmpInputConfig = {}
                this.tmpInputConfigInputType = INPUT_TYPE_FREE_INPUT_WITH_HISTORY
                this.editInputConfigDialog = false

        },

        editInputTypeDialogCancel(){
            this.tmpInputConfig = {}
            this.tmpInputConfigInputType = INPUT_TYPE_FREE_INPUT_WITH_HISTORY
            this.editInputConfigDialog = false
        },

        /**
         *  获取编辑模式下输入框显示的文本
         * */
        getTextOnInputInEditMod(cfgObj) {
            console.log(cfgObj)
            let text = ''
            if (this.isSignInput(cfgObj)) {
                text = `<img class="sign-img " src="${this.baseUrl + '/img/signArea-holder.png'}"/>`
            } else if (this.isQRCodeInput(cfgObj)) {
                text = `<img class="qrcode-img " src="${this.baseUrl + '/img/QRCode-holder.png'}"/>`
            } else if (this.isFjInput(cfgObj)) {
                text = `<img class="fj-img " src=""/>`
            } else {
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

            }
            return text
        },
        /**
         * 判断是签名输入框
         */
        isSignInput(inputConfig) {
            return inputConfig && inputConfig && inputConfig.inputType === INPUT_TYPE_USE_YW_INFO &&
                (inputConfig.valueKey.key === 'jdr#qm'
                    || inputConfig.valueKey.key === 'ydr#qm'
                    || inputConfig.valueKey.key === 'jdr#dlrqm'
                    || inputConfig.valueKey.key === 'ydr#dlrqm'
					|| inputConfig.valueKey.key === 'jjjg#dlrqm'
					|| inputConfig.valueKey.key === 'jdr#fddlrqm');

        },
        /**
         * 判断是附件图片
         */
        isFjInput(inputConfig) {
            return inputConfig && inputConfig && inputConfig.inputType === INPUT_TYPE_USE_YW_INFO &&
                inputConfig.valueKey.key.indexOf("fj-") !== -1;
        },
        /**
         * 判断是签名输入框
         */
        isQRCodeInput(inputConfig) {
            return inputConfig && inputConfig && inputConfig.inputType === INPUT_TYPE_USE_YW_INFO &&
                (inputConfig.valueKey.key === 'hd#mmhtewm'
                ||inputConfig.valueKey.key === 'hd#mmhtewm_yc'
                || inputConfig.valueKey.key === 'hd#dyhtewm'
                || inputConfig.valueKey.key === 'hd#jkhtewm'
                || inputConfig.valueKey.key === 'hd#zlhtewm'
                || inputConfig.valueKey.key === 'hd#dbhtewm'
                || inputConfig.valueKey.key === 'hd#tghtewm')
        },

        /**
         *  获取编辑模式下输入框颜色
         */
        getColorOnInputInEditMod(cfgObj) {
            let color = ''
            switch (cfgObj.inputType) {
                case INPUT_TYPE_FREE_INPUT :
                    color = 'color-orange';
                    break;
                case INPUT_TYPE_FREE_INPUT_WITH_HISTORY :
                    color = 'color-orange';
                    break;
                case INPUT_TYPE_USE_YW_INFO :
                    color = 'color-blue';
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
         *
         */
        cleanUpHtml(html) {
            return html.replace(/<p><\/p>/gi, '')
                .replace(/<h1><\/h1>/gi, '')
                .replace(/<h2><\/h2>/gi, '')
                .replace(/<h3><\/h3>/gi, '')
                .replace(/<h4><\/h4>/gi, '')
                .replace(/<h5><\/h5>/gi, '')
                .replace(/<h6><\/h6>/gi, '')
        },
        /**
         *  保存按钮
         */
        async saveBtnClick() {
            if (this.templateId) {
                let Base64 = require('js-base64').Base64
                let innerHtml = this.getEditDom().innerHTML
                //过滤多余标签对
                innerHtml = this.cleanUpHtml(innerHtml)
                // console.log('update', innerHtml)
                innerHtml=Base64.encode(innerHtml)
               // console.log('update', innerHtml)
                let keyValueList = []
                //添加html
                keyValueList.push({...this.contentKeyValueObj, value: innerHtml})

                //添加inputCfg
                for (let key in this.inputCfgInfo) {
                    if(this.caninput) {//开发企业录入内容
                        if(this.inputCfgInfo[key].inputType !== INPUT_TYPE_USE_YW_INFO){
                            keyValueList.push(inputConfig2KeyValue(this.inputCfgInfo[key]))
                        }
                    }else{
                        keyValueList.push(inputConfig2KeyValue(this.inputCfgInfo[key]))
                    }
                }

                //添加checkboxCfg
                for (let key in this.checkboxCfgInfo) {
                    keyValueList.push(checkboxConfig2KeyValue(this.checkboxCfgInfo[key]))
                }

                //添加switchCfg
                for (let key in this.switchCfgInfo) {
                    keyValueList.push(switchConfig2KeyValue(this.switchCfgInfo[key]))
                }

                let wdObj = {...this.wdObj, keyvalue: keyValueList}
                if(this.caninput){//开发企业录入内容
                   wdObj.type='justvalue'
                }
                let resp
				if(this.$route.query.type === 'bg'){
					resp = await changeWd(wdObj)
				}else {
					resp = await updateWd(wdObj)
				}
                if (resp) {
                    this.$message.success('保存成功'+" 006ZX")
                }
            }
        },
        /**
         * 返回
         */
        async routerBack() {
            await this.saveBtnClick()
            this.$router.back()
        },
        /**
         *  pdf预览按钮
         */
        async pdfBtnClick() {
            //自动保存
            await this.saveBtnClick()
            let pdfUrl = `${window.baseConfig.baseUrl}/wd/downloadWdByWdbm?wdbm=${this.templateId}`
            const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl)
            console.log(allUrl)
            this.$router.push(allUrl)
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
        setInputDomInnerText(dom, text,islr) {
            if (text) {
                if(islr){
                    dom.innerHTML = `&nbsp;${text}&nbsp;`
                }else{
                    dom.innerHTML = `${text}`
                }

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
                dom.innerHTML = '<p><br></p>'
            }
        },
        /**
         * 初始化编辑区域相关属性及事件
         */
        initEditContent() {
            // 定义输入框点击事件
            window[INPUT_CLICK_HANDLER_NAME] = this.inputClickEventHandler
            window[CHECKBOX_CLICK_HANDLER_NAME] = this.checkboxClickEventHandler
            window[SWITCH_CLICK_HANDLER_NAME] = this.switchClickEventHandler
            window[PICTURE_CLICK_HANDLER_NAME] = this.pictureClickEventHandler
            window[PICTURE_CHANGE_HANDLER_NAME] = this.onFileChangeEventHandler
            window[PICTURE_DELETE_HANDLER_NAME] = this.fileDeleteEventHandler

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

        let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
        this.grInfo = grInfo;

        let content = this.initEditContent()
        //查询模版配置信息
        if (this.templateId) {
            let resp = null
            if(this.$route.query.type === 'zx' ){
              resp = await queryWdkeyandvalueByWdbmOnYwZx(this.templateId)
              resp = resp instanceof Array ? resp[0] :resp
            }else {
              resp = await queryWdkeyandvalueByWdbm(this.templateId)
            }
			
            console.log('resp', resp)

            resp = resp || {}
            this.wdObj = resp
            this.htlx = resp.wdlb

            //根据报文判断是否可编辑
            if (this.$route.query.type === 'bg' || (resp.zt === 0 && resp.hdwzh === '首活动'&& this.$route.query.type != 'zx')) {
                this.isEditable = true
            }
            if(this.isEditable){
                if(this.grInfo.dwinfo.dwlb.indexOf('开发企业')!==-1){
                    this.caninput=true
                    this.isEditable=false
                }

            }

            resp.keyvalue = resp.keyvalue || []
            let editContentHtml = ''
            let editInputCfg = {}
            let editCheckboxCfg = {}
            let editSwitchCfg = {}
            for (let keyValueObj of resp.keyvalue) {
                if (keyValueObj.keymc === WD_KEY_MC_CONTENT && keyValueObj.keylb === WD_KEY_LB_CONTENT) {
                    editContentHtml = keyValueObj.value
                    //缓存
                    this.contentKeyValueObj = keyValueObj
                } else if (keyValueObj.keylb === WD_KEY_LB_INPUT) {
                    editInputCfg[keyValueObj.keybm] = keyValue2InputConfig(keyValueObj)
                } else if (keyValueObj.keylb === WD_KEY_LB_CHECKBOX) {
                    editCheckboxCfg[keyValueObj.keybm] = keyValue2CheckboxConfig(keyValueObj)
                } else if (keyValueObj.keylb === WD_KEY_LB_SWITCH) {
                    editSwitchCfg[keyValueObj.keybm] = keyValue2SwitchConfig(keyValueObj)
                }
            }

            //初次加载没有内容节点
            if (!this.contentKeyValueObj) {
                this.contentKeyValueObj = {...defaultContentWdKeyValue}
            }

            //加载已有的内容
            editContentHtml = editContentHtml || '<p><br></p>'
            content.innerHTML = editContentHtml

            //筛选所有输入框的id，重置 id的计数器
            let htIds = [];
            if (editContentHtml) {
                htIds = editContentHtml.match(/ht-input-\d+/g);
                htIds = [...new Set(htIds)]
            }
            console.log('input', htIds)
            if (htIds && htIds.length) {
                let idNumbers = htIds.map((id) => +(id.replace('ht-input-', '')))
                this.inputId = Math.max(...idNumbers) + 1
            }
            if(resp.xh>0&&this.inputId==0){
              this.inputId=resp.xh
            }
            this.inputCfgInfo = {}
            // 根据已有的合同id 删除多余配置信息
            for (let htId of htIds) {
                // console.log(htId,resp.mbnr.inputCfg)
                if (editInputCfg[htId]) {
                    this.inputCfgInfo[htId] = editInputCfg[htId]
                }
            }

            //筛选所有checkbox ，重置checkboxid
            let checkboxIds = [];
            if (editContentHtml) {
                checkboxIds = editContentHtml.match(/ht-checkbox-\d+/g);
                checkboxIds = [...new Set(checkboxIds)]
            }
            console.log('checkbox', checkboxIds)
            if (checkboxIds && checkboxIds.length) {
                let idNumbers = checkboxIds.map((id) => +(id.replace('ht-checkbox-', '')))
                this.checkboxId = Math.max(...idNumbers) + 1
            }
            if(resp.xh>0&&this.checkboxId==0){
              this.checkboxId=resp.xh
            }

            this.checkboxCfgInfo = {}
            // 根据已有的合同id 删除多余配置信息
            for (let checkboxId of checkboxIds) {
                if (editCheckboxCfg[checkboxId]) {
                    this.checkboxCfgInfo[checkboxId] = editCheckboxCfg[checkboxId]
                }
            }

            //筛选所有 switch ，重置switchId
            let switchIds = [];
            if (editContentHtml) {
                switchIds = editContentHtml.match(/ht-switch-\d+/g);
                switchIds = [...new Set(switchIds)]
            }
            console.log('switch', switchIds)
            if (switchIds && switchIds.length) {
                let idNumbers = switchIds.map((id) => +(id.replace('ht-switch-', '')))
                this.switchId = Math.max(...idNumbers) + 1
            }
            if(resp.xh>0&&this.switchId==0){
              this.switchId=resp.xh
            }
            this.switchCfgInfo = {}
            // 根据已有的合同id 删除多余配置信息
            for (let switchId of switchIds) {
                if (editSwitchCfg[switchId]) {
                    this.switchCfgInfo[switchId] = editSwitchCfg[switchId]
                }
            }


            //添加分页的点击事件
            let domList = document.getElementsByClassName('page-break')
            for (let dom of domList) {
                dom.addEventListener('click', this.pageBreakClickHandler, false)
            }

        } else {
            this.$message.error('未获取到文档编码'+" 006ZX")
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
        margin: 0 0 100px 0;
        outline: none;
        font-size: 16px;
        font-family: SimSun;
        line-height: 1.5;
        min-height: 300px;

        .text-indent {
            text-indent: 2rem;
        }

        .page-break {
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
            font-size: 16px;
            font-family: SimSun;
            line-height: 1.5;
        }

        h1 {
            margin: 0;
            padding: 0;
            //初号
            font-size: 56px;
            font-family: SimSun;
            line-height: 1.5;
        }

        h2 {
            margin: 0;
            padding: 0;
            //小初
            font-size: 48px;
            font-family: SimSun;
            line-height: 1.5;
        }

        h3 {
            margin: 0;
            padding: 0;
            //一号
            font-size: 34.7px;
            font-family: SimSun;
            line-height: 1.5;
        }

        h4 {
            margin: 0;
            padding: 0;
            //二号
            font-size: 29.3px;
            font-family: SimSun;
            line-height: 1.5;
        }

        h5 {
            margin: 0;
            padding: 0;
            //小二
            font-size: 24px;
            font-family: SimSun;
            line-height: 1.5;
        }

        h6 {
            margin: 0;
            padding: 0;
            //三号
            font-size: 21.3px;
            font-family: SimSun;
            line-height: 1.5;
        }

        .table {
            margin: 10px 0 10px 0;
        }

        .row {
            display: flex;
            padding: 0 20px 0 20px;
        }

        .cell {
            width: 0;
            flex: 1;
            padding: 10px;
            border: black solid 1px;
        }

        .cell.no-border {
            border: black dashed 1px;
        }

        .color-red {
            color: red;
        }
		
		.color-orange {
		    color: #ff7500;
		}

        .color-blue {
            color: blue;
        }

        .underline {
            text-decoration: underline;
        }

        .sign-img {
            display: inline;
            width: 300px;
            height: 100px;
            vertical-align: top;
        }

        .qrcode-img {
            display: inline;
            width: 150px;
            height: 150px;
            margin: 0 10px 0 10px;
            vertical-align: bottom;
        }
        u {
            word-break: break-word;
        }
        .fj-img{
            display: inline;
            width: 100%;
            vertical-align: top;
        }
        .fj-img-delete{
            margin: 0;
            padding: 0;
            padding-left: calc(100% - 40px);
            font-size: 16px;
            font-family: SimSun;
            line-height: 1.5;
            color: red;
        }
        .color-picsc{
            color: #2ce6a2;
        }
    }
}

</style>
