<template>
	<v-container fluid>
		<template>
			<div class="bit-title"><bit-title title="业务区"></bit-title></div>
			<div class="modules-content" v-for="(yw, index) in ywItems" :key="index">
				<v-card class="pt-6" outlined>
					<!-- <v-btn class="del-btn" depressed text color="error" @click="shanchu(yw)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
					<v-card-text class="pa-2 pb-3">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input label="业务编号" v-model="yw.ywbh" disabled></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input label="单元" v-model="yw.dy" disabled></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input label="室号/部位" v-model="yw.fh" disabled></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
								<bit-input auto-grow label="坐落" v-model="yw.zl" disabled></bit-input>
							</v-col>
						</v-row>
						
					</v-card-text>
					<v-card-actions>
						<!-- <v-spacer></v-spacer> -->
							<!-- <v-btn v-if="yw.zt == 0 && yw.hdwzh == '首活动'" x-large color="primary" @click="shanchu(yw)">
								删除
							</v-btn> -->
							<v-btn v-if="yw.zt == 0 && yw.hdwzh != '首活动'" x-large color="primary" @click="huitui(yw)">
								回退
							</v-btn>
							<v-btn v-if="yw.zt == 0" x-large color="primary" @click="tijiao(yw)">
								提交
							</v-btn>
							<v-btn x-large color="primary" @click="detail(yw)">
								详细
							</v-btn>
					</v-card-actions>
				</v-card>
			</div>
		</template>
		<v-btn v-if="ywxh==8023" color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark right bottom @click="detail()">
			新建
		</v-btn>
		
		<template v-if="ywdl!=6708">
			<div class="bit-title"><bit-title title="资源区"></bit-title></div>
			<div class="modules-content" v-for="(zy, index) in zyItems" :key="index">
				<v-card class="pt-6" outlined>
					<v-card-text class="pa-2 pb-3">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input label="户序号" v-model="zy.hxh" disabled></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input label="建筑物状态" v-model="zy.qxfmc" disabled></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input label="建筑面积" v-model="zy.jzmj" disabled></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
								<bit-input label="幢坐落" v-model="zy.zhzl" auto-grow disabled></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
								<bit-input label="户坐落" v-model="zy.zl" auto-grow disabled></bit-input>
							</v-col>
						</v-row>
						
					</v-card-text>
					<v-card-actions>
						<!-- <v-spacer></v-spacer> -->
							<!-- <v-btn v-if="ywxh!=8033 && ywxh!=8043" class="ml-1" color="green lighten-4" small rounded @click="zyDetail(zy)">
								详细
							</v-btn>
							<v-btn v-if="ywxh==8033" class="ml-1" color="blue lighten-4" small rounded @click="goCancel(zy)">
								注销
							</v-btn>
							<v-btn v-if="ywxh==8043" class="ml-1" color="blue lighten-4" small rounded @click="goChange(zy)">
								变更
							</v-btn>
							<v-btn v-if="ywxh==8063" class="ml-1" color="blue lighten-4" small rounded @click="goSplit(zy)">
								拆分
							</v-btn> -->
					</v-card-actions>
				</v-card>
			</div>
		</template>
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
			// index: null,
			// zyIndex: null,
			ywxh: null,
			ywdl: null,
			zyItems: [],
			ywItems: [],
			
		}),
		created() {
			console.log("户新建",Vue.prototype.if_entered_detail)
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			console.log(this.ywxh)
			if (this.ywdl == 6708 && this.ywxh == 8023) {
				this.$setAppBar("户新建-填写")
			} else if (this.ywdl == 6708 && this.ywxh == 8028) {
				this.$setAppBar("户新建-审核")
			} else {
				this.$setAppBar("户")
			}
			
			// if(this.ywxh==8023){//新建填写
			// 	if(Vue.prototype.if_entered_detail != true){//没有进入过详情界面
			// 		this.$bit.router.push('/ctt/res/h/yw/detail',{
			// 			type:'zyxj',//区分资源列表中详细和注销与变更的
			// 			ywxh:this.ywxh
			// 		},true)
			// 	}else{
			// 		//进入过了，这里再次重置
			// 		Vue.prototype.if_entered_detail = false;
			// 	}
			// }
			// if(this.ywxh==8028 || this.ywxh==8038 || this.ywxh==8048 || this.ywxh==8058 || this.ywxh==8068){//审核的阶段
			// 	this.qhbtn = 0;
			// 	this.activeBtn = 0;
			// }
			
			//初始化筛选区域的下拉框幢数据
			// zy_querybycjrdwmc_all('zh1').then(res => {
			// 	if(res && res.rows && res.rows.length>0){
			// 		this.zxhItems = res.rows
			// 	}
			// })
			this.queryByPage()
			
		},
		computed: {
			//对数据项进行数据字典转换等出来
		},
		methods: {
			// 分页查询
			queryByPage() {
				
				this.ywItems = []
				/**
				 * 业务查询列表
				 */
				let ywxh = this.ywxh
				let postData = {}
				postData.zylx = "h"
				postData.zt = "0"
				zyyw_querylistBydwmc(ywxh,'h', 1, 100, postData).then(resp => {
					this.ywItems = resp.rows
				})
				
				if(this.ywdl != "6708"){
					this.zyItems = []
					let postData = {
						zxh: this.zxh?this.zxh:null,
						zl : this.zl,
						hxh : this.hxh,
					}
					// zy_querybycjrdwmc_all('h').then(resp => {
					// 	console.log(typeof(resp))
					// 	console.log(resp.rows)
					// 	console.log(typeof(resp.rows))
						
					// 	this.zyItems = resp.rows
					// 	console.log(this.zyItems)
					// 	// this.zyItems = JSON.stringify(resp.rows)
					// })
					
					zy_querybycjrdwmc('h', "100", "10", postData).then(resp => {
						this.zyItems = resp.rows
						console.log(resp)
					})
				}
				
			},
			//业务删除
			shanchu(item){
				this.$ctt_deleteYw("h", item.ywbh, ()=>{this.queryByPage()});
			},
			//提交
			tijiao(item) {
				this.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.queryByPage()
				})
			},
			//回退
			huitui(item) {
				this.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.queryByPage()
				})
			},
			// 详情
			detail(_item) {
				console.log(_item)
				
				if(_item){
					let cs = 'fk'
					if(_item.bzmc == '填写'){
						cs = 'tx'
					}
					if(this.ywdl == 6723){//合并
						this.$bit.router.push('/ctt/res/h/merge',{
							type:cs,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else if(this.ywdl == 6728){//拆分
						this.$bit.router.push('/ctt/res/h/split',{
							type:cs,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else if(this.ywdl == 6718){//变更
						this.$bit.router.push('/ctt/res/h/change',{
							type:cs,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else{
						this.$bit.router.push('/ctt/res/h/yw/detail',{
							type:cs,
							ywbh:_item.ywbh,
							ywxh:this.ywxh,
						},true)
					}
				}else{
					this.$bit.router.push('/ctt/res/h/yw/detail',{
						type:'zyxj',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh
					},true)
				}
			},
			zyDetail(_item){
				this.$bit.router.push('/ctt/res/h/detail',{
					type:'zyxx',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
					hxh:_item.hxh
				},true)
			},
			//注销
			goCancel(_item){
				console.log('打印待注销数据:',_item)
				this.$zy_querySfql("h",_item).then(resp => {
					this.$bit.router.push('/ctt/res/h/yw/detail',{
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
					this.$bit.router.push('/ctt/res/h/change',{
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
					this.$bit.router.push("/ctt/res/h/split", {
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
					this.$bit.router.push('/ctt/res/h/merge',{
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

<style lang="scss" scoped>
    .modules-content {
    	margin: 8px auto;
    }
    .zj-title {
    	padding: 0 10px;
    	color: #999;
    }
    .add-btn{
    	min-width: initial !important;
    	padding: 0 !important;
    }
    .del-btn{
    	position: absolute;
    	right: 5px;
    	top: 2px;
    	z-index: 1;
    	min-width: initial !important;
    	padding: 0 !important;
    }
	.btnzIndex{
		z-index: 5 !important
	}
</style>