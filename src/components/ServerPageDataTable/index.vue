<template>

    <v-data-table
            class="elevation-2"
            v-model="selectedItems"
            :headers="showHeaders"
            :items="tableItems"
            :server-items-length="itemsTotal"
            :item-key="itemsKey"
            :page.sync="initPageNo"
            :show-select="showSelect && !!itemsKey"
            no-data-text="未查询到任何数据"
            :mobile-breakpoint="mobileBreakpoint || this.$vuetify.breakpoint.thresholds.sm"
            :footer-props="footerProps"
            disable-sort
            @update:items-per-page="changeItemPerPage"
            @update:page="changePageNum">
        <slot name="item.<name>"></slot>
        <template #[name]="slotProps"
                  v-for="(name) in itemNames">
            <slot :name="name"
                  v-bind="{...slotProps}">{{slotProps.value}}
            </slot>
        </template>
        <!--    tableFooter        -->
        <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
            {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
        </template>

        <!-- 未获取到或匹配到数据 start -->
        <template v-slot:no-data>
            <bit-empty tip="未获取到数据">
                <template v-slot:btn>
                    <v-btn depressed small color="primary" @click="queryPageData">
                        <v-icon size="18">mdi-refresh</v-icon>
                        <span style="line-height: 20px;">刷新</span>
                    </v-btn>
                </template>
            </bit-empty>
        </template>
        <template v-slot:no-results>
            <bit-empty tip="未匹配到数据"></bit-empty>
        </template>
        <!-- 未获取到或匹配到数据 end -->
    </v-data-table>
</template>

<script>
    export default {
        name: "ServerPageDataTable",
        props: {
            itemName: {
                type: String
            },
            showSelect: {
                type: Boolean,
                default: true,
            },
            mobileBreakpoint: {
                type: Number,
            },
            queryByPage: {
                type: Function,
                required: true,
            },
            reset: {
                type: Boolean,
                default: false,
            },
            headers: {
                type: Array,
                required: true
            },
            value:{
                type:Array,
                default(){
                    return []
                }
            },
        },
        computed: {
            itemsKey() {
                let key = undefined
                if(this.headers && this.headers instanceof Array){
                    for(let header of this.headers){
                        if(header && header.key){
                            console.log('keyValue',header.value)
                            key = header.value
                        }
                    }
                    if(!key && this.headers[0] && this.headers[0].value){
                        key =  this.headers[0].value
                    }
                }
                return key
            },
            showHeaders(){
                let res = []
                if(this.headers && this.headers instanceof Array){
                    for(let header of this.headers){
                        if(header && !header.hide){
                            res.push(header)
                        }
                    }
                }
                return res
            },
            itemNames() {
                let res = []
                for (let oneHeader of this.headers) {
                    res.push(`item.${oneHeader.value}`)
                }
                return res
            },
            selectedItems:{
                get(){
                    return this.value
                },
                set(val){
                    this.$emit('input',val)
                }
            }
        },
        watch: {
            reset(val) {
                if (val) {
                    this.$emit('update:reset', false)
                    this.resetTable()
                }
            }
        },
        data() {
            return {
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
                footerProps: {itemsPerPageText: '每页数量', itemsPerPageOptions: [10, 15, 20, 25, 30, -1]}
            }
        },
        methods: {
            /*table 分页查询管理*/
            resetTable() {
                this.selectedItems = []
                if (this.pageNo === 1) {
                    this.queryPageData()
                } else {
                    this.initPageNo = 1
                }
            },
            changeItemPerPage(val) {
                this.itemsPerPage = val === -1 ? this.itemsTotal : val;
                this.pageNo = 1
                this.queryPageData()
            },
            changePageNum(val) {
                this.pageNo = val
                this.queryPageData()

            },
            queryPageData() {
                this.selectedItems = []
                this.queryByPage(this.pageNo, this.itemsPerPage).then(({onePageItems, itemsTotalNum}) => {
                    // console.log('queryResult', onePageItems, itemsTotalNum)
                    this.tableItems = onePageItems;
                    this.itemsTotal = itemsTotalNum;
                })
            }
        },
        created() {
            this.queryPageData()
        }
    }
</script>

<style scoped>

</style>
