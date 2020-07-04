<template>
	<v-container fluid>
		<!-- 可变更的户资源列表 -->
		<v-row class="mb-12" v-show="activeBtn == 0">
			<v-col cols="12 pb-0" class="d-flex">
				<bit-input v-model="hxh" label="户序号" class="mx-4" clearable></bit-input>
				<v-btn class="mr-4 blue darken-3" dark @click="resetTable()">查询</v-btn>
				<!-- <v-btn v-show="showSelect" class="mr-4 blue darken-3" dark @click="goMerge()">合并</v-btn> -->
			</v-col>
			<v-divider class="mx-3"></v-divider>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" :show-select="showSelect" v-model="selectedItems" :headers="headers" :items="zyTableItems" item-key="hxh" 
					no-data-text="未查询到任何数据" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,25,30,-1]}"
					:server-items-length="itemsTotal" :page.sync="pageNo" :items-per-page.sync="itemsPerPage" disable-sort
					@update:items-per-page="changeItemPerPage" @update:page="changePageNum">
					<template v-slot:item.actions="{ item }">
						<v-btn class="ml-1" color="blue lighten-4" small rounded @click="goDetail(item)">
							{{operation}}
						</v-btn>
					</template>
					<template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
						{{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
					</template>
				</v-data-table>
			</v-col>
		</v-row>
		<!-- 进行中/已完成 -->
		<v-row class="mb-12" v-show="activeBtn == 1 || activeBtn == 2">
			<!-- <v-col cols="12 pb-0" class="d-flex">
				<bit-input v-model="ywbh" label="业务编号" class="mx-4" clearable></bit-input>
				<v-btn class="mr-4 blue darken-3" dark @click="resetYwTable()">查询</v-btn>
			</v-col>
			<v-divider class="mx-3"></v-divider> -->
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="dealtableItems" item-key="ywbh"
					no-data-text="未查询到任何数据" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,25,30,-1]}"
					:server-items-length="ywItemsTotal" :page.sync="ywPageNo" :items-per-page.sync="ywItemsPerPage" disable-sort
					@update:items-per-page="changeYwItemPerPage" @update:page="changeYwPageNum">
					<template v-slot:item.actions="{ item }">
						<v-btn v-if="item.zt == 0 && item.hdwzh != '首活动'" class="ml-1" color="red lighten-4" small rounded @click="huitui(item)">
							回退
						</v-btn>
						<v-btn v-if="item.zt == 0 && activeBtn == 1" class="" color="blue lighten-4" small rounded @click="tijiao(item)">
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
		<v-btn v-show="ywxh == 6708" color="blue darken-3" class="fab2" fab fixed dark right bottom to="/ctt/ziyuan/h/detail">
			新建
		</v-btn>
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn @click="resetFresh_0()">
				<span>户变更</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
			
			<v-btn @click="resetFresh_1()">
				<span>进行中</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>
		
			<v-btn @click="resetFresh_2()">
				<span>已完成</span>
				<v-icon>mdi-clipboard-check</v-icon>
			</v-btn>
		</v-bottom-navigation>
	</v-container>
</template>

<script>
	import {
		zy_query,
		zy_querybycjr,
		yw_querylist
	} from '../../../../apis/ctt-hu.js'
	export default {
		data: () => ({
			//底部导航
			activeBtn: 0,
			// merge: false,
			selectedItems: [],
			//查询区域
			hxh: null,
			ywbh: null,
			//资源列表
			zyTableItems: [],
			//业务列表
			ywTableItems: [],
			//数据总条数
            itemsTotal: 0,
			ywItemsTotal: 0,
            //每页数据量
            itemsPerPage: 10,
			ywItemsPerPage: 10,
            //当前页号
            pageNo: 1,
			ywPageNo: 1,
			//是否显示选择框
			showSelect:true,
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
		}),
		created() {
			this.ywxh = this.$route.query.ywxh;
			if("6708" == this.ywxh){
				this.showSelect = false
				this.operation = "详细"
			}else if("6718" == this.ywxh){
				this.showSelect = false
				this.operation = "变更"
			}else if("6713" == this.ywxh){
				this.showSelect = false
				this.operation = "注销"
			}else if("6728" == this.ywxh){
				this.showSelect = false
				this.operation = "拆分"
			}else if("6723" == this.ywxh){
				this.showSelect = true
				this.operation = "详细"
			}
			// this.queryByPage()
			zy_querybycjr("h", this.pageNo, this.itemsPerPage,{zxh:this.$route.query.zxh}).then(resp => {
				this.zyTableItems = resp.rows;
				this.itemsTotal = resp.total
			}).catch((err) => {
				this.$message.error(err);
			});
			
			// console.log("分页时activeBtn具体值", this.activeBtn)
			// let postData = {
			// 	zt: this.activeBtn
			// };
			// /**
			//  * 业务查询列表
			//  */
			// yw_querylist(this.ywxh, this.ywPageNo, this.ywItemsPerPage, postData).then(resp => {
			// 	this.ywTableItems = resp.rows;
			// 	this.ywItemsTotal = resp.total ? resp.total : 0;
			// });
		},
		computed: {
			//对数据项进行数据字典转换等出来
			dealtableItems() {
				for (let item of this.ywTableItems) {
					if (item.zt == 1) {
						item.ztmc = "已完成";
					} else {
						item.ztmc = "进行中";
					}
				}
				return this.ywTableItems;
			},
		},
		methods: {
			// 户列表重置且刷新
			resetFresh_0() {
				this.activeBtn = 0;
				this.pageNo = 1
				this.itemsPerPage = 10;
				this.headers =[{text: '户序号',value: 'hxh',align: 'center'},
								{text: '建筑物状态',value: 'qxfmc',align: 'center'},
								{text: '坐落',value: 'zl',align: 'center',},
								{text: '建筑结构',value: 'jzjg',align: 'center'},
								{text: '规划用途',value: 'ghyt',align: 'center'},
								{text: '建筑面积',value: 'jzmj',align: 'center'},
								{text: '操作',value: 'actions',align: 'center',sortable: false}]
				this.queryZyByPage()
			},
			// 进行中重置且刷新
			resetFresh_1() {
				this.activeBtn = 1;
				this.ywPageNo = 1
				this.ywItemsPerPage = 10;
				this.headers =[{text: '业务编号',value: 'ywbh',align: 'center',filterable: false},
									{text: '创建者',value: "cjrmc",align: 'center',filterable: false},
									{text: '申请时间',value: "cjsj",align: 'center',filterable: false},
									{text: '办结时间',value: "wcsj",align: 'center',filterable: false},
									{text: '业务状态',value: "ztmc",align: 'center',filterable: false},
									{text: '步骤名称',value: 'bzmc',align: 'center',filterable: false},
									{text: '变更原因',value: 'bgyy',align: 'center',filterable: false},
									{text: '坐落',value: 'zl',align: 'center',filterable: false},
									{text: '操作',value: 'actions',align: 'center',sortable: false}]
								this.queryYwByPage()
			},
			// 已完成重置且刷新
			resetFresh_2() {
				this.activeBtn = 2;
				this.ywPageNo = 1
				this.ywItemsPerPage = 10;
				this.headers =[{text: '业务编号',value: 'ywbh',align: 'center',filterable: false},
									{text: '创建者',value: "cjrmc",align: 'center',filterable: false},
									{text: '申请时间',value: "cjsj",align: 'center',filterable: false},
									{text: '办结时间',value: "wcsj",align: 'center',filterable: false},
									{text: '业务状态',value: "ztmc",align: 'center',filterable: false},
									{text: '步骤名称',value: 'bzmc',align: 'center',filterable: false},
									{text: '变更原因',value: 'bgyy',align: 'center',filterable: false},
									{text: '坐落',value: 'zl',align: 'center',filterable: false},
									{text: '操作',value: 'actions',align: 'center',sortable: false}]
								this.queryYwByPage()
			},
			queryZyByPage() {
				zy_querybycjr("h", this.pageNo, this.itemsPerPage,{hxh: this.hxh}).then(resp => {
					this.zyTableItems = resp.rows;
					this.itemsTotal = resp.total
				}).catch((err) => {
					this.$message.error(err);
				});
			},
			queryYwByPage() {
				
			},
			resetTable() {
				this.pageNo = 1;
                this.itemsPerPage = 10;
				this.queryZyByPage()
			},
			changeItemPerPage(val) {
                this.itemsPerPage = val === -1 ? this.itemsTotal : val;
                this.pageNo = 1
                this.queryZyByPage()
            },
            changePageNum(val) {
                this.pageNo = val
                this.queryZyByPage()

            },
			resetYwTable() {
				this.ywPageNo = 1;
			    this.ywItemsPerPage = 10;
				this.queryYwByPage()
			},
			changeYwItemPerPage(val) {
			    this.ywItemsPerPage = val === -1 ? this.ywItemsTotal : val;
			    this.ywPageNo = 1
			    this.queryYwByPage()
			},
			changeYwPageNum(val) {
			    this.ywPageNo = val
			    this.queryYwByPage()
			
			},
			goDetail: function(obj) {
				if("6708" == this.ywxh){
					this.$bit.router.push("/ctt/ziyuan/h/detail", obj, true);
					// this.$store.commit('CTTYw/zy/clearTarget')
					// this.$store.commit('CTTYw/zy/setTarget',obj)
					// this.$router.push('/ctt/ziyuan/h/detail')
				}else if("6713" == this.ywxh){
					this.$bit.router.push("/ctt/ziyuan/h/detail", obj, true);
					// this.$store.commit('CTTYw/zy/clearTarget')
					// this.$store.commit('CTTYw/zy/setTarget',obj)
					// this.$router.push('/ctt/ziyuan/h/detail')
				}else if("6718" == this.ywxh){
					this.$bit.router.push("/ctt/ziyuan/h/detail", obj, true);
					// this.$store.commit('CTTYw/zy/clearTarget')
					// this.$store.commit('CTTYw/zy/setTarget',obj)
					// this.$router.push('/ctt/ziyuan/h/detail')
				}else if("6723" == this.ywxh){
					
					
				}else if("6728" == this.ywxh){
					this.$bit.router.push("/ctt/ziyuan/h/split", obj, true);
					
				}
				
			},
		}
	}
</script>

<style>
	.fab2 {
		bottom: calc(72px + 16px) !important;
	}
</style>
