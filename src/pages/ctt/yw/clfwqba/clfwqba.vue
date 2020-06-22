<template>
    <v-container>
        <v-row class="mb-12">
            <v-col cols="12 py-0">
                <!-- table 显示           -->
                <v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="dealtableItems" item-key="dwxh"
                    no-data-text="未查询到任何数据" :show-select="showSelect" :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,30,50,-1]}"
                    @update:items-per-page="changeItemPerPage" @update:page="changePageNum" :page.sync="pageNo"
                    :items-per-page.sync="itemsPerPage" disable-sort>
                    <template v-slot:item.actions="{ item }">
                        <v-btn v-if="item.zt == 0 && item.hdwzh != '首活动'" class="ml-1" color="red lighten-4" small
                            rounded @click="huitui(item)">
                            回退
                        </v-btn>
                        <v-btn v-if="item.zt == 0" class="" color="blue lighten-4" small rounded @click="tijiao(item)">
                            提交
                        </v-btn>
                        <v-btn class="ml-1" color="blue lighten-4" small rounded @click="detail(item)">
                            详细
                        </v-btn>
                    </template>
                    <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
                        {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
                    </template>
                </v-data-table>
            </v-col>
        </v-row>
        <v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
            <v-btn @click="resetFresh(0)">
                <span>进行中</span>
                <v-icon>mdi-clipboard-arrow-right</v-icon>
            </v-btn>

            <v-btn @click="resetFresh(1)">
                <span>已完成</span>
                <v-icon>mdi-clipboard-check</v-icon>
            </v-btn>
        </v-bottom-navigation>
    </v-container>
</template>

<script>
    import {
        yw_querylist,
    } from '../../../../apis/ctt-yw-clfwqba.js'

    export default {
        name: 'sqdw',
        data: () => ({
            //底部导航
            activeBtn: 0,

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
                    text: '业务编号',
                    value: 'ywbh',
                    align: 'center',
                    filterable: false
                },
                {
                    text: '业务状态',
                    value: "ztmc",
                    align: 'center',
                    filterable: false
                },
                {
                    text: '申请时间',
                    value: "cjsj",
                    align: 'center',
                    filterable: false
                },
                {
                    text: '办结时间',
                    value: "wcsj",
                    align: 'center',
                    filterable: false
                },
                {
                    text: '业务状态',
                    value: "ztmc",
                    align: 'center',
                    filterable: false
                },
                {
                    text: '步骤名称',
                    value: 'bzmc',
                    align: 'center',
                    filterable: false
                },
                {
                    text: '合同号',
                    value: 'htbh',
                    align: 'center',
                    filterable: false
                },
                {
                    text: '出受人',
                    value: 'yd_grqch',
                    align: 'center',
                    filterable: false
                },
                {
                    text: '买受人',
                    value: 'grqch',
                    align: 'center',
                    filterable: false
                },
                {
                    text: '坐落',
                    value: 'zl',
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
        computed: {
            dealtableItems() {
                let newItems = [];
                for (let item of this.tableItems) {

                    if (item.zt == 1) {
                        item.ztmc = "已完成";
                    } else {
                        item.ztmc = "进行中";
                    }
                    if (this.activeBtn == 0) { //进行中
                        if (item.zt == 0) {
                            newItems.push(item)
                        }
                    } else {
                        if (item.zt == 1) {
                            newItems.push(item)
                        }
                    }
                }
                //todo:进行中没有数据项的，是否跳转到已完成界面？
                return newItems;
            }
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
            resetFresh(zt) {
                this.activeBtn = zt ? zt : this.activeBtn;
                console.log("重置页数刷新", this.activeBtn)
                this.pageNo = 1
                this.itemsPerPage = 10;
                this.queryByPage()
            },
            // 分页查询
            queryByPage() {
                let postData = {
                    zt: this.activeBtn == 0 ? 0 : 1
                };
                yw_querylist("6110", this.pageNo, this.itemsPerPage, postData).then(resp => {
                    this.tableItems = resp.rows;
                    // this.itemsTotal = resp.total;
                    this.itemsTotal = 2;
                });
            },
            //提交
            tijiao(item) {
                this.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
                    this.$message.success(this.$CT.OPER_SUCCESS);
                    this.resetFresh();
                });
            },
            //回退
            huitui(item) {
                this.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
                    this.$message.success(this.$CT.OPER_SUCCESS);
                    this.resetFresh();
                });
            },
            // 详情
            detail(item) {
                // this.$router.push("/ctt/clfwqba/detail?ywbh=" + "2020061800015");
                this.$router.push("/ctt/clfwqba/detail?ywbh=" + item.ywbh);
            }
        }
    }
</script>

<style>
</style>
