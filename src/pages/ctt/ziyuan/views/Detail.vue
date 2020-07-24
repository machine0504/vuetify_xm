<template>
    <div class="page-detail pa-3">
        <!-- 业务基本信息 -->
        <template v-if="params.ywbh && cfg.showYwInfo">
            <div class="bit-title">
                <bit-title title="业务基本信息"></bit-title>
            </div>
            <div class="seller-content">
                <div class="seller-div mb-3">
                    <v-card class="pt-2">
                        <v-card-text class="py-2 px-0 pb-0"
                                     elevation="5">
                            <v-row class="pa-0 ma-0">
                                <template>
                                    <v-col class="pa-0 px-2"
                                           cols="12"
                                           sm="6"
                                           lg="6">
                                        <bit-input disabled
                                                   label="业务编号"
                                                   :value="params.ywbh"></bit-input>
                                    </v-col>
                                </template>
                            </v-row>
                        </v-card-text>
                    </v-card>
                </div>
            </div>
        </template>
        <!-- 层信息 -->
        <template>
            <div class="bit-title">
                <bit-title :title="zyName + '信息'"></bit-title>
            </div>
            <div class="seller-content">
                <div class="seller-div mb-3">
                    <v-form v-if="params.bussInfoItems && params.bussInfoItems instanceof Array"
                            v-model="valid"
                            ref="form">
                        <v-expansion-panels v-model="panel"
                                            :disabled="panelDisabled">
                            <v-expansion-panel v-for="(bussInfo,index) in params.bussInfoItems"
                                               :key="'bussInfo-'+index">
                                <v-expansion-panel-header>
                                    序号{{index+1}}
                                </v-expansion-panel-header>
                                <v-expansion-panel-content>
                                    <v-row class="pa-0 ma-0">
                                        <template v-for="(label,index) in cfg.formItems">
                                            <v-col v-if="isShow(label,cfg)"
                                                   :key="'form-'+ index"
                                                   class="pa-0 px-2"
                                                   cols="12"
                                                   sm="6"
                                                   lg="4">

                                                <bit-input
                                                        v-if="label.type === 'input'"
                                                        v-model="bussInfo[label.value]"
                                                        :disabled="label.disabled || !cfg.editable"
                                                        :hint="label.hint"
                                                        :label="label.text"
                                                        clearable
                                                        auto-grow
                                                        :type="label.number ? 'number': 'text'"
                                                        :counter="label.counter"
                                                        :maxlength="label.maxlength"
                                                        :rules="label.rules"
                                                />
                                                <bit-select
                                                        v-if="label.type === 'select' "
                                                        v-model="bussInfo[label.value]"
                                                        :items="params[label.items] ? params[label.items] : [] "
                                                        :disabled="label.disabled || !cfg.editable"
                                                        :hint="label.hint"
                                                        :label="label.text"
                                                        clearable
                                                        :rules="label.rules"
                                                />
                                                <bit-autocomplete
                                                        v-if="label.type === 'autocomplete' "
                                                        v-model="bussInfo[label.value]"
                                                        :items="params[label.items] ? params[label.items] : [] "
                                                       
                                                        :disabled="label.disabled || !cfg.editable"
                                                        :hint="label.hint"
                                                        :label="label.text"
                                                        clearable
                                                        :rules="label.rules"
                                                />
                                                <bit-file-input
                                                        v-if="label.type === 'file'"
                                                        v-model="bussInfo[label.value]"
                                                        :disabled="label.disabled || !cfg.editable"
                                                        :hint="label.hint"
                                                        :label="label.text"
                                                        clearable
                                                        show-size
                                                        :rules="label.rules"
                                                />
                                            </v-col>
                                        </template>
                                    </v-row>
                                </v-expansion-panel-content>
                            </v-expansion-panel>
                        </v-expansion-panels>
                        <v-card class="pt-2"
                                v-if="btnList.length > 0">
                            <v-card-text class="py-2 px-0 pb-0"
                                         elevation="5">
                                <v-container>
                                    <v-row class="pa-0 ma-0">
                                        <v-col class="py-0 d-flex justify-space-around"
                                               cols="12">
                                            <v-btn v-for="(btn,index) in btnList"
                                                   :key="index"
                                                   width="40%"
                                                   color="blue darken-1"
                                                   dark
                                                   @click="btn.click(getVueThis())">{{btn.text}}
                                            </v-btn>
                                        </v-col>
                                    </v-row>
                                </v-container>
                            </v-card-text>
                        </v-card>
                    </v-form>
                </div>
            </div>
        </template>
    </div>
</template>
<script>
    export default {
        name: 'zy-detail',
        props: {
            zyName: String,
            zy: String,
            hddy: Object,
            cfg: Object,
            component: String,
            ywxh: String,
            ywdl: String,
            params: {
                type: Object,
                default() {
                    return {}
                }
            },
        },
        data() {
            return {
                valid: true,
                panel: 0,
                panelDisabled: true,
            }
        },
        computed: {
            btnList() {
                if (this.cfg.pageBtn) {
                    if (this.cfg.pageBtn instanceof Function) {
                        return this.cfg.pageBtn(this)
                    } else if (this.cfg.pageBtn instanceof Array) {
                        return this.cfg.pageBtn
                    } else if (this.cfg.pageBtn instanceof Object) {
                        return [this.cfg.pageBtn]
                    }
                }
                return []
            },
        },
        methods: {
            getVueThis() {
                return this
            },
            isShow(label, cfg) {
                if (!label.disabled && cfg.editable && label.hideOnEdit) {
                    return false
                }
                return true
            }
        },
        created() {
            //初始化时将配置中的pageData数据获取后添加到 params中
            if(this.cfg.pageData){
                for (let queryName in this.cfg.pageData) {
                    let query = this.cfg.pageData[queryName]
                    if (query instanceof Function) {
                        let data = query(this)
                        if (data instanceof Promise) {
                            data.then(dataThen => {
                                this.$set(this.params, queryName, dataThen)
                            })
                        } else {
                            this.$set(this.params, queryName, data)
                        }
                    } else {
                        this.$set(this.params, queryName, this.cfg.pageData[queryName])
                    }
                }
            }
        }
    };
</script>
<style>

</style>
