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
							<bit-input auto-grow label="项目名称" v-model="item.xmmc" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" color="primary" @click="shanchu(item)">{{$CT.CLEAN}}</v-btn>
					<v-btn v-if="item.hdwzh != '首活动'" color="primary" @click="shenpi(item, 'back')">{{$CT.BACK}}</v-btn>
					<v-btn v-if="item.zt == 0" color="primary" @click="shenpi(item, 'submit')">{{$CT.SUBMIT}}</v-btn>
					<v-btn color="primary" @click="detail(item)">{{$CT.DETAIL}}</v-btn>
					<v-btn color="primary" @click="$ctt_goYwrz($router,item)">{{$CT.YWRZ}}</v-btn>
				</v-card-actions>
			</v-card>
			<v-card v-if="yewuItems.length == 0">
				<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
			</v-card>
		</div>
		<!-- 可操作的资源列表(新建、注销、变更、拆分、合并) -->
		<template v-if="ywdy.substring(ywdy.length-2) == 'tx' && versionType.indexOf('汉中') == -1">
			<div class="bit-title">
				<bit-title title="建设项目筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input label="项目坐落" v-model="zl" placeholder="支持模糊查询" clearable append-icon="mdi-magnify" @click:append="ziyuanFresh"></bit-input>
			</v-col>
			<div class="bit-title">
				<bit-title title="建设项目列表"></bit-title>
			</div>
			<div>
				<v-card v-show="!selectedFjzy||selectedFjzy===item.zddjdydm" class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-checkbox v-if="'hb_tx' == ywdy" v-model="item.checked" class="ctt_zy_checkbox" @change="checkboxBt(item,$event)"></v-checkbox>
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="项目编号" v-model="item.xmbh" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="项目名称" v-model="item.xmmc" disabled></bit-input>
							</v-col>
							<!-- <v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="总层数" v-model="item.zcs" disabled></bit-input>
							</v-col> -->
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="项目坐落" v-model="item.xmzl" disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn v-if="'zx_tx' == ywdy" color="primary" @click="goCancel(item)">
							注销
						</v-btn>
						<v-btn v-if="'bg_tx' == ywdy" color="primary" @click="goChange(item)">
							变更
						</v-btn>
						<v-btn v-if="'cf_tx' == ywdy" color="primary" @click="goSplit(item)">
							拆分
						</v-btn>
						<v-btn v-if="'xj_tx' == ywdy" color="primary" @click="zyDetail(item)">
							详情
						</v-btn>
						<!-- <v-btn color="primary" @click="lpb(item)">
							楼盘表
						</v-btn> -->
					</v-card-actions>
				</v-card>
				<v-card v-if="ziyuanItems.length == 0">
					<bit-empty :tip="$CT.LIST_SIZE_0_MSG_RES"></bit-empty>
				</v-card>
			</div>
		</template>
		<v-btn v-if="'xj_tx' == ywdy" color="blue darken-3" class="btn_fab_r_2" fab fixed dark right bottom @click="detail()">
			新建
		</v-btn>
		<v-btn v-if="'hb_tx' == ywdy" color="blue darken-3" class="btn_fab_r_2" fab fixed dark right bottom @click="goMerge()">
			合并
		</v-btn>
		<div v-if="dialog.flag">
			<bit-res-txyj :click_item="click_item" @doFresh="doFresh" :dialog="dialog" width="80%"></bit-res-txyj>
		</div>
	</v-container>
</template>

<script>
	import Vue from 'vue';
	import {
		zy_querybycjrdwmc_all,
		zyyw_querylistBydwmc,
	} from '@/apis/ctt-yw/zy.js'
	
	export default {
		data: () => ({
			ywdl: null,
			ywxh: null,
			selectedFjzy: null,
			yewuItems: [],
			ziyuanItems: [],
			selectedItems: [],
			ywdy:'',
			click_item:{},
			dialog:{
				flag:false
			},
			zl:null,
			versionType: window.baseConfig.versionType
		}),
		created() {
			this.$getTop()
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			this.ywdy = this.$route.query.ywdy;
			this.setTitle()
			if('xj_tx' == this.ywdy && Vue.prototype.if_entered_detail != true && this.$CT.ADD_GO_DETAIL){//没有进入过详情界面
				this.$bit.router.push('/ctt/res/jsxm/yw/detail',{
					ywdy:this.ywdy,
					ywdl:this.ywdl,
					ywxh:this.ywxh,
				},true)
			}else{
				//进入过了，这里再次重置
				Vue.prototype.if_entered_detail = false;
				this.yewuFresh();
				if(this.ywdy.substring(this.ywdy.length-2) == 'tx' && this.versionType.indexOf('汉中') == -1){
					this.ziyuanFresh();
				}
			}
		},
		computed: {},
		methods: {
			//AppBar
			setTitle(){
				if ('bg_tx' == this.ywdy) {
					this.$setAppBar("建设项目变更填写")
				} else if ('bg_sh' == this.ywdy) {
					this.$setAppBar("建设项目变更审核")
				} else if ('zx_tx' == this.ywdy) {
					this.$setAppBar("建设项目注销填写")
				} else if ('zx_sh' == this.ywdy) {
					this.$setAppBar("建设项目注销审核")
				} else if ('xj_tx' == this.ywdy) {
					this.$setAppBar("建设项目新建填写")
				} else if ('xj_sh' == this.ywdy) {
					this.$setAppBar("建设项目新建审核")
				} else if ('cf_tx' == this.ywdy) {
					this.$setAppBar("建设项目拆分填写")
				} else if ('cf_sh' == this.ywdy) {
					this.$setAppBar("建设项目拆分审核")
				} else if ('hb_tx' == this.ywdy) {
					this.$setAppBar("建设项目合并填写")
				} else if ('hb_sh' == this.ywdy) {
					this.$setAppBar("建设项目合并审核")
				}else {
					this.$setAppBar("建设项目")
				}
			},
			//业务待处理列表
			yewuFresh() {
				zyyw_querylistBydwmc(this.ywxh, 'jsxm', 1, this.$CT.PAGESIZI_YEWU, {
					zt: 0,
					zylx: "jsxm"
				}).then(resp => {
					this.yewuItems = resp.rows
				})
			},
			//可操作的资源列表
			ziyuanFresh() {
				let postData = {
					jzhwzht: this.jzhwzht,
					xmzl: this.zl,
					xmmc: this.xmmc,
					zxh: this.zxh,
				}
				zy_querybycjrdwmc_all('jsxm', postData).then(resp => {
					this.ziyuanItems = resp.rows
				})
			},
			//过滤资源信息
			checkboxBt(_item,checkbox){
				if(checkbox){
					this.selectedFjzy=_item.zddjdydm
				}else{
					if(this.checkItemNum().length<1){
						this.selectedFjzy=null
					}
				}
			},
			//返回ziyuanItems中选中的数据
			checkItemNum(){
				let arr = []
				for(let i of this.ziyuanItems){
					if(i.checked){
						arr.push(i)
					}
				}
				return arr
			},
			//审批
			shenpi(item, handle) {
				this.click_item = item;
				this.click_item.handle = handle;
				this.dialog.flag = true;
				console.log(this.click_item)
			},
			doFresh(flag){
				if(flag){
					this.yewuFresh();
				}
			},
			//业务删除
			shanchu(item){
				this.$ctt_deleteYw("jsxm", item.ywbh, ()=>{this.yewuFresh();this.ziyuanFresh()});
			},
			// 详情
			detail(_item) {
				if (_item) {
					if ('hb_tx' == this.ywdy || 'hb_sh' == this.ywdy) { //合并
						this.$bit.router.push('/ctt/res/jsxm/merge', {
							ywdy: this.ywdy,
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else if ('cf_tx' == this.ywdy || 'cf_sh' == this.ywdy) { //拆分
						this.$bit.router.push('/ctt/res/jsxm/split', {
							ywdy: this.ywdy,
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else if ('bg_tx' == this.ywdy || 'bg_sh' == this.ywdy) { //变更
						this.$bit.router.push('/ctt/res/jsxm/change', {
							ywdy: this.ywdy,
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else {
						this.$bit.router.push('/ctt/res/jsxm/detail', {
							ywdy: this.ywdy,
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					}
				} else {
					this.$bit.router.push('/ctt/res/jsxm/yw/detail', {
						ywdy: this.ywdy,
						ywdl: this.ywdl,
						ywxh: this.ywxh,
					}, true)
				}
			},
			zyDetail(_item) {
				this.$bit.router.push('/ctt/res/jsxm/detail', {
					type: 'zyxx',
					ywdy: this.ywdy,
					ywxh: this.ywxh,
					xh: _item.xh,
				}, true)
			},
			lpb(_item){
				this.$bit.router.push('/ctt/res/lpb/lpb', {
					item:_item
				}, true)
			},
			//注销
			goCancel(_item) {
				console.log('打印待注销数据:', _item)
				this.$zy_querySfql("jsxm", _item).then(resp => {
					this.$bit.router.push('/ctt/res/jsxm/yw/detail', {
						ywdy: this.ywdy,
						ywdl: this.ywdl,
						ywxh: this.ywxh,
						xh: _item.xh,
					}, true)
				});
			},
			//变更
			goChange(_item) {
				console.log('打印待变更数据:', _item)
				this.$zy_querySfql("jsxm", _item).then(resp => {
					this.$bit.router.push('/ctt/res/jsxm/change', {
						ywdy: this.ywdy,
						ywxh: this.ywxh,
						ywdl: this.ywdl,
						item: _item,
					}, true)
				});
			},
			//拆分
			goSplit(_item) {
				this.$zy_querySfql("jsxm", _item).then(resp => {
					this.$bit.router.push("/ctt/res/jsxm/split", {
						ywdy: this.ywdy,
						ywxh: this.ywxh,
						ywdl: this.ywdl,
						item: _item,
					}, true);
				});
			},
			/**
			 * 合并
			 */
			async goMerge() {
				let selectedItems=this.checkItemNum()
				if (this.$ctt_checkMerge(selectedItems, "jsxm", "zddjdydm")) {
					for (let i = 0; i < selectedItems.length - 1; i++) {
						if (selectedItems[i].jzhwzht != selectedItems[i + 1].jzhwzht) {
							this.$message.error('待合并幢建筑物状态需一致,请确认')
							return false
						}
					}
					let haveRight = false; //资源是否有权利
					await this.$zy_querySfql("jsxm", selectedItems).catch(err => {
						haveRight = true;
					});
					if (haveRight) {
						return false;
					}
					this.$store.commit('CTTYw/zy/clearOrigins')
					this.$store.commit('CTTYw/zy/setOrigins', selectedItems)
					this.$bit.router.push('/ctt/res/jsxm/merge', {
						ywdy: this.ywdy,
						ywdl: this.ywdl,
						ywxh: this.ywxh
					}, true)
				}
			},
			submit() {
				this.drawer = !this.drawer;
				this.yewuFresh()
				if(this.versionType.indexOf('汉中') == -1){this.ziyuanFresh()}
			},
			clear() {
				this.jzhwzht = null;
				this.zl = null;
				this.xmmc = null;
				this.zxh = null;
			},
		}
	}
</script>

<style>
</style>
