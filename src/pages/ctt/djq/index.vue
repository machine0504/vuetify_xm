<template>
    <v-container class="px-4 pt-7"
                 fluid>
        <!-- table 显示           -->

        <v-data-table
                class="elevation-2"
                v-model="selectedItems"
                :headers="listTable.headers"
                :items="listTable.tableItems"
                show-select
                item-key="djqxh"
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
                <v-btn
                        outlined
                        small
                        color="primary"
                        class="mx-1"
                        @click="tableEdit(item)">
                    <v-icon small class="mr-1"> mdi-pencil</v-icon>
                    编辑
                </v-btn>
                <v-btn
                        outlined
                        small
                        color="primary"
                        class="mx-1"
                        @click="tableEdit(item)">
                    <v-icon small class="mr-1"> mdi-delete</v-icon>
                    删除
                </v-btn>
                <v-btn
                        outlined
                        small
                        color="primary"
                        class="mx-1"
                        @click="tableDetail(item)">
                    <v-icon small class="mr-1"> mdi-more</v-icon>
                    详细
                </v-btn>
<!--                <v-icon-->
<!--                        color="primary"-->
<!--                        class="mx-1"-->
<!--                        @click="tableEdit(item)"-->
<!--                >-->
<!--                    mdi-pencil-->
<!--                </v-icon>-->
<!--                <v-icon-->
<!--                        color="primary"-->
<!--                        class="mx-1"-->
<!--                        @click="tableDelete(item)"-->
<!--                >-->
<!--                    mdi-delete-->
<!--                </v-icon>-->
<!--                <v-icon-->
<!--                        color="primary"-->
<!--                        class="mx-1"-->
<!--                        @click="tableDetail(item)"-->
<!--                >-->
<!--                    mdi-eye-->
<!--                </v-icon>-->
            </template>


            <!--地籍子区-->
            <template v-slot:item.djzqcount="{item}">
                <v-btn outlined
                       small
                       color="primary"
                       @click="goDjqzqList(item)">
                    <v-icon small class="mr-1">mdi-eye</v-icon>
                    查看
                </v-btn>
            </template>

            <!--行政区划转换-->
            <template v-slot:item.xzqhxh="{item}">
                {{getXzqhNameByXzqhxh(item.xzqhxh)}}
            </template>

            <!--    tableFooter        -->
            <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
                {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
            </template>

            <!--表头toolbar-->
            <template v-slot:top>
                <v-toolbar flat
                           color="white">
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
                        <v-menu bottom
                                left>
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

        </v-data-table>


        <!-- dialog 区域-->
        <v-dialog v-model="dialog">
            <v-card>
                <v-card-title>
                    <span class="headline">{{ dialogTitle }}</span>
                    <div
                            v-if="dialogOperate === 'split'"
                            class="d-flex d-md-none">
                        <v-chip

                                v-for="(item,index) in dialogTargetItems"
                                :key="'chip-'+ index"
                                class="mx-1"
                                color="primary"
                                text-color="white"
                                close
                                @click:close="splitDeleteTarget(index)"
                        >
                            {{'拆分后'+ (index + 1)}}
                        </v-chip>
                        <v-chip
                                color="primary"
                                text-color="white"
                                @click="splitAddTarget"
                        >
                            <v-icon>mdi-plus</v-icon>
                        </v-chip>
                    </div>
                </v-card-title>
                <v-card-text>
                    <v-form ref="form"
                            v-model="formValid"
                    >
                        <v-container v-if="dialogOperate !== 'split' && dialogOperate !== 'merge'">
                            <v-row>
                                <v-col
                                        v-for="(label,index) in splitAndMergeTable.labels"
                                        :key="'form-'+ index"
                                        class="py-0"
                                        cols="12"
                                        sm="6">

                                    <bit-input
                                            v-if="label.type === 'input'"
                                            v-model="dialogEditItem[label.value]"
                                            :disabled="label.disabled || !editable"
                                            :hint="label.hint"
                                            :label="label.text"
                                            clearable
                                            :type="label.number ? 'number': 'text'"
                                            :counter="label.counter"
                                            :maxlength="label.maxlength"
                                            :rules="label.rules"
                                    />
                                    <v-autocomplete
                                            v-if="label.type === 'select'"
                                            v-model="dialogEditItem[label.value]"
                                            :items="getTableSelectItems(label.items)"
                                            :disabled="label.disabled || !editable"
                                            :hint="label.hint"
                                            :label="label.text"
                                            clearable
                                            :rules="label.rules"
                                    />
                                    <bit-file-input
                                            v-if="label.type === 'file'"
                                            v-model="dialogEditItem[label.value]"
                                            :disabled="label.disabled || !editable"
                                            :hint="label.hint"
                                            :label="label.text"
                                            clearable
                                            show-size
                                            :rules="label.rules"
                                    />
                                </v-col>
                            </v-row>
                        </v-container>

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
                            <template v-slot:header.prop="{header}">
                                <span style="font-weight: bold;font-size: 1.3em;color:black;">
                                    {{header.text}}
                                </span>
                            </template>
                            <template v-slot:item.prop="{item}">
                                <span style="font-weight: bold">{{item.prop}}</span>
                            </template>

                            <!--动态的编辑插槽-->
                            <template v-slot:[itemName]="{item}"
                                      v-for=" ({itemName,itemIndex}) in splitAndMergeTableItemSotNames">
                                <v-text-field
                                        v-if="item.label.type === 'input'"
                                        :key="'item-'+itemName"
                                        v-model="dialogTargetItems[itemIndex][item.label.value]"
                                        :disabled="item.label.disabled"
                                        :hint="item.label.hint"
                                        clearable
                                        dense
                                        solo
                                        :type="item.label.number ? 'number': 'text'"
                                        :counter="item.label.counter"
                                        :maxlength="item.label.maxlength"
                                        :rules="item.label.rules"
                                        class="mt-5"
                                />
                                <v-autocomplete
                                        v-if="item.label.type === 'select'"
                                        :key="'item-'+itemName"
                                        v-model="dialogTargetItems[itemIndex][item.label.value]"
                                        :items="getTableSelectItems(item.label.items)"
                                        :disabled="item.label.disabled"
                                        :hint="item.label.hint"
                                        dense
                                        solo
                                        clearable
                                        :rules="item.label.rules"
                                        class="mt-5"
                                />
                                <v-file-input
                                        v-if="item.label.type === 'file'"
                                        :key="'item-'+itemName"
                                        v-model="dialogTargetItems[itemIndex][item.label.value]"
                                        :disabled="item.label.disabled"
                                        :hint="item.label.hint"
                                        clearable
                                        dense
                                        solo
                                        prepend-icon=""
                                        :rules="item.label.rules"
                                        class="mt-5"
                                />
                            </template>

                            <!--动态的header添加减少按钮-->
                            <template v-slot:[headerName]="{header}"
                                      v-for=" ({headerName,isLast,headerIndex}) in splitAndMergeTableHeaderSotNames">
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
                    </v-form>
                </v-card-text>

                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="primary"
                           @click="dialogCancel">取消
                    </v-btn>
                    <v-btn color="primary"
                           @click="dialogSave">{{dialogOKButton}}
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-container>
</template>

<script>
    import {
        queryDjqList,
        queryXzqhList,
        changeDjq,
        saveDjq,
        deleteDjq,
        splitDjq,
        mergeDjq,
        queryDjzqAllList
    } from '@/apis/ctt-djq'
    import validateRules from '@/common/validate-rules'

    export default {
        name: 'djq',
        components: {},
        data: () => ({
            xzqhItems: [],
            //dialog区域
            formValid: true,
            editable: true,
            dialog: false,
            dialogTitle: '',
            dialogOKButton: '保存',
            dialogEditItem: {},
            dialogOperate: '',
            dialogOriginItems: [{}],
            dialogTargetItems: [{}],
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
                    {
                        text: '行政区划',
                        value: 'xzqhxh',
                        type: 'select',
                        items: 'xzqhItems',
                        noDataText: '未匹配到信息,请切换关键字',
                        rules: validateRules.NOEmpty,
                        disabled: false,
                        hint: '必填',
                    },
                    {
                        text: '登记单元代码',
                        value: 'djqdjdydm',
                        type: 'input',
                        hint: '必填',
                        rules: validateRules.minLength(7),
                        maxlength: 9,
                        counter: 9,

                    },
                    {
                        text: '名称',
                        value: 'djqmc',
                        type: 'input',
                        hint: '必填',
                        rules: validateRules.NOEmpty,
                        counter: true,
                    },
                    {
                        text: '代码',
                        value: 'jdxzdm',
                        type: 'input',
                        hint: '必填',
                        rules: validateRules.NOEmpty,
                        counter: true,
                    },
                    {
                        text: '街道办/乡镇',
                        value: 'jdb',
                        type: 'input',
                        hint: '必填',
                        rules: validateRules.NOEmpty,
                        counter: true,
                    },
                    {
                        text: '面积',
                        value: 'jdxzmj',
                        type: 'input',
                        hint: '必填',
                        rules: validateRules.NOEmpty,
                        counter: true,
                        number: true,
                    },
                    {
                        text: '图元序号',
                        value: 'jdxztyxh',
                        type: 'input',
                        rules: validateRules.NOEmpty,
                        hint: '必填',
                        counter: true,
                        number: true,
                    },
                    {
                        text: '图元编码',
                        value: 'jdxztybm',
                        type: 'input',
                        rules: validateRules.NOEmpty,
                        hint: '必填',
                        counter: true,
                        number: true,
                    },
                    // {
                    //     text: '矢量图',
                    //     value: 'jdxzslt',
                    //     type: 'file',
                    //     rules: validateRules.NOEmpty,
                    //     counter:true,
                    // },
                    // {
                    //     text: '影像图',
                    //     value: 'jdxzyxt',
                    //     type: 'file',
                    //     rules: validateRules.NOEmpty,
                    //     counter:true,
                    // },

                    {
                        text: '界限(要素)代码',
                        value: 'jdxzjxdm',
                        type: 'input',
                    },
                    {
                        text: '界限类型',
                        value: 'jdxzjxlx',
                        type: 'input'
                    },
                    {
                        text: '界限性质',
                        value: 'jdxzjxxz',
                        type: 'input'
                    },
                    {
                        text: '文件名称',
                        value: 'jdxzwjmc',
                        type: 'input'
                    },
                ]
            },
        }),
        created() {
            this.queryByPage()
            queryXzqhList().then(resp => {
                let result = []
                for (let item of resp) {
                    result.push({
                        value: item.xzqhxh,
                        text: `${item.sh1mc}-${item.sh2mc}-${item.qxmc}`
                    })
                }
                this.xzqhItems = result
            })
        },
        methods: {
            /*table 分页查询管理*/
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
                let data = {}
                if (this.query) {
                    data = {
                        djqmc: this.query
                    }
                }
                queryDjqList(this.listTable.pageNo, this.listTable.itemsPerPage, data).then(resp => {
                    console.log('queryDjqResult', resp)
                    this.listTable.tableItems = resp.rows;
                    this.listTable.itemsTotal = resp.total;
                })
            },
            //根据按钮配置触发事件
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
                            deleteDjq({djqxh: item.djqxh}).then(resp => {
                                console.log(resp)
                                this.resetTable()
                                this.$message.success('注销成功')
                            })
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
                this.dialogOKButton = '确定'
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
                this.dialogOKButton = '提交'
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
                this.dialogOKButton = '创建'
                this.editable = true
                this.dialog = true
            },
            /**
             * 合并
             */
            tableMerge() {
                this.dialogOriginItems = [...this.selectedItems]
                //合并规则，循环去所有字段，取第一个有值的位最后结果
                let merge = {}
                for(let oneItem of this.selectedItems){
                    for(let propName in oneItem){
                        if(!merge[propName] && oneItem[propName] ){
                            merge[propName]  = oneItem[propName]
                        }
                    }
                }
                merge.djqxh = undefined
                this.dialogTargetItems = [merge]
                this.dialogTitle = '地籍区合并'
                this.dialogOKButton = '合并'
                this.dialogOperate = 'merge'
                this.dialog = true

            },
            /**
             * 拆分
             */
            tableSplit() {
                if (this.selectedItems.length && this.selectedItems.length === 1) {
                    this.dialogOriginItems = [...this.selectedItems]
                    let newItem = {...this.selectedItems[0]}
                    newItem.djqxh = undefined
                    this.dialogTargetItems = [{...newItem}, {...newItem}]
                    this.dialogTitle = '地籍区拆分'
                    this.dialogOKButton = '拆分'
                    this.dialogOperate = 'split'
                    this.dialog = true
                } else {
                    this.$message.error('只能选择一个进行拆分')
                }

            },
            /**
             * 查看子区
             */
            goDjqzqList(item) {
                // this.$store.commit('CTTYw/djq/setDjq', item)
                this.$router.push(`/ctt/djq/zq-list?djqmc=${item.djqmc}&&djqxh=${item.djqxh}`);
            },
            /**
             * 弹窗取消
             */
            dialogCancel() {
                this.dialog = false
            },
            /**
             * 弹窗确定
             */
            dialogSave() {
                if (this.dialogOperate === 'edit' || this.dialogOperate === 'add') {
                    this.$refs.form.validate()
                    if (this.formValid) {
                        if (this.dialogOperate === 'add') {
                            saveDjq(this.dialogEditItem).then(resp => {
                                // console.log(resp)
                                this.dialog = false
                                this.resetTable()
                                this.$message.success('添加成功')

                            })
                        } else {
                            changeDjq(this.dialogEditItem).then(resp => {
                                // console.log(resp)
                                this.dialog = false
                                this.resetTable()
                                this.$message.success('变更成功')
                            })
                        }
                    } else {
                        this.$message.warning('请填写必填数据')
                    }
                } else {
                    this.$refs.form.validate()
                    if (this.formValid) {
                        let reqData = []
                        for (let oneOriginItems of this.dialogOriginItems) {
                            reqData.push({
                                djqxh: oneOriginItems.djqxh
                            })
                        }
                        if (this.dialogOperate === 'split') {
                            splitDjq(reqData, this.dialogTargetItems).then(resp => {
                                // console.log(resp)
                                this.dialog = false
                                this.resetTable()
                                this.$message.success('拆分成功')
                            })
                        } else {
                            mergeDjq(reqData, this.dialogTargetItems).then(resp => {
                                // console.log(resp)
                                this.dialog = false
                                this.resetTable()
                                this.$message.success('合并成功')
                            })
                        }
                    } else {
                        this.$message.warning('请填写必填数据')
                    }
                }
            },

            /**
             * 添加拆分结果数量
             */
            splitAddTarget() {
                if (this.selectedItems.length && this.selectedItems.length === 1) {
                    let newItem = {...this.selectedItems[0]}
                    newItem.djqxh = undefined
                    this.dialogTargetItems.push(newItem)
                } else {
                    this.$message.error('只能选择一个进行拆分')
                }
            },
            /**
             * 删除拆分结果数量
             */
            splitDeleteTarget(index) {
                this.dialogTargetItems.splice(index, 1)
            },
            getTableSelectItems(val) {
                return this[val]
            },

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
                        if (oneLabel.value === 'xzqhxh'
                            && ((index === 0 && this.dialogOperate === 'split') || (index > 0 && this.dialogOperate === 'merge'))) { //行政区划转化处理有序号显示行政区划名称
                            oneItem[index] = this.getXzqhNameByXzqhxh(oneOrigin[oneLabel.value])
                        } else {
                            oneItem[index] = oneOrigin[oneLabel.value]
                        }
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
            },
            getXzqhNameByXzqhxh() {
                return (xh) => {
                    for (let item of this.xzqhItems) {
                        if (xh == item.value) {
                            return item.text
                        }
                    }
                    return xh
                }
            }
        },
    }
</script>

<style scoped>
</style>
