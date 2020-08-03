<template>
	<v-container fluid>
		<v-navigation-drawer v-model="drawer" width="80%" fixed temporary right>
			<template>
				<v-form ref="form">
					<div class="seller-content">
						<div class="seller-div mb-3">
							<v-col cols="12" class="py-2">
								<bit-select label="幢坐落" v-model="zxh" :items="zxhItems" item-text="zl" item-value="zxh"></bit-select>
							</v-col>
							<v-col cols="12" class="py-2">
								<bit-input label="户坐落" placeholder="支持模糊查询" v-model="zl" clearable></bit-input>
							</v-col>
							<v-col cols="12" class="py-2">
								<bit-input label="户序号" v-model="hxh" clearable></bit-input>
							</v-col>
						</div>
					</div>
					<v-col class="py-0 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="mr-4 blue darken-3" dark @click="clear">重置</v-btn>
						<v-btn width="40%" color="mr-4 blue darken-3" dark @click="query">查询</v-btn>
					</v-col>
				</v-form>
			</template>
		</v-navigation-drawer>
		<v-row class="mb-12">
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="tableItems" item-key="hxh"
				 no-data-text="未查询到任何数据" :show-select="activeBtn == -1 && ywxh==8053" :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,30,50,100]}"
				 @update:items-per-page="changeItemPerPage" @update:page="changePageNum" :page.sync="pageNo" :items-per-page.sync="itemsPerPage"
				 disable-sort>
					<template v-slot:item.actions="{ item }">
						<template v-if="activeBtn == -1">
							<v-btn v-if="ywxh!=8033 && ywxh!=8043" class="ml-1" color="green lighten-4" small rounded @click="zyDetail(item)">
								详细
							</v-btn>
							<v-btn v-if="ywxh==8033" class="ml-1" color="blue lighten-4" small rounded @click="goCancel(item)">
								注销
							</v-btn>
							<v-btn v-if="ywxh==8043" class="ml-1" color="blue lighten-4" small rounded @click="goChange(item)">
								变更
							</v-btn>
							<v-btn v-if="ywxh==8063" class="ml-1" color="blue lighten-4" small rounded @click="goSplit(item)">
								拆分
							</v-btn>
						</template>
						<template>
							<!-- <v-btn v-if="activeBtn == 0 && item.zt == 0 && item.hdwzh == '首活动'" class="ml-1" color="red lighten-4" small rounded @click="shanchu(item)">
								删除
							</v-btn> -->
							<v-btn v-if="activeBtn == 0 && item.zt == 0 && item.hdwzh != '首活动'" class="ml-1" color="red lighten-4" small rounded @click="huitui(item)">
								回退
							</v-btn>
							<v-btn v-if="activeBtn == 0 && item.zt == 0" class="ml-1" color="blue lighten-4" small rounded @click="tijiao(item)">
								提交
							</v-btn>
							<v-btn v-if="activeBtn != -1"  class="ml-1" color="blue lighten-4" small rounded @click="detail(item)">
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
		<v-btn v-if="activeBtn == -1" color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark left bottom @click.stop="drawer = !drawer">
			筛选
		</v-btn>
		<v-btn v-if="ywxh==8023" color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark right bottom @click="detail()">
			新建
		</v-btn>
		<v-btn v-if="activeBtn == -1 && ywxh==8053" color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark right bottom @click="goMerge()">
			合并
		</v-btn>
		<v-bottom-navigation v-if="ywxh==8033 || ywxh==8043 || ywxh==8053 || ywxh==8063" v-model="qhbtn" fixed color="blue lighten-1">
			<v-btn @click="hFresh()">
				<span>可操作资源列表</span>
				<v-icon>mdi-locker-multiple</v-icon>
			</v-btn>
			
			<v-btn v-if="ywxh==8023 || ywxh==8033 || ywxh==8043 || ywxh==8053 || ywxh==8063" @click="resetFresh_0()">
				<span>提交下一步</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>
			<v-btn v-if="ywxh==8028 || ywxh==8038 || ywxh==8048 || ywxh==8058 || ywxh==8068" @click="resetFresh_0()">
				<span>审核</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>

			<!-- <v-btn @click="resetFresh_1()">
				<span>反馈</span>
				<v-icon>mdi-clipboard-check</v-icon>
			</v-btn> -->
		</v-bottom-navigation>
	</v-container>
</template>

<script>
	import Vue from 'vue';
	import {
		zy_querySfql,
		zy_querybycjrdwmc,
		zyyw_querylistBydwmc,
		zy_querybycjrdwmc_all
	} from '@/apis/ctt-yw/zy.js'

	export default {
		data: () => ({
			//查询区域
			drawer: null,
			zxh : null,
			zl:null,
			hxh: null,
			zxhItems: [],
			
			//底部导航
			activeBtn: -1,
			qhbtn:-1,
			
			//data-table控制区
			//数据总条数
			itemsTotal: 0,
			//每页数据量
			itemsPerPage: 10,
			//当前页号
			pageNo: 1,
			//每页展现的具体数据
			tableItems: [],
			selectedItems: [],
			headers:null,
			
			//业务序号 ywxh
			ywxh:null,
		}),
		created() {
			console.log("户新建",Vue.prototype.if_entered_detail)
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			if(this.ywxh==8023){//新建填写
				this.qhbtn = 0;
				this.activeBtn = 0;
				if(Vue.prototype.if_entered_detail != true){//没有进入过详情界面
					this.$bit.router.push('/ctt/ziyuan/h/yw/detail',{
						type:'zyxj',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh
					},true)
				}else{
					//进入过了，这里再次重置
					Vue.prototype.if_entered_detail = false;
				}
			}
			if(this.ywxh==8028 || this.ywxh==8038 || this.ywxh==8048 || this.ywxh==8058 || this.ywxh==8068){//审核的阶段
				this.qhbtn = 0;
				this.activeBtn = 0;
			}
			this.$ctt_dbdhl_init(this,"qhbtn","activeBtn");
			//初始化筛选区域的下拉框幢数据
			zy_querybycjrdwmc_all('zh1').then(res => {
				if(res && res.rows && res.rows.length>0){
					this.zxhItems = res.rows
				}
			})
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
			//户资源
			hFresh(){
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
					    {text: '户序号', value: 'hxh',align: 'center'},
						{text: '幢坐落', value: 'zhzl',align: 'center'},
						{text: '建筑物状态', value: 'qxfmc',align: 'center'},
					    {text: '户坐落', value: 'zl',align: 'center'},
						{text: '建筑面积', value: 'jzmj',align: 'center'},
						{text: '操作', value: 'actions',align: 'center', sortable: false}
					]
				}else if(this.activeBtn == 0){
					this.headers =[
					    {text: '坐落',value: 'zl',align: 'center', width:"80%"},
						{text: '操作',value: 'actions',align: 'center',sortable: false}
					]
				}else if(this.activeBtn == 1){
					this.headers =[
						{text: '坐落',value: 'zl',align: 'center', width:"80%"},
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
					let postData = {
						zxh: this.zxh?this.zxh:null,
						zl : this.zl,
						hxh : this.hxh,
					}
					zy_querybycjrdwmc('h', this.pageNo, this.itemsPerPage, postData).then(resp => {
						this.tableItems = resp.rows
						this.itemsTotal = resp.total ? resp.total : 0
					})
				}else{
					/**
					 * 业务查询列表
					 */
					let ywxh = this.ywxh
					let postData = {}
					postData.zylx="h"
					if(this.activeBtn == 0){
						postData.zt = this.activeBtn
					}else{
						ywxh = this.ywdl
					}
					zyyw_querylistBydwmc(ywxh,'h', this.pageNo, this.itemsPerPage, postData).then(resp => {
						this.tableItems = resp.rows
						this.itemsTotal = resp.total ? resp.total : 0
					})
				}
				
			},
			//业务删除
			shanchu(item){
				this.$ctt_deleteYw("h", item.ywbh, ()=>{this.resetFresh_0()});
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
				let cs = 'fk'
				if(this.activeBtn == 0){
					cs = 'tx'
				}
				if(_item){
					this.$ctt_dbdhl_forBack(this,"qhbtn","activeBtn");
					if(this.ywdl == 6723){//合并
						this.$bit.router.push('/ctt/ziyuan/h/merge',{
							type:cs,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else if(this.ywdl == 6728){//拆分
						this.$bit.router.push('/ctt/ziyuan/h/split',{
							type:cs,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else if(this.ywdl == 6718){//变更
						this.$bit.router.push('/ctt/ziyuan/h/change',{
							type:cs,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else{
						this.$bit.router.push('/ctt/ziyuan/h/yw/detail',{
							type:cs,
							ywbh:_item.ywbh,
							ywxh:this.ywxh,
						},true)
					}
				}else{
					this.$bit.router.push('/ctt/ziyuan/h/yw/detail',{
						type:'zyxj',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh
					},true)
				}
			},
			zyDetail(_item){
				this.$bit.router.push('/ctt/ziyuan/h/detail',{
					type:'zyxx',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
					hxh:_item.hxh
				},true)
			},
			//注销
			goCancel(_item){
				console.log('打印待注销数据:',_item)
				this.$zy_querySfql("h",_item).then(resp => {
					this.$bit.router.push('/ctt/ziyuan/h/yw/detail',{
						type:'zyzx',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh,
						hxh:_item.hxh
					},true)
				});
			},
			//变更
			goChange(_item){
				console.log('打印待变更数据:',_item)
				this.$zy_querySfql("h",_item).then(resp => {
					this.$bit.router.push('/ctt/ziyuan/h/change',{
						type:'zybg',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh,
						ywdl:this.ywdl,
						item:_item,
					},true)
				});
			},
			//拆分
			goSplit(_item){
				this.$zy_querySfql("h",_item).then(resp => {
					this.$bit.router.push("/ctt/ziyuan/h/split", {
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
				if(this.$ctt_checkMerge(this.selectedItems, "h", "zxh")){
					let haveRight = false;//资源是否有权利
					await this.$zy_querySfql("h",this.selectedItems).catch(err => {
						haveRight = true;
					});
					if(haveRight){
						return false;
					}
					this.$store.commit('CTTYw/zy/clearOrigins')
					this.$store.commit('CTTYw/zy/setOrigins',this.selectedItems)
					this.$bit.router.push('/ctt/ziyuan/h/merge',{
						type:'zyhb',
						ywdl:this.ywdl,
						ywxh:this.ywxh
					},true)
				}
			},
			query () {
				this.drawer = ! this.drawer
				this.queryByPage()
			},
			clear () {
				this.zxh = null;
				this.zl = null;
				this.hxh = null;
			}
		}
	}
</script>

<style>
	.btnzIndex{
		z-index: 5 !important
	}
</style>
