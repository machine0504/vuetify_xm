<template>
    <v-container>
        <v-row class="mb-12">
            <v-col cols="12 py-0">
                <!-- table 显示           -->
                <v-data-table v-model="selectedItems" :headers="headers" :items="tableItems" hide-default-footer
                    disable-pagination item-key="dwxh" no-data-text="未查询到任何数据" multi-sort :show-select="showSelect">
                    <template v-slot:item.actions="{ item }">
                        <v-btn class="" color="blue lighten-4" small rounded @click="goSqdwDetail(item)">
                            提交/回退/办结
                        </v-btn>
                    </template>
                </v-data-table>
                <!-- 分页区 -->
                <v-pagination class="mt-3" v-model="pageNo" :length="pageCount" @input="queryByPage"></v-pagination>
            </v-col>
        </v-row>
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
            pageNo: 1,
            pageCount: 0,
            tableItems: [],
            showSelect: false,
            selectedItems: [],
            headers: [{
                    text: '业务编号',
                    value: 'dwxh',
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
            queryByPage() {
                yw_querylist("dw", this.pageNo, null, {
                    dwqch: this.dwqch
                }).then(resp => {
                    this.tableItems = resp.rows;
                    this.pageCount = resp.pageTotal;
                }).catch((err) => {
                    this.$message.error(err);
                });
            },
        }
    }
</script>

<style>
</style>
