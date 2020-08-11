<template>
	<v-container fluid>
		<div class="bit-title">
			<bit-title :title="$CT.TITLE_YWCL">
				<template slot="btn">
					<v-btn depressed text color="primary" @click="yewuFresh">
						<v-icon size="18">mdi-refresh</v-icon>
						<span style="line-height: 20px;">刷新</span>
					</v-btn>
				</template>
			</bit-title>
		</div>
		<div>
			<v-card class="mb-6 orange lighten-5" v-for="(item,index) in yewuItems" :key="index">
				<v-card-text class="py-0">
					<v-row>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="幢坐落" v-model="item.zhzl" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn v-if="item.hdwzh != '首活动'" x-large color="primary" @click="huitui(item)">回退</v-btn>
					<!-- <v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" x-large color="primary" @click="shanchu(item)">删除</v-btn> -->
					<v-btn v-if="item.zt == 0" x-large color="primary" @click="tijiao(item)">提交</v-btn>
					<v-btn x-large color="primary" @click="detail(item)">详情</v-btn>
				</v-card-actions>
			</v-card>
			<v-card v-if="yewuItems.length == 0">
				<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
			</v-card>
		</div>
		<v-btn v-if="'xj_tx' == ywdy" color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark right bottom @click="detail()">
			新建
		</v-btn>
		<v-btn v-if="'hb_tx' == ywdy" color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark right bottom @click="goMerge()">
			合并
		</v-btn>
		<!-- 可操作的资源列表 -->
		<template v-if="ywdy.substring(ywdy.length-2) == 'tx'">
			<div class="bit-title">
				<bit-title title="层列表"></bit-title>
			</div>
			<div>
				<v-card v-show="!selectedFjzy||selectedFjzy===item.ch" class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-checkbox v-if="'hb_tx' == ywdy" v-model="item.checked" class="ctt_zy_checkbox" @change="checkboxBt(item,$event)"></v-checkbox>
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="层序号" v-model="item.zrzh" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="自然起始层" v-model="item.zrqsc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="自然终止层" v-model="item.zrzzc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="层建筑面积" v-model="item.cjzmj" suffix="㎡" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="幢坐落" v-model="item.zl" disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn v-if="'zx_tx' == ywdy" x-large color="primary" @click="goCancel(item)">
							注销
						</v-btn>
						<v-btn v-if="'bg_tx' == ywdy" x-large color="primary" @click="goChange(item)">
							变更
						</v-btn>
						<v-btn v-if="'cf_tx' == ywdy" x-large color="primary" @click="goSplit(item)">
							拆分
						</v-btn>
						<v-btn v-if="'xj_tx' == ywdy" x-large color="primary" @click="zyDetail(item)">
							详情
						</v-btn>
					</v-card-actions>
				</v-card>
				<v-card v-if="ziyuanItems.length == 0">
					<bit-empty :tip="$CT.LIST_SIZE_0_MSG_RES"></bit-empty>
				</v-card>
			</div>
		</template>
	</v-container>
</template>

<script>
	import Vue from 'vue';
	import {
		zyyw_querylistBydwmc,zy_querybycjrdwmc,zy_querybycjrdwmc_all,zyBusinessDelete
	} from '@/apis/ctt-yw/zy.js'

	export default {
		data: () => ({
			//查询区域
			zl:null,
			zrzh: null,			
			yewuItems: [],
			ziyuanItems: [],
			headers:null,
			ywdl:null,
			ywxh:null,//业务序号
			selectedFjzy:null,
			ywdy:''
		}),
		created() {
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			this.ywdy = this.$route.query.ywdy;
			if ('bg_tx' == this.ywdy) {
				this.$setAppBar("层变更-填写")
			} else if ('bg_sh' == this.ywdy) {
				this.$setAppBar("层变更-审核")
			} else if ('zx_tx' == this.ywdy) {
				this.$setAppBar("层注销-填写")
			} else if ('zx_sh' == this.ywdy) {
				this.$setAppBar("层注销-审核")
			} else if ('xj_tx' == this.ywdy) {
				this.$setAppBar("层新建-填写")
			} else if ('xj_sh' == this.ywdy) {
				this.$setAppBar("层新建-审核")
			} else if ('cf_tx' == this.ywdy) {
				this.$setAppBar("层拆分-填写")
			} else if ('cf_sh' == this.ywdy) {
				this.$setAppBar("层拆分-审核")
			} else if ('hb_tx' == this.ywdy) {
				this.$setAppBar("层合并-填写")
			} else if ('hb_sh' == this.ywdy) {
				this.$setAppBar("层合并-审核")
			}else {
				this.$setAppBar("层")
			}
			if('xj_tx' == this.ywdy && Vue.prototype.if_entered_detail != true){//没有进入过详情界面
				this.$bit.router.push('/ctt/res/c1/yw/detail',{
					ywdy:this.ywdy,
					type:'zyxj',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
				},true)
			}else{
				//进入过了，这里再次重置
				Vue.prototype.if_entered_detail = false;
				console.log()
				this.yewuFresh()
				if(this.ywdy.substring(this.ywdy.length-2) == 'tx'){
					this.ziyuanFresh()
				}
			}
		},
		computed: {
			//对数据项进行数据字典转换等出来
		},
		methods: {
			checkboxBt(_item,checkbox){
				if(checkbox){
					this.selectedFjzy=_item.ch
				}else{
					if(this.checkItemNum().length<1){
						this.selectedFjzy=null
					}
				}
			},
			//业务待处理列表
			yewuFresh() {
				zyyw_querylistBydwmc(this.ywxh, 'c1', 1, this.$CT.PAGESIZI_YEWU, {
					zt: 0,
					zylx: "c1"
				}).then(resp => {
					this.yewuItems = resp.rows
				})
			},
			//可操作的资源列表
			ziyuanFresh() {
				let postData = {
					// zl: this.zl,
					// zrzh: this.zrzh,
				}
				zy_querybycjrdwmc_all('c1', postData).then(resp => {
					this.ziyuanItems = resp.rows
				})
			},
			//业务删除
			shanchu(item){
				this.$ctt_deleteYw("c1", item.ywbh, ()=>{this.yewuFresh()});
			},
			//提交
			tijiao(item) {
				this.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.yewuFresh()
				})
			},
			//回退
			huitui(item) {
				this.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.yewuFresh()
				})
			},
			// 详情
			detail(_item) {
				if(_item){
					if('hb_tx' == this.ywdy || 'hb_sh' == this.ywdy){//层合并
						this.$bit.router.push('/ctt/res/c1/merge',{
							ywdy:this.ywdy,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else if('cf_tx' == this.ywdy || 'cf_sh' == this.ywdy){//层拆分
						this.$bit.router.push('/ctt/res/c1/split',{
							ywdy:this.ywdy,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else if('bg_tx' == this.ywdy || 'bg_sh' == this.ywdy){//变更
						this.$bit.router.push('/ctt/res/c1/change',{
							ywdy:this.ywdy,
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else{
						this.$bit.router.push('/ctt/res/c1/yw/detail',{
							ywdy:this.ywdy,
							ywbh:_item.ywbh,
							ywxh:this.ywxh,
						},true)
					}
				}else{
					this.$bit.router.push('/ctt/res/c1/yw/detail',{
						ywdy:this.ywdy,
						type:'zyxj',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh,
					},true)
				}
			},
			zyDetail(_item){
				this.$bit.router.push('/ctt/res/c1/yw/detail',{
					type:'zyxx',//区分资源列表中详细和注销与变更的
					ywdy:this.ywdy,
					ywxh:this.ywxh,
					zrzh:_item.zrzh,
				},true)
			},
			//注销
			goCancel(_item){
				console.log('打印待注销数据:',_item)
				this.$zy_querySfql("c1",_item).then(resp => {
					this.$bit.router.push('/ctt/res/c1/yw/detail',{
						type:'zyzx',//区分资源列表中详细和注销与变更的
						ywdy:this.ywdy,
						ywxh:this.ywxh,
						zrzh:_item.zrzh,
					},true)
				});
			},
			//变更
			goChange(_item){
				console.log('打印待变更数据:',_item)
				this.$zy_querySfql("c1",_item).then(resp => {
					this.$bit.router.push('/ctt/res/c1/change',{
						type:'zybg',//区分资源列表中详细和注销与变更的
						ywdy:this.ywdy,
						ywxh:this.ywxh,
						ywdl:this.ywdl,
						item:_item,
					},true)
				});
			},
			//拆分
			goSplit(_item){
				this.$zy_querySfql("c1",_item).then(resp => {
					this.$bit.router.push("/ctt/res/c1/split", {
						type:'zycf',
						ywdy:this.ywdy,
						ywxh:this.ywxh,
						ywdl:this.ywdl,
						item:_item,
					}, true);
				});
			},
			/**
			 * 返回ziyuanItems中选中的数据
			 */
			checkItemNum(){
				let arr = []
				for(let i of this.ziyuanItems){
					if(i.checked){
						arr.push(i)
					}
				}
				return arr
			},
			/**
			 * 合并
			 */
			async goMerge(){
				let selectedItems=this.checkItemNum()
				if(this.$ctt_checkMerge(selectedItems, "c1", "ch")){
					let haveRight = false;//资源是否有权利
					await this.$zy_querySfql("c1",selectedItems).catch(err => {
						haveRight = true;
					});
					if(haveRight){
						return false;
					}
				 	this.$store.commit('CTTYw/zy/clearOrigins')
					this.$store.commit('CTTYw/zy/setOrigins',selectedItems)
					this.$bit.router.push('/ctt/res/c1/merge',{
						type:'zyhb',
						ywdy:this.ywdy,
						ywdl:this.ywdl,
						ywxh:this.ywxh
					},true)
				 }
			},
			submit () {
				this.drawer = ! this.drawer;
				this.queryByPage();
			},
			clear () {
				this.zl = null;
				this.zrzh = null;
			},
		}
	}
</script>

<style>
</style>
