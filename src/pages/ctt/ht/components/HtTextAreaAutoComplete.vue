<template>
    <v-menu
            v-model="menuState"
            :close-on-click="false"
            offset-y
            bottom
    >
        <template v-slot:activator="{ on, attrs }">
            <v-textarea
                    v-model="search"
                    :placeholder="disabled || readOnly? '': label"
                    :disabled="disabled"
                    :readonly="readOnly"
                    rows="1"
                    auto-grow
                    hide-details
                    dense
                    :clearable="!readOnly"
                    clear-icon="mdi-close"
                    class="mb-2"
                    :class="backgroundColor"
                    v-bind="attrs"
                    v-on="{...on,keydown:stopDefaultHandler(on.keydown),click:stopDefaultHandler(on.click)}"
                    @blur="textAreaBlur"
                    @input="menu = true"
            ></v-textarea>
        </template>
        <v-list>
            <v-list-item
                    v-for="(item, index) in filterItems"
                    :key="index"
                    @click="menuListClick(item)">
                <v-list-item-title>{{ item}}</v-list-item-title>
            </v-list-item>
        </v-list>
    </v-menu>
</template>

<script>
    import {HtComponentColor} from './ht-component-color'

    export default {
        name: "HtTextAreaAutoComplete",
        props: {
            label: String,
            history: {
                default: () => []
            },
            value: String,
            disabled: Boolean,
            readOnly: Boolean,
            historyMax: {
                type: [Number, String],
                default: 10,
            },
            //强调突出
            accent: Boolean,
            ordinary: Boolean,
            number: Boolean,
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
                    // console.log('valSet',val)
                    this.$emit('input', val)
                    //更新历史数据
                    if (val) {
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
                }
            },
            historyMaxLength() {
                return +this.historyMax
            },
            itemsContent() {
                let res;
                if (this.history && this.history instanceof Array) {
                    res = this.history
                } else {
                    res = []
                }
                // console.log('itemContent', res)
                return res
            },
            filterItems() {
                let res
                let that = this
                if (that.search && that.search.length) {
                    res = that.itemsContent.filter(
                        item => (item + '').indexOf(that.search) > -1 && (item + '') !== that.search
                    )
                } else {
                    res = that.itemsContent
                }
                // console.log('filterItems', res)
                return res
            },
            menuState: {
                get() {
                    // console.log('menuState', this.menu && this.filterItems.length > 0)
                    return this.menu && this.filterItems.length > 0
                },
                set(val) {
                    this.menu = val
                }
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
                menu: false,
                search: '',
                timer: undefined,
            }
        },
        methods: {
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
                this.val = this.search

            },
            menuListClick(val) {
                // console.log('menuListClick', val)
                this.closeMenuTimer()
                this.search = val
                this.val = val
            },
            //组织menu在没有历史数据情况下的默认行为
            stopDefaultHandler(defaultHandler) {
                // console.log('stopDefaultHandler',this.filterItems.length > 0)
                if (this.filterItems.length > 0) {
                    return defaultHandler
                }
                return () => {
                }

            },
            closeMenuTimer() {
                // console.log('closeMenu',!this.timer)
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
        watch: {
            disabled(val) {
                if (this.clearOnDisabled) {
                    if (val) {
                        this.val = ''
                        this.search = ''
                    } else {
                        this.search = this.val
                        if (!this.val && this.itemsContent.length > 0 && !this.readOnly) {
                            //默认用历史数据
                            this.$emit('input', this.itemsContent[0])
                            this.search = this.itemsContent[0]
                        }
                    }
                }
            }
        },
        created() {
            this.search = this.val
            if (!this.val && this.itemsContent.length > 0 && !this.readOnly && !this.disabled && !this.$parent.htnr.hasSaved) {
                //默认用历史数据
                this.$emit('input', this.itemsContent[0])
                this.search = this.itemsContent[0]
            }
        }
    }
</script>
