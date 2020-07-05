<template>
    <v-text-field
            v-model="val"
            single-line
            :label="label"
            :type="type"
            dense
            hide-details
            :disabled="disabled"
            :readonly="readOnly"
            style="display: inline-block"
            :style=" fluid ? {width: '100%'} :{width: width + 'px'}"
            :class="dyClass"
    ></v-text-field>
</template>

<script>
    import {HtComponentColor} from './ht-component-color'

    export default {
        name: "HtInput",
        props: {
            value: [String, Number],
            label: String,
            noMargin: Boolean,
            disabled: Boolean,
            readOnly: Boolean,
            number: Boolean,
            date: Boolean,
            ssm: Boolean,
            sm: Boolean,
            md: Boolean,
            lg: Boolean,
            xl: Boolean,
            xxl: Boolean,
            xxxl: Boolean,
            fluid: Boolean,
            size: Number,
            accent: Boolean,
            clearOnDisabled: {
                type: Boolean,
                default: true,
            },
        },
        model: {
            prop: 'value',
            event: 'input'
        },
        data() {
            return {
                ssmNum: 70,
                smNum: 120,
                mdNum: 170,
                lgNum: 270,
                xlNum: 320,
                xxlNum: 420,
                xxxlNum: 520,
                default: 220
            }
        },
        computed: {
            val: {
                get() {
                    return this.value
                },
                set(val) {
                    this.$emit('input', val)
                }
            },
            width() {
                if (this.date) {
                    return this.mdNum
                }
                if (this.size) {
                    return this.size
                }
                if (this.ssm) {
                    return this.ssmNum
                }
                if (this.sm) {
                    return this.smNum
                }
                if (this.md) {
                    return this.mdNum
                }
                if (this.lg) {
                    return this.lgNum
                }
                if (this.xl) {
                    return this.xlNum
                }
                if (this.xxl) {
                    return this.xxlNum
                }
                if (this.xxxl) {
                    return this.xxxlNum
                }
                return this.default

            },
            type() {
                if (this.number) {
                    return 'number'
                }
                if (this.date) {
                    return 'date'
                }
                return 'text'
            },
            dyClass() {
                let res = ''
                if (this.disabled) {
                    res += HtComponentColor.disabledColor
                } else if (this.accent) {
                    res += HtComponentColor.primaryColor
                } else if (this.readOnly) {
                    res += HtComponentColor.readOnlyColor
                } else {
                    res += HtComponentColor.defaultColor
                }
                if (this.noMargin) {
                    res += ' ml-1 mr-1'
                }
                return res
            }
        },
        watch: {
            disabled(val) {
                if (val && this.clearOnDisabled) {
                    this.val = ''
                }
            }
        },
        created() {
            if (this.disabled && this.clearOnDisabled) {
                this.val = ''
            }
        }
    }
</script>


