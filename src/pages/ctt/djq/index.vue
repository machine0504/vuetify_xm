<template>
    <v-container class="px-4 pt-7" fluid>
        <!-- table 显示           -->

        <v-data-table
                class="elevation-2"
                v-model="selectedItems"
                :headers="listTable.headers"
                :items="listTable.tableItems"
                show-select
                item-key="xh"
                no-data-text="未查询到任何数据"
                :mobile-breakpoint="$vuetify.breakpoint.thresholds.sm"
                :server-items-length="listTable.itemsTotal"
                :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,25,30,-1]}"
                :page.sync="listTable.initPageNo"
                @update:items-per-page="changeItemPerPage"
                @update:page="changePageNum"
                disable-sort
        >
            <!--操作区-->
            <template v-slot:item.actions="{ item }">
                <v-icon
                        color="primary"
                        class="mx-1"
                        @click="tableEdit(item)"
                >
                    mdi-pencil
                </v-icon>
                <v-icon
                        color="primary"
                        class="mx-1"
                        @click="tableDelete(item)"
                >
                    mdi-delete
                </v-icon>
                <v-icon
                        color="primary"
                        class="mx-1"
                        @click="tableDetail(item)"
                >
                    mdi-eye
                </v-icon>
            </template>
            <!--地籍子区-->
            <template v-slot:item.djzqcount="{item}">
                <v-btn text color="primary" v-if="item.djzqcount" @click="goDjqzqList(item)">{{item.djzqcount }}
                </v-btn>
                <span v-else>0</span>
            </template>

            <!--    tableFooter        -->
            <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
                {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
            </template>

            <!--表头toolbar-->
            <template v-slot:top>
                <v-toolbar flat color="white">
                    <v-text-field
                            v-model="query"
                            label="地籍区名称查询"
                            class="mx-4"
                            hide-details
                            single-line
                            clearable
                            append-icon="mdi-magnify"
                            @keydown.enter="resetTable"
                    ></v-text-field>
                    <!--大屏显示按钮组-->
                    <div class="d-none d-md-flex">
                        <v-btn
                                color="primary"
                                class="ml-2"
                                @click="btnGroupClick(item.click)"
                                v-for="(item,index) in tableBtnGroup"
                                :key="'btn-' + index"
                                :disabled="item.disabled"
                        >
                            <v-icon>{{item.icon}}</v-icon>
                            {{item.text}}
                        </v-btn>

                    </div>
                    <!--小屏幕显示缩小为菜单-->
                    <div class="d-flex d-md-none">
                        <v-menu bottom left>
                            <template v-slot:activator="{ on, attrs }">
                                <v-btn
                                        class="ml-2"
                                        icon
                                        v-bind="attrs"
                                        v-on="on"
                                        color="primary"
                                >
                                    <v-icon>mdi-dots-vertical</v-icon>
                                </v-btn>
                            </template>

                            <v-list>
                                <v-list-item
                                        v-for="(item,index) in tableBtnGroup"
                                        :key="'mbtn-'+index"
                                        @click="btnGroupClick(item.click)"
                                >
                                    <v-list-item-title>
                                        <v-icon>{{item.icon}}</v-icon>
                                        {{item.text}}
                                    </v-list-item-title>
                                </v-list-item>
                            </v-list>
                        </v-menu>
                    </div>

                </v-toolbar>
                <v-divider></v-divider>
            </template>

            <template v-slot:expanded-item="{ headers, item }">
                <djq-form :disabled="!editable" :value="item"></djq-form>
            </template>
        </v-data-table>


        <!-- dialog 区域-->
        <v-dialog v-model="dialog">
            <v-card>
                <v-card-title>
                    <span class="headline">{{ dialogTitle }}</span>
                </v-card-title>
                <v-card-text>
                    <form ref="form" v-if="dialogOperate !== 'split' && dialogOperate !== 'merge'">
                        <djq-form :disabled="!editable" v-model="dialogEditItem"></djq-form>
                    </form>
                    <v-data-table
                            v-else
                            class="elevation-1"
                            hide-default-footer
                            disable-sort
                            :headers="splitAndMergeTableHeaders"
                            :mobile-breakpoint="$vuetify.breakpoint.thresholds.sm"
                            :items="splitAndMergeTableItems"
                    >
                        <!--加粗首列-->
                        <template v-slot:header.prop="{item}">
                            <span style="font-weight: bold">{{item.prop}}</span>
                        </template>
                        <template v-slot:item.prop="{item}">
                            <span style="font-weight: bold">{{item.prop}}</span>
                        </template>

                        <!--动态的编辑插槽-->
                        <template v-slot:[itemName]="{item}" v-for=" ({itemName,itemIndex}) in splitAndMergeTableItemSotNames">
                            <v-text-field
                                    v-if="item.label.type === 'input'"
                                    :key="'item-'+itemName"
                                    v-model="dialogTargetItems[itemIndex][item.label.value]"
                                    single-line
                                    hide-details
                            />
                            <v-select
                                    v-else
                                    :key="'item-'+itemName"
                                    v-model="dialogTargetItems[itemIndex][item.label.value]"/>
                        </template>

                        <!--动态的header添加减少按钮-->
                        <template v-slot:[headerName]="{header}" v-for=" ({headerName,isLast,headerIndex}) in splitAndMergeTableHeaderSotNames">
                            {{header.text}}
                            <v-icon
                                    color="red"
                                    :key="'minus-'+headerName"
                                    @click="splitDeleteTarget(headerIndex)">
                                mdi-minus-circle
                            </v-icon>
                            <v-icon
                                    color="primary"
                                    v-if="isLast"
                                    :key="'plus-'+headerName"
                                    @click="splitAddTarget">
                                mdi-plus-circle
                            </v-icon>
                        </template>
                    </v-data-table>
                </v-card-text>

                <v-card-actions v-if="dialogOperate !== 'detail'">
                    <v-spacer></v-spacer>
                    <v-btn color="primary" @click="dialogCancel">取消</v-btn>
                    <v-btn color="primary" @click="dialogSave">保存</v-btn>
                </v-card-actions>
            </v-card>
            <!--拆分/合并table区域-->


        </v-dialog>


    </v-container>
</template>

<script>
    import {queryDjqList} from '@/apis/ctt-djq'
    import DjqForm from '@/pages/ctt/djq/DjqForm'

    export default {
        name: 'djq',
        components: {
            DjqForm
        },
        data: () => ({
            target: {},
            //dialog区域
            editable: true,
            dialog: false,
            dialogTitle: '',
            dialogEditItem: null,
            dialogOperate: '',
            dialogOriginItems: null,
            dialogTargetItems: null,
            //查询区域
            query: "",
            // table 按钮组
            tableBtnGroup: [
                {
                    text: '刷新',
                    icon: 'mdi-refresh',
                    click: 'resetTable',
                    disabled: false
                },
                {
                    text: '添加',
                    icon: 'mdi-plus',
                    click: 'tableAdd',
                    disabled: false
                },
                {
                    text: '合并',
                    icon: 'mdi-call-merge',
                    click: 'tableMerge',
                    disabled: true
                },
                {
                    text: '拆分',
                    icon: 'mdi-call-split',
                    click: 'tableSplit',
                    disabled: true
                }
            ],
            //数据展示table
            //table选中的数据
            selectedItems: [],
            listTable: {
                show: true,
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
                headers: [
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
                        value: 'djqdm',
                        align: 'center',
                        width: 150,
                    },
                    {
                        text: '地籍区面积',
                        value: 'djqmj',
                        align: 'center',
                        width: 100,
                    },
                    {
                        text: '子区数量',
                        value: 'djzqcount',
                        align: 'center',
                        width: 80,
                    },
                    {
                        text: '操作',
                        value: 'actions',
                        align: 'center',
                        sortable: false,
                        width: 150,
                    },
                ],
            },
            //合并拆分table
            splitAndMergeTable: {
                defaultWidth: 250,
                headers: [
                    {
                        text: '属性',
                        value: 'prop',
                        align: 'center',
                        width: 100,
                    }
                ],
                labels: [
                    {text: '行政区划', value: 'xzqhxh', type: 'select'},
                    {text: '地籍区名称', value: 'djqmc', type: 'input'},
                    {text: '地籍区登记单元代码', value: 'djqdjdydm', type: 'input'},
                    {text: '街道办/乡镇', value: 'jdb', type: 'input'},
                    {text: '地籍区代码', value: 'djqdm', type: 'input'},
                    {text: '地籍区面积', value: 'djqmj', type: 'input'},
                    {text: '地籍区界限(要素)代码', value: 'djqjxdm', type: 'input'},
                    {text: '地籍区界限类型', value: 'djqjxlx', type: 'input'},
                    {text: '地籍区界限性质', value: 'djqjxxz', type: 'input'},
                    {text: '地籍区文件名称', value: 'djqwjmc', type: 'input'},
                    {text: '地籍区元素序号', value: 'djqtyxh', type: 'input'},
                    {text: '地籍区元编码', value: 'djqtybm', type: 'input'}]
            },
        }),
        created() {
            this.queryByPage()
        },
        watch: {
            selectedItems(val) {
                for (let item of this.tableBtnGroup) {
                    if (item.text === '合并') {
                        if (val && val.length >= 2) {
                            item.disabled = false
                        } else {
                            item.disabled = true
                        }
                    } else if (item.text === '拆分') {
                        if (val && val.length === 1) {
                            item.disabled = false
                        } else {
                            item.disabled = true
                        }
                    }
                }
            }
        },
        methods: {
            resetTable() {
                if (this.listTable.pageNo === 1) {
                    this.queryByPage()
                } else {
                    this.listTable.initPageNo = 1
                }
            },
            changeItemPerPage(val) {
                this.listTable.itemsPerPage = val === -1 ? this.listTable.itemsTotal : val;
                this.listTable.pageNo = 1
                this.queryByPage()
            },
            changePageNum(val) {
                this.listTable.pageNo = val
                this.queryByPage()

            },
            queryByPage() {
                queryDjqList("dw", this.listTable.pageNo, this.listTable.itemsPerPage, {dwqch: this.query}).then(resp => {
                    this.listTable.tableItems = resp.rows;
                    this.listTable.itemsTotal = resp.total;
                }).catch((err) => {
                    this.$message.error(err);
                });
            },
            btnGroupClick(val) {
                return this[val]()
            },
            /**
             * 删除
             */
            tableDelete(item) {
                this.$confirm(`确认删除【${item.djqmc}】?`, [{
                    text: "取消",
                    onPress: () => {
                        console.log("取消");
                    }
                },
                    {
                        text: "确认",
                        onPress: () => {
                            console.log(item.djqmc)
                            //调用注销接口
                        }
                    }
                ]);
            },
            /**
             * 查看详情
             */
            tableDetail(item) {
                this.dialogEditItem = item
                this.dialogTitle = '地籍区详情'
                this.dialogOperate = 'detail'
                this.editable = false
                this.dialog = true

            },
            /**
             * 修改
             */
            tableEdit(item) {
                this.dialogEditItem = {...item}
                this.dialogTitle = '编辑地籍区'
                this.dialogOperate = 'edit'
                this.editable = true
                this.dialog = true
            },
            /**
             * 创建
             */
            tableAdd() {
                this.dialogEditItem = {}
                this.dialogTitle = '创建地籍区'
                this.dialogOperate = 'add'
                this.editable = true
                this.dialog = true
            },
            tableMerge() {
                this.dialogOriginItems = [...this.selectedItems]
                this.dialogTargetItems = [{}]
                this.dialogTitle = '地籍区合并'
                this.dialogOperate = 'merge'
                this.dialog = true

            },
            tableSplit() {
                this.dialogOriginItems = [...this.selectedItems]
                this.dialogTargetItems = [{}, {}]
                this.dialogTitle = '地籍区拆分'
                this.dialogOperate = 'split'
                this.dialog = true
            },


            /**
             * 查看子区
             */
            goDjqzqList(item) {
                this.$store.commit('CTTYw/djq/setDjq', item)
                this.$router.push("/ctt/djq/zq-list?djqmc=" + item.djqmc);
            },
            dialogCancel() {
                this.dialog = false
            },
            dialogSave() {
                this.dialog = false
                // this.$refs.form.validate()
                // if (this.valid) {
                //     this.$confirm("确认变更?", [{
                //         text: "取消",
                //         onPress: () => {
                //             console.log("取消");
                //         }
                //     },
                //         {
                //             text: "确认",
                //             onPress: () => {
                //                 console.log(this.dw)
                //                 //调用注销接口
                //
                //
                //                 this.dialog = false
                //
                //             }
                //         }
                //     ]);
                // }

            },
            splitAddTarget() {
                this.dialogTargetItems.push({})
            },
            splitDeleteTarget(index) {
                this.dialogTargetItems.splice(index, 1)
            }
        },
        computed: {
            splitAndMergeTableHeaders() {
                let headers = [...this.splitAndMergeTable.headers]
                let defaultWidth = this.splitAndMergeTable.defaultWidth
                if (this.dialogOperate === 'split') {
                    headers.push({
                        text: '拆分前',
                        value: '0',
                        align: 'center',
                        width: defaultWidth
                    })
                    for (let i = 1; i <= this.dialogTargetItems.length; i++) {
                        headers.push({
                            text: '拆分后' + i,
                            value: i + '',
                            align: 'center',
                            width: defaultWidth
                        });
                    }
                } else {
                    headers.push({
                        text: '合并后',
                        value: '0',
                        align: 'center',
                        width: defaultWidth
                    })
                    for (let i = 1; i <= this.dialogOriginItems.length; i++) {
                        headers.push({
                            text: '合并前' + i,
                            value: i + '',
                            align: 'center',
                            width: defaultWidth
                        });
                    }
                }


                console.log('headers', headers)
                return headers

            },
            splitAndMergeTableItems() {
                let origins = this.dialogOperate === 'split' ? [...this.dialogOriginItems, ...this.dialogTargetItems] : [...this.dialogTargetItems, ...this.dialogOriginItems]
                let itemList = []
                this.splitAndMergeTable.labels.forEach((oneLabel) => {
                    let oneItem = {
                        label: oneLabel,
                        prop: oneLabel.text
                    }
                    origins.forEach((oneOrigin, index) => {
                        oneItem[index] = oneOrigin[oneLabel.value]
                    })
                    itemList.push(oneItem)
                })
                console.log('items', itemList)
                return itemList
            },
            splitAndMergeTableItemSotNames() {
                if (this.dialogOperate === 'merge') {
                    return [{
                        itemName: 'item.0',
                        itemIndex: 0
                    }]
                } else {
                    let res = []
                    for (let i = 1; i <= this.dialogTargetItems.length; i++) {
                        res.push({
                            itemName: 'item.' + i,
                            itemIndex: i - 1
                        })
                    }
                    return res
                }
            },
            splitAndMergeTableHeaderSotNames() {
                let res = []
                if (this.dialogOperate === 'split') {
                    let isLast = false
                    for (let i = 1; i <= this.dialogTargetItems.length; i++) {
                        if (i === this.dialogTargetItems.length) {
                            isLast = true
                        }
                        res.push({
                            headerName: 'header.' + i,
                            headerIndex: i - 1,
                            isLast
                        })
                    }
                }
                return res
            }
        },
    }
</script>

<style scoped>
</style>
