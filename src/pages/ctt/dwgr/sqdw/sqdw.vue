<template>
    <v-container>
        <v-row class="mb-12">
            <v-col cols="12 pb-0" class="d-flex">
                <v-text-field v-model="dwqch" label="输入单位名称,精确查询" class="mx-4" clearable="" outlined dense>
                </v-text-field>
                <v-btn class="mr-4 blue darken-3" dark @click="queryByDwqch">查询</v-btn>
                <v-btn class="mr-4 blue darken-3" dark @click="resetTable">重置</v-btn>
            </v-col>
            <v-divider class="mx-3"></v-divider>
            <v-col cols="12 py-0">
                <!-- table 显示           -->
                <v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="tableItems"
                              item-key="dwxh" no-data-text="未查询到任何数据" :show-select="showSelect"
                              :server-items-length="itemsTotal"  :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,25,30,-1]}" :page.sync="initPageNo"
                              @update:items-per-page="changeItemPerPage" @update:page="changePageNum"
                >
                    <template v-slot:item.actions="{ item }">
                        <v-btn class="" color="blue lighten-4" small rounded @click="goSqdwDetail(item)">
                            详情
                        </v-btn>
                        <!--                        <v-btn class="ml-2" color="blue lighten-4" small rounded @click="goChaifen(item)">-->
                        <!--                            拆分-->
                        <!--                        </v-btn>-->
                    </template>
                    <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
                        {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
                    </template>
                </v-data-table>
            </v-col>
        </v-row>
        <!-- 按钮区 -->
        <!-- <v-btn class="btn_fab_b_2" color="blue darken-3" fab fixed dark right bottom @click="goHeBing()">
            合并
        </v-btn> -->
        <v-btn color="blue darken-3" fab fixed dark right bottom to="/ctt/sqdw/xj">
            新建
        </v-btn>
    </v-container>
</template>

<script>
    import {
        zy_querybycjr,
        zy_querybypage
    } from '../../../../apis/ctt-dwgr.js'

    export default {
        name: 'sqdw',
        data: () => ({
            //查询区域
            dwqch: "",
            //data-table控制区
            //数据总条数
            itemsTotal:0,
            //每页数据量
            itemsPerPage: 10,
            //当前页号
            pageNo:1,
            //初始化页号
            initPageNo:1,
            //每页展现的具体数据
            tableItems: [],
            showSelect: false,
            selectedItems: [],
            headers: [{
                text: '单位序号',
                value: 'dwxh',
                align: 'center',
                filterable: false
            },
                {
                    text: '单位名称',
                    value: 'dwqch',
                    align: 'center',
                },
                {
                    text: '单位类别',
                    value: 'dwlb',
                    align: 'center',
                    filterable: false
                },
                {
                    text: '证件类别',
                    value: 'zjlb',
                    align: 'center',
                    filterable: false
                },
                {
                    text: '证件号码',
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
            resetTable(){
                if(this.pageNo === 1){
                    this.queryByPage()
                }else{
                    this.initPageNo = 1
                }
            },
            changeItemPerPage(val) {
                console.log('changeItemPerPage',val)
                this.itemsPerPage = val === -1 ? this.itemsTotal : val;
                this.pageNo = 1
                this.queryByPage()
            },
            changePageNum(val) {
                console.log('changePageNum',val)
                this.pageNo = val
                this.queryByPage()

            },
            queryByDwqch() {
                zy_querybypage("dw", 1, this.itemsPerPage, {
                    dwqch: this.dwqch
                }).then(resp => {
                    this.tableItems = resp.rows;
                    this.itemsTotal = resp.total;
                }).catch((err) => {
                    this.$message.error(err);
                });
            },
            queryByPage() {
                zy_querybypage("dw", this.pageNo, this.itemsPerPage,{dwqch: this.dwqch}).then(resp => {
                    this.tableItems = resp.rows;
                    this.itemsTotal = resp.total;
                }).catch((err) => {
                    this.$message.error(err);
                });
            },
            /**
             * 详情
             */
            goSqdwDetail: function (obj) {
                console.log("goSqdwDetail", obj)
                this.$router.push("/ctt/sqdw/detail?dwxh=" + obj.dwxh);
            },
            /**
             * 拆分
             */
            goChaifen(obj) {
                console.log("goChaifen", obj);
                this.$router.push("/ctt/sqdw/split?dwxh=" + obj.dwxh)
            },
            /**
             * 合并
             */
            goHeBing(obj) {
                console.log("goHeBing", this.selectedItems);


            }
        }
    }
</script>

<style>
</style>
