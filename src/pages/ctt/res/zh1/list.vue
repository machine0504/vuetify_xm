<template>
	<v-container fluid>
		<div class="bit-title">
			<bit-title title="业务处理"></bit-title>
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
							<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<!-- <v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" x-large class="primary" @click="shanchu(item)">
						删除
					</v-btn> -->
					<v-btn v-if="item.hdwzh != '首活动'" x-large color="primary" @click="huitui(item)">回退</v-btn>
					<v-btn v-if="item.zt == 0" x-large color="primary" @click="tijiao(item)">提交</v-btn>
					<v-btn x-large color="primary" @click="detail(item)">详情</v-btn>
				</v-card-actions>
			</v-card>
		</div>
		<!-- 可操作的资源列表 -->
		<template v-if="ywxh==7923 || ywxh==7933 || ywxh==7943 || ywxh==7953 || ywxh==7963">
			<div class="bit-title">
				<bit-title title="幢列表"></bit-title>
			</div>
			<div>
				<v-card class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="项目名称" v-model="item.xmmc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="建筑物状态" v-model="item.qxfmc" disabled></bit-input>
							</v-col>
							<!-- <v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="总层数" v-model="item.zcs" disabled></bit-input>
							</v-col> -->
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<!-- <v-card-actions class="d-flex justify-space-around">
						<v-btn v-if="ywxh==7933" x-large color="primary" @click="goCancel(item)">
							注销
						</v-btn>
						<v-btn v-if="ywxh==7943" x-large color="primary" @click="goChange(item)">
							变更
						</v-btn>
						<v-btn v-if="ywxh==7963" x-large color="primary" @click="goSplit(item)">
							拆分
						</v-btn>
					</v-card-actions> -->
				</v-card>
				<v-btn v-if="ywxh==7923" color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark right bottom @click="detail()">
					新建
				</v-btn>
			</div>
		</template>
	</v-container>
</template>

<script>
	import {
		zy_querybycjrdwmc_all,
		zyyw_querylistBydwmc,
		zyBusinessDelete
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			yewuItems: [],
			ziyuanItems: [],
			headers: null,
			ywdl: null,
			ywxh: null, //业务序号
		}),
		created() {
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			if (this.ywdl == 6668 && this.ywxh == 7943) {
				this.$setAppBar("幢变更-填写")
			} else if (this.ywdl == 6668 && this.ywxh == 7948) {
				this.$setAppBar("幢变更-审核")
			} else {
				this.$setAppBar("幢")
			}
			this.yewuFresh();
			this.ziyuanFresh();
		},
		computed: {},
		methods: {
			//业务待处理列表
			yewuFresh() {
				zyyw_querylistBydwmc(this.ywxh, 'zh1', 1, 999, {
					zt: 0,
					zylx: "zh1"
				}).then(resp => {
					this.yewuItems = resp.rows
				})
			},
			//可操作的资源列表
			ziyuanFresh() {
				let postData = {
					jzhwzht: this.jzhwzht,
					zl: this.zl,
					xmmc: this.xmmc,
					zxh: this.zxh,
				}
				zy_querybycjrdwmc_all('zh1', postData).then(resp => {
					this.ziyuanItems = resp.rows
				})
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
			//业务删除
			shanchu(item){
				this.$ctt_deleteYw("zh1", item.ywbh, ()=>{this.yewuFresh()});
			},
			// 详情
			detail(_item) {
				if (_item) {
					let cs = 'fk' //反馈
					if (_item.bzmc == '填写') {
						cs = 'tx' //填写
					}
					if (this.ywdl == 6673) { //合并
						this.$bit.router.push('/ctt/res/zh1/merge', {
							type: cs,
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else if (this.ywdl == 6678) { //拆分
						this.$bit.router.push('/ctt/res/zh1/split', {
							type: cs,
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else if (this.ywdl == 6668) { //变更
						this.$bit.router.push('/ctt/res/zh1/change', {
							type: cs,
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else {
						this.$bit.router.push('/ctt/res/zh1/yw/detail', {
							type: cs,
							ywbh: _item.ywbh,
							ywxh: this.ywxh,
						}, true)
					}
				} else {
					this.$bit.router.push('/ctt/res/zh1/yw/detail', {
						type: 'zyxj', //区分资源列表中详细和注销与变更的
						ywxh: this.ywxh,
					}, true)
				}
			},
			zyDetail(_item) {
				this.$bit.router.push('/ctt/res/zh1/detail', {
					type: 'zyxx', //区分资源列表中详细和注销与变更的
					ywxh: this.ywxh,
					zxh: _item.zxh,
				}, true)
			},
			//注销
			goCancel(_item) {
				console.log('打印待注销数据:', _item)
				this.$zy_querySfql("zh1", _item).then(resp => {
					this.$bit.router.push('/ctt/res/zh1/yw/detail', {
						type: 'zyzx', //区分资源列表中详细和注销与变更的
						ywxh: this.ywxh,
						zxh: _item.zxh,
					}, true)
				});
			},
			//变更
			goChange(_item) {
				console.log('打印待变更数据:', _item)
				this.$zy_querySfql("zh1", _item).then(resp => {
					this.$bit.router.push('/ctt/res/zh1/change', {
						type: 'zybg', //区分资源列表中详细和注销与变更的
						ywxh: this.ywxh,
						ywdl: this.ywdl,
						item: _item,
					}, true)
				});
			},
			//拆分
			goSplit(_item) {
				this.$zy_querySfql("zh1", _item).then(resp => {
					this.$bit.router.push("/ctt/res/zh1/split", {
						type: 'zycf',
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
				if (this.$ctt_checkMerge(this.selectedItems, "zh1", "zdxh")) {
					for (let i = 0; i < this.selectedItems.length - 1; i++) {
						if (this.selectedItems[i].jzhwzht != this.selectedItems[i + 1].jzhwzht) {
							this.$message.error('待合并幢建筑物状态需一致,请确认')
							return false
						}
					}
					let haveRight = false; //资源是否有权利
					await this.$zy_querySfql("zh1", this.selectedItems).catch(err => {
						haveRight = true;
					});
					if (haveRight) {
						return false;
					}
					this.$store.commit('CTTYw/zy/clearOrigins')
					this.$store.commit('CTTYw/zy/setOrigins', this.selectedItems)
					this.$bit.router.push('/ctt/res/zh1/merge', {
						type: 'zyhb',
						ywdl: this.ywdl,
						ywxh: this.ywxh
					}, true)
				}
			},
			submit() {
				this.drawer = !this.drawer;
				this.queryByPage();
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
