<template>
    <v-container fluid>
        <v-row class="mb-12">
            <!--查询按钮区域-->
            <v-col v-if="cfg.showSearch"
                   cols="12 pb-0"
                   class="d-flex">
                <v-text-field v-model="search"
                              :label="cfg.searchLabel"
                              class="mx-4"
                              clearable
                              outlined
                              dense>
                </v-text-field>
                <v-btn class="mr-4 blue darken-3"
                       dark
                       @click="resetTable = true">查询
                </v-btn>
                <v-btn v-if="getBooleanFromCfg(cfg.showHbBtn)"
                       class="mr-4 blue darken-3"
                       dark
                       @click="cfg.hbBtnClick(getVueThis())">合并
                </v-btn>
            </v-col>
            <v-divider class="mx-3"></v-divider>
            <!--table区域-->
            <v-col cols="12 py-0">
                <server-page-data-table v-model="selectedItems"
                                        :show-select="getBooleanFromCfg(cfg.tableShowSelect)"
                                        :query-by-page="queryByPage"
                                        :reset.sync="resetTable"
                                        :headers="cfg.tableHeaders">
                    <!--表格内action-->
                    <template v-slot:[actionCfg.name]="{ item }"
                              v-for="(actionCfg,index) in actionTemplate">
                        <div :key="actionCfg.name+index">
                            <v-btn v-for="(action,index) in actionCfg.actions"
                                   :key="'abt-'+ index"
                                   v-show="getBooleanFromCfg(action.show,item)"
                                   class="ml-1"
                                   :color="action.color"
                                   small
                                   rounded
                                   @click="action.click(getVueThis(),item)">
                                {{action.text}}
                            </v-btn>
                        </div>
                    </template>
                    <!--表格内数据内容转化-->
                    <template v-slot:[translateCfg.name]="{ item }"
                              v-for="(translateCfg,index) in translateTemplate">
                            <span :key="translateCfg.name+index">
                            {{translateTemplateValue(item[translateCfg.value],translateCfg.translate,item)}}
                            </span>
                    </template>
                </server-page-data-table>
            </v-col>
        </v-row>
        <!-- 按钮区 -->
        <v-btn v-if="getBooleanFromCfg(cfg.showXjBtn)"
               color="blue darken-3"
               class="btnzIndex nav_btn_fab_b_1"
               fab
               fixed
               dark
               right
               bottom
               @click="cfg.xjBtnClick(getVueThis())">
            新建
        </v-btn>
        <v-bottom-navigation fixed
                             color="blue lighten-1"
                             :value="component">
            <v-btn v-for="(btn,index) in cfg.navButtons"
                   :key="'navBtn-'+index"
                   v-show="getBooleanFromCfg(btn.show)"
                   :value="btn.value"
                   @click="btn.click(getVueThis())">
                <span>{{getValueFromCfg(btn.text)}}</span>
                <v-icon>{{btn.icon}}</v-icon>
            </v-btn>
        </v-bottom-navigation>
    </v-container>
</template>

<script>
    import ServerPageDataTable from '@/components/ServerPageDataTable/index'

    export default {
        name: "zy-list",
        components: {ServerPageDataTable},
        props: {
            //资源中文
            zyName: String,
            //英文小写
            zy: String,
            hddy: Object,
            cfg: Object,
            //当前组件名
            component: String,
            ywxh: String,
            ywdl: String,
            //用于页面建数据传递
            params: {
                type: Object,
                default() {
                    return {}
                }
            },
        },
        data() {
            return {
                //触发重置 this.resetTable = true
                resetTable: false,
                search: '',
                selectedItems: [],
            }
        },
        computed: {
            actionTemplate() {
                let result = []
                if (this.cfg && this.cfg.tableHeaders && this.cfg.tableHeaders instanceof Array) {
                    for (let header of this.cfg.tableHeaders) {
                        if (header.actions && header.actions instanceof Array) {
                            result.push({
                                name: 'item.' + header.value,
                                actions: header.actions
                            })
                        }
                    }
                }
                // console.log(result)
                return result
            },
            translateTemplate() {
                let result = []
                if (this.cfg && this.cfg.tableHeaders && this.cfg.tableHeaders instanceof Array) {
                    for (let header of this.cfg.tableHeaders) {
                        if (header.translate) {
                            result.push({
                                name: 'item.' + header.value,
                                value: header.value,
                                translate: header.translate
                            })
                        }
                    }
                }
                // console.log(result)
                return result
            },
        },
        methods: {
            translateTemplateValue(value, translate,item) {
                if (translate instanceof Function) {
                    return translate(value,item)
                } else if (translate instanceof Object) {
                    if(translate[value]){
                        return translate[value]
                    }
                } else if (this.params && this.params[translate] && this.params[translate] instanceof Array) {
                    for (let item of this.params[translate]) {
                        if (value == item.value) {
                            return item.text
                        }
                    }
                }
                return value
            },
            queryByPage(pageNo, perPageNum) {
                let that = this
                return new Promise((resolve, reject) => {
                        //先改为按创建者查询，后面调整
                        that.cfg.tableQueryByPage(pageNo, perPageNum, that).then(resp => {
                            that.tableItems = resp.rows
                            that.itemsTotal = resp.total ? resp.total : 0
                            resolve({onePageItems: resp.rows, itemsTotalNum: resp.total})
                        }).catch(err => {
                            reject(err)
                        })
                    }
                )
            },
            getVueThis() {
                return this
            },
            getBooleanFromCfg(cfg, param) {
                if (cfg) {
                    if (cfg instanceof Function) {
                        return cfg(this, param)
                    }
                    return true
                }
                return false
            },
            getValueFromCfg(cfg, param) {
                if (cfg) {
                    if (cfg instanceof Function) {
                        return cfg(this, param)
                    }
                }
                return cfg
            },
        },
        mounted() {
            //初始化时将配置中的pageData数据获取后添加到 params中
            for (let queryName in this.cfg.pageData) {
                let query = this.cfg.pageData[queryName]
                if (query instanceof Function) {
                    query(this).then(data => {
                        if (data instanceof Promise) {
                            data.then(dataThen => {
                                this.$set(this.params, queryName, dataThen)
                            })
                        } else {
                            this.$set(this.params, queryName, data)
                        }

                    })
                } else {
                    this.$set(this.params, queryName, this.cfg.pageData[queryName])
                }
            }
        }
    }
</script>
<style scoped>
    .btnzIndex {
        z-index: 5 !important
    }
</style>
