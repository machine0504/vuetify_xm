<template>
	<v-container fluid>
		<template v-if="ywxh!=16224">
			<div class="bit-title">
				<bit-title title="文档筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input  label="业务编号" v-model="ywbh" placeholder="请输入业务编号" clearable></bit-input>
				<bit-input  label="文档名称" v-model="wdmc" placeholder="支持模糊查询" clearable></bit-input>
			</v-col>
			<v-card-actions class="d-flex justify-space-around">
				<v-btn color="primary" @click="submit">
					查询
				</v-btn>
			</v-card-actions>
		</template>
		<div class="bit-title">
			<bit-title :title="$CT.TITLE_YWCL">
				<template slot="btn">
					<v-btn depressed text color="primary" @click="loadMore">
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
						<v-col cols="12" sm="12" md="6" lg="6">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="6">
							<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="6">
							<bit-input auto-grow label="文档类别" v-model="item.wdlb" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="6">
							<bit-input auto-grow label="文档名称" v-model="item.wdmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="6" v-if="grInfo.dwinfo.dwlb.indexOf('开发企业')!==-1">
							<bit-input auto-grow label="关联楼栋" v-model="item.shm" disabled></bit-input>
						</v-col>
						<!-- <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="文档编码" v-model="item.wdbm" disabled></bit-input>
						</v-col> -->
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'"  color="red" @click="shanchu(item)">{{$CT.CLEAN}}</v-btn>
					<v-btn v-if="item.hdwzh != '首活动'" color="primary" @click="shenpi(item, 'back')">{{$CT.BACK}}</v-btn>
					<v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" color="primary" @click="shenpi(item, 'submit')">{{$CT.SUBMIT}}</v-btn>
					<v-btn v-if="item.zt == 0 && item.hdwzh == '尾活动'" color="primary" @click="shenpi(item, 'submit')">审核</v-btn>
					<v-btn color="primary" @click="detail(item)">{{$CT.DETAIL}}</v-btn>
					<v-btn color="primary" @click="$ctt_goYwrz($router,item)">{{$CT.YWRZ}}</v-btn>
				</v-card-actions>
			</v-card>
			<v-card v-if="yewuItems.length == 0">
				<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
			</v-card>
		</div>

		<!-- 可操作的资源列表(新建、注销、变更) -->
		<template v-if="ywdy && ywdy.substring(ywdy.length-2) == 'tx'">
			<div class="bit-title">
				<bit-title title="文档列表"></bit-title>
			</div>
			<div>
				<v-card class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="6">
								<bit-input auto-grow label="文档类别" v-model="item.wdlb" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="6">
								<bit-input auto-grow label="文档名称" v-model="item.wdmc" disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn v-if="'xj_tx' == ywdy" color="primary" @click="copy(item)">
							复制
						</v-btn>
						<v-btn v-if="'zx_tx' == ywdy" color="primary" @click="goCancel(item)">
							注销
						</v-btn>
						<v-btn v-if="'bg_tx' == ywdy" color="primary" @click="goChange(item)">
							变更
						</v-btn>
						<v-btn color="primary" @click="detail(item)">
							详情
						</v-btn>
					</v-card-actions>
				</v-card>
				<!-- 加载更多区域 -->
				<bit-loadmore :more_status="more_status" @fatherFn="loadMore()" :list="ziyuanItems"></bit-loadmore>
			</div>
		</template>
		<v-btn v-if="'xj_tx' == ywdy&&grInfo.dwinfo.dwlb.indexOf('开发企业')===-1" color="blue darken-3" class="btn_fab_r_2" fab fixed dark right bottom @click="addOne()">
			新建
		</v-btn>
		<!-- 填写意见 -->
		<div v-if="dialog.flag">
			<bit-res-txyj :click_item="click_item" @doFresh="doFresh" :dialog="dialog" width="50%"></bit-res-txyj>
		</div>
	</v-container>
</template>

<script>
	import Vue from 'vue';
	export default {
		data: () => ({
			versionType:window.baseConfig.versionType,
			yewuItems: [],
			ziyuanItems: [],
			ywdl: null,
			ywxh: null, //业务序号
			wdmc:null,
			ywbh:null,
			click_item: {},
			dialog: {
				flag: false
			},
			grInfo:{},
		}),
		created() {

			let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
			this.grInfo = grInfo;

			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			this.ywdy = this.$route.query.ywdy;
			console.log("文档管理");
			this.setTitle();
			this.doFresh();

		},
		computed: {},
		methods: {
			doFresh() {
				this.yewuFresh();
				this.loadMore(true);
			},
			setTitle() {
				if ('bg_tx' == this.ywdy) {
					this.$setAppBar("文档变更填写")
				} else if ('bg_sh' == this.ywdy) {
					this.$setAppBar("文档变更审核")
				} else if ('zx_tx' == this.ywdy) {
					this.$setAppBar("文档注销填写")
				} else if ('zx_sh' == this.ywdy) {
					this.$setAppBar("文档注销审核")
				} else if ('xj_tx' == this.ywdy) {
					this.$setAppBar("文档新建填写")
				} else if ('xj_sh' == this.ywdy) {
					this.$setAppBar("文档新建审核")
				} else {
					this.$setAppBar("文档")
				}
			},
			//可操作的资源列表
			submit() {
				this.$http.post("/wd/queryWdList", {
					currPageNo: 1,
					pageSize: this.$CT.PAGESIZI_YEWU,
					query: {
						zt: 0,
						ywxh: this.ywxh,
						wdmc:this.wdmc,
						ywbh:this.ywbh 
					}
				}).then(resp => {
					this.yewuItems = resp.rows
				})
			},
			//业务待处理列表
			yewuFresh() {
				this.$http.post("/wd/queryWdList", {
					currPageNo: 1,
					pageSize: this.$CT.PAGESIZI_YEWU,
					query: {
						zt: 0,
						ywxh: this.ywxh,
					}
				}).then(resp => {
					this.yewuItems = resp.rows
				})
			},
			//可操作的资源
			loadMore(ifRefresh) {
				let postData = {
					query: {
						zt: 1,
						ywxh: this.ywxh,
					}
				};
				this.p_loadMore(this, "ziyuanItems", "/wd/queryWdList", postData, ifRefresh, null)
			},
			shanchu(_item) {
				this.$confirm("确认清除?", [
					{
						text: "取消",
						onPress: () => {
							console.log("取消");
						}
					},
					{
						text: "确认",
						onPress: () => {
							this.$http.post('/wd/deleteWd', {
								"ywbh": _item.ywbh,
								"wdbm": _item.wdbm
							}).then(res => {
								this.$message.success("操作成功");
								this.doFresh();
							});
						}
					}
				]);

			},
			//审批
			shenpi(item, handle) {
				this.click_item = item;
				this.click_item.handle = handle;
				this.dialog.flag = true;
			},
			goChange(_item) {
				this.$http.post('/wd/changeWd', {
					ywbh: '',
					ywxh: 16235,
					oldxh: _item.xh,
					"wdlb": _item.wdlb,
					"wdmc": _item.wdmc,
					"wdbm": _item.wdbm,
					"keyvalue":_item.keyvalue,
					...this.wordObj,
				}).then(res => {
						this.yw_obj = res;
						this.wordObj = res;
						if(this.wordObj&&this.wordObj.wdmc&&this.wordObj.wdmc.lastIndexOf("【")!==-1){
							this.wordObj.wdqz=this.wordObj.wdmc.substr(0,this.wordObj.wdmc.lastIndexOf("【"))
							this.wordObj.wdhz=this.wordObj.wdmc.substr(this.wordObj.wdmc.lastIndexOf("【"))
						}else{
							this.wordObj.wdqz=this.wordObj.wdmc
						}
						this.$bit.router.push('/ctt/word/change', {
							ywdy: "bg_tx",
							ywbh: res.ywbh,
							ywdl: res.ywdl,
							ywxh: res.ywxh,
							wdbm: res.wdbm,
							wdmc: res.wdmc,
							oldxh:res.xh,
							oldwdbm: _item.oldwdbm,
						}, true)
					});
			},
			goCancel(_item) {
				this.$http.post('/wd/cancelWd', {
					"ywbh": "",
					"wdbm": _item.wdbm
				}).then(res => {
						this.yw_obj = res;
						this.wordObj = res;
						if(this.wordObj&&this.wordObj.wdmc&&this.wordObj.wdmc.lastIndexOf("【")!==-1){
							this.wordObj.wdqz=this.wordObj.wdmc.substr(0,this.wordObj.wdmc.lastIndexOf("【"))
							this.wordObj.wdhz=this.wordObj.wdmc.substr(this.wordObj.wdmc.lastIndexOf("【"))
						}else{
							this.wordObj.wdqz=this.wordObj.wdmc
						}
						this.$bit.router.push('/ctt/word/detail', {
							ywdy: "zx_tx",
							ywbh: res.ywbh,
							ywdl: res.ywdl,
							ywxh: res.ywxh,
							wdbm: res.wdbm,
							wdmc: res.wdmc,
							zt: res.zt,
							oldxh:res.xh,
							oldwdbm: _item.oldwdbm,
						}, true)
					});
			},
			detail(_item) {
				this.$bit.router.push('/ctt/word/detail', {
					ywdy: this.ywdy,
					ywbh: _item.ywbh,
					ywdl: this.ywdl,
					ywxh: this.ywxh,
					wdbm: _item.wdbm,
					wdmc: _item.wdmc,
					oldxh:_item.xh,
					zt: _item.zt,
				}, true)
			},
			//新建
			addOne() {
				this.$bit.router.push('/ctt/word/detail', {
					ywdy: this.ywdy,
					ywdl: this.ywdl,
					ywxh: this.ywxh,
				}, true)
			},
			//复制拷贝
			copy(item) {
				let wdmcc;
				if(this.versionType.indexOf('邢台')!=-1 || this.versionType.indexOf('府谷')!=-1){
					wdmcc = "";
				}else{
					wdmcc = this.grInfo.dwinfo.dwlb.indexOf('开发企业')!==-1?(item.wdmc.indexOf("【")!=-1?item.wdmc:'【'+item.wdmc+'】'):"";
				}
				this.$bit.router.push('/ctt/word/detail', {
					ywdy: this.ywdy,
					ywdl: this.ywdl,
					ywxh: this.ywxh,
					wdmc: wdmcc,
					wdlb: this.grInfo.dwinfo.dwlb.indexOf('开发企业')!==-1?item.wdlb:'',
					copy_keyvalue: item.keyvalue
				}, true)
			}
		}
	}
</script>

<style>
</style>
