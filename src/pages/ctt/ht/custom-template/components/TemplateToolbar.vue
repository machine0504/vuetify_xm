<template>
    <v-toolbar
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
</template>

<script>
import {
    INPUT_TYPE_USE_YW_INFO_AND_FREE_INPUT,
    INPUT_TYPE_USE_YW_INFO,
    INPUT_TYPE_USE_YC_ITEMS,
    INPUT_TYPE_FREE_INPUT,
    INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
    INPUT_CLICK_HANDLER_NAME,
    defaultInputConfig,
    colorFreeInput,
    colorFreeInputWithHistory,
    colorUseYwInfo,
    colorUseYwInfoAndFreeInput,
    colorUseYcItems,
    defaultBlankText,
} from '@/pages/ctt/ht/custom-template/cfg'

export default {
    name: "TemplateToolbar",
    data() {
        return {}
    },
    methods: {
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

            let targetHtml = `<u class="page-input" id='${inputIdPrefix + inputId}' onclick="${INPUT_CLICK_HANDLER_NAME}('${inputIdPrefix + inputId}')" contenteditable="false" style="color:${color}">${inputText}</u>`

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
