<template>
	<v-container fluid>
		<v-row class="mb-12">
			<v-col v-if="czBtn" cols="12 pb-0" class="d-flex">
				<v-text-field v-model="zdxh" label="输入宗地序号,精确查询" class="mx-4" clearable="" outlined dense>
				</v-text-field>
				<v-btn class="mr-4 blue darken-3" dark @click="resetTable()">查询</v-btn>
			</v-col>
			<v-divider class="mx-3"></v-divider>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="tableItems" item-key="zdxh"
				 no-data-text="未查询到任何数据" :show-select="showSelect" :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,30,50,-1]}"
				 @update:items-per-page="changeItemPerPage" @update:page="changePageNum" :page.sync="pageNo" :items-per-page.sync="itemsPerPage"
				 disable-sort>
					<template v-slot:item.actions="{ item }">
						<template v-if="czBtn">
							<v-btn class="ml-1" color="green lighten-4" small rounded @click="zyDetail(item)">
								详细
							</v-btn>
							<v-btn v-if="ywxh==7893" class="ml-1" color="blue lighten-4" small rounded @click="goChange(item)">
								变更
							</v-btn>
						</template>
						<template v-if="!czBtn">
							<v-btn v-if="item.zt == 0 && item.hdwzh != '首活动' && submitBtn" class="ml-1" color="red lighten-4" small rounded @click="huitui(item)">
								回退
							</v-btn>
							<v-btn v-if="item.zt == 0 && submitBtn" class="" color="blue lighten-4" small rounded @click="tijiao(item)">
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
		<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
			<v-btn @click="zdFresh()">
				<span>宗地列表</span>
				<v-icon>mdi-locker-multiple</v-icon>
			</v-btn>
			
			<v-btn @click="resetFresh_0()">
				<span v-if="ywxh==7893">填写</span>
				<span v-if="ywxh==7898">审核</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>

			<v-btn @click="resetFresh_1()">
				<span>反馈</span>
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
	} from '@/apis/ctt-yw/zy.js'

	export default {
		data: () => ({
			submitBtn:false,
			//底部导航
			activeBtn: -1,
			qhbtn:-1,
			//查询区域
			zdxh: null,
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
			if(this.ywxh ==6648){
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
			//宗地资源
			zdFresh(){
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
				this.pageNo = 1
			    this.itemsPerPage = 10
				this.queryByPage()
			},
			//切换headers
			changeHeader(){
				if(this.activeBtn == -1){
					this.headers =[
					    {text: '宗地序号', value: 'zdxh',align: 'center'},
						// {text: '地籍子区序号', value: 'djzqxh',align: 'center'},
						{text: '地籍子区名称', value: 'djzqmc',align: 'center'},
					    {text: '坐落', value: 'zl',align: 'center'},
						{text: '宗地面积', value: 'zdmj',align: 'center'},
						{text: '操作', value: 'actions',align: 'center', sortable: false}
					]
				}else if(this.activeBtn == 0){
					this.headers =[
						{text: '业务编号', value: 'ywbh', align: 'center'},
						{text: '创建者', value: "cjrmc", align: 'center'},
						{text: '申请时间',value: "cjsj",align: 'center'},
						// {text: '办结时间',value: "wcsj",align: 'center'},
						{text: '业务状态',value: "ztmc",align: 'center'},
						{text: '步骤名称',value: 'bzmc',align: 'center'},
						{text: '坐落',value: 'zl',align: 'center'},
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
						{text: '坐落',value: 'zl',align: 'center'},
						{text: '操作',value: 'actions',align: 'center',sortable: false}
					]
				}
			},
			// 分页查询
			queryByPage() {
				this.changeHeader()
				this.tableItems = []
				if(this.activeBtn == -1){
					this.czBtn = true
					let postData = {}
					if(this.zdxh){
						postData.zdxh = this.zdxh
					}
					zy_query_fy('zd', this.pageNo, this.itemsPerPage, postData).then(resp => {
						this.tableItems = resp.rows
						this.itemsTotal = resp.total ? resp.total : 0
					})
				}else{
					this.czBtn = false
					let ywxh = this.ywxh
					let postData = {}
					if(this.activeBtn == 0){
						postData.zt = this.activeBtn
						this.submitBtn = true
					}else{
						ywxh = 6643
						this.submitBtn = false
					}
					zyyw_querylist(ywxh, 'zd', this.pageNo, this.itemsPerPage, postData).then(resp => {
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
					let ywxh = this.ywxh
					if(this.activeBtn == 1){
						ywxh = 6643
					}
					this.$bit.router.push('/ctt/ziyuan/zd/change/detail/bg',{
						ywbh:_item.ywbh,
						ywxh:ywxh
					},true)
				}else{
					this.$bit.router.push('/ctt/ziyuan/zd/detail',{
						type:'zdxj',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh
					},true)
				}
			},
			//详细
			zyDetail(_item){
				this.$bit.router.push('/ctt/ziyuan/zd/change/detail',{
					type:'zyxx',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
					zdxh:_item.zdxh
				},true)
			},
			//变更
			goChange(_item){
				// this.$message.success('开发中')
				console.log('打印待变更数据:',_item)
				this.$bit.router.push('/ctt/ziyuan/zd/change/detail/bg',{
					type:'zybg',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
					zdxh:_item.zdxh
				},true)
			}
		}
	}
</script>

<style>
	.btnzIndex{
		z-index: 5 !important
	}
</style>
