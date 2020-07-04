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
                    :label="label"
                    :disabled="disabled"
                    rows="1"
                    auto-grow
                    hide-details
                    dense
                    clearable
                    clear-icon="mdi-close"
                    :class="accent ? 'light-green lighten-4':''"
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
                    @click="menuListClick(item)"            >
                <v-list-item-title>{{ item}}</v-list-item-title>
            </v-list-item>
        </v-list>
    </v-menu>
</template>

<script>
    import htComponentColor from './ht-componet-color'
    export default {
        name: "HtTextAreaAutoComplete",
        props: {
            label: String,
            items: {
                default: () => []
            },
            value: String,
            disabled: Boolean,
            itemsSize: {
                type: [Number, String],
                default: 10,
            },
            //强调突出
            accent: Boolean,
            number: Boolean,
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
                            if (resItems.length > this.itemsLength) {
                                resItems = resItems.slice(0, this.itemsLength)
                            }
                            // console.log('resItems',resItems)
                            this.$emit('update:items', resItems)
                        }
                    }
                }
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
                if(this.menu){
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
            stopDefaultHandler(defaultHandler){
                // console.log('stopDefaultHandler',this.filterItems.length > 0)
                if(this.filterItems.length > 0){
                    return defaultHandler
                }
                return  ()=>{}

            },
            closeMenuTimer(){
                // console.log('closeMenu',!this.timer)
                if(!this.timer){
                    let that = this
                    this.timer = setTimeout(() => {
                        // console.log('timer')
                        that.timer = undefined
                        that.menu = false
                    },250)
                }

            },

        },
        created() {
            this.search = this.val
        }
    }
</script>
