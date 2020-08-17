<template>
	<v-container fluid class="pt-0">
		<!-- 业务反馈-筛选 -->
		<template>
			<div class="bit-title">
				<bit-title title="筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input label="业务编号" v-model="ywbh" clearable></bit-input>
			</v-col>
			<v-col cols="12" class="py-2">
				<bit-input label="坐落" v-model="zl" placeholder="模糊查询" clearable></bit-input>
			</v-col>
			<v-card-actions class="d-flex justify-space-around">
				<v-btn x-large color="primary" @click="resetFn">
					重置
				</v-btn>
				<v-btn x-large color="primary" @click="doFresh">
					查询
				</v-btn>
			</v-card-actions>
		</template>
		<!-- 业务反馈 -->
		<bit-title title="业务列表">
			<!-- <template slot="btn">
				<v-btn depressed text color="primary" @click="doFresh">
					<v-icon size="18">mdi-refresh</v-icon>
					<span style="line-height: 20px;">刷新</span>
				</v-btn>
			</template> -->
		</bit-title>
		<div>
			<v-card class="mb-6 orange lighten-5" v-for="(item,index) in yewuItems" :key="index">
				<v-card-text class="py-0">
					<v-row>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<!-- <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权利人" v-model="item.qlr" disabled></bit-input>
						</v-col> -->
						<v-col v-if="item.llywmc.indexOf('许可') == -1" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="合同号" v-model="item.htbh" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn large color="primary" @click="detail(item)">详细</v-btn>
					<v-btn large color="primary" @click="goYwjd(item)">进度</v-btn>
				</v-card-actions>
			</v-card>
			<!-- 加载更多区域 -->
			<v-card elevation="0">
				<v-card-text v-if="more_status == 'noMore' && yewuItems.length != 0" class="py-0 d-flex justify-space-around">
					<v-alert color="blue" elevation="0" colored-border dense>
						<strong>-----已经到底了-----</strong>
					</v-alert>
				</v-card-text>
				<v-card-actions v-if="more_status == 'more'" class="d-flex justify-space-around">
					<v-btn rounded large color="primary" @click="loadMore()">加载更多</v-btn>
				</v-card-actions>
			</v-card>
			<v-card v-if="yewuItems.length == 0">
				<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
			</v-card>
		</div>
	</v-container>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	import {
		yw_querylist,
	} from '@/apis/ctt-yw-pubyw.js'

	export default {
		data: () => ({
			ywbh: "",
			zl: "",
			more_status: "",
			llywmc: "",
			yewuItems: [],
			dialog: false,
			click_item: {}, //选中某行进行处理
			yjnr: "", //意见内容
			yjnrList: ["材料齐全，同意受理", "同意", "不同意"],
			valid: false,
			validateRules: {
				...validateRules
			},
			grInfo: {},
		}),
		created() {
			this.grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
			this.ywxh = this.$route.query.ywxh;
			this.llywmc = this.$route.query.llywmc ? this.$route.query.llywmc : "";
			//console.log("this.grInfo",this.grInfo)
			this.doFresh();
		},
		computed: {

		},
		methods: {

			//重置
			resetFn() {
				this.ywbh = "";
				this.zl = "";
			},
			
			/**
			 * 业务查询列表
			 */
			doFresh() {
				//console.log("当前状态：",this.zt)
				this.loadMore(true);
			},
			loadMore(ifRefresh) {
				let postData = {
					query: {
						ywbh: this.ywbh,
						zl: this.zl
					}
				};
				this.p_loadMore(this, "yewuItems", "/v1/business/getAllywforall/page", postData, ifRefresh, null)
			},
			// 详情
			detail(item) {
				this.$ctt_dbdhl_forBack(this, "zt", "zt");
				if (this.llywmc.indexOf("许可") > -1) {
					this.$bit.router.push('/detailYuShou', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				} else {
					this.$bit.router.push('/detail', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}
			},

			//业务进度
			goYwjd(item) {
				this.$ctt_dbdhl_forBack(this, "zt", "zt");
				this.$bit.router.push('/ctt/yw/pubyw/process', {
					ywxh: this.ywxh,
					ywbh: item.ywbh
				})
			},
		}
	}
</script>

<style>

</style>
