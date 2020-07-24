<template>
    <v-autocomplete hide-details
                    single-line
                    dense
                    hide-no-data
                    :disabled="disabled"
                    :readonly="readOnly"
                    :items="itemsContent"
                    v-model="val"
                    :style="{width: width }"
                    auto-select-first
                    :clearable="!readOnly"
                    append-icon=""
                    :placeholder="disabled || readOnly? '':label"
                    :type="isChrome && number ? 'number' : 'text'"
                    :search-input.sync="search"
                    :class="backgroundColor"
                    :suffix="suffix"
                    open-on-clear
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
            suffix:String,
            value: [String, Number],
            disabled: Boolean,
            readOnly: Boolean,
            ssm: Boolean,
            sm: Boolean,
            md: Boolean,
            lg: Boolean,
            xl: Boolean,
            xxl: Boolean,
            xxxl: Boolean,
            size: [Number,String],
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
                    if(this.value){
                        if(this.number){
                            return this.strTrim(this.value + '')
                        }
                        return this.value + ''

                    }
                    return this.value
                },
                set(val) {
                    // console.log('valSet')
                    if (val) {
                        let isUpdate = true
                        //校验数字
                        if (!this.isChrome && this.number && !this.numberPattern.test(val)) {
                            isUpdate = false
                        }
                        if (isUpdate) {
                            this.$emit('input', val)
                            this.updateHistory(val)
                        }
                    } else {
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
                        if(this.number){
                            return [this.strTrim(this.value + '')]
                        }
                        return [this.value + '']
                    } else {
                        return []
                    }
                }
                let res;
                if (this.history && this.history instanceof Array) {
                    res = []
                    //将数组内数据全部转化为字符传，防止传值错误导致不匹配
                    for(let item of this.history){
                        if(this.number){
                            if(this.numberPattern.test(item)){
                                res.push(item + '')
                            }
                        }else{
                            res.push(item + '')
                        }
                    }
                } else {
                    res = []
                }
                this.addValueToHistory(this.value,res)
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
            },
            isChrome(){
                if(navigator && navigator.userAgent){
                    return  navigator.userAgent.indexOf("Chrome") > -1
                        && navigator.userAgent.indexOf("Safari") > -1;
                }
                return false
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
                this.val = this.search

            },
            updateHistory(val) {
                if (val) {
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
            },
            //将value值添加到历史中防止不显示
            addValueToHistory(val,history){
                if(val){
                    let isHave = false
                    for(let item of history){
                        if(item === val){
                            isHave = true
                            break
                        }
                    }
                    if(!isHave){
                        history.unshift(val + '')
                    }
                }
            },
            strTrim(str){
                return str.replace(/(^\s*)|(\s*$)/g, '');
            }
        },
        watch: {
            disabled(val) {
                if (this.clearOnDisabled) {
                    if (val) {
                        //将当前值加入历史
                        this.$emit('update:history', this.itemsContent)
                        //更新val值
                        this.$emit('input', '')
                    } else if (!this.val && this.itemsContent.length > 0 && !this.readOnly) {
                        //默认用历史数据
                        this.val = this.itemsContent[0]
                    }
                }
            }
        },
        created() {
            //初始化时赋值
            if (!this.val && this.itemsContent.length > 0 && !this.readonly&& !this.disabled && !this.$parent.htnr.hasSaved) {
                //默认用历史数据
                if(this.number && this.itemsContent[0] instanceof String){
                    let value = this.strTrim(this.itemsContent[0])
                    if(!this.numberPattern.test(value)){
                        this.val = value
                    }
                }else{
                    this.val = this.itemsContent[0]
                }
            }
        }
    }
</script>

<style>

</style>
