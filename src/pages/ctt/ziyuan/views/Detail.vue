<template>
    <div class="page-detail pa-3">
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
                    <v-form ref="form"
                            v-model="valid">
                        <v-expansion-panels :disabled="!params.bussInfoItems || params.bussInfoItems.length < 1"
                                            :value="0">
                            <v-expansion-panel v-for="(bussInfo,index) in params.bussInfoItems"
                                               :key="'bussInfo-'+index"
                                               active-class="">
                                <v-expansion-panel-header>
                                    序号{{index+1}}
                                </v-expansion-panel-header>
                                <v-expansion-panel-content>
                                    <v-row class="pa-0 ma-0">
                                        <v-col v-for="(label,index) in cfg.formItems"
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
                                                    :type="label.number ? 'number': 'text'"
                                                    :counter="label.counter"
                                                    :maxlength="label.maxlength"
                                                    :rules="label.rules"
                                            />
                                            <bit-select
                                                    v-if="label.type === 'select'"
                                                    v-model="bussInfo[label.value]"
                                                    :items="getTableSelectItems(label.items)"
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
                        <v-card class="pt-2"
                                v-if="btns.length > 0">
                            <v-card-text class="py-2 px-0 pb-0"
                                         elevation="5">
                                <v-container>
                                    <v-row class="pa-0 ma-0">
                                        <v-col class="py-0 d-flex justify-space-around"
                                               cols="12">
                                            <v-btn v-for="(btn,index) in btns"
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
            hddy: Object,
            cfg: Object,
            component: String,
            ywxh: String,
            ywdl: String,
            params:{
                type:Object,
                default(){
                    return {}
                }
            },
        },
        data() {
            return {
                valid:true,
            }
        },
        computed: {
            btns() {
                if (this.cfg.pageBtns) {
                    if (this.cfg.pageBtns instanceof Function) {
                        return this.cfg.pageBtns(this)
                    } else if (this.cfg.pageBtns instanceof Array) {
                        return this.cfg.pageBtns
                    } else if (this.cfg.pageBtns instanceof Object) {
                        return [this.cfg.pageBtns]
                    }
                }
                return []
            },
        },
        methods: {
            getVueThis() {
                return this
            },
            getTableSelectItems(items){
                if(items){
                    if(items instanceof Function){
                        return items(this)
                    }else if(items instanceof Object){
                        return [items]
                    }
                }
                return []
            }
        }
    };
</script>
<style>

</style>
