<template>
    <!-- 业务基本信息 -->
    <v-container>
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
            <!-- 合并前 -->
            <v-container v-show="activeBtn == getHbqValue"
                         class="pa-0 mb-12 pb-4">
                <v-expansion-panels>
                    <v-expansion-panel v-for="(bussInfo,i) in params.bussInfoItems"
                                       :key="i"
                                       active-class="">
                        <v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
                        <v-expansion-panel-content>
                            <v-row>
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
            </v-container>
            <!-- 合并后 -->
            <v-form ref="form"
                    v-model="valid">
                <v-container v-show="activeBtn == 1"
                             class="pa-0 mb-12 pb-4">
                    <v-card
                            class=" pa-3">
                        <v-row>
                            <v-col v-for="(label,index) in cfg.formItems"
                                   :key="'form-'+ index"
                                   class="pa-0 px-2"
                                   cols="12"
                                   sm="6"
                                   lg="4">

                                <bit-input
                                        v-if="label.type === 'input'"
                                        v-model="resultInfo[label.value]"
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
                                        v-model="resultInfo[label.value]"
                                        :items="getTableSelectItems(label.items)"
                                        :disabled="label.disabled || !cfg.editable"
                                        :hint="label.hint"
                                        :label="label.text"
                                        clearable
                                        :rules="label.rules"
                                />
                                <bit-file-input
                                        v-if="label.type === 'file'"
                                        v-model="resultInfo[label.value]"
                                        :disabled="label.disabled || !cfg.editable"
                                        :hint="label.hint"
                                        :label="label.text"
                                        clearable
                                        show-size
                                        :rules="label.rules"
                                />
                            </v-col>
                        </v-row>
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
                    </v-card>
                </v-container>
            </v-form>
            <v-bottom-navigation v-model="activeBtn"
                                 fixed
                                 color="blue lighten-1">
                <v-btn v-for="(btn,index) in cfg.navBtns"
                       :key="index"
                       v-show="navBtnShow(btn.show)"
                       :value="'hbq'"
                       @click="btn.click(getVueThis())">
                    <span>合并前</span>
                    <v-icon>mdi-text-box-multiple</v-icon>
                </v-btn>
            </v-bottom-navigation>
        </template>
    </v-container>

</template>

<script>
    export default {
        name: 'zy-merge',
        props: {
            cfg: Object,
            component: String,
            ywxh: String,
            ywdl: String,
            params: {
                type: Object,
                default() {
                    return {
                        valid: true,
                    }
                }
            },
            zyName: String,
            hddy: Object,
        },
        data() {
            return {
                valid: true,
                activeBtn: 'hbq',
                resultInfo: {},
            }
        },
        computed: {
            getHbqValue() {
                for (let btn of this.cfg.navBtns) {
                    if (btn.text == '合并前') {
                        return btn.value
                    }
                }
                return ''
            },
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
            getTableSelectItems(items) {
                if (items) {
                    if (items instanceof Function) {
                        return items(this)
                    } else if (items instanceof Object) {
                        return [items]
                    }
                }
                return []
            },
            getVueThis() {
                return this
            },
            navBtnShow(show) {
                if (show && show instanceof Function) {
                    return show(this)
                }
                return show
            },
        },
    }
</script>
<style>
</style>
