<template>
	<v-container>
		<v-container>
			<v-card class="pa-3">
				<v-alert text color="info">
					<h4 style="margin-bottom:20px;" class="headline"><v-icon color="info">mdi-skype</v-icon>税费</h4>
					<v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters v-for="(item, index) in chenShouData" :key="index">
						<v-col cols="3" class="text-left">
						{{ item.sfzjlb }}：
						</v-col>
						<v-col cols="9" class="text-right">
						{{ item.xzhbqfs }}元(买方)
						</v-col>
					</v-row>

					<v-divider class="my-4 info" style="opacity: 0.22"></v-divider>

					<v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters v-for="(item, index) in chenShouData" :key="index">
						<v-col cols="3" class="text-left">
						{{ item.sfzjlb }}：
						</v-col>
						<v-col cols="9" class="text-right">
						{{ item.xzhbqfs }}元(卖方)
						</v-col>
					</v-row>
				</v-alert>

				<v-alert text color="deep-orange" v-if="allList.ldgh.length > 0">
					<h4 style="margin-bottom:15px;" class="headline"><v-icon color="deep-orange">mdi-lightbulb-multiple-outline</v-icon>水电气</h4>
					<v-row style="margin-bottom:10px;" cols="12" align="center" no-gutters v-for="(item, index) in allList.ldgh" :key="index">
						<v-col cols="3" class="text-left">
						{{ item.sfzjlb }}
						</v-col>
						<v-col cols="9" class="text-right">
						{{ item.xzhbqfs }}元
						</v-col>
					</v-row>
				</v-alert>

				<v-alert text color="green" v-if="allList.fei.length > 0">
					<h4 style="margin-bottom:15px;" class="headline"><v-icon color="green">mdi-feather</v-icon>登记费</h4>
					<v-row style="margin-bottom:10px;" cols="12" align="center" no-gutters v-for="(item, index) in allList.fei" :key="index">
						<v-col cols="3" class="text-left">
						{{ item.sfzjlb }}
						</v-col>
						<v-col cols="9" class="text-right">
						{{ item.xzhbqfs }}元
						</v-col>
					</v-row>
				</v-alert>

				<v-col cols="12" style="margin-top:25px;" align="center" justify="center">
					<v-btn @click="Confirm" width="100%" style="color:#fff" light color="#1976d2">
						<v-icon dark left>mdi-keyboard-return</v-icon>
						返回
					</v-btn>
				</v-col>
			</v-card>
			<!-- <v-card light dense v-if="zhuanRangData.length > 0">
				<v-card-title class="headline">
					<v-icon>mdi-skype</v-icon>
					卖方
				</v-card-title>
				<v-col style="margin-left:25px;" cols="12" v-for="(item, index) in zhuanRangData" :key="index">
					<span>{{ item.sfzjlb }}：{{ item.xzhbqfs }}元</span>
				</v-col>
				<v-col style="margin-left:25px;" cols="12">
					<span>总金额：{{ zhuanRangZongJi }}元</span>
				</v-col>
				<v-col v-if="!ifNeedConfirm" cols="12" align="center" justify="center">
					<v-btn @click="zhuanRangZhifu" width="250" outlined light color="#fff">支付{{ zhuanRangZongJi }}元</v-btn>
				</v-col>
			</v-card> -->

			<!-- <v-card style="margin-top:20px;" light dense v-if="chenShouData.length > 0">
				<v-card-title class="headline">
					<v-icon>mdi-skype</v-icon>
					买方
				</v-card-title>
				<v-col style="margin-left:25px;" cols="12" v-for="(item, index) in chenShouData" :key="index">
					<span>{{ item.sfzjlb }}：{{ item.xzhbqfs }}元</span>
				</v-col>
				<v-col style="margin-left:25px;" cols="12">
					<span>总金额：{{ chenShouZongJi }}元</span>
				</v-col>
				<v-col v-if="!ifNeedConfirm" cols="12" align="center" justify="center">
					<v-btn @click="chenShouZhifu" width="250" outlined light color="#fff">支付{{ chenShouZongJi }}元</v-btn>
				</v-col>
			</v-card> -->


		</v-container>
	</v-container>
</template>
<script>
import Vue from 'vue';
export default {
	components: {},
	data() {
		return {
			shuiData: [],
			allList:[],
			zhuanRangZongJi: 0,
			zhuanRangData: [],
			chenShouZongJi: 0,
			chenShouData: [],
			ifNeedConfirm: false,
			ywxh:"",
			ywbh:""
		};
	},
	created() {
		this.ywxh = this.$route.query.ywxh;
		this.ywbh = this.$route.query.ywbh;
		this.getPayList();
	},
	async mounted() {},
	methods: {
		Confirm() {
			this.$bit.router.push('/jiaoKuan');
			// this.$http.post('/sfzj/taxDeclaration', { ywbh: this.shuiData[0].ywbh }).then(res => {
			// 	console.log('Confirm');
			// 	console.log(res);
			// 	this.getPayList();
			// });
		},
		async zhuanRangZhifu() {
			let data = {};
			data.ywbh = this.zhuanRangData[0].ywbh;
			data.amount = this.zhuanRangZongJi;
			data.payItems = [];
			for (let i = 0; this.zhuanRangData.length > i; i++) {
				if (this.zhuanRangData[i].sfzzt == '-1') {
				}
			}
			for (let i = 0; this.zhuanRangData.length > i; i++) {
				data.payItems.push(this.zhuanRangData[i].sfzjxh);
			}
			await this.$http.post('/pay/createOrder', data).then(res => {
				console.log('发起下单');
				console.log(res);
				window.open(res.payUrl, '_blank');
				this.$bit.router.push('/process', { ywbh: this.ywbh, ywxh: this.ywxh });
			});
		},
		async chenShouZhifu() {
			let data = {};
			data.ywbh = this.chenShouData[0].ywbh;
			data.amount = this.chenShouZongJi;
			data.payItems = [];
			for (let i = 0; this.chenShouData.length > i; i++) {
				data.payItems.push(this.chenShouData[i].sfzjxh);
			}
			await this.$http.post('/pay/createOrder', data).then(res => {
				console.log('发起下单');
				console.log(res);
				window.open(res.payUrl, '_blank');
				this.$bit.router.push('/process', { ywbh: this.ywbh, ywxh: this.ywxh });
			});
		},
		getPayList() {
			this.$http.post('/sfzj/list', { ywbh: this.ywbh }).then(res => {
				console.log('获取税费列表');
				console.log(res);
				this.allList = res;
				this.shuiData = res.shui;
				this.zhuanRangZongJi = 0;
				this.zhuanRangData = [];
				this.chenShouZongJi = 0;
				this.chenShouData = [];
				this.ifNeedConfirm = false;
				for (let i = 0; this.shuiData.length > i; i++) {
					if (this.shuiData[i].sfzzt == '-1') {
						this.ifNeedConfirm = true;
					}
					if (this.shuiData[i].sfzjs == '转让方') {
						this.zhuanRangData.push(this.shuiData[i]);
						this.zhuanRangZongJi = this.zhuanRangZongJi + this.shuiData[i].xzhbqfs;
					}
					if (this.shuiData[i].sfzjs == '承受方') {
						this.chenShouData.push(this.shuiData[i]);
						this.chenShouZongJi = this.chenShouZongJi + this.shuiData[i].xzhbqfs;
					}
				}
				this.zhuanRangZongJi = this.zhuanRangZongJi.toFixed(2);
				this.chenShouZongJi = this.chenShouZongJi.toFixed(2);
			});
		}
	}
};
</script>
<style></style>
