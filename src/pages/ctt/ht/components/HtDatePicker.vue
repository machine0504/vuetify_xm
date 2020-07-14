<template>
    <div style="display: inline-block;"
         :class="backgroundColor">
        <v-menu
                v-model="menu"
                :close-on-content-click="false"
                transition="scale-transition"
                offset-y
        >
            <template v-slot:activator="{ on, attrs }">
                <v-text-field
                        v-model="formatVal"
                        :placeholder="disabled || readOnly? '' : label"
                        readonly
                        v-bind="attrs"
                        prepend-icon="mdi-calendar"
                        v-on="on"
                        single-line
                        hide-details
                        clearable
                        :style="{width: width }"
                        :disabled="disabled || readOnly"
                        dense
                ></v-text-field>
            </template>
            <v-date-picker locale="zh-cn"
                           v-model="val"
                           @input="menu = false">
            </v-date-picker>
        </v-menu>
    </div>
</template>

<script>
    import moment from 'moment'
    import {HtComponentColor} from '@/pages/ctt/ht/components/ht-component-color'

    export default {
        name: "HtDatePicker",
        props: {
            value: String,
            label: String,
            disabled: Boolean,
            readOnly: Boolean,
            future: Boolean,
            month: Boolean,
            accent: Boolean,
            ordinary: Boolean,
            history: String,
            clearOnDisabled: {
                type: Boolean,
                default: true,
            },
            lg: Boolean,
            xl: Boolean,
            xxl: Boolean,
            size: [Number, String],
            //日期格式化
            format: String,
            //年月日特殊格式
            zh: Boolean,
        },
        model: {
            prop: 'value',
            event: 'input'
        },
        data() {
            return {
                menu: false,
                lgNum: 220,
                xlNum: 280,
                xxlNum: 340,
                default: 170,
            }
        },
        computed: {
            val: {
                get() {
                    return this.value
                },
                set(val) {
                    this.$emit('input', val)
                    if (val) {
                        this.$emit('update:history', val)
                    }
                }
            },
            formatVal() {
                if(this.val){
                    if (this.zh) {
                        return moment(this.val,'YYYY-MM-DD').format('YYYY[年]M[月]DD[日]')
                    }
                    if (this.format) {
                        return moment(this.val,'YYYY-MM-DD').format(this.format)
                    }
                }
                return this.val
            },
            type() {
                if (this.month) {
                    return 'month'
                }
                return 'date'
            },
            backgroundColor() {
                if (this.disabled) {
                    return HtComponentColor.disabledColor
                } else if (this.ordinary) {
                    return HtComponentColor.defaultColor
                } else if (this.accent) {
                    return HtComponentColor.primaryColor
                } else if (this.readOnly) {
                    return HtComponentColor.readOnlyColor
                    // } else if (!this.val && !this.history) {
                    //     return HtComponentColor.secondaryColor
                } else {
                    return HtComponentColor.defaultColor
                }
            },
            width() {
                if (this.size) {
                    return this.size + 'px'
                }
                if (this.lg) {
                    return this.lgNum + 'px'
                }
                if (this.xl) {
                    return this.xlNum + 'px'
                }
                if (this.xxl) {
                    return this.xxlNum + 'px'
                }
                if(this.zh){
                    return '210px'
                }
                return this.default + 'px'

            },
        },
        watch: {
            disabled(val) {
                if (this.clearOnDisabled) {
                    if (val) {
                        this.val = null
                    } else if (!this.val && this.history && !this.readOnly) {
                        this.val = this.history
                    }
                }
            }
        },
        created() {
            if (!this.val && this.history && !this.readOnly && !this.disabled && !this.$parent.htnr.hasSaved) {
                this.val = this.history
            }
        }
    }
</script>

