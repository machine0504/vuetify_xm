<template>
    <v-toolbar dense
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
</template>

<script>
import {
    INPUT_CLICK_HANDLER_NAME,
    defaultInputConfig,
    fullToolbar, smallToolbar, middleToolbar
} from '@/pages/ctt/ht/custom-template/cfg'

export default {
    name: "TemplateToolbar",
    data() {
        return {

        }
    },
    computed:{
        toolbarCfg(){
            switch (this.$vuetify.breakpoint.name) {
                case 'xs': return  smallToolbar
                case 'sm': return  middleToolbar
                case 'md': return fullToolbar
                case 'lg': return fullToolbar
                case 'xl': return fullToolbar
            }
            return []
        }
    },
    methods: {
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
