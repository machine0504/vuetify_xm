<template>
    <v-container>
        <v-row class="mb-12">
            <v-col cols="12 pb-0" class="d-flex">
                <v-text-field v-model="query" label="输入地籍区名称,精确查询" class="mx-4" clearable="" outlined dense>
                </v-text-field>
                <v-btn class="mr-4 blue darken-3" dark @click="queryByPage">查询</v-btn>
                <v-btn class="mr-4 blue darken-3" dark @click="resetTable">重置</v-btn>
            </v-col>
            <v-divider class="mx-3"></v-divider>
            <v-col cols="12 py-0">
                <!-- table 显示           -->
                <v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="tableItems"
                             no-data-text="未查询到任何数据" :show-select="showSelect"
                              :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,25,30,-1]}" :page.sync="initPageNo"
                              @update:items-per-page="changeItemPerPage" @update:page="changePageNum" disable-sort
                >
                    <template v-slot:item.actions="{ item }">
                        <v-btn class="" color="blue lighten-4" small rounded @click="goDetail(item)">
                            查看子区
                        </v-btn>
                        <v-btn class="" color="blue lighten-4" small rounded @click="goDetail(item)">
                            修改
                        </v-btn>
                        <v-btn class="" color="blue lighten-4" small rounded @click="goDelete(item)">
                            删除
                        </v-btn>
                    </template>
                    <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
                        {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
                    </template>
                </v-data-table>
            </v-col>
        </v-row>
        <v-btn color="blue darken-3" fab fixed dark right bottom @click="goCreate">
            新建
        </v-btn>

    </v-container>
</template>

<script>
    import {queryDjqList} from '../../../apis/ctt-djq'

    export default {
        name: 'djq',
        data: () => ({
            //查询区域
            query: "",
            //data-table控制区
            //数据总条数
            itemsTotal: 0,
            //每页数据量
            itemsPerPage: 10,
            //当前页号
            pageNo: 1,
            //初始化页号
            initPageNo: 1,
            //每页展现的具体数据
            tableItems: [],
            showSelect: false,
            selectedItems: [],
            headers: [
                {
                    text: '行政区划序号',
                    value: 'xzqhxh',
                    align: 'center',
                },
                {
                    text: '业务编号',
                    value: 'ywbh',
                    align: 'center',
                },
                {
                    text: '登记单元代码',
                    value: 'djqdjdydm',
                    align: 'center',
                },
                {
                    text: '街道办/乡镇',
                    value: 'jdb',
                    align: 'center',
                },
                {
                    text: '地籍区代码',
                    value: 'djqdm',
                    align: 'center',
                },
                {
                    text: '地籍区面积',
                    value: 'djqmj',
                    align: 'center',
                },
                {
                    text: '地籍区文件名称',
                    value: 'djqwjmc',
                    align: 'center',
                },
                {
                    text: '说明',
                    value: 'shm',
                    align: 'center',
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
            resetTable() {
                if (this.pageNo === 1) {
                    this.queryByPage()
                } else {
                    this.initPageNo = 1
                }
            },
            changeItemPerPage(val) {
                this.itemsPerPage = val === -1 ? this.itemsTotal : val;
                this.pageNo = 1
                this.queryByPage()
            },
            changePageNum(val) {
                this.pageNo = val
                this.queryByPage()

            },
            queryByPage() {
                queryDjqList("dw", this.pageNo, this.itemsPerPage, {dwqch: this.dwqch}).then(resp => {
                    this.tableItems = resp.rows;
                    this.itemsTotal = resp.total;
                }).catch((err) => {
                    this.$message.error(err);
                });
            },
            /**
             * 删除
             */
            goDelete({xh}){
                this.$confirm("确认删除?", [{
                    text: "取消",
                    onPress: () => {
                        console.log("取消");
                    }
                },
                    {
                        text: "确认",
                        onPress: () => {
                            console.log(xh)
                            //调用注销接口
                        }
                    }
                ]);
            },
            /**
             * 修改
             */
            goDetail({djqmc}){
                window.sessionStorage.setItem('djq-'+this.djq.djqmc,this.djq)
                this.$router.push("/ctt/djq/detail?djqmc=" + djqmc);
            },
            /**
             * 创建
             */
            goCreate(){
                window.sessionStorage.setItem('djq-'+this.djq.djqmc,this.djq)
                this.$router.push("/ctt/djq/detail");
            },
            /**
             * 查看子区
             */
            goDjqzqList({djqmc}){
                window.sessionStorage.setItem('djq-'+this.djq.djqmc,this.djq)
                this.$router.push("/ctt/djq/djzq?djqmc=" + djqmc);
            },
        }
    }
</script>

<style>
</style>
