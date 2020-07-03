<template>
    <v-checkbox v-model="checkbox"
                :label="label"
                :disabled="disabled"
                dense
                hide-details
                :class="accent ? 'light-green lighten-4':''"
                style="display: inline-block">
        <template v-slot:label>
            <ht-input v-model="qt"
                      :ssm="iSsm"
                      :sm="iSm"
                      :md="iMd"
                      :lg="iLg"
                      :xl="iXl"
                      :xxl="iXxl"
                      :size="inputSize"
                      :disabled="!checkbox"
                      no-margin />
            <label>{{iAppend}}</label>
        </template>
    </v-checkbox>
</template>

<script>
    import HtInput from './HtInput'

    export default {
        name: "HtCheckboxInput",
        components: {
            HtInput
        },
        data() {
            return {
                defaultInputWidth: 120
            }
        },
        props: {
            value: Boolean,
            label: String,
            disabled: Boolean,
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
            accent:Boolean,
        },
        model: {
            prop: 'value',
            event: 'input'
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
            checkbox: {
                get() {
                    let res

                    if (this.value instanceof Object) {
                        res = this.value.value
                    } else {
                        res = this.value
                    }

                    for (let i = 0; i < this.items.length; i++) {
                        if (res === this.items[i]) {
                            res = i + 1
                        }
                    }

                    // console.log('getIndex',res)
                    return res
                },
                set(val) {
                    // console.log('setIndex', val)
                    let qt = ''
                    if (val === (this.items.length + 1)) {
                        qt = this.qt
                    }
                    this.$emit('input', {
                        value: val,
                        qt: qt
                    })
                }
            },
            qt: {
                get() {
                    if (this.checkbox && this.value instanceof Object) {
                        return this.value.qt
                    } else {
                        return ''
                    }
                },
                set(val) {
                    this.$emit('input', {
                        value: this.checkbox,
                        qt: val
                    })
                }

            },
        }
    }
</script>

<style scoped>
    label {
        text-indent: 0;
    }
</style>
