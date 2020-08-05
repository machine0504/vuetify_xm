<template>
    <div>
        <content-view v-if="isShowContractEdit"
                      :htlx="htlx"
                      :ywbh="ywbh"
                      :template-id="templateId"></content-view>
        <v-container v-else>
            <v-dialog :value="true"
                      persistent
                      max-width="500">
                <v-card>
                    <v-card-title class="headline">选择模版</v-card-title>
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
                        <div class="py-4 px-8" v-else>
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
    </div>
</template>

<script>
import ContentView from './Content'
import {queryHtTemplateList} from '@/apis/ctt-ht'

export default {
    name: "TemplateEdit",
    components: {
        ContentView
    },
    data() {
        return {
            htlx: '',
            ywbh: '',
            templateId: '',
            isShowContractEdit: false,
            radioSelected: '',
            htTemplateList: [],
            errorMsg: ''
        }
    },
    methods: {
        OkBtnClick() {
            this.isShowContractEdit = true
        }
    },
    created() {
        this.htlx = this.$route.query.htlx
        this.ywbh = this.$route.query.ywbh
        //查询合同模版列表
        queryHtTemplateList(this.htlx).then(data => {
            if (!(data instanceof Array) || data.length === 0) {
                this.errorMsg = '没有可用的合同模版'
            } else {
                this.htTemplateList = this.data
            }
        }).catch(() => {
            // this.errorMsg = '没有可用的合同模版'
            this.htTemplateList = [{
                "id": 1231,
                "htlx": "264601",
                "htmc": "存量房网签自行交易合同",
                "jlsj": "2020-06-10 12:22:22"
            },
                {
                    "id": 1231,
                    "htlx": "264601",
                    "htmc": "存量房网签自行交易合同",
                    "jlsj": "2020-06-10 12:22:22"
                },
                {
                    "id": 1231,
                    "htlx": "264601",
                    "htmc": "存量房网签自行交易合同",
                    "jlsj": "2020-06-10 12:22:22"
                }

            ]

        })
    }
}
</script>

<style scoped>

</style>
