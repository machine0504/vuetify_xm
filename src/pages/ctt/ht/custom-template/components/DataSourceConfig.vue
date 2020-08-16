<template>
    <v-row class="mx-8">
        <v-col cols="12"
               class="flex align-center py-0"
               style="min-height: 60px;">
            <span style="font-size: 16px;height: 36px;line-height: 36px;">申请项: </span>
            <span>
                <v-chip-group>
                <v-chip v-for="(item, i) in selected"
                        :key="i"
                        small
                        label
                        color="pink"
                        text-color="white"
                        @click="chipClick(i)"
                >
                    {{ item.name }}
                </v-chip>
            </v-chip-group>
            </span>

            <!--            <v-chip v-for="(item, i) in selected"-->
            <!--                    :key="i"-->
            <!--                    class="ma-2"-->
            <!--                    color="pink"-->
            <!--                    label-->
            <!--                    small-->
            <!--                    text-color="white"-->
            <!--                    close-->
            <!--                    @click:close="chipClick(i)"-->
            <!--            >-->
            <!--                {{ item.name }}-->
            <!--            </v-chip>-->
        </v-col>
        <v-col v-show="items.length"
               cols="12"
               class="py-0"
               style="max-height: 202px;overflow:auto; border: solid 1px rgba(0,0,0,0.2)">
            <v-list class="py-0">
                <v-list-item-group>
                    <v-list-item
                        v-for="(item, i) in items"
                        :key="i"
                        dense
                        @click="listItemClick(item)"
                    >
                        <v-list-item-icon class="mr-1">
                            <v-icon color="green">mdi-bookmark</v-icon>
                        </v-list-item-icon>
                        <v-list-item-content>
                            <v-list-item-title v-text="item.name"></v-list-item-title>
                        </v-list-item-content>
                    </v-list-item>
                </v-list-item-group>
            </v-list>
        </v-col>
    </v-row>
</template>

<script>
import {ywInfoQueryConfig} from '../cfg'
import {applyItems} from '../ywinfoCfg'

export default {
    name: "DataSource",
    props: {
        value: {
            type: Object,
            default() {
                return {}
            }
        },
        htlx:String,
    },
    watch: {
        selected(val) {
            let res = ''
            if (val && val instanceof Array) {
                for (let i = 0; i < val.length;) {
                    res += val[i].name
                    i++
                    if (i < val.length) {
                        res += '的'
                    }
                }
            }
            this.$emit('update:text', res)
        },
        value(val) {
            if (val) {
                if (this.selected && this.selected.length) {
                    let item = this.selected[this.selected.length - 1]
                    if (item && item.id === val) {
                        return
                    }
                }
                this.initByValue()
            } else {
                this.selected = []
            }
        }
    },
    computed: {
        items() {
            let item = this.selected[this.selected.length - 1]
            if (item) {
                if (item.children) {
                    return item.children
                }
                return []
            } else {
                // return ywInfoQueryConfig
                return this.selectItems
            }
        }
    },
    data() {
        return {
            selected: [],
            selectItems:[]
        }
    },
    methods: {
        listItemClick(item) {
            if (this.selected[this.selected.length - 1] !== item) {
                this.selected.push(item)
            }
            if (!item.children) {
                this.$emit('input', {key: item.id, finished: true})
            }
        },
        chipClick(index) {
            // this.selected = this.selected.slice(0, index)
            if (this.selected[index - 1]) {
                this.$emit('input', {key: this.selected[index - 1].id, finished: false})
            } else {
                this.$emit('input', {key: '', finished: false})
            }
        },
        initByValue() {
            if (this.value.key) {
                // console.log('value',this.value)
                let res = []
                let findFun = (cfg, items, id) => {
                    if (cfg) {
                        if (cfg instanceof Array) {
                            for (let oneCfg of cfg) {
                                if (findFun(oneCfg, items, id)) {
                                    return true
                                }
                            }
                        } else {
                            if (cfg.id === id) {
                                items.push(cfg)
                                return true
                            }
                            if (cfg.children && cfg.children instanceof Array) {
                                if (findFun(cfg.children, items, id)) {
                                    items.push(cfg)
                                    return true
                                }
                            }
                        }
                    }
                    return false
                }

                // findFun(ywInfoQueryConfig, res, this.value.key)
                findFun(this.selectItems, res, this.value.key)
                // console.log('findResult',res)

                if (res.length) {
                    //倒序
                    let selected = []
                    for (let i = 0; i < res.length; i++) {
                        selected[i] = res[res.length - i - 1]
                    }
                    this.selected = selected
                } else {
                    this.selected = []
                }
            } else {
                this.selected = []
            }
        }
    },
    mounted() {
        this.selectItems = applyItems[this.htlx] || []
        this.initByValue()
    },
}
</script>

<style scoped>

</style>
