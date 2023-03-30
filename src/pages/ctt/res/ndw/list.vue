<template>
	<v-container fluid>
		<div class="bit-title">
			<bit-title :title="$CT.TITLE_YWCL">
				<!-- <template slot="btn">
					<v-btn depressed text color="primary" @click="yewuFresh">
						<v-icon size="18">mdi-refresh</v-icon>
						<span style="line-height: 20px;">刷新</span>
					</v-btn>
				</template> -->
			</bit-title>
		</div>
		<template v-if="ywxh==7648" >
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
						<template>
							<bit-input class="search-input" v-model="searchData" auto-grow  placeholder="请输入..." clearable></bit-input>
						</template>
						<v-card-actions class="d-flex justify-space-around">
							<v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary" >
							    <v-icon  size="20" style="width: 35px; margin-top: 4px; margin-left:-10px;text-align:center;">mdi-magnify</v-icon>
							    搜索
							</v-btn>
						</v-card-actions>
			              
					</div>
				</div>
			</div>
		</template>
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
						<v-col cols="12" sm="12" md="6" lg="4" v-if="ywxh==7648">
							<bit-input auto-grow label="行政区划" v-model="item.ssxzqhmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="单位名称" v-model="item.dwqch" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<!-- <v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" class="primary" @click="shanchu(item)">{{$CT.CLEAN}}</v-btn> -->
					<v-btn v-if="item.hdwzh != '首活动'" color="primary" @click="shenpi(item, 'back')">{{$CT.BACK}}</v-btn>
					<v-btn v-if="item.zt == 0 && ywxh !=7643" color="primary" @click="shenpi(item, 'submit')">{{$CT.SUBMIT}}</v-btn>
					<v-btn color="primary" @click="detail(item)">{{$CT.DETAIL}}</v-btn>
					<v-btn color="primary" @click="$ctt_goYwrz($router,item)">{{$CT.YWRZ}}</v-btn>
				</v-card-actions>
			</v-card>
			<v-card v-if="yewuItems.length == 0">
				<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
			</v-card>
		</div>
		
		<!-- 可操作的资源列表(新建、注销、变更、拆分、合并) -->
		<template v-if="ywxh==7643 || ywxh==7653 || ywxh==7663 || ywxh==7673 || ywxh==7683">
			<div class="bit-title">
				<bit-title title="单位筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input label="单位名称" v-model="dwqch" placeholder="支持模糊查询" clearable append-icon="mdi-magnify" @click:append="ziyuanFresh"></bit-input>
			</v-col>
			<div class="bit-title">
				<bit-title title="单位列表"></bit-title>
			</div>
			<div style="margin-bottom:80px">
				<v-card v-show="!selectedFjzy||selectedFjzy===item.fjdwxh" class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-checkbox v-if="ywxh==7673" v-model="item.checked" class="ctt_zy_checkbox" @change="checkboxBt(item,$event)"></v-checkbox>
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="单位全称" v-model="item.dwqch" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="所属行业" v-model="item.sshy" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="单位类别" v-model="item.dwlb" disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn v-if="ywxh==7653" color="primary" @click="goCancel(item)">
							注销
						</v-btn>
						<v-btn v-if="ywxh==7663" color="primary" @click="goChange(item)">
							变更
						</v-btn>
						<v-btn v-if="ywxh==7683" color="primary" @click="goSplit(item)">
							拆分
						</v-btn>
						<v-btn v-if="ywxh==7643" color="primary" @click="zyDetail(item)">
							详情
						</v-btn>
					</v-card-actions>
				</v-card>
				<v-card v-if="ziyuanItems.length == 0">
					<bit-empty :tip="$CT.LIST_SIZE_0_MSG_RES"></bit-empty>
				</v-card>
			</div>
		</template>
		<div class='b-btn' v-if="ywxh==7643">
		    <v-btn style='height: 40px;' class="mb-1 ml-2 mt-1" color="primary" @click="detail()">新建单位</v-btn>
		</div>
		<v-btn v-if="ywxh==7673" color="blue darken-3" class="btn_fab_r_2" fab fixed dark right bottom @click="goMerge()">
			合并
		</v-btn>
		<div v-if="dialog.flag">
			<bit-res-txyj :click_item="click_item" @doFresh="doFresh" :dialog="dialog" :handle="handle"></bit-res-txyj>
		</div>
	</v-container>
</template>

<script>
	import Vue from 'vue';
	import {
		zy_querybycjrdwmc_all,
		zyyw_querylistBydwmc
	} from '@/apis/ctt-yw/zy.js'

	export default {
		data: () => ({
			versionType:window.baseConfig.versionType,
			ywdl: null,
			ywxh: null,
			dwqch:null,
			selectedFjzy: null,
			yewuItems: [],
			ziyuanItems: [],
			selectedItems: [],
			ywdy:'',
			searchData:"",
			click_item:{},
			dialog:{
				flag:false
			},
			handle:""
		}),
		created() {
			if(!sessionStorage.getItem('dwzcts')&&this.$route.query.ywxh==7643){
				sessionStorage.setItem('dwzcts','true')
				this.$confirm('开发企业、中介机构、房地产管理部门等人员根据需要进行注册!',[
					{
						text:'返回',
						onPress:()=>{
							this.$router.push('/index')
						}
					},
					{
						text:'知悉',
						onPress:()=>{
							this.$getTop()
							this.ywdl = this.$route.query.ywdl;
							this.ywxh = this.$route.query.ywxh;
							this.setTitle()
							if(this.ywxh==7643&&Vue.prototype.if_entered_detail != true && this.$CT.ADD_GO_DETAIL){//没有进入过详情界面
								this.$bit.router.push('/ctt/res/ndw/yw/detail',{
									ywdl:this.ywdl,
									ywxh:this.ywxh,
								},true)
							}else{
								//进入过了，这里再次重置
								Vue.prototype.if_entered_detail = false;
								if(this.versionType.indexOf('重庆') != -1 && this.ywxh == 7648){
									this.searchDataFn();
								}else{
									this.yewuFresh();
								}
								if(this.ywxh == 7643 || this.ywxh == 7653 || this.ywxh == 7663 || this.ywxh == 7673 || this.ywxh == 7683){
									this.ziyuanFresh();
								}
							}
						}
					}
				])
			}else{
				this.$getTop()
				this.ywdl = this.$route.query.ywdl;
				this.ywxh = this.$route.query.ywxh;
				this.setTitle()
				if(this.ywxh==7643&&Vue.prototype.if_entered_detail != true && this.$CT.ADD_GO_DETAIL){//没有进入过详情界面
					this.$bit.router.push('/ctt/res/ndw/yw/detail',{
						ywdl:this.ywdl,
						ywxh:this.ywxh,
					},true)
				}else{
					//进入过了，这里再次重置
					Vue.prototype.if_entered_detail = false;
					if(this.versionType.indexOf('重庆') != -1 && this.ywxh == 7648){
						this.searchDataFn();
					}else{
						this.yewuFresh();
					}
					if(this.ywxh == 7643 || this.ywxh == 7653 || this.ywxh == 7663 || this.ywxh == 7673 || this.ywxh == 7683){
						this.ziyuanFresh();
					}
				}
			}
		},
		computed: {},
		methods: {
			//AppBar
			setTitle(){
				if (this.ywxh == 7643) {
					this.$setAppBar("单位新建填写")
				} else if (this.ywxh == 7648) {
					this.$setAppBar("单位新建审核")
				} else if (this.ywxh == 7663) {
					this.$setAppBar("单位变更填写")
				} else if (this.ywxh == 7668) {
					this.$setAppBar("单位变更审核")
				} else if (this.ywxh == 7683) {
					this.$setAppBar("单位拆分填写")
				} else if (this.ywxh == 7688) {
					this.$setAppBar("单位拆分审核")
				} else if (this.ywxh == 7673) {
					this.$setAppBar("单位合并填写")
				} else if (this.ywxh == 7678) {
					this.$setAppBar("单位合并审核")
				} else if (this.ywxh == 7653) {
					this.$setAppBar("单位注销填写")
				} else if (this.ywxh == 7658) {
					this.$setAppBar("单位注销审核")
				} else {
					this.$setAppBar("单位")
				}
			},
			//搜索时点击的方法
			searchDataFn(){
			    this.$loading.show()
			    this.pageInfo={
			        currPageNo : 1,
				    pageSize : 20,
			    },
			    //this.$http.post('/bms/search/pageSearch',{query:this.searchData,"currPageNo": 1, "pageSize": 20, hddyxh:this.ywxh, zt:0}).then(res=>{
				this.$http.post('/bms/search/pageSearchNew',{query:this.searchData,"currPageNo": 1, "pageSize": 40, hddyxh:this.ywxh, zt:0}).then(res=>{
			        this.$loading.hide()
					this.yewuItems = []
			        this.yewuItems = res.rows
					this.pagetotel  = res.total
					if(res.rows.length>0){
						this.pageInfoIndex = 1
					}
			    })
			},
			//业务待处理列表
			yewuFresh() {
				zyyw_querylistBydwmc(this.ywxh, 'dw', 1, this.$CT.PAGESIZI_YEWU, {
					zt: 0,
					zylx: "dw"
				}).then(resp => {
					this.yewuItems = resp.rows
				})
			},
			//可操作的资源列表
			ziyuanFresh() {
				let postData = {
					dwqch:this.dwqch,
					zjhm:this.zjhm,
				}
				zy_querybycjrdwmc_all('dw', postData).then(resp => {
					this.ziyuanItems = resp.rows;
				})
			},
			//过滤资源信息
			checkboxBt(_item,checkbox){
				if(checkbox){
					this.selectedFjzy=_item.zdxh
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
			//打开审批对话框，数据预处理
			shenpi(item, handle) {
				this.click_item = item;
				this.click_item.handle = handle;
				this.click_item.ywxh = this.ywxh;
				this.dialog.flag = true;
			},
			doFresh(flag){
				if(flag){
					if(this.versionType.indexOf('重庆') != -1 && this.ywxh == 7648){
						this.searchDataFn();
					}else{
						this.yewuFresh();
					}
				}
			},
			//业务删除
			shanchu(item){
				this.$ctt_deleteYw("dw", item.ywbh, ()=>{this.yewuFresh();this.ziyuanFresh()});
			},
			// 详情
			detail(_item) {
				if(_item){
					if(this.ywdl == 6533){//单位合并
						this.$bit.router.push('/ctt/res/ndw/merge',{
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else if(this.ywdl == 6538){//单位拆分
						this.$bit.router.push('/ctt/res/ndw/split',{
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else if(this.ywdl == 6528){//变更
						this.$bit.router.push('/ctt/res/ndw/change',{
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else{
						this.$bit.router.push('/ctt/res/ndw/yw/detail',{
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}
				}else{
					this.$bit.router.push('/ctt/res/ndw/yw/detail',{
						ywdl: this.ywdl,
						ywxh: this.ywxh,
					},true)
				}
			},
			zyDetail(_item){
				console.log('打印资源详细数据:',_item)
				this.$bit.router.push('/ctt/res/ndw/detail',{
					type: 'zyxx',
					ywxh:this.ywxh,
					dwxh:_item.dwxh,
				},true)
			},
			//注销
			goCancel(_item){
				console.log('打印待注销数据:',_item)
				this.$zy_querySfql("dw",_item).then(resp => {
					this.$bit.router.push('/ctt/res/ndw/yw/detail',{
						ywdl:this.ywdl,
						ywxh:this.ywxh,
						dwxh:_item.dwxh,
					},true)
				});
			},
			//变更
			goChange(_item){
				console.log('打印待变更数据:',_item)
				this.$zy_querySfql("dw",_item).then(resp => {
					this.$bit.router.push('/ctt/res/ndw/change',{
						ywxh:this.ywxh,
						ywdl:this.ywdl,
						item:_item,
					},true)
				});
			},
			//拆分
			goSplit(_item){
				this.$zy_querySfql("dw",_item).then(resp => {
					this.$bit.router.push("/ctt/res/ndw/split", {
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
				let selectedItems=this.checkItemNum()
				if(this.$ctt_checkMerge(selectedItems, "dw", "fjdwxh")){
					let haveRight = false;//资源是否有权利
					await this.$zy_querySfql("dw",selectedItems).catch(err => {
						haveRight = true;
					});
					if(haveRight){
						return false;
					}
				 	this.$store.commit('CTTYw/base/clearArray')
				 	this.$store.commit('CTTYw/base/setArray',selectedItems)
					this.$bit.router.push('/ctt/res/ndw/merge',{
						ywdl:this.ywdl,
						ywxh:this.ywxh
					},true)
				 }
			},
			submit () {
				this.drawer = ! this.drawer;
				this.yewuFresh()
				this.ziyuanFresh()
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
.b-btn{
    height: 80px;
    width: 100%;
    display: flex;
    position: fixed;
    bottom: 0px;
    left: 0px;
    justify-content: center;
    align-items: center;
    background: #fff;
}


@media screen and (min-width: 1750px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
		margin-top: 6px;
		.r {
			width: 80%;
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: nowrap;
			padding: 0 8px;
			margin-bottom: 10px;
			.search-input {
				flex: 2;
				margin-right: 20px;
			}
		}
	}
}
@media screen and (max-width: 961px) {
	.search-div {
		margin-top: 6px;
		.r {
			text-align: right;
		}
	}
}


</style>
