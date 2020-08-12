<template>
    <div>
        <v-toolbar
            dense
            dark
            class="pa-0">
            <v-divider vertical></v-divider>
            <v-btn @click="$refs.templateFile.click()">
                <v-icon class="mr-1">mdi-file-word-box-outline</v-icon>
                模版文件导入
                <input type="file"
                       style="display: none"
                       ref="templateFile"
                       accept=".doc,.docx"
                       @change="insertTextFromFile" />
            </v-btn>
            <v-divider vertical></v-divider>

            <!--            <v-btn text-->
            <!--                   @click="execCommandUndo">-->
            <!--                文本撤销-->
            <!--            </v-btn>-->
            <!--            <v-divider vertical></v-divider>-->
            <!--            <v-btn text-->
            <!--                   @click="execCommandRedo">-->
            <!--                文本重做-->
            <!--            </v-btn>-->
            <!--            <v-divider vertical></v-divider>-->
            <v-btn @click="newInsertInputInParagraph">
                <v-icon class="mr-1">mdi-form-textbox</v-icon>
                替换成输入框
            </v-btn>
            <v-divider vertical></v-divider>
        </v-toolbar>
        <!--输入框提示信息-->
        <v-dialog v-model="fontSizeDialog"
                  max-width="300">
            <v-card class="pa-4">
                <v-row class="ma-0">
                    <v-col cols="12"
                           class="pb-0"
                           style="justify-content: center;display: flex;">
                        <v-icon class="mr-1"
                                @click="fontSizeModel = fontSizeModel - 1">mdi-minus
                        </v-icon>
                        {{ fontSizeModel }}
                        <v-icon class="ml-1"
                                @click="fontSizeModel = fontSizeModel + 1">mdi-plus
                        </v-icon>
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
} from '@/pages/ctt/ht/custom-template/cfg'
import {readFileContent} from '@/pages/ctt/ht/custom-template/cfg'
import {contractWordToHtml} from '@/apis/ctt-ht'

export default {
    name: "TemplateToolbar",
    data() {
        return {
            toolbarHandler,
            fontSizeDialog: false,
            fontSizeModel: 1,
            fontMax: 0,
            fontMin: 5,
        }
    },
    methods: {
        clearContentHtml() {
            this.getEditDom().innerHTML = ''
        },
        execCommandUndo() {
            document.execCommand('undo', false, null)
        },
        execCommandRedo() {
            document.execCommand('redo', false, null)
        },
        insertTextFromFile(event) {
            readFileContent(event.target.files[0]).then(file => {
                // console.log(file)
                let type = file.name.substring(file.name.lastIndexOf('.') + 1);
                if (type.toLowerCase() != "doc" && type.toLowerCase() != 'docx') {
                    this.$message.error("格式错误，请上传 doc、docx 格式文件")
                    return;
                }

                let base64 = file.data.substring(file.data.indexOf(',')+1)
                //发往后台转换
                contractWordToHtml(file.name,base64).then( data => {
                    console.log('返回html',data)
                    if (data) {
                        //对html内容处理
                        //截取body
                        let start = /<body.*?>/.exec(data)
                        if (start.index && start[0]) {
                            let startIndex = start.index + start[0].length
                            let end = /<\/body>/.exec(data)
                            if (end && end.index) {
                                let endIndex = end.index
                                data = data.substr(startIndex, endIndex - startIndex)
                            }
                            // console.log(data)
                        }
                        // <br style="page-break-before:always; clear:both" />

                        //替换换行符
                        // data = data.replace(/<br style="page-break-before:always; clear:both" \/>/g, '<div style="page-break-before:always; clear:both;display: inline"><br/></div>')

                        let dom = this.getEditDom()
                        dom.innerHTML = data
                        //根据dom替换换行符
                        let brDomList = dom.getElementsByTagName('br')
                        for (let brDom of brDomList) {
                            console.log(brDom, this.getStyle(brDom, 'page-break-before'))
                            if (this.getStyle(brDom, 'page-break-before') === 'always') {
                                let divDom = document.createElement('div')
                                divDom.classList.add('page-break')
                                divDom.innerHTML = '<br/>'
                                console.log(divDom)

                                if (brDom.parentElement.nodeName === 'P') {
                                    this.addElement(brDom.parentElement, divDom)
                                } else {
                                    this.addElement(brDom, divDom)
                                }
                                brDom.remove()
                            }
                        }
                    }
                })

            })
        },

        addElement(oldDom, newDom, isBefore = true) {

            if (isBefore) {
                oldDom.parentNode.insertBefore(newDom, oldDom)
            } else {
                let existingNode = oldDom
                // 获取现有节点的父元素
                const parent = existingNode.parentNode;

                // 如果父元素中的最后一个子元素 等于 现有的节点
                if (parent.lastChild === existingNode) {
                    // 把现有节点放入父元素子节点后面
                    // appendChild在子节点后面追加一个元素
                    parent.appendChild(newDom);
                } else {
                    // .nextSibling 该属性返回指定节点后的第一个节点
                    // insertBefore 第一个参数插入的节点对象，第二参数可选，在其之前插入子节点，如果不传，则在结尾插入。
                    parent.insertBefore(newDom, existingNode.nextSibling);
                }
            }

        },
        getStyle(obj, attr) {
            if (obj.currentStyle) {//兼容IE
                return obj.currentStyle[attr];
            } else {
                return getComputedStyle(obj, false)[attr];
            }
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

            let isSpanNode = function (node) {
                return node && node.nodeName === 'SPAN'
                    && node.style.textDecoration === 'underline'
                    && node.innerText.trim() === ''
            }

            let selection = window.getSelection();
            //验证是否是有下滑线的span
            let baseNode = selection.baseNode
            let span = baseNode.parentElement
            if (baseNode.nodeType === 3 && isSpanNode(baseNode.parentElement)) {
                console.log('insert')
                baseNode.parentElement.innerHTML = targetHtml
                //删掉前面及后面的空节点
                let deleteNodeList = []
                let current = span
                while (isSpanNode(current.nextSibling)) {
                    current = current.nextSibling
                    deleteNodeList.push(current)
                }
                current = span
                while (isSpanNode(current.previousSibling)) {
                    current = current.previousSibling
                    deleteNodeList.push(current)
                }
                for (let dom of deleteNodeList) {
                    dom.remove()
                }
            } else {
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
        insertAllInput() {
            console.log('insertAll')
            let dom = this.getEditDom()
            for (let paragraphDom of dom.getElementsByTagName("p")) {
                let childDom = paragraphDom.childNodes
                console.log(childDom)
                //todo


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
