<template>
    <v-container fluid>
        <!-- 业务基本信息 -->
        <template v-if="params.ywbh">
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
                                           sm="12"
                                           md="6"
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
        <template>
            <div class="bit-title">
                <bit-title :title="zyName + '信息'"></bit-title>
            </div>
            <div class="seller-content">
                <div class="seller-div mb-3">
                    <v-card class="pt-2"
                            v-if="activeBtn === 'b0'">
                        <!-- 拆分前 -->
                        <v-container class="pa-0 mb-12 pb-4">
                            <v-row class="pa-0 ma-0"
                                   v-for="(bussInfo,index) in oldItems"
                                   :key="'bussInfo-'+index">
                                <v-col v-for="(label,index) in cfg.formItems"
                                       :key="'form-'+ index"
                                       class="pa-0 px-2"
                                       cols="12"
                                       sm="6"
                                       lg="4">

                                    <bit-input
                                            v-if="label.type === 'input'"
                                            v-model="bussInfo[label.value]"
                                            disabled
                                            :hint="label.hint"
                                            :label="label.text"
                                            clearable
                                            :type="label.number ? 'number': 'text'"
                                            :counter="label.counter"
                                            :maxlength="label.maxlength"
                                            :rules="label.rules"
                                    />
                                    <bit-select
                                            v-if="label.type === 'select'"
                                            v-model="bussInfo[label.value]"
                                            :items="params[label.items] ? params[label.items] : [] "
                                            disabled
                                            :hint="label.hint"
                                            :label="label.text"
                                            clearable
                                            :rules="label.rules"
                                    />
                                    <bit-file-input
                                            v-if="label.type === 'file'"
                                            v-model="bussInfo[label.value]"
                                            disabled
                                            :hint="label.hint"
                                            :label="label.text"
                                            clearable
                                            show-size
                                            :rules="label.rules"
                                    />
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                    <!-- 拆分后 -->
                    <v-form ref="form"
                            v-model="valid">
                        <v-container v-if="activeBtn ==='b1' "
                                     class="pa-0 mb-12 pb-4" fluid>
                            <v-expansion-panels  v-model="panel">
                                <v-expansion-panel v-for="(bussInfo,i) in newItems"
                                                   :key="i">
                                    <v-expansion-panel-header>
                                        序号{{i+1}}
                                        <v-btn v-show="cfg.editable && params.bussInfo.new && params.bussInfo.new.length > 2"
                                               absolute
                                               right
                                               class="mr-12 red lighten-1"
                                               rounded
                                               dark
                                               @click.stop="params.bussInfo.new.splice(i, 1)">删除
                                        </v-btn>
                                    </v-expansion-panel-header>
                                    <v-expansion-panel-content>
                                        <v-row >
                                            <v-col v-for="(label,index) in cfg.formItems"
                                                   :key="'form-'+ index"
                                                   v-show="(cfg.editable && !label.hideOnEdit) || !cfg.editable"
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
                                                        :type="label.number ? 'number': 'text'"
                                                        :counter="label.counter"
                                                        :maxlength="label.maxlength"
                                                        :rules="label.rules"
                                                />
                                                <bit-select
                                                        v-if="label.type === 'select'"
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
                                        </v-row>
                                    </v-expansion-panel-content>
                                </v-expansion-panel>
                            </v-expansion-panels>
                            <v-btn v-for="(btn,index) in btnList"
                                   :key="index"
                                   :class="'nav_btn_fab_b_'+ (cfg.pageBtn.length - index)"
                                   color="blue darken-3"
                                   fab
                                   fixed
                                   dark
                                   right
                                   bottom
                                   @click="btn.click(getVueThis())">{{btn.text}}
                            </v-btn>
                        </v-container>
                    </v-form>
                    <v-bottom-navigation v-model="activeBtn"
                                         fixed
                                         color="blue lighten-1">
                        <v-btn v-for="(btn,index) in cfg.navBtn"
                               :key="index"
                               v-show="getBooleanFromCfg(btn.show)"
                               :value="'b'+index">
                            <span>{{btn.text}}</span>
                            <v-icon>{{btn.icon}}</v-icon>
                        </v-btn>
                    </v-bottom-navigation>
                </div>
            </div>
        </template>
    </v-container>
</template>

<script>

    export default {
        name: 'zy-split',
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
                activeBtn: 'b0',
                panel: 0,
            }
        },
        computed:{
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
            oldItems(){
                if(this.params.bussInfo && this.params.bussInfo.old && this.params.bussInfo.old instanceof Array){
                    return this.params.bussInfo.old
                }
                return []
            },
            newItems(){
                if(this.params.bussInfo && this.params.bussInfo.new && this.params.bussInfo.new instanceof Array){
                    return this.params.bussInfo.new
                }
                return []
            }
        },
        methods: {
            getVueThis() {
                return this
            },
            getBooleanFromCfg(cfg, param) {
                if (cfg) {
                    if (cfg instanceof Function) {
                        return cfg(this, param)
                    }
                    return true
                }
                return false
            },
            getValueFromCfg(cfg, param) {
                if (cfg) {
                    if (cfg instanceof Function) {
                        return cfg(this, param)
                    }
                }
                return cfg
            },
        },
        created() {
            //初始化时将配置中的pageData数据获取后添加到 params中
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
</script>
<style>
</style>
