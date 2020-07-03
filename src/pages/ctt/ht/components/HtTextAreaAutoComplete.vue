<template>
    <v-menu
            v-model="menuState"
            transition="scale-transition"
            :close-on-click="false"
            offset-y
    >
        <template v-slot:activator="{ on, attrs }">
            <v-textarea
                    :value="val"
                    :label="label"
                    :disabled="disabled"
                    rows="1"
                    auto-grow
                    clearable
                    clear-icon="mdi-cancel"
                    :class="accent ? 'light-green lighten-4':''"
                    v-bind="attrs"
                    v-on="{...on,keydown:stopDefaultHandler(on.keydown),click:stopDefaultHandler(on.click)}"
                    @blur="textAreaBlur"
                    @input="textAreaInput"
            ></v-textarea>
        </template>
        <v-list>
            <v-list-item
                    v-for="(item, index) in filterItems"
                    :key="index"
                    @click.stop="menuListClick(item)"
            >
                <v-list-item-title>{{ item}}</v-list-item-title>
            </v-list-item>
        </v-list>
    </v-menu>
</template>

<script>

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
                default: 50,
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
                    res = that.itemsContent.filter(item => (item + '').indexOf(that.search) > -1)
                } else {
                    res = that.itemsContent
                }
                console.log('filterItems', res)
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
                selectedIndex: 0,
            }
        },
        methods: {
            inputComplete() {
                // console.log('blur',this.search)
                if (this.search) {
                    this.val = this.search
                }
            },
            textAreaInput(val) {
                // console.log('textAreaInput', val)
                if (val) {
                    this.search = val
                    this.menuState = true
                    this.selectedIndex = 0
                }
            },
            textAreaBlur() {
                if(!this.menuState){
                    // console.log('textAreaBlur')
                    this.menuState = false
                    this.val = this.search
                }
            },
            menuListClick(val) {
                if(this.menuState) {
                    // console.log('menuListClick', val)
                    this.menuState = false
                    this.val = val
                }
            },
            //组织menu在没有历史数据情况下的默认行为
            stopDefaultHandler(defaultHandler){
                if(this.filterItems.length > 0){
                    return defaultHandler
                }
                return  ()=>{}

            }
        }
    }
</script>

<style>

</style>
