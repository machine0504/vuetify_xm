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
                <v-btn v-if="ywxh == hddy.hbtx"
                       class="mr-4 blue darken-3"
                       dark
                       @click="$emit('update:component','Merge')">合并
                </v-btn>
            </v-col>
            <v-divider class="mx-3"></v-divider>
            <!--table区域-->
            <v-col cols="12 py-0">
                <server-page-data-table :query-by-page="queryByPage"
                                        :reset.sync="resetTable"
                                        :headers="cfg.tableHeaders"
                >
                    <template v-slot:[actionCfg.name]="{ item }"
                              v-for="(actionCfg,index) in actionTemplate">
                        <div :key="actionCfg.name+index">
                            <v-btn v-for="(action,index) in actionCfg.actions"
                                   :key="'abt-'+ index"
                                   :color="action.color"
                                   outlined
                                   small
                                   class="mx-1"
                                   @click="action.click(item)">
                                <v-icon small
                                        class="mr-1"> {{action.icon}}
                                </v-icon>
                                {{action.text}}
                            </v-btn>
                        </div>
                    </template>
                </server-page-data-table>
            </v-col>
        </v-row>
        <!-- 按钮区 -->
        <v-btn v-if="ywxh==hddy.xjtx"
               color="blue darken-3"
               class="btnzIndex"
               fab
               fixed
               dark
               right
               bottom
               @click="detail()">
            新建
        </v-btn>
        <v-bottom-navigation fixed
                             color="blue lighten-1"
                             :value="component">
            <v-btn v-for="(btn,index) in cfg.navButtons"
                   :key="'navBtn-'+index"
                   :v-if="navBtnShow(btn.show)"
                   :value="btn.value"
                   @click="btn.click(getVueThis())">
                <span>{{btn.text}}</span>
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
            //资源路径名称 英文小写
            zyPath:String,
            hddy: Object,
            cfg: Object,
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
            }
        },
        methods: {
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
            navBtnShow(show) {
                if (show && show instanceof Function) {
                    return show(this)
                }
                return show
            },
            goTo(page, isRouter, param) {
                this.$emit('update:param', param)
                //如果都是list界面，更换组件，其他路由跳转
                if (isRouter) {
                    this.$router.push(`/ctt/zy/${this.zyPath}/${page}`)
                } else {
                    this.$emit('update:component', page)
                }
            },
            getVueThis() {
                return this
            }
        },
    }
</script>
