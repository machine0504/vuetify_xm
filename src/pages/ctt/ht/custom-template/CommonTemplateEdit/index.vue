<template>
    <div>
        <content-view v-if="isShowTemplateEdit"
                      :is-edit-mode="true"
                      :template-id="templateId"
                      :template-name="templateName"
                      :standard-template-id="templateId"
                      :htlx="htlx"></content-view>
        <v-container v-else>
            <v-dialog :value="true"
                      persistent
                      max-width="500">
                <v-card>
                    <v-card-title class="headline">创建模版</v-card-title>
                    <v-card-text class="pa-0">
                        <v-divider></v-divider>
                        <v-radio-group v-model="radioSelected"
                                       class="pa-0 ma-0"
                                       v-if="!isInputNewTemplate"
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
                        <v-text-field v-else
                                      v-model="newTemplateName"
                                      class="px-2"
                                      hide-details
                                      prefix="新建模版名称："></v-text-field>
                        <!--                        <v-file-input v-model="templateFile"-->
                        <!--                                      class="px-2"-->
                        <!--                                      hide-details-->
                        <!--                                      prefix="模版文件"></v-file-input>-->
                        <v-divider></v-divider>
                    </v-card-text>
                    <v-card-actions>
                        <v-spacer></v-spacer>
                        <v-btn color="primary"
                               class="mr-4"
                               @click="isInputNewTemplate  = true">
                            新增
                        </v-btn>
                        <v-btn color="primary"
                               class="mr-4"
                               @click="OkBtnClick">
                            确认
                        </v-btn>
                    </v-card-actions>
                </v-card>
            </v-dialog>
        </v-container>
    </div>
</template>

<script>
import ContentView from './Content'
import {InnerHtmlSave} from '@/pages/ctt/ht/custom-template/cfg'
import {createHtTemplate, deleteHtTemplate, queryHtTemplateList} from '@/apis/ctt-ht'

export default {
    name: "TemplateEdit",
    components: {
        ContentView
    },
    data() {
        return {
            htlx: '',
            templateId: '',
            templateName: '',
            templateFile: null,
            isShowTemplateEdit: false,
            isInputNewTemplate: false,
            radioSelected: '',
            htTemplateList: [],
            newTemplateName: ''
        }
    },
    methods: {
        OkBtnClick() {
            if (this.isInputNewTemplate) {
                this.createNewTemplate()
            } else {
                this.templateId = this.htTemplateList[this.radioSelected].id
                this.templateName = this.htTemplateList[this.radioSelected].htmc
                this.isShowTemplateEdit = true
            }
            // InnerHtmlSave('a.txt', '测试下载')
        },
        createNewTemplate() {
            createHtTemplate(this.htlx, this.newTemplateName, {html: '', inputCfg: {}}).then(data => {
                this.templateId = data.id
                this.templateName = data.htmc
                this.isShowTemplateEdit = true
            })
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
                    this.isInputNewTemplate = true
                } else {
                    this.htTemplateList = data
                }
            })
        }
    },
    created() {
        this.htlx = this.$route.query.htlx
        if (!this.htlx) {
            this.htlx = 263801 //todo 临时如果没有htlx 使用期房
        }
        this.templateId = this.$route.query.id
        if (!this.templateId) {
            this.queryHtTemplateList()
        } else {
            this.isShowTemplateEdit = true
        }
    }
}
</script>

<style scoped>

</style>
