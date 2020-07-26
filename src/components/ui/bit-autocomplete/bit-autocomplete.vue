<template>
    <div class="input-container">
        <v-menu
                ref="menu"
                v-model="menu"
                :open-on-click="false"
                :close-on-click="false"
                offset-y
                bottom
        >
            <template v-slot:activator="{ on, attrs }">
                <v-textarea
                        ref="input"
                        class="bit-input-com"
                        v-model="search"
                        :rows="rows"
                        :loading="loading || showLoading"
                        :rules="wrapValidateRule()"
                        :auto-grow="autoGrow"
                        :clearable="clearable"
                        :readonly="readonly"
                        :disabled="disabled"
                        :hide-details="hideDetails"
                        :error="error"
                        :hint="hint"
                        :error-messages="errorMessages || validateMsg"
                        :prefix="label+ ' '"
                        :placeholder="placeholder"
                        v-bind="attrs"
                        v-on="{...on,keydown:stopDefaultHandler(on.keydown),click:stopDefaultHandler(on.click)}"
                        @blur="textAreaBlur"
                        @input="isInputValue = true"
                        @focusin="inputFocusin"
                ></v-textarea>
            </template>
            <v-list>
                <v-list-item
                        v-if="!filterItems || !(filterItems instanceof Array) || filterItems.length < 1 ">
                    <v-list-item-title>{{tipText}}</v-list-item-title>
                </v-list-item>
                <v-list-item
                        v-for="(item, index) in filterItems"
                        :key="index"
                        @click="menuListClick(item)">
                    <v-list-item-title>{{ item[itemText]}}</v-list-item-title>
                </v-list-item>
            </v-list>
        </v-menu>
    </div>
</template>
<script>

    export default {
        name: 'bit-autocomplete',
        props: {
            text: String,
            select: Boolean,
            loading: {
                type: Boolean,
                default: false,
            },
            rows: {
                type: [Number, String],
                default: 1,
            },
            autoGrow: {
                type: Boolean,
                default: false,
            },
            rules: {
                type: Array,
                default: function () {
                    return [];
                }
            },
            clearable: {
                type: Boolean,
                default: false,
            },
            label: {
                type: String,
                default: ''
            },
            value: {
                default: ''
            },
            items: {
                type: [Array, Function],
                default() {
                    return []
                }
            },
            placeholder: {
                type: String,
                default: '请关键字自动补全'
            },
            readonly: {
                type: Boolean,
                default: false
            },
            disabled: {
                type: Boolean,
                default: false
            },
            error: {
                type: Boolean,
                default: false
            },
            errorMessages: {
                type: String,
                default: ''
            },
            hint: {
                type: String,
                default: ''
            },
            itemText: {
                type: String,
                default: 'text'
            },
            itemValue: {
                type: String,
                default: 'value'
            },
            noDataText: {
                type: String,
                default: '暂无匹配数据'
            },
        },
        data() {
            return {
                search: '',
                searchVal: '',
                menu: false,
                filterItems: [],
                //数据是选择的还是输入的
                isInputValue: true,
                //menu关闭timer
                menuCloseTimer: null,
                menuOpenTimer: null,
                //查询数据timer
                queryTimer: null,
                queryTimeout: 2000,
                validateMsg: '',
                //加载时或默认执行下校验，增加标记位去除
                isFist: true,
                //内部控制loading
                showLoading: false,
                hideDetails: false,
                //缓存
                searchCache: null,
            };
        },
        computed: {
            tipText() {
                if (this.loading || this.showLoading) {
                    return '加载中,请稍后...'
                }
                if (!this.search) {
                    return '请输入关键字...'
                }
                return this.noDataText
            }
        },
        watch: {
            menu(val) {
                if (!val) {
                    this.hideDetails = false
                    //校验数据
                    this.validate()
                }
            },
            search(nVal, oVal) {
                // console.log('watchSearch', nVal, oVal)
                if(nVal === this.searchCache){
                    return
                }
                //获取items
                if (this.items instanceof Function) {
                    if(!nVal || !((nVal + '').trim())){
                        return
                    }
                    if (this.queryTimer) {
                        clearTimeout(this.queryTimer)
                    }
                    this.queryTimer = setTimeout(() => {
                        this.showLoading = true
                        let resp = this.items(nVal)
                        if (resp instanceof Promise) {
                            resp.then(data => {
                                console.log('queryResult', data)
                                this.showLoading = false
                                this.filterItems = this.itemsTranslate(data)
                            })
                        } else {
                            this.showLoading = false
                            let contents = this.itemsTranslate(resp)
                            let res = []
                            for (let item of contents) {
                                if (item[this.itemText] && item[this.itemText].indexOf(nVal) !== -1) {
                                    res.push(item)
                                }
                            }
                            this.filterItems = res
                        }
                    }, this.queryTimeout)

                } else {
                    let contents = this.itemsTranslate(this.items)
                    let res = []
                    for (let item of contents) {
                        if (item[this.itemText] && item[this.itemText].indexOf(nVal) !== -1) {
                            res.push(item)
                        }
                    }
                    this.filterItems = res
                }
            },
            searchVal(nVal, oVal) {
                // console.log('watchSearchVal', nVal, oVal)
                this.$emit('input', nVal)

            },
            items(val) {
                this.filterItems = val
            },
            text(val){
                this.search = val
                this.searchCache = val
            },
            value(val,old){
                // console.log('watchValue',val,old,this.searchVal)
                if(val !== this.searchVal){
                    this.searchVal = val
                    this.validate()
                }
            },
        },
        methods: {
            validate() {
                if (!this.menu) {
                    for (let rule of this.rules) {
                        let res = rule(this.searchVal)
                        // console.log('validateMsg', res, this.validateMsg)
                        if (res !== true) {
                            this.validateMsg = res
                            return
                        }
                    }
                }
                this.validateMsg = ''
            },
            wrapValidateRule() {
                return [
                    () => {
                        if (this.isFist) {
                            this.isFist = false
                        } else if (!this.menu) {
                            this.validate()
                            return !this.validateMsg || this.validateMsg
                        }
                        return true
                    }
                ]
            },
            itemsTranslate(items) {
                if (items) {
                    if (items instanceof Array) {
                        let res = []
                        for (let item of items) {
                            if (item instanceof Object) {
                                res.push(item)
                            } else {
                                let one = {}
                                one[this.itemText] = item
                                one[this.itemValue] = item
                                res.push(one)
                            }
                        }
                        return res

                    } else if (items instanceof Object) {
                        return [items]
                    } else {
                        let res = {}
                        res[this.itemText] = items
                        res[this.itemValue] = items
                        return [res]
                    }
                }
                return []
            },
            textAreaBlur() {
                // console.log('textAreaBlur')
                if (this.menu) {
                    this.closeMenuTimer()
                }
                if (this.isInputValue) {
                    if(this.select){
                        this.search = this.searchCache
                    }else{
                        let res = this.search.trim()
                        this.search = res
                        this.searchVal = res
                        this.searchCache = res
                    }
                }
            },
            menuListClick(item) {
                // console.log('menuListClick', item)
                this.closeMenuTimer()
                this.isInputValue = false
                this.search = item[this.itemText]
                this.searchCache = this.search
                this.searchVal = item[this.itemValue]
            },
            //组织menu在没有历史数据情况下的默认行为
            stopDefaultHandler(defaultHandler) {
                // console.log('stopDefaultHandler', this.filterItems.length > 0)
                if (this.filterItems.length > 0) {
                    return defaultHandler
                }
                return () => {
                }

            },
            closeMenuTimer() {
                // console.log('closeMenu', !this.timer)
                if (!this.menuCloseTimer) {
                    this.menuCloseTimer = setTimeout(() => {
                        // console.log('timer')
                        this.menuCloseTimer = null
                        this.menu = false
                        //去除出查询的timer
                        if(this.queryTimer){
                            clearTimeout(this.queryTimer)
                        }
                    }, 250)
                }

            },
            inputFocusin() {
                this.hideDetails = true
                if (!this.menuOpenTimer) {
                    this.menuOpenTimer = setTimeout(() => {
                        this.menuOpenTimer = null
                        this.menu = true
                    }, 500)
                }
            }
        },
        created() {
            if (this.value) {
                if (this.value instanceof Object) {
                    this.search[this.itemText] = this.value
                    this.searchCache = this.search
                    this.searchVal[this.itemValue] = this.value
                } else {
                    if(this.items instanceof Function){
                        if(this.text) {
                            this.search = this.text
                        }else{
                            this.search = this.value
                        }
                        this.searchCache = this.search
                        this.searchVal = this.value
                    }else{
                        let itemsList = this.itemsTranslate(this.items)
                        for(let item of itemsList){
                            if(item[this.itemText] === this.value || item[this.itemValue] === this.value){
                                this.search = item[this.itemText]
                                this.searchCache = this.search
                                this.searchVal = this.value
                            }
                        }
                    }

                }
            }
            if(!(this.items instanceof  Function)){
                this.filterItems = this.itemsTranslate(this.items)
            }else{
                this.filterItems = []
            }
        }
    };
</script>
<style lang="scss"
       scoped>
    .input-container {
        position: relative;
        padding: 0;
        margin-bottom: 8px;
    }
</style>
