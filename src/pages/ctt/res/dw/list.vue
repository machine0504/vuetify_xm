<template>
	<v-container fluid>
		<div class="bit-title">
			<bit-title title="业务处理">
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
		</div>
		<!-- 单位变更：7663填写；7668审核 -->

		<template v-if="ywxh==7663">
			<div class="bit-title">
				<bit-title title="单位信息"></bit-title>
			</div>
			<v-card class="mb-6 blue lighten-5">
				<v-card-text class="py-0">
					<bit-res-dw2 :dw="dw" class_in="pa-0 px-2" :ifEdit="ywxh==7663"></bit-res-dw2>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn v-if="ywxh==7663" x-large color="primary">变更</v-btn>
				</v-card-actions>
			</v-card>
		</template>
	</v-container>
</template>

<script>
	import {
		zy_query,
		zyyw_querylistBydwmc
	} from '@/apis/ctt-yw/zy.js';
	import validateRules from '@/common/validate-rules';
	export default {
		data: () => ({
			yewuItems: [],
			dw: {}, //单位信息map
			headers: null,
			ywdl: null,
			ywxh: null, //业务序号
			validateRules: {
				...validateRules
			}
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
				zyyw_querylistBydwmc(this.ywxh, 'dw', 1, 999, {
					zt: 0,
					zylx: "dw"
				}).then(resp => {
					this.yewuItems = resp.rows
				})
				zy_query('dw', {
					dwxh: this.dwxh,
				}).then(resp => {
					console.log("查询单个单位", resp.rows[0])
					this.dw = resp.rows[0];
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
		}
	}
</script>

<style>
</style>
