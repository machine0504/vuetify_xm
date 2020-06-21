<template>
    <v-container>
        <v-row class="mb-12">
            <v-col cols="9 pb-0" class="d-flex">
                <v-text-field v-model="dwqch" label="单位全称" hint="精确查询" class="mx-4" clearable="" outlined dense>
                </v-text-field>
                <v-btn class="mr-1 blue darken-3" dark @click="resetTable">查询</v-btn>
            </v-col>
            <v-col cols="3 pb-0" class="d-flex">
                <v-btn class="mr-1 blue darken-3" dark @click="goMerge">合并</v-btn>
            </v-col>
            <v-divider class="mx-3"></v-divider>
            <v-col cols="12 py-0">
                <!-- table 显示           -->
                <v-data-table class="ctt" show-select v-model="selected" :headers="headers"
                    :items="tableItems" item-key="dwxh" no-data-text="未查询到任何数据" :server-items-length="itemsTotal"
                    :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,25,30,-1]}" :page.sync="pageNo"
                    :items-per-page.sync="itemsPerPage" @update:items-per-page="changeItemPerPage" @update:page="changePageNum"
                    disable-sort>
                    <template v-slot:item.actions="{ item }">
                        <v-btn class="" color="blue lighten-4" small rounded @click="goSqdwDetail(item)">
                            详情
                        </v-btn>
                        <v-btn class="ml-2" color="blue lighten-4" small rounded @click="goChaifen(item)">
                            拆分
                        </v-btn>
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
            itemsTotal: 0,
            //每页数据量
            itemsPerPage: 10,
            //当前页号
            pageNo: 1,
            //每页展现的具体数据
            tableItems: [],
            selected: [],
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
            resetTable() {
                this.pageNo = 1;
                this.itemsPerPage = 10;
                this.queryByPage();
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
                zy_querybypage("dw", this.pageNo, this.itemsPerPage, {
                    dwqch: this.dwqch,fjdwxh:this._app_dwxh
                }).then(resp => {
                    this.tableItems = resp.rows;
                    this.itemsTotal = resp.total;
                }).catch((err) => {
                    this.$message.error(err);
                });
            },
            /**
             * 详情
             */
            goSqdwDetail(obj) {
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
            goMerge(obj) {
                console.log("goMerge", this.selected);
                if (!this.selected.length || this.selected.length < 2) {
                    this.$message.error('待合并单位不能少于2个,请确认!')
                    return false
                } else if (this.selected.length >= 5) {
                    this.$message.error("目前待合并单位最多为5个,请确认!");
                    return false
                } else {
                    for (let i = 0; i < this.selected.length - 1; i++) {
                        if (this.selected[i].fjdwxh != this.selected[i + 1].fjdwxh) {
                            this.$message.error('待合并单位必须处于同一单位下,请确认!')
                            return false
                        }
                    }
                    this.$store.commit('CTTYw/base/clearArray')
                    this.$store.commit('CTTYw/base/setArray', this.selected)
                    this.$router.push('/ctt/sqdw/merge')
                }

            },
        },
    }
</script>

<style>
</style>
