<template>
    <v-autocomplete hide-details
                    single-line
                    dense
                    hide-no-data
                    :disabled="disabled"
                    :readonly="readOnly"
                    :label="label"
                    :items="itemsContent"
                    v-model="val"
                    :style="{width: width }"
                    auto-select-first
                    :clearable="!readOnly"
                    append-icon=""
                    :search-input.sync="search"
                    :class="backgroundColor"
                    @blur="inputComplete"
                    style="display: inline-block">
    </v-autocomplete>
</template>

<script>
    import {HtComponentColor} from '@/pages/ctt/ht/components/ht-component-color'

    export default {
        name: "HtAutoComplete",
        props: {
            label: String,
            history: {
                default: () => [],
            },
            value: String,
            disabled: Boolean,
            readOnly: Boolean,
            ssm: Boolean,
            sm: Boolean,
            md: Boolean,
            lg: Boolean,
            xl: Boolean,
            xxl: Boolean,
            xxxl: Boolean,
            size: Number,
            historyMax: {
                type: [Number, String],
                default: 10,
            },
            //强调突出
            accent: Boolean,
            ordinary: Boolean,
            number: Boolean,
            fullWidth: Boolean,
            clearOnDisabled: {
                type: Boolean,
                default: true,
            }
        },
        computed: {
            val: {
                get() {
                    return this.value
                },
                set(val) {
                    // console.log('valSet')
                    if (val) {
                        let isUpdate = true
                        //校验数字
                        if (this.number && !this.numberPattern.test(val)) {
                            isUpdate = false
                        }
                        if (isUpdate) {
                            this.$emit('input', val)
                            //更新历史数据
                            let resItems = [...this.itemsContent]
                            let itemIndex = resItems.indexOf(val)
                            if (itemIndex !== 0) {
                                if (itemIndex !== -1) {
                                    resItems.splice(itemIndex, 1)
                                }
                                resItems.unshift(val)

                                //限制长度
                                if (resItems.length > this.historyMaxLength) {
                                    resItems = resItems.slice(0, this.historyMaxLength)
                                }

                                // console.log('resItems',resItems)
                                this.$emit('update:history', resItems)
                            }

                        }
                    } else if (!this.val) {
                        this.$emit('input', val)
                    }
                }
            },
            width() {
                if (this.size) {
                    return this.size + 'px'
                }
                if (this.ssm) {
                    return this.ssmNum + 'px'
                }
                if (this.sm) {
                    return this.smNum + 'px'
                }
                if (this.md) {
                    return this.mdNum + 'px'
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
                if (this.xxxl) {
                    return this.xxxlNum + 'px'
                }
                if (this.fullWidth) {
                    return '100%'
                }
                return this.default + 'px'

            },
            historyMaxLength() {
                return +this.historyMax
            },
            itemsContent() {
                if (this.readOnly) {
                    if (this.value) {
                        return [this.value]
                    } else {
                        return []
                    }
                }
                let res;
                if (this.history && this.history instanceof Array) {
                    res = this.history
                } else {
                    res = []
                }
                // console.log('itemContent', res)
                return res
            },
            backgroundColor() {
                if (this.disabled) {
                    return HtComponentColor.disabledColor
                }
                if (this.ordinary) {
                    return HtComponentColor.defaultColor
                }
                if (this.accent) {
                    return HtComponentColor.primaryColor
                }
                if (this.readOnly) {
                    return HtComponentColor.readOnlyColor
                }
                if (!this.val && this.itemsContent.length < 1) {
                    return HtComponentColor.secondaryColor
                }
                return HtComponentColor.defaultColor
            }
        },
        data() {
            return {
                numberPattern: /^[0-9]+([.]{1}[0-9]+){0,1}$/,
                search: '',
                ssmNum: 100,
                smNum: 150,
                mdNum: 200,
                lgNum: 300,
                xlNum: 350,
                xxlNum: 420,
                xxxlNum: 520,
                default: 250,
            }
        },
        methods: {
            inputComplete() {
                // console.log('blur',this.search)
                if (this.search) {
                    this.val = this.search
                }
            },
        },
        watch: {
            disabled(val) {
                if (this.clearOnDisabled) {
                    if (val) {
                        this.val = ''
                    } else if (!this.val && this.itemsContent.length > 0 && !this.readOnly) {
                        //默认用历史数据
                        this.val = this.itemsContent[0]
                    }
                }
            },
            search(val,old) {
                //校验数字
                if (this.number && !this.numberPattern.test(val)) {
                    this.search = old
                }
            }
        },
        created() {
            //初始化时赋值，防止里数据中不包含
            if (!this.readonly) {
                this.val = this.value
                this.search = this.value

                if (!this.val && this.itemsContent.length > 0) {
                    //默认用历史数据
                    this.val = this.itemsContent[0]
                }
            }
        }
    }
</script>

<style>

</style>
