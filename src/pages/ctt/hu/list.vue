<template>
	<v-container>
		<v-row class="mb-12">
			<v-col cols="12 pb-0" class="d-flex">
				<v-text-field v-model="hxh" label="输入户序号,精确查询" class="mx-4" clearable="" outlined dense>
				</v-text-field>
				<v-btn class="mr-4 blue darken-3" dark @click="resetTable()">查询</v-btn>
				<v-btn class="mr-4 blue darken-3" dark @click="goMerge()">合并</v-btn>
			</v-col>
			<v-divider class="mx-3"></v-divider>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" show-select v-model="selected" :headers="headers"
				    :items="items" item-key="hxh" no-data-text="未查询到任何数据" :server-items-length="itemsTotal"
				    :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,25,30,-1]}" :page.sync="pageNo"
				    :items-per-page.sync="itemsPerPage" @update:items-per-page="changeItemPerPage" @update:page="changePageNum"
				    disable-sort>
					<template v-slot:item.actions="{ item }">
						<v-btn class="" color="blue lighten-4" small rounded @click="goDetail(item)">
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
		<v-btn color="blue darken-3" fab fixed dark right bottom to="/ctt/hu/add">
			新建
		</v-btn>
	</v-container>
</template>

<script>
	import {
		zy_query,
		zy_querybycjr
	} from '../../../apis/ctt-hu.js'
	export default {
		data: () => ({
			// merge: false,
			selected: [],
			//查询区域
			hxh: null,
			//data-table控制区
			//数据总条数
            itemsTotal: 0,
            //每页数据量
            itemsPerPage: 10,
            //当前页号
            pageNo: 1,
			headers: [
				{
					text: '户序号',
					value: 'hxh',
					align: 'center',
				},
				{
					text: '建筑物状态',
					value: 'qxfmc',
					align: 'center',
				},
				{
					text: '坐落',
					value: 'zl',
					align: 'center',
				},
				{
					text: '建筑结构',
					value: 'jzjg',
					align: 'center',
				},
				{
					text: '规划用途',
					value: 'ghyt',
					align: 'center',
				},
				{
					text: '建筑面积',
					value: 'jzmj',
					align: 'center',
				},
				{
					text: '操作',
					value: 'actions',
					align: 'center',
					sortable: false
				},
			],
			items: []
		}),
		created() {
			// this.queryByPage()
			zy_querybycjr("h", this.pageNo, this.itemsPerPage,{zxh:this.$route.query.zxh}).then(resp => {
				this.items = resp.rows;
				this.itemsTotal = resp.total
			}).catch((err) => {
				this.$message.error(err);
			});
		},
		computed: {
		},
		methods: {
			queryByPage() {
				zy_querybycjr("h", this.pageNo, this.itemsPerPage,{hxh: this.hxh}).then(resp => {
					this.items = resp.rows;
					this.itemsTotal = resp.total
				}).catch((err) => {
					this.$message.error(err);
				});
			},
			resetTable() {
				this.pageNo = 1;
                this.itemsPerPage = 10;
				this.queryByPage()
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
			goDetail: function(obj) {
				this.$store.commit('CTTYw/zy/clearTarget')
				this.$store.commit('CTTYw/zy/setTarget',obj)
				this.$router.push('/ctt/hu/detail')
			},
			/**
			 * 拆分
			 */
			goChaifen(item) {
				this.$store.commit('CTTYw/zy/clearTarget')
				this.$store.commit('CTTYw/zy/setTarget',item)
				this.$router.push('/ctt/hu/split')
			},
			/**
			 * 合并
			 */
			goMerge(){
				if(!this.selected.length || this.selected.length < 2 ){
				    this.$message.error('待合并户不能少于2个,请确认!')
					return false
				}else if(this.selected.length >= 5){
					this.$message.error("目前待合并户最多为5个,请确认!");
					return false
				}else {
					for (let i=0;i<this.selected.length-1;i++) {
						if(this.selected[i].zxh!=this.selected[i+1].zxh){
							this.$message.error('待合并户必须处于同一幢下,请确认!')
							return false
						}
					}
					this.$store.commit('CTTYw/zy/clearOrigins')
					this.$store.commit('CTTYw/zy/setOrigins',this.selected)
					this.$router.push('/ctt/hu/merge')
				}
			}
		}
	}
</script>

<style>
</style>
