<template>
	<v-container fluid>
		<div class="bit-title">
			<bit-title :title="$CT.TITLE_YWCL">
				<template slot="btn">
					<v-btn depressed text color="primary" @click="doFresh">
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
							<bit-input auto-grow label="期幢坐落" v-model="item.qzhzl" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="现幢坐落" v-model="item.xzhzl" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" color="primary" @click="shanchu(item)">{{$CT.CLEAN}}</v-btn>
					<v-btn v-if="item.hdwzh != '首活动'" color="primary" @click="shenpi(item, 'back')">{{$CT.BACK}}</v-btn>
					<v-btn v-if="item.zt == 0" color="primary" @click="shenpi(item, 'submit')">{{$CT.SUBMIT}}</v-btn>
					<v-btn v-if="ywdl==6733" color="primary" @click="ywDetail(item)">{{$CT.DETAIL}}</v-btn>
					<v-btn v-if="ywdl==6738" color="primary" @click="ywZxDetail(item)">{{$CT.DETAIL}}</v-btn>
					<v-btn color="primary" @click="$ctt_goYwrz($router,item)">{{$CT.YWRZ}}</v-btn>
				</v-card-actions>
			</v-card>
			<v-card v-if="yewuItems.length == 0">
				<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
			</v-card>
		</div>
		<!-- 可操作的资源列表 -->
		<template v-if="ywxh==8073">
			<div class="bit-title">
				<bit-title title="期幢筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input label="幢坐落" v-model="zl" placeholder="支持模糊查询" clearable append-icon="mdi-magnify" @click:append="ziyuanFresh"></bit-input>
			</v-col>
			<div class="bit-title">
				<bit-title title="期幢列表"></bit-title>
			</div>
			<div>
				<v-alert color="blue" border="left" elevation="2" colored-border dense icon="mdi-message-text">
					<strong>说明：幢的所有权人可以查询到自己名下的期幢，然后发起期转现新建业务。</strong>
				</v-alert>
				<v-card class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-row>
							<!-- <v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="项目名称" v-model="item.xmmc" disabled></bit-input>
							</v-col> -->
							<!-- <v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="建筑物状态" v-model="item.qxfmc" disabled></bit-input>
							</v-col> -->
							<!-- <v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="总层数" v-model="item.zcs" disabled></bit-input>
							</v-col> -->
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="小区/院号" v-model="item.xqyh" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn x-large color="primary" @click="goQzx(item)">
							期转现新建
						</v-btn>
					</v-card-actions>
				</v-card>
				<v-card v-if="ziyuanItems.length == 0">
					<bit-empty :tip="$CT.LIST_SIZE_0_MSG_RES"></bit-empty>
				</v-card>
			</div>
		</template>
		<!-- 可进行期转现注销的期转现新建业务 -->
		<template v-if="ywxh==8083">
			<div class="bit-title">
				<bit-title title="期转现新建业务列表"></bit-title>
			</div>
			<div>
				<v-card class="mb-6 blue lighten-5" v-for="(item,index) in qzxItems" :key="index">
					<v-card-text class="py-0">
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="期幢坐落" v-model="item.qzhzl" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="现幢坐落" v-model="item.xzhzl" disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn x-large color="primary" @click="qzxZxXjDetail(item)">
							期转现注销
						</v-btn>
					</v-card-actions>
				</v-card>
				<v-card v-if="qzxItems.length == 0">
					<bit-empty :tip="$CT.LIST_SIZE_0_MSG_RES"></bit-empty>
				</v-card>
			</div>
		</template>
		<div v-if="dialog.flag">
			<bit-res-txyj :click_item="click_item" @doFresh="doFreshs" :dialog="dialog"></bit-res-txyj>
		</div>
	</v-container>
</template>

<script>
	import {
		zy_querybycjrdwmc_all,
		zyyw_querylist,
		zyyw_querylistBydwmc,
		zyBusinessDelete
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			yewuItems: [],
			ziyuanItems: [],
			qzxItems: [], //期转现新建办结的业务
			headers: null,
			ywdl: null,
			ywxh: null, //业务序号
			click_item:{},
			dialog:{
				flag:false
			},
			zl:''
		}),
		created() {
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			this.doFresh();
		},
		computed: {},
		methods: {
			//界面刷新
			doFresh() {
				if (this.ywdl == 6733 && this.ywxh == 8073) {
					this.$setAppBar("期转现新建填写")
					this.ziyuanFresh();
				} else if (this.ywdl == 6733 && this.ywxh == 8078) {
					this.$setAppBar("期转现新建审核")
				} else if (this.ywdl == 6738 && this.ywxh == 8083) {
					this.$setAppBar("期转现注销填写")
					this.qzxxjFresh();
				} else if (this.ywdl == 6738 && this.ywxh == 8088) {
					this.$setAppBar("期转现注销审核")
				} else {
					this.$setAppBar("期转现");
				}
				this.yewuFresh();
			},
			//业务待处理列表
			yewuFresh() {
				//填写阶段时，按创建者查询
				if (this.ywxh == 8073 || this.ywxh == 8083) {
					zyyw_querylistBydwmc(this.ywxh, 'zh1', 1, this.$CT.PAGESIZI_YEWU, {
						zt: 0,
						zylx: "qzx"
					}).then(resp => {
						this.yewuItems = resp.rows
					})
				} else {
					//审核阶段时，查询所有业务。即谁有菜单，谁就能查询并审核
					zyyw_querylist(this.ywxh, 'zh1', 1, this.$CT.PAGESIZI_YEWU, {
						zt: 0,
						zylx: "qzx"
					}).then(resp => {
						this.yewuItems = resp.rows
					})
				}

			},
			//期转现新建-填写，可操作的资源列表
			ziyuanFresh() {
				// let postData = {
				// 	jzhwzht: 2,
				// 	zl: this.zl,
				// 	xmmc: this.xmmc,
				// 	zxh: this.zxh,
				// }
				//todo:查询所有权人单位序号是当前登录者单位序号的，可以做期转现新建的期幢
				this.$http.post("/businesszy/getQzxZhBytoken", {
					pageno: 1,
					pagesize: this.$CT.PAGESIZI_YEWU,
					query:{zl:this.zl}
				}).then(resp => {
					this.ziyuanItems = resp.rows
				})
			},
			/**
			 * 查询期转现新建办结的业务
			 */
			qzxxjFresh() {
				zyyw_querylistBydwmc(6733, 'zh1', 1, this.$CT.PAGESIZI_YEWU, {
					sfzx: -1,
					zt: 1,
					zylx: "qzx"
				}).then(resp => {
					this.qzxItems = resp.rows
				})
			},
			//业务删除
			shanchu(item){
				this.$ctt_deleteYw("qxz", item.ywbh, ()=>{
					this.yewuFresh();
					if(this.ywxh == 8073){
						this.ziyuanFresh()
					}else if(this.ywxh == 8083){
						this.qzxxjFresh()
					}
				});
			},
			//审批
			shenpi(item, handle) {
				this.click_item = item;
				this.click_item.handle = handle;
				this.dialog.flag = true;
			},
			doFreshs(flag){
				if(flag){
					this.yewuFresh();
				}
			},
			/**
			 * 对某幢进行期转现操作
			 */
			goQzx(item) {
				this.$zy_querySfql("zh1", item, this.ywxh).then(resp => {
					this.$bit.router.push('/ctt/res/qzx/qzxDetail', {
						ywxh: this.ywxh,
						ifEdit: true, //首次期转现，可以编辑
						zxh: item.zxh,
					}, true)
				});
			},
			//以业务为主，查看相关资源
			ywDetail(ywItem) {
				this.$bit.router.push('/ctt/res/qzx/qzxDetail', {
					ywbh: ywItem.ywbh,
					ifEdit: this.ywxh == 8073 ? true : false, //填写步骤可以编辑
				}, true)
			},
			//期转现注销按钮，跳转界面处理
			qzxZxXjDetail(ywItem) {
				this.$zy_querySfql("zh1", ywItem, this.ywxh).then(resp => {
					this.$bit.router.push('/ctt/res/qzx/qzxDetail', {
						ywbh: ywItem.ywbh,
						ifEdit: false, //注销界面不能编辑
						showCancelBtn: true,
						zhuxiaoYwxh: 8083,
					}, true)
				});
			},
			//以注销业务为主，查看相关资源
			ywZxDetail(ywItem) {
				this.$bit.router.push('/ctt/res/qzx/qzxDetail', {
					ywbh: ywItem.ywbh,
					ifEdit: false,
					ywdl: this.ywdl
				}, true)
			},
		}
	}
</script>

<style>
</style>
