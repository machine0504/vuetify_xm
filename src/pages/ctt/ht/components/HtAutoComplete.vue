<template>
    <v-autocomplete hide-details
                    single-line
                    dense
                    hide-no-data
                    :readonly="disabled"
                    :label="label"
                    :items="itemsContent"
                    v-model="val"
                    :style="{width: width }"
                    auto-select-first
                    clearable
                    append-icon=""
                    :search-input.sync="search"
                    @blur="inputComplete"
                    :type="number ? 'tel' : 'text'"
                    :class="accent ? 'light-green lighten-4':''"
                    style="display: inline-block">
    </v-autocomplete>
</template>

<script>
    export default {
        name: "HtAutoComplete",
        props: {
            label: String,
            items: {
                default: () => []
            },
            value: String,
            disabled: Boolean,
            ssm: Boolean,
            sm: Boolean,
            md: Boolean,
            lg: Boolean,
            xl: Boolean,
            xxl:Boolean,
            xxxl:Boolean,
            size: Number,
            itemsSize: {
                type: [Number, String],
                default: 50,
            },
            //强调突出
            accent: Boolean,
            number:Boolean,
            fullWidth:Boolean,
        },
        computed: {
            val: {
                get() {
                    return this.value
                },
                set(val) {
                    // console.log('valSet')
                    this.$emit('input', val)
                    //更新历史数据
                    if(val){
                        let resItems = [...this.itemsContent]
                        let itemIndex = resItems.indexOf(val)
                        if(itemIndex !== 0) {
                            if (itemIndex !== -1) {
                                resItems.splice(itemIndex, 1)
                            }
                            resItems.unshift(val)

                            //限制长度
                            if (resItems.length > this.itemsLength) {
                                resItems = resItems.slice(0, this.itemsLength)
                            }

                            // console.log('resItems',resItems)
                            this.$emit('update:items', resItems)
                        }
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
                if(this.fullWidth){
                    return '100%'
                }
                return this.default + 'px'

            },
            itemsLength() {
                return +this.itemsSize
            },
            itemsContent() {
                let res;
                if (this.items && this.items instanceof Array) {
                    res = this.items
                } else {
                    res = []
                }
                // console.log('itemContent', res)
                return res
            }
        },
        data() {
            return {
                search: '',
                ssmNum: 100,
                smNum :150,
                mdNum: 200,
                lgNum: 300,
                xlNum: 350,
                xxlNum: 420,
                xxxlNum: 520,
                default: 250
            }
        },
        methods:{
            inputComplete(){
                // console.log('blur',this.search)
                if(this.search){
                    this.val = this.search
                }
            }
        }
    }
</script>

<style>

</style>
