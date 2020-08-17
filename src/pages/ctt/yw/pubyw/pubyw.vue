<template>
	<v-container fluid class="pt-0">
		<!-- 业务处理 -->
		<bit-title v-if="zt == 0" :title="$CT.TITLE_YWCL">
			<template slot="btn">
				<v-btn depressed text color="primary" @click="doFresh">
					<v-icon size="18">mdi-refresh</v-icon>
					<span style="line-height: 20px;">刷新</span>
				</v-btn>
			</template>
		</bit-title>
		<!-- 业务反馈-筛选 -->
		<template v-if="zt == 1">
			<div class="bit-title">
				<bit-title title="筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input label="业务编号" v-model="ywbh" placeholder="请输入业务编号" clearable></bit-input>
			</v-col>
			<v-card-actions class="d-flex justify-space-around">
				<v-btn x-large color="primary" @click="ywbh ='' ">
					重置
				</v-btn>
				<v-btn x-large color="primary" @click="doFresh">
					查询
				</v-btn>
			</v-card-actions>
		</template>
		<!-- 业务反馈 -->
		<bit-title v-if="zt == 1" :title="$CT.TITLE_YWFK">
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
						<v-col v-if="zt == 1" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务状态" v-model="item.ztmc" disabled></bit-input>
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
					<!-- 反馈界面时，不显示审核菜单 -->
					<v-btn v-if="zt == 0" large color="primary" @click.stop="shenpi(item)">{{item.bzmc}}</v-btn>
					<v-btn large color="primary" @click="detail(item)">详细</v-btn>
					<v-btn large color="primary" @click="goYwjd(item)">进度</v-btn>
				</v-card-actions>
			</v-card>
			<!-- 加载更多区域 -->
			<v-card class="mb-12" elevation="0">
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
		<v-bottom-navigation v-model="zt" @change="doFresh()" fixed color="blue lighten-1">
			<v-btn>
				<span>处理</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>

			<v-btn>
				<span>反馈</span>
				<v-icon>mdi-clipboard-check</v-icon>
			</v-btn>
		</v-bottom-navigation>
		<!-- 录入意见 -->
		<v-dialog v-model="dialog" max-width="90%">
			<v-card>
				<v-card-title class="headline">
					{{click_item.bzmc}}
					<v-btn icon color="red" absolute :right="true" @click="dialog = !dialog">
						<v-icon>mdi-close</v-icon>
					</v-btn>
				</v-card-title>
				<v-card-text>
					<v-form ref="form" v-model="valid">
						<text-area-auto-complete :rules="validateRules.NOEmpty" label="请选择或输入意见内容" v-model="yjnr" :history.sync="yjnrList" />
					</v-form>
				</v-card-text>
				<v-card-actions>
					<v-spacer></v-spacer>
					<v-btn v-if="click_item.zt == 0 && click_item.hdwzh && click_item.hdwzh != '首活动'" color="red lighten-4" rounded
					 @click="huitui(click_item)">
						回退
					</v-btn>
					<v-btn v-if="click_item.zt == 0" color="blue lighten-4" rounded @click="tijiao(click_item)">
						提交
					</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>
	</v-container>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	import {
		yw_querylist,
	} from '@/apis/ctt-yw-pubyw.js'
	import TextAreaAutoComplete from '@/components/history/TextAreaAutoComplete'

	export default {
		components: {
			TextAreaAutoComplete
		},
		data: () => ({
			ywbh: "",
			more_status: "",
			zt: 0,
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
			this.$ctt_dbdhl_init(this, "zt", "zt");
			//console.log("this.grInfo",this.grInfo)
			this.doFresh();
		},
		computed: {

		},
		methods: {
			/**
			 * 业务查询列表
			 */
			doFresh() {
				//console.log("当前状态：",this.zt)
				this.loadMore(true);
			},
			loadMore(ifRefresh) {
				let postData = {

				};
				if (this.zt == 0) {
					postData = {
						query: {
							ywxh: this.ywxh,
							zt: 0
						}
					}
				}
				if (this.zt == 1) {
					postData = {
						query: {
							ywxh: this.ywxh,
							zt: 1,
							ywbh: this.ywbh,
						}
					}
				}

				this.p_loadMore(this, "yewuItems", "/v1/business/getAllyw/page", postData, ifRefresh, null)
			},
			//提交
			tijiao(item) {
				this.$refs.form.validate();
				// console.log("yjnr",!!this.yjnr);
				if (this.valid) {
					this.$ctt_workflow_submit(item.ywxh, item.ywbh, this.yjnr).then(resp => {
						this.$message.success(this.$CT.OPER_SUCCESS);
						this.dialog = false;
						this.doFresh();
					});
				} else {
					this.$message.error(this.$CT.ERR_NULL_SPYJ);
				}
			},
			//回退
			huitui(item) {
				this.$refs.form.validate();
				if (this.valid) {
					this.$ctt_workflow_back(item.ywxh, item.ywbh, this.yjnr).then(resp => {
						this.$message.success(this.$CT.OPER_SUCCESS);
						this.dialog = false;
						this.doFresh();
					});
				} else {
					this.$message.error(this.$CT.ERR_NULL_SPYJ);
				}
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

			//业务日志
			goYwrz(item) {
				console.log("准备打开业务日志")
				this.$ywrz(item.ywbh);
			},

			//业务进度
			goYwjd(item) {
				this.$ctt_dbdhl_forBack(this, "zt", "zt");
				this.$bit.router.push('/ctt/yw/pubyw/process', {
					ywxh: this.ywxh,
					ywbh: item.ywbh
				})
			},

			//打开审批对话框，数据预处理
			shenpi(item) {
				this.click_item = item;
				this.dialog = true;
			}
		}
	}
</script>

<style>

</style>
