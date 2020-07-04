<template>
	<v-container fluid>
		<v-row class="mb-12" v-if="activeBtn == 0">
			<v-col cols="12 pb-0" class="d-flex">
				<v-text-field v-model="dwqch" label="输入单位名称,精确查询" class="mx-4" clearable="" outlined dense>
				</v-text-field>
				<v-btn class="mr-4 blue darken-3" dark @click="resetTable()">查询</v-btn>
				<v-btn v-if="ywxh==6533" class="mr-4 blue darken-3" dark @click="goMerge()">合并</v-btn>
			</v-col>
			<v-divider class="mx-3"></v-divider>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="dealtableItems" item-key="dwxh"
				 no-data-text="未查询到任何数据" :show-select="showSelect" :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,30,50,-1]}"
				 @update:items-per-page="changeItemPerPage" @update:page="changePageNum" :page.sync="pageNo" :items-per-page.sync="itemsPerPage"
				 disable-sort>
					<template v-slot:item.actions="{ item }">
						<v-btn class="ml-1" color="blue lighten-4" small rounded @click="goDwDetail(item)">
							详细
						</v-btn>
					</template>
					<template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
						{{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
					</template>
				</v-data-table>
			</v-col>
		</v-row>
		<v-row class="mb-12" v-if="activeBtn == 1 || activeBtn == 2">
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="dealtableItems" item-key="dwxh"
				 no-data-text="未查询到任何数据" :show-select="showSelect" :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,30,50,-1]}"
				 @update:items-per-page="changeItemPerPage" @update:page="changePageNum" :page.sync="pageNo" :items-per-page.sync="itemsPerPage"
				 disable-sort>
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
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn @click="resetFresh_0()">
				<span>单位列表</span>
				<v-icon>mdi-locker-multiple</v-icon>
			</v-btn>
						
			<v-btn @click="resetFresh_1()">
				<span>进行中</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>

			<v-btn @click="resetFresh_2()">
				<span>已办结</span>
				<v-icon>mdi-clipboard-check</v-icon>
			</v-btn>
		</v-bottom-navigation>
		<v-btn color="blue darken-3" fab fixed dark right bottom @click="goAdd()">
			新建
		</v-btn>
	</v-container>
</template>

<script>
	import {
		yw_querylist,
		yw_goDetail,
		hu_goDetail,
		yw_headers,
		zy_query,
		zy_querybycjr
	} from '../../../../apis/ctt-ziyuan-dw.js'

	export default {
		data: () => ({
			//底部导航
			activeBtn: 0,
			dwqch: "",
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

			showSelect: true,
			selectedItems: [],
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
			],
		
		}),
		created() {
			this.ywxh = this.$route.query.ywxh;
			//this.headers = yw_headers[this.ywxh];
			this.queryDwByPage();
		},
		computed: {
			//对数据项进行数据字典转换等出来
			dealtableItems() {
				for (let item of this.tableItems) {
					if (item.zt == 1) {
						item.ztmc = "已完成";
					} else {
						item.ztmc = "进行中";
					}
				}
				return this.tableItems;
			},
			
		},
		methods: {
			// 分页查询单位业务
			queryYwByPage() {
				console.log("分页时activeBtn具体值", this.activeBtn)
				let postData = {
					zt: this.activeBtn
				};
				// 业务查询列表
				yw_querylist(this.ywxh, this.pageNo, this.itemsPerPage, postData).then(resp => {
					this.tableItems = resp.rows;
					this.itemsTotal = resp.total ? resp.total : 0;
				});
			},
			// 分页查询单位信息
			queryDwByPage() {
				console.log("分页时activeBtn具体值", this.activeBtn)
				let postData = {
					zt: this.activeBtn
				};
				//按创建者查询
				zy_querybycjr("dw", this.pageNo, this.itemsPerPage, {
					dwqch: this.dwqch,
					ywmcxh: this.ywxh
				}).then(resp => {
					this.tableItems = resp.rows;
					this.itemsTotal = resp.total;
				}).catch((err) => {
					this.$message.error(err);
				});
			},
			//改变每页多少条
			changeItemPerPage(val) {
				this.itemsPerPage = val === -1 ? this.itemsTotal : val;
				this.pageNo = 1
				if(this.activeBtn==0){
					this.queryDwByPage()
				}else{
					this.queryYwByPage()
				}
			},
			//跳转到页数
			changePageNum(val) {
				this.pageNo = val
				if(this.activeBtn==0){
					this.queryDwByPage()
				}else{
					this.queryYwByPage()
				}
			},
			
			//筛选信息（搜索框）
			resetTable() {
				this.pageNo = 1;
			    this.itemsPerPage = 10;
				this.queryDwByPage()
			},
			// 信息列表重置且刷新
			resetFresh_0() {
				this.activeBtn = 0;
				this.pageNo = 1
				this.itemsPerPage = 10;
				this.headers = [{text: '单位序号',value: 'dwxh',align: 'center',filterable: false},
				{text: '单位名称',value: 'dwqch',align: 'center'},
				{text: '单位类别',value: 'dwlb',align: 'center',filterable: false},
				{text: '证件类别',value: 'zjlb',align: 'center',filterable: false},
				{text: '证件号码',value: 'zjhm',align: 'center',filterable: false},
				{text: '操作',value: 'actions',align: 'center',sortable: false}]
				this.queryDwByPage()
			},
			// 业务进行中重置且刷新
			resetFresh_1() {
				this.activeBtn = 1;
				this.pageNo = 1
				this.itemsPerPage = 10;
				this.headers =[{text: '业务编号',value: 'ywbh',align: 'center',filterable: false},
					{text: '创建者',value: "cjrmc",align: 'center',filterable: false},
					{text: '申请时间',value: "cjsj",align: 'center',filterable: false},
					{text: '办结时间',value: "wcsj",align: 'center',filterable: false},
					{text: '业务状态',value: "ztmc",align: 'center',filterable: false},
					{text: '步骤名称',value: 'bzmc',align: 'center',filterable: false},
					{text: '操作',value: 'actions',align: 'center',sortable: false}]
				this.queryYwByPage()
				
			},
			// 业务已完成重置且刷新
			resetFresh_2() {
				this.activeBtn = 2;
				this.pageNo = 1
				this.itemsPerPage = 10;
				this.headers =[{text: '业务编号',value: 'ywbh',align: 'center',filterable: false},
					{text: '创建者',value: "cjrmc",align: 'center',filterable: false},
					{text: '申请时间',value: "cjsj",align: 'center',filterable: false},
					{text: '办结时间',value: "wcsj",align: 'center',filterable: false},
					{text: '业务状态',value: "ztmc",align: 'center',filterable: false},
					{text: '步骤名称',value: 'bzmc',align: 'center',filterable: false},
					{text: '操作',value: 'actions',align: 'center',sortable: false}]
				this.queryYwByPage()
			},
			
			//详情
			goDwDetail: function(obj) {
				this.$bit.router.push("/ctt/dw/detail", {
					dwxh: obj.dwxh,
					xxlx: 1,
					ywxh: this.ywxh
				}, true);
			},
			
			//新建
			goAdd: function(obj) {
				this.$bit.router.push("/ctt/dw/detail", {
					xxlx: 2,
					ywxh: this.ywxh
				}, true);
			},
			
			// 业务详情
			detail(item) {
				yw_goDetail(this, this.ywxh, item);
			},
			/**
			 * 合并
			 */
			goMerge(obj) {
				console.log("goMerge", this.selected);
				if (!this.selectedItems.length || this.selectedItems.length < 2) {
					this.$message.error('待合并单位不能少于2个,请确认!')
					return false
				} else if (this.selectedItems.length >= 5) {
					this.$message.error("目前待合并单位最多为5个,请确认!");
					return false
				} else {
					for (let i = 0; i < this.selectedItems.length - 1; i++) {
						if (this.selectedItems[i].fjdwxh != this.selectedItems[i + 1].fjdwxh) {
							this.$message.error('待合并单位必须处于同一单位下,请确认!')
							return false
						}
					}
					this.$store.commit('CTTYw/base/clearArray')
					this.$store.commit('CTTYw/base/setArray', this.selectedItems)
					this.$router.push('/ctt/ziyuan/dw/merge' + "?ywxh=" + this.ywxh)
				}
			
			},
			//提交
			tijiao(item) {
				this.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS);
					this.resetFresh_0();
				});
			},
			//回退
			huitui(item) {
				this.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS);
					this.resetFresh_0();
				});
			},
			
		}
	}
</script>

<style>

</style>
