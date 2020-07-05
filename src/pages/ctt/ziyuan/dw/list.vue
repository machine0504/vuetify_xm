<template>
	<v-container fluid>
		<v-row class="mb-12">
			<v-col v-if="czBtn" cols="12 pb-0" class="d-flex">
				<v-text-field v-model="dwqch" label="输入单位名称,精确查询" class="mx-4" clearable="" outlined dense>
				</v-text-field>
				<v-btn class="mr-4 blue darken-3" dark @click="resetTable()">查询</v-btn>
				<v-btn v-if="ywxh==6533" class="mr-4 blue darken-3" dark @click="goMerge()">合并</v-btn>
			</v-col>
			<v-divider class="mx-3"></v-divider>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="tableItems" item-key="dwxh"
				 no-data-text="未查询到任何数据" :show-select="showSelect" :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,30,50,-1]}"
				 @update:items-per-page="changeItemPerPage" @update:page="changePageNum" :page.sync="pageNo" :items-per-page.sync="itemsPerPage"
				 disable-sort>
					<template v-slot:item.actions="{ item }">
						<template v-if="czBtn">
							<v-btn class="ml-1" color="green lighten-4" small rounded @click="zyDetail(item)">
								详细
							</v-btn>
							<v-btn v-if="ywxh==6523" class="ml-1" color="blue lighten-4" small rounded @click="goCancel(item)">
								注销
							</v-btn>
							<v-btn v-if="ywxh==6528" class="ml-1" color="blue lighten-4" small rounded @click="goChange(item)">
								变更
							</v-btn>
							<v-btn v-if="ywxh==6538" class="ml-1" color="blue lighten-4" small rounded @click="goSplit(item)">
								拆分
							</v-btn>
						</template>
						<template v-if="!czBtn">
							<v-btn v-if="item.zt == 0 && item.hdwzh != '首活动'" class="ml-1" color="red lighten-4" small rounded @click="huitui(item)">
								回退
							</v-btn>
							<v-btn v-if="item.zt == 0" class="" color="blue lighten-4" small rounded @click="tijiao(item)">
								提交
							</v-btn>
							<v-btn class="ml-1" color="blue lighten-4" small rounded @click="detail(item)">
								详细
							</v-btn>
						</template>
					</template>
					<template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
						{{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
					</template>
				</v-data-table>
			</v-col>
		</v-row>
		<!-- 按钮区 -->
		<v-btn v-if="ywxh==6518" color="blue darken-3" class="btnzIndex" fab fixed dark right bottom @click="detail()">
			新建
		</v-btn>
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn @click="dwFresh()">
				<span>单位列表</span>
				<v-icon>mdi-locker-multiple</v-icon>
			</v-btn>
			
			<v-btn @click="resetFresh_0()">
				<span>进行中</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>

			<v-btn @click="resetFresh_1()">
				<span>已完成</span>
				<v-icon>mdi-clipboard-check</v-icon>
			</v-btn>
		</v-bottom-navigation>
	</v-container>
</template>

<script>
	import {
		zy_query_fy,
		zy_querybycjr,
		zyyw_querylist
	} from '../../../../apis/ctt-yw/zy.js'

	export default {
		data: () => ({
			//底部导航
			activeBtn: -1,
			//查询区域
			dwqch: null,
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
			headers:null,
			//业务序号 ywxh
			ywxh:null,
			//操作按钮显示
			czBtn:true,

		}),
		created() {
			this.ywxh = this.$route.query.ywxh
			if(this.ywxh ==6533){
				this.showSelect = true
			}
			this.queryByPage()
		},
		computed: {
			//对数据项进行数据字典转换等出来
		},
		methods: {
			//改变每页多少条
			changeItemPerPage(val) {
				this.itemsPerPage = val === -1 ? this.itemsTotal : val
				this.pageNo = 1
				this.queryByPage()
			},
			//跳转到页数
			changePageNum(val) {
				this.pageNo = val
				this.queryByPage()
			},
			//单位资源
			dwFresh(){
				this.activeBtn = -1
				this.pageNo = 1
				this.itemsPerPage = 10
				this.queryByPage()
			},
			// 进行中重置且刷新
			resetFresh_0() {
				this.activeBtn = 0
				this.pageNo = 1
				this.itemsPerPage = 10
				this.queryByPage()
			},
			// 已完成重置且刷新
			resetFresh_1() {
				this.activeBtn = 1
				this.pageNo = 1
				this.itemsPerPage = 10
				this.queryByPage()
			},
			//查询条件
			resetTable() {
				this.activeBtn = this.activeBtn - 1
				this.pageNo = 1
			    this.itemsPerPage = 10
				this.queryByPage()
			},
			//切换headers
			changeHeader(){
				if(this.activeBtn == -1){
					this.headers =[
						{text: '单位序号',value: 'dwxh',align: 'center'},
						{text: '单位名称',value: 'dwqch',align: 'center'},
						{text: '单位类别',value: 'dwlb',align: 'center'},
						{text: '证件类别',value: 'zjlb',align: 'center'},
						{text: '证件号码',value: 'zjhm',align: 'center'},
						{text: '操作',value: 'actions',align: 'center',sortable: false}
					]
				}else{
					this.headers =[
						{text: '业务编号', value: 'ywbh', align: 'center'},
						{text: '创建者', value: "cjrmc", align: 'center'},
						{text: '申请时间',value: "cjsj",align: 'center'},
						{text: '办结时间',value: "wcsj",align: 'center'},
						{text: '业务状态',value: "ztmc",align: 'center'},
						{text: '步骤名称',value: 'bzmc',align: 'center'},
						{text: '单位名称',value: 'dwqch',align: 'center'},
						{text: '操作',value: 'actions',align: 'center',sortable: false}
					]
				}
			},
			// 分页查询
			queryByPage() {
				console.log("分页时activeBtn具体值", this.activeBtn)
				this.changeHeader()
				this.tableItems = []
				if(this.activeBtn == -1){
					this.czBtn = true
					let postData = {}
					if(this.dwqch){
						postData.dwqch = this.dwqch
					}
					zy_querybycjr('dw', this.pageNo, this.itemsPerPage, postData).then(resp => {
						this.tableItems = resp.rows
						this.itemsTotal = resp.total ? resp.total : 0
					})
				}else{
					/**
					 * 业务查询列表
					 */
					this.czBtn = false
					let postData = {
						zt: this.activeBtn
					}
					zyyw_querylist(this.ywxh, 'dw', this.pageNo, this.itemsPerPage, postData).then(resp => {
						this.tableItems = resp.rows
						this.itemsTotal = resp.total ? resp.total : 0
					})
				}
				
			},
			//提交
			tijiao(item) {
				this.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.resetFresh_0()
				})
			},
			//回退
			huitui(item) {
				this.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.resetFresh_0()
				})
			},
			// 详情
			detail(_item) {
				if(_item){
					this.$bit.router.push('/ctt/ziyuan/dw/detail',{
						ywbh:_item.ywbh,
						ywxh:this.ywxh
					},true)
				}else{
					this.$bit.router.push('/ctt/ziyuan/dw/detail',{
						type:'dwxj',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh
					},true)
				}
			},
			zyDetail(_item){
				this.$bit.router.push('/ctt/ziyuan/dw/detail',{
					type:'zyxx',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
					dwxh:_item.dwxh
				},true)
			},
			//注销
			goCancel(_item){
				console.log('打印待注销数据:',_item)
				this.$bit.router.push('/ctt/ziyuan/dw/detail',{
					type:'zyzx',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
					dwxh:_item.dwxh
				},true)
			},
			//变更
			goChange(_item){
				console.log('打印待变更数据:',_item)
				this.$bit.router.push('/ctt/ziyuan/dw/detail',{
					type:'zybg',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
					dwxh:_item.dwxh
				},true)
			},
			//拆分
			goSplit(_item){
				this.$message.success('开发中')
				// this.$bit.router.push("/ctt/ziyuan/dw/split", _item, true);
			},
			/**
			 * 合并
			 */
			goMerge(){
				this.$message.success('开发中')
				// if(!this.selectedItems.length || this.selectedItems.length < 2 ){
				//     this.$message.error('待合并单位不能少于2个,请确认!')
				// 	return false
				// }else if(this.selectedItems.length >= 5){
				// 	this.$message.error("目前待合并单位最多为5个,请确认!");
				// 	return false
				// }else {
				// 	this.$store.commit('CTTYw/dw/cleardwList')
				// 	this.$store.commit('CTTYw/dw/setdwList',this.selectedItems)
				// 	this.$router.push('/ctt/ziyuan/dw/merge')
				// }
			}
		}
	}
</script>

<style>
	.btnzIndex{
		z-index: 5 !important
	}
</style>
