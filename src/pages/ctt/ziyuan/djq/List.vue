<template>
    <v-container fluid>
        <v-row class="mb-12">
            <!--查询按钮区域-->
            <v-col
                    cols="12 pb-0"
                    class="d-flex">
                <v-text-field v-model="search"
                              label="输入层地籍区序号,精确查询"
                              class="mx-4"
                              clearable
                              outlined
                              dense>
                </v-text-field>
                <v-btn class="mr-4 blue darken-3"
                       dark
                       @click="resetTable = true">查询
                </v-btn>
                <v-btn class="mr-4 blue darken-3"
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
                                   outlined
                                   small
                                   :color="action.color"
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
        <!--        <v-btn v-if="ywxh==7973"-->
        <!--               color="blue darken-3"-->
        <!--               class="btnzIndex"-->
        <!--               fab-->
        <!--               fixed-->
        <!--               dark-->
        <!--               right-->
        <!--               bottom-->
        <!--               @click="detail()">-->
        <!--            新建-->
        <!--        </v-btn>-->
        <v-bottom-navigation
                fixed
                color="blue lighten-1">
            <v-btn v-for="(btn,index) in cfg.navButtons"
                   :key="'navBtn-'+index"
                   :v-if="navBtnShow(btn.show)"
                   @click="btn.click(this)">
                <span>{{btn.text}}</span>
                <v-icon>{{btn.icon}}</v-icon>
            </v-btn>
        </v-bottom-navigation>
    </v-container>
</template>

<script>
    import ServerPageDataTable from '@/components/ServerPageDataTable/index'
    import {zy_querybycjr} from '@/apis/ctt-yw/zy'

    export default {
        name: "list",
        components: {ServerPageDataTable},
        props: {
            cfg: Object,
            ywxh: String,
            ywdl: String,
            zyName: String,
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
                console.log(pageNo, perPageNum)
                let params = {}
                if (this.search) {
                    params[this.cfg.searchCol] = this.search
                }
                return new Promise((resolve, reject) => {
                        //先改为按创建者查询，后面调整
                        // zy_querybycjr(this.zyName, this.pageNo, this.itemsPerPage, params).then(resp => {
                        //     this.tableItems = resp.rows
                        //     this.itemsTotal = resp.total ? resp.total : 0
                        //     resolve({onePageItems: resp.rows, itemsTotalNum: resp.total})
                        // }).catch(err =>{
                        //     reject(err)
                        // })

                        //同上，此处直接构造的测试数据
                        resolve({
                            onePageItems: [
                                {djqmc: '123', xzqhxh: '130634'},
                                {djqmc: '456', xzqhxh: '130634'},
                                {djqmc: '789', xzqhxh: '130634'},
                                {djqmc: '7891', xzqhxh: '130634'},
                                {djqmc: '7892', xzqhxh: '130634'},
                                {djqmc: '7893', xzqhxh: '130634'},
                                {djqmc: '7894', xzqhxh: '130634'},
                                {djqmc: '7895', xzqhxh: '130634'},
                                {djqmc: '7896', xzqhxh: '130634'},
                                {djqmc: '7897', xzqhxh: '130634'},
                            ],
                            itemsTotalNum: 120
                        })
                    }
                )
            },
            navBtnShow(show){
                if(show && show instanceof Function){
                    return show(this)
                }
                return show
            }

        },
    }
</script>

<style scoped>

</style>
