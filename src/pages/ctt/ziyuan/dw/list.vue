<template>
	<v-container fluid>
		<v-navigation-drawer v-model="drawer" width="80%" absolute temporary right>
			<template>
				<v-form ref="form">
					<div class="seller-content">
						<div class="seller-div mb-3">
							<v-col cols="12" class="py-2">
								<bit-input label="单位名称" v-model="dwqch" placeholder="支持模糊查询" clearable></bit-input>
							</v-col>
							<v-col cols="12" class="py-2">
								<bit-input label="证件号码" v-model="zjhm" clearable></bit-input>
							</v-col>
							<v-col cols="12" class="py-2">
								<bit-input label="单位序号" v-model="dwxh" clearable></bit-input>
							</v-col>
						</div>
					</div>
					<v-col class="py-0 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="mr-4 blue darken-3" dark @click="clear">重置</v-btn>
						<v-btn width="40%" color="mr-4 blue darken-3" dark @click="submit">确定</v-btn>
					</v-col>
				</v-form>
			</template>
		</v-navigation-drawer>
		<v-row class="mb-12">
			<v-col v-if="czBtn" cols="12 pb-3" class="py-0 d-flex">
				<v-btn color="mr-4 blue darken-3" width="10%" dark @click.stop="drawer = !drawer">筛选</v-btn>
				<v-btn v-if="showSelect && ywxh==7673" width="10%" class="mr-4 blue darken-3" dark @click="goMerge()">合并</v-btn>
			</v-col>
			<v-divider class="mx-3"></v-divider>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="tableItems" item-key="dwxh"
				 no-data-text="未查询到任何数据" :show-select="showSelect && ywxh==7673 && activeBtn == -1" :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,30,50,-1]}"
				 @update:items-per-page="changeItemPerPage" @update:page="changePageNum" :page.sync="pageNo" :items-per-page.sync="itemsPerPage"
				 disable-sort>
					<template v-slot:item.actions="{ item }">
						<template v-if="czBtn">
							<v-btn class="ml-1" color="green lighten-4" small rounded @click="zyDetail(item)">
								详细
							</v-btn>
							<v-btn v-if="ywxh==7653" class="ml-1" color="blue lighten-4" small rounded @click="goCancel(item)">
								注销
							</v-btn>
							<v-btn v-if="ywxh==7663" class="ml-1" color="blue lighten-4" small rounded @click="goChange(item)">
								变更
							</v-btn>
							<v-btn v-if="ywxh==7683" class="ml-1" color="blue lighten-4" small rounded @click="goSplit(item)">
								拆分
							</v-btn>
						</template>
						<template v-if="!czBtn">
							<v-btn v-if="cantCz && item.zt == 0 && item.hdwzh == '首活动'" class="ml-1" color="red lighten-4" small rounded @click="shanchu(item)">
								删除
							</v-btn>
							<v-btn v-if="cantCz && item.zt == 0 && item.hdwzh != '首活动'" class="ml-1" color="red lighten-4" small rounded @click="huitui(item)">
								回退
							</v-btn>
							<v-btn v-if="cantCz && item.zt == 0" class="ml-1" color="blue lighten-4" small rounded @click="tijiao(item)">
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
		<v-btn v-if="ywxh==7643" color="blue darken-3" class="btnzIndex" fab fixed dark right bottom @click="detail()">
			新建
		</v-btn>
		<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
			<v-btn @click="dwFresh()">
				<span>单位列表</span>
				<v-icon>mdi-locker-multiple</v-icon>
			</v-btn>
			
			<v-btn v-if="ywxh==7643 || ywxh==7653 || ywxh==7663 || ywxh==7673 || ywxh==7683" @click="resetFresh_0()">
				<span>填写</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>
			<v-btn v-if="ywxh==7648 || ywxh==7658 || ywxh==7668 || ywxh==7678 || ywxh==7688" @click="resetFresh_0()">
				<span>审核</span>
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
		zyBusinessDelete,
		zy_querybycjrdwmc,
		zyyw_querylistBydwmc
	} from '@/apis/ctt-yw/zy.js'

	export default {
		data: () => ({
			drawer: null,
			items:[
				{ title: 'Home', icon: 'dashboard' },
				{ title: 'About', icon: 'question_answer' },
			],
			//查询区域
			dwqch: null,
			zjhm: null,
			//底部导航
			activeBtn: -1,
			qhbtn:-1,
			//查询区域
			dwxh: null,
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
			ywdl:null,
			ywxh:null,//业务序号
			//操作按钮显示
			czBtn:true,
			cantCz:false
		}),
		created() {
			this.$ctt_dbdhl_init(this,"qhbtn","activeBtn");
			this.ywdl = this.$route.query.ywdl
			this.ywxh = this.$route.query.ywxh
			if(this.ywxh == 7673){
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
				this.showSelect = true
			},
			// 进行中重置且刷新
			resetFresh_0() {
				this.activeBtn = 0
				this.pageNo = 1
				this.itemsPerPage = 10
				this.queryByPage()
				this.showSelect = false
			},
			// 已完成重置且刷新
			resetFresh_1() {
				this.activeBtn = 1
				this.pageNo = 1
				this.itemsPerPage = 10
				this.queryByPage()
				this.showSelect = false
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
						{text: '单位序号',value: 'dwxh',align: 'center'},
						{text: '单位名称',value: 'dwqch',align: 'center'},
						{text: '单位类别',value: 'dwlb',align: 'center'},
						{text: '证件类别',value: 'zjlb',align: 'center'},
						{text: '证件号码',value: 'zjhm',align: 'center'},
						{text: '操作',value: 'actions',align: 'center',sortable: false}
					]
				}else if(this.activeBtn == 0){
					this.headers =[
						{text: '业务编号', value: 'ywbh', align: 'center'},
						{text: '创建者', value: "cjrmc", align: 'center'},
						{text: '申请时间',value: "cjsj",align: 'center'},
						{text: '业务状态',value: "ztmc",align: 'center'},
						{text: '步骤名称',value: 'bzmc',align: 'center'},
						/* {text: '单位名称',value: 'dwqch',align: 'center'}, */
						{text: '操作',value: 'actions',align: 'center',sortable: false}
					]
				}else if(this.activeBtn == 1){
					this.headers =[
						{text: '业务编号', value: 'ywbh', align: 'center'},
						{text: '创建者', value: "cjrmc", align: 'center'},
						{text: '申请时间',value: "cjsj",align: 'center'},
						{text: '办结时间',value: "wcsj",align: 'center'},
						{text: '业务状态',value: "ztmc",align: 'center'},
						{text: '步骤名称',value: 'bzmc',align: 'center'},
						/* {text: '单位名称',value: 'dwqch',align: 'center'}, */
						{text: '操作',value: 'actions',align: 'center',sortable: false}
					]
				}else{
					this.$message.error("activeBtn"+this.activeBtn)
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
					zy_querybycjrdwmc('dw', this.pageNo, this.itemsPerPage, postData).then(resp => {
						this.tableItems = resp.rows
						this.itemsTotal = resp.total ? resp.total : 0
					})
				}else{
					/**
					 * 业务查询列表
					 */
					this.czBtn = false
					let ywxh = this.ywxh
					let postData = {}
					if(this.activeBtn == 0){
						postData.zt = this.activeBtn
						this.cantCz = true
					}else{
						ywxh = this.ywdl//业务大类
						this.cantCz = false
					}
					zyyw_querylistBydwmc(ywxh, 'dw', this.pageNo, this.itemsPerPage, postData).then(resp => {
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
			//业务删除
			shanchu(item){
				/* alert(this.$ctt_deleteYw("dw",item.ywbh))
				if(this.$ctt_deleteYw("dw",item.ywbh)){
					this.resetFresh_0()
				} */
				
				this.$confirm("确认删除?", [{
						text: "取消",
						onPress: () => {
							console.log("取消");
						}
					},
					{
						text: "确认",
						onPress: () => {
							console.log("调用业务删除接口",item)
							//调用删除接口
							zyBusinessDelete('dw',item.ywbh).then(resp => {
								//alert(JSON.stringify(resp));
								this.$message.success(this.$CT.OPER_SUCCESS)
								this.resetFresh_0()
							}).catch((error) => {
								this.$message.error(error)
							});
						}
					}
				]);
			},
			// 详情
			detail(_item) {
				console.log('打印待详细数据:',_item)
				let cs = 'fk'//反馈
				if(this.activeBtn == 0){
					cs = 'tx'//填写
				}
				if(_item){
					this.$ctt_dbdhl_forBack(this,"qhbtn","activeBtn");
					if(this.ywdl == 6533){//单位合并
						this.$bit.router.push('/ctt/ziyuan/dw/merge',{
							type:cs,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else if(this.ywdl == 6538){//单位拆分
						this.$bit.router.push('/ctt/ziyuan/dw/split',{
							type:cs,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else if(this.ywdl == 6528){//变更
						this.$bit.router.push('/ctt/ziyuan/dw/change',{
							type:cs,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else{
						this.$bit.router.push('/ctt/ziyuan/dw/yw/detail',{
							type:cs,
							ywbh:_item.ywbh,
							ywxh:this.ywxh,
						},true)
					}
				}else{
					this.$bit.router.push('/ctt/ziyuan/dw/yw/detail',{
						type:'zyxj',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh,
					},true)
				}
			},
			zyDetail(_item){
				console.log('打印资源详细数据:',_item)
				this.$bit.router.push('/ctt/ziyuan/dw/detail',{
					type:'zyxx',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
					dwxh:_item.dwxh,
				},true)
			},
			//注销
			goCancel(_item){
				console.log('打印待注销数据:',_item)
				this.$zy_querySfql("dw",_item).then(resp => {
					this.$bit.router.push('/ctt/ziyuan/dw/yw/detail',{
						type:'zyzx',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh,
						dwxh:_item.dwxh,
					},true)
				});
			},
			//变更
			goChange(_item){
				console.log('打印待变更数据:',_item)
				this.$zy_querySfql("dw",_item).then(resp => {
					this.$bit.router.push('/ctt/ziyuan/dw/change',{
						type:'zybg',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh,
						ywdl:this.ywdl,
						item:_item,
					},true)
				});
			},
			//拆分
			goSplit(_item){
				this.$zy_querySfql("dw",_item).then(resp => {
					this.$bit.router.push("/ctt/ziyuan/dw/split", {
						type:'zycf',
						ywxh:this.ywxh,
						ywdl:this.ywdl,
						item:_item,
					}, true);
				});
			},
			/**
			 * 合并
			 */
			async goMerge(){
				let haveRight = false;//资源是否有权利
				await this.$zy_querySfql("dw",this.selectedItems).catch(err => {
					haveRight = true;
				});
				if(haveRight){
					return false;
				}
				 if(!this.selectedItems.length || this.selectedItems.length < 2 ){
				     this.$message.error('待合并单位不能少于2个,请确认!')
				 	return false
				 }else if(this.selectedItems.length > 5){
				 	this.$message.error("目前待合并单位最多为5个,请确认!");
				 	return false
				 }else {
					console.log('打印下合并数据',this.selectedItems)
					for (let i = 0; i < this.selectedItems.length - 1; i++) {
					 	if (this.selectedItems[i].fjdwxh != this.selectedItems[i + 1].fjdwxh) {
					 		this.$message.error('待合并单位必须处于同一单位下,请确认!')
					 		return false
					 	}
					}
				 	this.$store.commit('CTTYw/base/clearArray')
				 	this.$store.commit('CTTYw/base/setArray',this.selectedItems)
					this.$bit.router.push('/ctt/ziyuan/dw/merge',{
											type:'zyhb',
											ywdl:this.ywdl,
											ywxh:this.ywxh
										},true)
				 }
			},
			submit () {
				let postData = {
					dwqch:this.dwqch,
					zjhm:this.zjhm,
					dwxh:this.dwxh
				}
				zy_querybycjrdwmc('dw', this.pageNo, this.itemsPerPage, postData).then(resp => {
					this.tableItems = resp.rows
					this.itemsTotal = resp.total ? resp.total : 0
				})
				this.drawer = ! this.drawer
			},
			clear () {
				this.dwqch = null;
				this.zjhm = null;
				this.dwxh = null;
			}
		}
	}
</script>

<style>
	.btnzIndex{
		z-index: 5 !important
	}
</style>
