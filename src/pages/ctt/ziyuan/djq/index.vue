<template>
    <server-page-data-table :query-by-page="queryByPage"
                            :reset.sync="resetTable"
                            :headers="headers"
    >
        <template v-slot:item.actions="{ item }">
            <v-btn
                    outlined
                    small
                    color="primary"
                    class="mx-1"
                    @click="click(item)">
                <v-icon small
                        class="mr-1"> mdi-pencil
                </v-icon>
                编辑
            </v-btn>
            <v-btn
                    outlined
                    small
                    color="primary"
                    class="mx-1"
                    @click="click(item)">
                <v-icon small
                        class="mr-1"> mdi-delete
                </v-icon>
                删除
            </v-btn>
            <v-btn
                    outlined
                    small
                    color="primary"
                    class="mx-1"
                    @click="click(item)">
                <v-icon small
                        class="mr-1"> mdi-more
                </v-icon>
                详细
            </v-btn>
        </template>

    </server-page-data-table>
</template>

<script>
    import ServerPageDataTable from '@/components/ServerPageDataTable/index'
    import {queryDjqList} from '@/apis/ctt-djq'

    export default {
        name: "djq",
        components: {ServerPageDataTable},
        data() {
            return {
                //触发重置 this.resetTable = true
                resetTable: false,
                headers: [
                    {
                        text: '地籍区名称',
                        value: 'djqmc',
                        align: 'center',
                        width: 150,
                    },
                    {
                        text: '行政区划',
                        value: 'xzqhxh',
                        align: 'center',
                        width: 150,
                    },
                    {
                        text: '登记单元代码',
                        value: 'djqdjdydm',
                        align: 'center',
                        width: 200,
                    },
                    {
                        text: '街道办/乡镇',
                        value: 'jdb',
                        align: 'center',
                        width: 250,
                    },
                    {
                        text: '地籍区代码',
                        value: 'jdxzdm',
                        align: 'center',
                        width: 150,
                    },
                    {
                        text: '地籍区面积',
                        value: 'jdxzmj',
                        align: 'center',
                        width: 100,
                    },
                    {
                        text: '子区信息',
                        value: 'djzqcount',
                        align: 'center',
                        width: 80,
                    },
                    {
                        text: '操作',
                        value: 'actions',
                        align: 'center',
                        sortable: false,
                        width: 280,
                    },
                ]
            }
        },
        methods: {
            //需要封装查询方法，返回结果未 Promise (里面封装查询结果)
            queryByPage(pageNo, perPageNum,) {
                console.log('queryPage', pageNo, perPageNum)
                return new Promise((resolve, reject) => {
                        let data = {}
                        if (this.query) {
                            data = {
                                djqmc: ''
                            }
                        }
                        ////发送http请求
                        // queryDjqList(pageNo, perPageNum, data).then(resp => {
                        //     console.log('queryDjqResult', resp)
                        //     //两个参数 onePageItems,itemsTotalNum
                        //     resolve({onePageItems:resp.rows, itemsTotalNum:resp.total})
                        // }).catch(err => {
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

            click(item) {
                console.log(item)
            }
            ,
        }
    }
</script>

<style scoped>

</style>
