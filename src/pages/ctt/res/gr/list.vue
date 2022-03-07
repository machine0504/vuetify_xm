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
		<div v-if="yewuLoadSt != 'success'">
			<v-card min-height="250px">
				<v-skeleton-loader class="mb-6" type="article, actions"></v-skeleton-loader>
				<v-skeleton-loader class="mb-6" type="article, actions"></v-skeleton-loader>
			</v-card>
		</div>
		<div v-if="yewuLoadSt == 'success'">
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
							<bit-input auto-grow label="姓名" v-model="item.grqch" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" color="primary" @click="shanchu(item)">{{$CT.CLEAN}}</v-btn>
					<v-btn v-if="item.hdwzh != '首活动'" color="primary" @click="shenpi(item, 'back')">{{$CT.BACK}}</v-btn>
					<v-btn v-if="item.zt == 0" color="primary" @click="shenpi(item, 'submit')">{{$CT.SUBMIT}}</v-btn>
					<v-btn v-if="item.zt == 0 && ywxh !=7693" color="primary" @click="shenpi(item, 'submit')">{{$CT.SUBMIT}}</v-btn>
					<v-btn color="primary" @click="detail(item)">{{$CT.DETAIL}}</v-btn>
					<v-btn color="primary" @click="$ctt_goYwrz($router,item)">{{$CT.YWRZ}}</v-btn>
				</v-card-actions>
			</v-card>
			<v-card v-if="yewuItems.length == 0">
				<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
			</v-card>
		</div>
		<div class='b-btn' v-if="ywxh==7693">
		    <v-btn style='height: 40px;' class="mb-1 ml-2 mt-1" color="primary" @click="detail()">新建个人</v-btn>
		</div>
		<div v-if="dialog.flag">
			<bit-res-txyj :click_item="click_item" @doFresh="doFresh" :dialog="dialog" :handle="handle"></bit-res-txyj>
		</div>
		<!-- 可操作的资源列表 -->
		<template v-if="ywxh==7693 || ywxh==7703 || ywxh==7713">
			<div class="bit-title">
				<bit-title title="个人筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input label="姓名" v-model="grqch" placeholder="支持模糊查询" clearable append-icon="mdi-magnify" @click:append="ziyuanFresh"></bit-input>
			</v-col>
			<div class="bit-title">
				<bit-title title="个人列表"></bit-title>
			</div>
			<div v-if="ziyuanLoadSt != 'success'">
				<v-card min-height="250px">
					<v-skeleton-loader class="mb-6" type="article, actions"></v-skeleton-loader>
					<v-skeleton-loader class="mb-6" type="article, actions"></v-skeleton-loader>
				</v-card>
			</div>
			<div v-if="ziyuanLoadSt == 'success'">
				<v-card class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="姓名" v-model="item.grqch" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="证件类别" v-model="item.zjlb" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="证件号码" v-model="item.zjhm" disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn v-if="ywxh==7703" color="primary" @click="goCancel(item)">
							注销
						</v-btn>
						<v-btn v-if="ywxh==7713" color="primary" @click="goChange(item)">
							变更
						</v-btn>
						<v-btn v-if="ywxh==7693" color="primary" @click="zyDetail(item)">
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
		zy_querybycjrdwmc_all,
		zyyw_querylistBydwmc,
		zyBusinessDelete
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			yewuItems: [],
			ziyuanItems: [],
			ziyuanLoadSt: '',
			yewuLoadSt: '',
			ywdl: null,
			ywxh: null, //业务序号
			grqch:null,
			ywdy:'',
			click_item:{},
			dialog:{
				flag:false
			},
			handle:""
		}),
		created() {
			this.$getTop()
			this.ywdl = this.$route.query.ywdl
			this.ywxh = this.$route.query.ywxh
			this.setTitle()
			if(this.ywxh==7693&&Vue.prototype.if_entered_detail != true && this.$CT.ADD_GO_DETAIL){//没有进入过详情界面
				this.$bit.router.push('/ctt/res/gr/yw/detail',{
					type:'zyxj',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
				},true)
			}else{
				//进入过了，这里再次重置
				Vue.prototype.if_entered_detail = false;
				this.yewuFresh()
				if(this.ywxh==7693 || this.ywxh==7703 || this.ywxh==7713){
					this.ziyuanFresh()
				}
			}
		},
		computed: {},
		methods: {
			//设置标题
			setTitle(){
				if(this.ywxh == 7693){
					this.$setAppBar("个人新建填写")
				}else if(this.ywxh == 7698){
					this.$setAppBar("个人新建审核")
				}else if(this.ywxh == 7703){
					this.$setAppBar("个人注销填写")
				}else if(this.ywxh == 7708){
					this.$setAppBar("个人注销审核")
				}else if (this.ywxh == 7713) {
					this.$setAppBar("个人变更填写")
				}else if (this.ywxh == 7718) {
					this.$setAppBar("个人变更审核")
				}else {
					this.$setAppBar("个人")
				}
			},
			//业务待处理列表
			yewuFresh() {
				zyyw_querylistBydwmc(this.ywxh, 'gr', 1, this.$CT.PAGESIZI_YEWU, {
					zt: 0,
					zylx: "gr"
				}).then(resp => {
					this.yewuItems = resp.rows
					this.yewuLoadSt = 'success'
				})
			},
			//可操作的资源列表
			ziyuanFresh() {
				let postData = {
					grqch:this.grqch,
					zjhm:this.zjhm,
				}
				zy_querybycjrdwmc_all('gr', postData).then(resp => {
					this.ziyuanItems = resp.rows
					this.ziyuanLoadSt = 'success'
				})
			},
			//打开审批对话框，数据预处理
			shenpi(item, handle) {
				this.click_item = item;
				this.click_item.handle = handle;
				this.dialog.flag = true;
			},
			doFresh(flag){
				if(flag){
					this.yewuFresh();
				}
			},
			//业务删除
			shanchu(item){
				this.$ctt_deleteYw("gr", item.ywbh, ()=>{this.yewuFresh();this.ziyuanFresh()});
			},
			// 详情
			detail(_item) {
				if(_item){
					if(this.ywdl == 6553){//变更
						this.$bit.router.push('/ctt/res/gr/change',{
							ywbh:_item.ywbh,
							ywdl:this.ywdl,
							ywxh:this.ywxh,
						},true)
					}else{
						this.$bit.router.push('/ctt/res/gr/yw/detail',{
							ywbh:_item.ywbh,
							ywxh:this.ywxh,
						},true)
					}
				}else{
					this.$bit.router.push('/ctt/res/gr/yw/detail',{
						type:'zyxj',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh,
					},true)
				}
			},
			zyDetail(_item){
				this.$bit.router.push('/ctt/res/gr/yw/detail',{
					type:'zyxx',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
					grxh:_item.grxh,
				},true)
			},
			//注销
			goCancel(_item){
				console.log('打印待注销数据:',_item)
				this.$zy_querySfql("gr",_item).then(resp => {
					this.$bit.router.push('/ctt/res/gr/yw/detail',{
						type:'zyzx',//区分资源列表中详细和注销与变更的
						ywxh:this.ywxh,
						grxh:_item.grxh,
					},true)
				});
			},
			//变更
			goChange(_item){
				console.log('打印待变更数据:',_item)
				this.$zy_querySfql("gr",_item).then(resp => {
					this.$bit.router.push('/ctt/res/gr/change',{
						type:'zybg',
						ywxh:this.ywxh,
						ywdl:this.ywdl,
						item:_item,
					},true)
				});
			},
			submit () {
				this.drawer = ! this.drawer;
				this.queryByPage();
			},
			clear () {
				this.grqch = null;
				this.zjhm = null;
				this.grxh = null;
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
</style>
