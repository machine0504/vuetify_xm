<template>
	<v-container fluid>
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
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="文档类别" v-model="item.wdlb" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="文档名称" v-model="item.wdmc" disabled></bit-input>
						</v-col>
						<!-- <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="文档编码" v-model="item.wdbm" disabled></bit-input>
						</v-col> -->
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn v-if="item.hdwzh != '首活动'" color="primary" @click="huitui(item)">回退</v-btn>
					<!-- <v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'"  color="primary" @click="shanchu(item)">清除</v-btn> -->
					<v-btn v-if="item.zt == 0" color="primary" @click="tijiao(item)">提交</v-btn>
					<v-btn color="primary" @click="detail(item)">详情</v-btn>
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
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="文档类别" v-model="item.wdlb" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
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
		<v-btn v-if="'xj_tx' == ywdy" color="blue darken-3" fab fixed dark left bottom
		 @click="addOne()">
			新建
		</v-btn>
	</v-container>
</template>

<script>
	import Vue from 'vue';
	export default {
		data: () => ({
			yewuItems: [],
			ziyuanItems: [],
			ywdl: null,
			ywxh: null, //业务序号
		}),
		created() {
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			this.ywdy = this.$route.query.ywdy;
			console.log("文档管理");
			this.setTitle();
			// if ('xj_tx' == this.ywdy && Vue.prototype.if_entered_detail != true) { //没有进入过详情界面
			// 	this.addOne();
			// } else {
			// 	//进入过了，这里再次重置
			// 	Vue.prototype.if_entered_detail = false;
			// 	this.yewuFresh()
			// 	this.loadMore(true);
			// }
			this.yewuFresh()
			this.loadMore(true);

		},
		computed: {},
		methods: {
			setTitle() {
				if ('bg_tx' == this.ywdy) {
					this.$setAppBar("文档变更-填写")
				} else if ('bg_sh' == this.ywdy) {
					this.$setAppBar("文档变更-审核")
				} else if ('zx_tx' == this.ywdy) {
					this.$setAppBar("文档注销-填写")
				} else if ('zx_sh' == this.ywdy) {
					this.$setAppBar("文档注销-审核")
				} else if ('xj_tx' == this.ywdy) {
					this.$setAppBar("文档新建-填写")
				} else if ('xj_sh' == this.ywdy) {
					this.$setAppBar("文档新建-审核")
				} else {
					this.$setAppBar("文档")
				}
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
					}
				};
				this.p_loadMore(this, "ziyuanItems", "/wd/queryWdList", postData, ifRefresh, null)
			},
			//提交
			tijiao(item) {
				this.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.yewuFresh();
				})
			},
			//回退
			huitui(item) {
				this.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.yewuFresh();
				})
			},
			goChange(_item) {
				this.$bit.router.push('/ctt/word/change', {
					ywdy: this.ywdy,
					ywbh: _item.ywbh,
					ywdl: this.ywdl,
					ywxh: this.ywxh,
					wdbm: _item.wdbm,
					oldwdbm: _item.oldwdbm,
				}, true)
			},
			detail(_item) {
				this.$bit.router.push('/ctt/word/detail', {
					ywdy: this.ywdy,
					ywbh: _item.ywbh,
					ywdl: this.ywdl,
					ywxh: this.ywxh,
					wdbm: _item.wdbm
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
				this.$bit.router.push('/ctt/word/detail', {
					ywdy: this.ywdy,
					ywdl: this.ywdl,
					ywxh: this.ywxh,
					copy_keyvalue: item.keyvalue
				}, true)
			}
		}
	}
</script>

<style>
</style>
