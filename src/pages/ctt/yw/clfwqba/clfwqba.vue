<template>
    <v-container>
        <v-row class="mb-12">
            <v-col cols="12 py-0">
                <!-- table 显示           -->
                <v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="tableItems" item-key="dwxh"
                    no-data-text="未查询到任何数据" :show-select="showSelect" :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,30,50,-1]}"
                    @update:items-per-page="changeItemPerPage" @update:page="changePageNum" :page.sync="pageNo"
                    :items-per-page.sync="itemsPerPage" disable-sort>
                    <template v-slot:item.actions="{ item }">
                        <v-btn class="" color="blue lighten-4" small rounded @click="tijiao(item)">
                            提交
                        </v-btn>
                        <v-btn class="ml-1" color="blue lighten-4" small rounded @click="huitui(item)">
                            回退
                        </v-btn>
                        <v-btn class="ml-1" color="blue lighten-4" small rounded @click="detail(item)">
                            详情
                        </v-btn>
                    </template>
                    <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
                        {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
                    </template>
                </v-data-table>
            </v-col>
        </v-row>
        <v-btn color="blue darken-3" fab fixed dark right bottom @click="resetFresh()">
            刷新
        </v-btn>

    </v-container>
</template>

<script>
    import {
        yw_querylist,
    } from '../../../../apis/ctt-yw-clfwqba.js'

    export default {
        name: 'sqdw',
        data: () => ({
            //查询区域
            dwqch: "",

            //data-table控制区
            expanded: [],
            //数据总条数
            itemsTotal: 0,
            //每页数据量
            itemsPerPage: 10,
            //当前页号
            pageNo: 1,
            //每页展现的具体数据
            tableItems: [],

            showSelect: false,
            selectedItems: [],
            headers: [{
                    text: '字段0',
                    value: 'dwxh',
                    align: 'center',
                    filterable: false
                },
                {
                    text: '字段1',
                    value: 'dwqch',
                    align: 'center',
                    filterable: false
                },
                {
                    text: '字段2',
                    value: 'zjhm',
                    align: 'center',
                    filterable: false
                },
                {
                    text: '操作',
                    value: 'actions',
                    align: 'center',
                    sortable: false,
                },
            ]

        }),
        created() {
            this.queryByPage()
        },
        methods: {
            //改变每页多少条
            changeItemPerPage(val) {
                this.itemsPerPage = val === -1 ? this.itemsTotal : val;
                this.pageNo = 1
                this.queryByPage()
            },
            //跳转到页数
            changePageNum(val) {
                this.pageNo = val
                this.queryByPage()

            },
            // 重置后刷新
            resetFresh() {
                console.log("重置页数刷新")
                this.pageNo = 1
                this.itemsPerPage = 10;
                this.queryByPage()
            },
            // 分页查询
            queryByPage() {
                yw_querylist("dw", this.pageNo, this.itemsPerPage, {
                    dwqch: this.dwqch
                }).then(resp => {
                    this.tableItems = resp.rows;
                    this.itemsTotal = resp.total;
                });
            },
            //提交
            tijiao(item) {
                this.$ctt_workflow_submit(item).then(resp => {
                    this.$message.success(this.$CT.OPER_SUCCESS);
                    this.resetFresh();
                });
            },
            //回退
            huitui(item) {
                this.$ctt_workflow_back(item).then(resp => {
                    this.$message.success(this.$CT.OPER_SUCCESS);
                    this.resetFresh();
                });
            },
            // 详情
            detail(item) {
               this.$router.push("/ctt/clfwqba/detail?ywbh=" + "2020061800015");
            }
        }
    }
</script>

<style>
</style>
