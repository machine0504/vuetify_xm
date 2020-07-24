<template>
    <div class="input-container">
        <v-menu
                v-model="menuState"
                :close-on-click="false"
                offset-y
                bottom
        >
            <template v-slot:activator="{ on, attrs }">
                <v-textarea
                        class="bit-input-com"
                        v-model="search"
                        :rows="rows"
                        :loading="loading || showLoading"
                        :rules="wrapValidateRule()"
                        :auto-grow="autoGrow"
                        :clearable="clearable"
                        :readonly="readonly"
                        :disabled="disabled"
                        :error="error"
                        :hint="hint"
                        :error-messages="errorMessages || validateMsg"
                        :prefix="label+ ' '"
                        :placeholder="placeholder"
                        v-bind="attrs"
                        v-on="{...on,keydown:stopDefaultHandler(on.keydown),click:stopDefaultHandler(on.click)}"
                        @blur="textAreaBlur"
                        @input="isInputValue = true"
                ></v-textarea>
            </template>
            <v-list>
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
                default: '请输入'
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
            }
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
                timer: null,
                //查询数据timer
                queryTimer: null,
                queryTimeout: 2000,
                validateMsg: '',
                //加载时或默认执行下校验，增加标记位去除
                isFist: true,
                //内部控制loading
                showLoading: false,
            };
        },
        computed: {
            menuState: {
                get() {
                    // console.log('menuState', this.menu && this.filterItems.length > 0)
                    return this.menu && this.filterItems.length > 0
                },
                set(val) {
                    this.menu = val
                }
            },
        },
        watch: {
            search(nVal, oVal) {
                // console.log('watchSearch', nVal, oVal)
                this.menu = true
                //获取items
                if (this.items instanceof Function) {
                    if (this.queryTimer) {
                        clearTimeout(this.queryTimer)
                    }
                    this.queryTimer = setTimeout(() => {
                        this.showLoading = true
                        let resp = this.items(nVal)
                        if (resp instanceof Promise) {
                            resp.then(data => {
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
                //校验数据
                this.validate()
            },
            items(val) {
                this.filterItems = val
            }
        },
        methods: {
            validate() {
                for (let rule of this.rules) {
                    let res = rule(this.searchVal)
                    console.log('validateMsg', res, this.validateMsg)
                    if (res !== true) {
                        this.validateMsg = res
                        return
                    }
                }
                this.validateMsg = ''
            },
            wrapValidateRule() {
                return [
                    () => {
                        if (this.isFist) {
                            this.isFist = false
                        } else {
                            this.validate()
                        }
                        return !this.validateMsg || this.validateMsg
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
            inputComplete() {
                // console.log('blur',this.search)
                if (this.search) {
                    this.val = this.search
                }
            },
            textAreaBlur() {
                // console.log('textAreaBlur')
                if (this.menu) {
                    this.closeMenuTimer()
                }
                if (this.isInputValue) {
                    this.searchVal = this.search
                }
                //校验
                this.validate()
            },
            menuListClick(item) {
                // console.log('menuListClick', item)
                this.closeMenuTimer()
                this.isInputValue = false
                this.search = item[this.itemText]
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
                if (!this.timer) {
                    let that = this
                    this.timer = setTimeout(() => {
                        // console.log('timer')
                        that.timer = undefined
                        that.menu = false
                    }, 250)
                }

            },
        },
        created() {
            if (this.value) {
                if (this.value instanceof Object) {
                    this.search[this.itemText] = this.value
                    this.searchVal[this.itemValue] = this.value
                } else {
                    this.search = this.value
                    this.searchVal = this.value
                }
            }
            this.filterItems = this.items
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
