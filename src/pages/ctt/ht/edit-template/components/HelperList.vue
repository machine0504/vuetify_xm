<template>
    <v-list two-line dense max-height="350">
        <v-list-item
            v-for="(item,index) in itemList"
            :key="index">
            <v-list-item-avatar class="my-0">
                <v-icon
                    :class="[item.iconClass]"
                    v-text="item.icon"
                ></v-icon>
            </v-list-item-avatar>

            <v-list-item-content>
                <v-list-item-title v-text="item.tip"></v-list-item-title>
                <v-list-item-subtitle v-text="item.desc"></v-list-item-subtitle>
            </v-list-item-content>
        </v-list-item>
    </v-list>
</template>

<script>
import {toolbarHandler} from '@/pages/ctt/ht/edit-template/cfg'

export default {
    name: "HelperList",
    data() {
        return {
            itemList: [
                {
                    icon: toolbarHandler.bold.icon,
                    iconClass: 'lime lighten-2 primary--text',
                    tip: toolbarHandler.bold.tip,
                    desc: '选中内容加粗'
                },
                {
                    icon: toolbarHandler.italic.icon,
                    iconClass: 'lime lighten-2 primary--text',
                    tip: toolbarHandler.italic.tip,
                    desc: '选中内容使用斜体'
                },
                {
                    icon: toolbarHandler.clear.icon,
                    iconClass: 'lime lighten-2 primary--text',
                    tip: toolbarHandler.clear.tip,
                    desc: '清除选中内容加粗斜体样式'
                },
                {
                    icon: toolbarHandler.alignLeft.icon,
                    iconClass: 'lime lighten-2 primary--text',
                    tip: toolbarHandler.alignLeft.tip,
                    desc: '光标所在段落左对齐'
                },
                {
                    icon: toolbarHandler.alignCenter.icon,
                    iconClass: 'lime lighten-2 primary--text',
                    tip: toolbarHandler.alignCenter.tip,
                    desc: '光标所在段落居中对齐'
                },
                {
                    icon: toolbarHandler.alignRight.icon,
                    iconClass: 'lime lighten-2 primary--text',
                    tip: toolbarHandler.alignRight.tip,
                    desc: '光标所在段落右对齐'
                },
                {
                    icon: 'mdi-format-indent-increase',
                    iconClass: 'lime lighten-2 primary--text',
                    tip: '缩进',
                    desc: '光标所在段落缩进2个字符'
                },
                {
                    icon: 'mdi-format-indent-decrease',
                    iconClass: 'lime lighten-2 primary--text',
                    tip: '取消缩进',
                    desc: '光标所在段落取消缩进'
                },
                {
                    icon: 'mdi-table',
                    iconClass: 'lime lighten-2 primary--text',
                    tip: '表格',
                    desc: '光标所在位置插入表格'
                },
                {
                    icon: 'mdi-format-page-break',
                    iconClass: 'lime lighten-2 primary--text',
                    tip: '分页',
                    desc: '光标所在位置插入分页符'
                },
                {
                    icon: 'mdi-form-textbox',
                    iconClass: 'lime lighten-2 primary--text',
                    tip: '输入框',
                    desc: '光标所在位置插入输入框'
                },
                {
                    icon: 'mdi-file-pdf-outline',
                    iconClass: 'lime lighten-2 primary--text',
                    tip: 'PDF预览',
                    desc: '生成当前文档pdf进行预览'
                },
                {
                    icon: 'mdi-printer',
                    iconClass: 'lime lighten-2 primary--text',
                    tip: '打印',
                    desc: '打印当前文档'
                },
            ],
        }
    }
}
</script>

<style scoped>

</style>
