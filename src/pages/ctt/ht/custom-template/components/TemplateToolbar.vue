<template>
    <div>
        <v-toolbar v-if="!isSimple"
                   dense
                   dark
                   class="pa-0">
            <template v-for="(item,index) in toolbarCfg">
                <v-divider vertical
                           v-if="item === 'divider'"
                           :key="'i'+ index"></v-divider>
                <v-tooltip bottom
                           v-else-if="!item.child"
                           :key="'i'+ index">
                    <template v-slot:activator="{ on, attrs }">
                        <v-btn @click="item.click(getVueThis())"
                               v-bind="attrs"
                               v-on="on"
                               style="padding: 0"
                               text>
                            <v-icon>{{ item.icon }}</v-icon>
                        </v-btn>
                    </template>
                    <span>{{ item.tip }}</span>
                </v-tooltip>
                <template v-else>
                    <v-menu
                        :key="'i' + index"
                        bottom
                        right>
                        <template v-slot:activator="{ on : menuOn, attrs :menuAttr }">
                            <v-btn text
                                   style="padding: 0">
                                <v-icon @click="item.btn.click(getVueThis())">{{ item.btn.icon }}</v-icon>
                                <v-icon v-bind="menuAttr"
                                        v-on="menuOn">mdi-menu-down
                                </v-icon>
                            </v-btn>
                        </template>

                        <v-list>
                            <v-list-item
                                v-for="(subItem, i) in item.child"
                                :key="i">
                                <v-list-item-title>
                                    <v-btn @click="subItem.click(getVueThis())"
                                           style="padding: 0"
                                           text>
                                        <v-icon>{{ subItem.icon }}</v-icon>
                                    </v-btn>
                                </v-list-item-title>
                            </v-list-item>
                        </v-list>
                    </v-menu>
                </template>
            </template>
        </v-toolbar>
        <v-toolbar v-else
                   dense
                   dark
                   class="pa-0">
            <v-divider vertical></v-divider>
            <v-menu v-if="$vuetify.breakpoint.smAndDown"
                    bottom>
                <template v-slot:activator="{ on : menuOn, attrs :menuAttr }">
                    <v-btn text
                           class="px-1">
                        <span @click="headerHandler(getVueThis())">{{ headerText }}</span>
                        <v-icon v-bind="menuAttr"
                                v-on="menuOn"
                                text>mdi-menu-down
                        </v-icon>
                    </v-btn>
                </template>
                <v-list>
                    <v-list-item
                        v-for="(subItem, i) in headerMenuItems"
                        :key="i">
                        <v-list-item-title>
                            <v-btn text
                                   @click="subItem.handler(getVueThis())">
                                {{ subItem.text }}
                            </v-btn>
                        </v-list-item-title>
                    </v-list-item>
                </v-list>
            </v-menu>
            <template v-else>
                <template v-for="(subItem, i) in headerMenuItems">
                    <v-btn text
                           :key="i"
                           @click="subItem.handler(getVueThis())">
                        {{ subItem.text }}
                    </v-btn>
                    <v-divider :key="'div'+i"
                               vertical></v-divider>
                </template>
            </template>
            <v-divider vertical></v-divider>
            <v-btn text
                   @click="toolbarHandler.p.click">
                正文
            </v-btn>
            <v-divider vertical></v-divider>
            <v-btn text
                   @click="newInsertInputInParagraph">
                输入框
            </v-btn>
            <v-divider vertical></v-divider>
            <v-btn text
                   @click="insertPageBreakInParagraph">
                分页
            </v-btn>
            <v-divider vertical></v-divider>
<!--            <v-btn text-->
<!--                   @click="fontSizeClick">-->
<!--                <v-icon>mdi-eye-plus</v-icon>-->
<!--            </v-btn>-->
<!--            <v-divider vertical></v-divider>-->
            <v-btn text
                   @click="$refs.templateFile.click()">
                插入模版
                <input type="file" style="display: none" ref="templateFile" @change="insertTextFromFile" />
            </v-btn>
            <v-divider vertical></v-divider>
        </v-toolbar>
        <!--输入框提示信息-->
        <v-dialog v-model="fontSizeDialog"
                  max-width="300">
            <v-card class="pa-4">
                <v-row class="ma-0">
                    <v-col cols="12"
                           class="pb-0" style="justify-content: center;display: flex;">
                        <v-icon class="mr-1" @click="fontSizeModel = fontSizeModel - 1">mdi-minus</v-icon>
                        {{ fontSizeModel }}
                        <v-icon class="ml-1" @click="fontSizeModel = fontSizeModel + 1">mdi-plus</v-icon>
                    </v-col>
                    <v-col cols="12"
                           class="pt-0">
                        <v-slider
                            v-model="fontSizeModel"
                            max="5"
                            min="1"
                            hide-details
                        ></v-slider>
                    </v-col>
                </v-row>
            </v-card>

        </v-dialog>
    </div>
</template>

<script>
import {
    INPUT_CLICK_HANDLER_NAME,
    defaultInputConfig,
    toolbarHandler,
    fullToolbar, smallToolbar, middleToolbar
} from '@/pages/ctt/ht/custom-template/cfg'
import {readFileContent} from '@/pages/ctt/ht/custom-template/cfg'

export default {
    name: "TemplateToolbar",
    data() {
        let headerMenuItems = {
            mainHeader: {
                text: '封页标题',
                handler: () => {
                    this.handler = () => {
                        toolbarHandler.h5.click()
                        toolbarHandler.alignCenter.click()
                    }
                    this.headerText = '封页标题'
                    toolbarHandler.h1.click()
                    toolbarHandler.alignCenter.click()
                }
            },
            subHeader: {
                text: '封页小标题',
                handler: () => {
                    this.handler = () => {
                        toolbarHandler.h6.click()
                        toolbarHandler.alignCenter.click()
                    }
                    this.headerText = '封页小标题'
                    toolbarHandler.h6.click()
                    toolbarHandler.alignCenter.click()
                }
            },
            // header1: {
            //     text: '内容标题1',
            //     handler: () => {
            //         this.handler = toolbarHandler.h3.click
            //         toolbarHandler.alignCenter.click()
            //         this.headerText = '内容标题1'
            //         toolbarHandler.h3.click()
            //         toolbarHandler.alignCenter.click()
            //     }
            // },
            // header2: {
            //     text: '内容标题2',
            //     handler: () => {
            //         this.handler = toolbarHandler.h4.click
            //         this.headerText = '内容标题2'
            //         toolbarHandler.h4.click()
            //     }
            // },
            // header3: {
            //     text: '内容标题3',
            //     handler: () => {
            //         this.handler = toolbarHandler.h5.click
            //         this.headerText = '内容标题3'
            //         toolbarHandler.h5.click()
            //     }
            // },
        }

        return {
            isSimple: true,
            headerText: '封页标题',
            headerHandler: headerMenuItems['mainHeader'].handler,
            headerMenuItems,
            toolbarHandler,
            fontSizeDialog: false,
            fontSizeModel: 1,
            fontMax: 0,
            fontMin: 5,
        }
    },
    computed: {
        toolbarCfg() {
            switch (this.$vuetify.breakpoint.name) {
                case 'xs':
                    return smallToolbar
                case 'sm':
                    return middleToolbar
                case 'md':
                    return fullToolbar
                case 'lg':
                    return fullToolbar
                case 'xl':
                    return fullToolbar
            }
            return []
        }
    },
    methods: {
        insertTextFromFile(event){
           readFileContent(event.target.files[0]).then(data => {
               // console.log(data)
               if (data) {
                   let dom = this.$parent.getEditDom()
                   console.log(dom)
                   dom.focus()
                   document.execCommand('insertHtml', false, ''+data);
                   dom.innerHTML = dom.innerHTML.replace(/[\n\r]/g, '<br>') //去掉换行符
               }
           })
        },
        fontSizeClick() {
            this.fontSizeDialog = true
        },
        getVueThis() {
            return this
        },
        /**
         *  toolbar 按钮click事件处理
         * @param value
         */

        /**
         * 在编辑内容中插入输入框
         */
        insertInputInParagraph() {
            ++this.$parent.inputId
            let inputId = this.$parent.inputId
            let inputIdPrefix = this.$parent.inputIdPrefix
            //根据默认输入框配置，获取输入框的 颜色 显示内容
            let color = this.$parent.getColorOnInputInEditMod(defaultInputConfig)
            let inputText = this.$parent.getTextOnInputInEditMod(defaultInputConfig)

            //是否是标准的输入框
            let inputTypeClassName = this.$parent.isAdminMode ? 'standard-input' : 'no-standard-input'

            let targetHtml = `<u class="page-input ${inputTypeClassName}" id='${inputIdPrefix + inputId}' onclick="${INPUT_CLICK_HANDLER_NAME}('${inputIdPrefix + inputId}')" contenteditable="false" style="color:${color}">${inputText}</u>`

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

        newInsertInputInParagraph() {
            ++this.$parent.inputId
            let inputId = this.$parent.inputId
            let inputIdPrefix = this.$parent.inputIdPrefix
            //根据默认输入框配置，获取输入框的 颜色 显示内容
            let color = this.$parent.getColorOnInputInEditMod(defaultInputConfig)
            let inputText = this.$parent.getTextOnInputInEditMod(defaultInputConfig)

            //是否是标准的输入框
            let inputTypeClassName = this.$parent.isAdminMode ? 'standard-input' : 'no-standard-input'

            let targetHtml = `<u class="page-input ${inputTypeClassName}" id='${inputIdPrefix + inputId}' onclick="${INPUT_CLICK_HANDLER_NAME}('${inputIdPrefix + inputId}')" contenteditable="false" style="color:${color}">${inputText}</u>`

            let isSpanNode = function (node){
                return node && node.nodeName === 'SPAN'
                    && node.style.textDecoration === 'underline'
                    && node.innerText.trim() === ''
            }

            let selection = window.getSelection();
            //验证是否是有下滑线的span
            let baseNode = selection.baseNode
            let span = baseNode.parentElement
            if(baseNode.nodeType === 3 && isSpanNode(baseNode.parentElement)){
                console.log('insert')
                baseNode.parentElement.innerHTML = targetHtml
                //删掉前面及后面的空节点
                let deleteNodeList = []
                let current = span
                while (isSpanNode(current.nextSibling)){
                    current = current.nextSibling
                    deleteNodeList.push(current)
                }
                current = span
                while (isSpanNode(current.previousSibling)){
                    current = current.previousSibling
                    deleteNodeList.push(current)
                }
                for(let dom of deleteNodeList){
                    dom.remove()
                }
            }else{
                let range = selection.getRangeAt(0);
                // 删除选中文本
                range.deleteContents();
                // 插入文本
                let placeholder = `$@`
                range.insertNode(document.createTextNode(placeholder));

                let content = this.getEditDom()
                //插入的输入模版替换成元素
                content.innerHTML = content.innerHTML.replace(placeholder, targetHtml)
            }
        },
        /**
         * 将内容中全部替换输入框
         */
        insertAllInput(){
            let dom = this.$parent.getEdit()
            for(let paragraphDom of dom.getElementsByTagName("p")){
                let childDom = paragraphDom.childNodes




            }

        },
        /**
         *
         */


        /**
         * 在编辑内容中插入分页符
         */
        insertPageBreakInParagraph() {
            let targetHtml = `<div class="page-break"><span contenteditable="false">--------------- 分 页 ---------------</span></div>`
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
         *  获取编辑区域的dom
         */
        getEditDom() {
            let content = this.$parent.$refs.pageContent
            if (content instanceof Array) {
                content = content[0]
            }
            return content
        }
    }

}
</script>

<style scoped>

</style>
