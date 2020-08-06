<template>
	<v-container fluid>
		<!-- 		<div class="bit-title">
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
							<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn v-if="item.hdwzh != '首活动'" x-large color="primary" @click="huitui(item)">回退</v-btn>
					<v-btn v-if="item.zt == 0" x-large color="primary" @click="tijiao(item)">提交</v-btn>
					<v-btn v-if="ywdl==6733" x-large color="primary" @click="ywDetail(item)">详细</v-btn>
					<v-btn v-if="ywdl==6738" x-large color="primary" @click="ywZxDetail(item)">详细</v-btn>
				</v-card-actions>
			</v-card>
			<v-card v-if="yewuItems.length == 0">
				<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
			</v-card>
		</div> -->
		
		<v-card v-if="yewuItems.length == 0">
			<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
		</v-card>
		<!-- 单位变更：7663填写；7668审核 -->

		<!-- 不存在进行中的变更业务时 -->
		<template v-if="yewuItems.length > 0">
			<!-- 业务基本信息 -->
			<bit-hd :data="yewuMap"></bit-hd>
			<!-- 变更前 -->
			<div class="bit-title">
				<bit-title title="单位信息-变更前"></bit-title>
			</div>
			<v-card class="mb-6 blue lighten-5">
				<v-card-text class="py-0">
					<v-form ref="form_change" v-model="valid_change">
						<bit-res-dw2 :dw="oldItems[0]" class_in="pa-0 px-2"></bit-res-dw2>
					</v-form>
				</v-card-text>
			</v-card>
			<!-- 变更后 -->
			<div class="bit-title">
				<bit-title title="单位信息-变更后"></bit-title>
			</div>
			<v-card class="mb-6 blue lighten-5">
				<v-card-text class="py-0">
					<v-form ref="form_change" v-model="valid_change">
						<bit-res-dw2 :dw="newItems[0]" class_in="pa-0 px-2" :ifEdit="ywxh==7663"></bit-res-dw2>
					</v-form>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<!-- 控制填写阶段可以进行变更 -->
					<v-btn v-if="ywxh==7663" x-large color="primary" @click="change()">保存</v-btn>
					<v-btn v-if="yewuMap.hdwzh != '首活动'" x-large color="primary" @click="huitui(yewuMap)">回退</v-btn>
					<v-btn v-if="yewuMap.zt == 0" x-large color="primary" @click="tijiao(yewuMap)">{{yewuMap.hdwzh != '尾活动'?'提交':'办结'}}</v-btn>
				</v-card-actions>
			</v-card>
		</template>
	</v-container>
</template>

<script>
	import {
		zy_query,
		zyyw_querylistBydwmc,
		zyChange,
		zy_queryywdetail
	} from '@/apis/ctt-yw/zy.js';
	import validateRules from '@/common/validate-rules';
	export default {
		data: () => ({
			yewuItems: [],
			oldItems: [], //变更前
			newItems: [], //变更后
			headers: null,
			ywdl: null,
			ywxh: null, //业务序号
			yewuMap: {},
			validateRules: {
				...validateRules
			},
			valid_change: false
		}),
		created() {
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			this.dwxh = this.$route.query.dwxh;
			this.doFresh();
		},
		computed: {},
		methods: {
			//界面刷新
			doFresh() {
				this.yewuMap = {};
				this.oldItems = []; //变更前
					this.newItems = [];
				if (this.ywdl == 6528 && this.ywxh == 7663) {
					this.$setAppBar("单位变更-填写")
				} else if (this.ywdl == 6528 && this.ywxh == 7668) {
					this.$setAppBar("单位变更-审核")
				} else {
					this.$setAppBar("单位信息");
				}
				this.yewuFresh();
			},
			//业务待处理列表
			yewuFresh() {
				zyyw_querylistBydwmc(this.ywxh, 'dw', 1, this.$CT.PAGESIZI_YEWU, {
					zt: 0,
					zylx: "dw"
				}).then(resp => {
					this.yewuItems = resp.rows;
					//依据进行中的数量来判断，怎么组装展示变更前、变更后数据
					if (resp.rows && resp.rows.length == 0) { //没有进行中的变更业务
						zy_query('dw', {
							dwxh: this.dwxh,
						}).then(resp => {
							let obj = resp.rows[0];
							console.log("查询单个单位", obj);
							if (obj) {
								this.oldItems.push(obj)
								let newObj = JSON.parse(JSON.stringify(obj))
								newObj.dwxh = null
								this.newItems.push(newObj)
							}

						})
					} else { //通过业务查询出来，变更前，变更后数据
						let postData = {}
						postData.ywbh = resp.rows[0].ywbh
						zy_queryywdetail('dw', postData).then(resp => {
							console.log('通过业务查询出来:', resp)
							//获取数据并校验数据
							this.yewuMap = resp
							if (resp && resp.dws && resp.dws.length > 0) {
								let dws = resp.dws[0]
								if (dws.olddw) {
									if (!dws.olddw[0].lx || dws.olddw[0].lx.length < 1) {
										dws.olddw[0].lx = [{}]
									}
									this.oldItems = dws.olddw
								}
								if (dws.dw) {
									if (!dws.dw[0].lx || dws.dw[0].lx.length < 1) {
										dws.dw[0].lx = [{}]
									}
									this.newItems = dws.dw
								}
							}
						})
					}
				})


			},
			//提交
			tijiao(item) {
				this.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.doFresh();
				})
			},
			//回退
			huitui(item) {
				this.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.doFresh();
				})
			},

			/**
			 * 变更
			 */
			change() {
				this.$refs.form_change.validate()
				if (this.valid_change) {
					let pData = {
						ywbh: this.yewuMap.ywbh,
						ywxh: this.ywdl,
						"dws": [{
							"olddw": this.oldItems,
							"dw": this.newItems,
						}]
					}
					zyChange('dw', pData).then(resp => {
						console.log('变更成功返回数据：', resp)
						this.$message.success("操作成功");
					});

				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		}
	}
</script>

<style>
</style>
