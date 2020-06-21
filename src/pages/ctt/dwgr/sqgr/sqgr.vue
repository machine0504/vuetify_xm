<template>
    <v-container>
        <v-row class="mb-12">
            <v-col cols="12 pb-0" class="d-flex">
                <v-text-field v-model="grqch" label="姓名" hint="精确查询" class="mx-4" clearable="" outlined dense>
                </v-text-field>
                <v-btn class="mr-4 blue darken-3" dark @click="resetTable">查询</v-btn>
            </v-col>
            <v-col cols="12 py-0">
                <!-- table 显示           -->
                <v-data-table class="ctt" :headers="headers" :items="tableItems" item-key="grxh" no-data-text="未查询到任何数据"
                    :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,25,30,-1]}"
                    :page.sync="pageNo" :items-per-page.sync="itemsPerPage" @update:items-per-page="changeItemPerPage"
                    @update:page="changePageNum" disable-sort>
                    <template v-slot:item.actions="{ item }">
                        <v-btn class="" color="blue lighten-4" small rounded @click="goSqdwDetail(item)">
                            详情
                        </v-btn>
                    </template>
                    <!-- 分页区 -->
                    <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
                        {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
                    </template>
                </v-data-table>
            </v-col>
        </v-row>
        <!-- 按钮区 -->
        <v-btn color="blue darken-3" fab fixed dark right bottom to="/ctt/sqgr/xj">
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
        data: () => ({
            //查询区域
            grqch: null,
            //data-table控制区
            //数据总条数
            itemsTotal: 0,
            //每页数据量
            itemsPerPage: 10,
            //当前页号
            pageNo: 1,
            //每页展现的具体数据
            tableItems: [],
            headers: [{
                    text: '个人序号',
                    value: 'grxh',
                    align: 'center',
                    filterable: false
                },
                {
                    text: '姓名',
                    value: 'grqch',
                    align: 'center',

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
                },
            ],
        }),
        created() {
            this.queryByPage();
        },
        computed: {
            getlistObj: function() {
                return this.listObj.filter(function(item) {
                    return item.issfyx == 1;
                })
            }
        },
        methods: {
            /**
             * 分页查询三个查询，第一个
             */
            resetTable() {
                this.pageNo = 1;
                this.itemsPerPage = 10;
                this.queryByPage();
            },
            /**
             * 分页查询三个查询，第二个
             */
            changeItemPerPage(val) {
                this.itemsPerPage = val === -1 ? this.itemsTotal : val;
                this.pageNo = 1
                this.queryByPage()
            },
            /**
             * 分页查询三个查询，第三个
             */
            changePageNum(val) {
                this.pageNo = val
                this.queryByPage()

            },
            //精确查询
            queryByPage() {
                let postData = {
                    grqch: this.grqch,
                    dwxh: this._app_dwxh
                }
                zy_querybypage("gr", this.pageNo, this.itemsPerPage, {
                    ...postData
                }).then(resp => {
                    this.tableItems = resp.rows;
                    this.itemsTotal = resp.total;
                }).catch((err) => {
                    this.$message.error(err);
                });
            },
            //详情
            goSqdwDetail: function(obj) {
                this.$router.push("/ctt/sqgr/detail?grxh=" + obj.grxh)
            }
        }
    }
</script>

<style>
</style>
