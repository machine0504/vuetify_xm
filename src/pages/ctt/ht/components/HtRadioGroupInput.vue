<template>
    <v-radio-group row
                   style="display: inline-block"
                   dense
                   hide-details
                   v-model="index"
                   :class="accent ? 'light-green lighten-4':''"
                   :disabled="disabled">
        <v-radio
                v-for="n in items.length"
                :key="n"
                :label="items[n -1]"
                :value="n + ''"
        ></v-radio>
        <v-radio :value="(items.length + 1) + ''">
            <template v-slot:label>
                <ht-input v-model="qt"
                          :ssm="iSsm"
                          :sm="iSm"
                          :md="iMd"
                          :lg="iLg"
                          :xl="iXl"
                          :xxl="iXxl"
                          :size="inputSize"
                          :disabled=" !isInputSelected || disabled"
                          no-margin />
                <label>{{iAppend}}</label>
            </template>
        </v-radio>
    </v-radio-group>
</template>

<script>
    import HtInput from './HtInput'
    import {HtComponentColor} from '@/pages/ctt/ht/components/ht-component-color'

    export default {
        name: "HtRadioGroupInput",
        components: {HtInput},
        props: {
            accent:Boolean,
            ordinary: Boolean,
            value: {
                type: [Object, String],
                default: () => {
                    return {
                        index: null,
                        qt: null
                    }
                }
            },
            disabled: Boolean,
            items: {
                type: Array,
                default: () => {
                    return []
                }
            },
            //输入框后追加得描述信息
            iAppend: String,
            //输入框大小
            iSsm: Boolean,
            iSm: Boolean,
            iMd: Boolean,
            iLg: Boolean,
            iXl: Boolean,
            iXxl: Boolean,
            iSize: Number,
            history,

        },
        data() {
            return {
                defaultInputWidth: 120
            }
        },
        computed: {
            inputSize() {
                if (this.iSize) {
                    return this.iSize
                }
                if (this.iSsm || this.iSm || this.iMd || this.iLg || this.iXl || this.iXxl) {
                    return null
                }
                return this.defaultInputWidth
            },
            index: {
                get() {
                    let res
                    let isQt = true
                    if (this.value instanceof Object && this.value.index) {
                        res = this.value.index
                    } else {
                        res = this.value
                    }
                    for (let i = 0; i < this.items.length; i++) {
                        if (res === this.items[i] || +res === i) {
                            res = i + 1
                            isQt = false
                            break
                        }
                    }
                    if(isQt){
                        res = this.items.length
                    }

                    // console.log('getIndex',res)
                    return res + '' //转化为字符串
                },
                set(val) {
                    // console.log('setIndex', val)
                    let qt = ''
                    if (val === (this.items.length + 1)) {
                        qt = this.qt
                    }
                    this.$emit('input', {
                        index: val,
                        qt: qt
                    })
                }
            },
            qt: {
                get() {
                    if (this.isInputSelected) {
                        if (
                            this.value instanceof Object) {
                            return this.value.qt
                        } else if('null' !== this.value && 'undefined' !== this.value) {
                            return this.value
                        }else{
                            return ''
                        }
                    } else {
                        return ''
                    }
                },
                set(val) {
                    this.$emit('input', {
                        index: this.index,
                        qt: val
                    })
                }

            },
            isInputSelected() {
                return this.index == (this.items.length + 1)
            },
            backgroundColor() {
                if (this.disabled) {
                    return HtComponentColor.disabledColor
                }
                if(this.ordinary){
                    return HtComponentColor.defaultColor
                }
                if (this.accent) {
                    return HtComponentColor.primaryColor
                }
                if (!this.index && !this.history) {
                    return HtComponentColor.secondaryColor
                }
                return HtComponentColor.defaultColor
            }
        },
        created() {
            if (!this.index && this.history) {
                this.$emit('input', this.history)
            }
        }
    }
</script>

<style>
    label {
        text-indent: 0;
    }
</style>
