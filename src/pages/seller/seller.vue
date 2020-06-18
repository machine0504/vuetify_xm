<template>
	<div class="page-seller pa-3" v-if="house && yideng">
		<v-form ref="form" lazy-validation>
			<!-- 卖方信息 -->
			<template>
				<div class="bit-title"><bit-title title="出受人信息"></bit-title></div>
				<div class="seller-content">
					<div class="seller-div mb-3" v-for="(yd, index) in yideng" :key="index">
						<v-card class="pt-2">
							<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
										<bit-input disabled label="出受人" :value="yd.grqch + '（' + yd.zjhm + '）'"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
										<bit-input :label="yd.grqch + '的联系电话'" v-model="yd.lxdh" :rules="formRules.mobileRules"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<!-- 家庭成员 -->
			<template>
				<div class="bit-title">
					<bit-title title="配偶及未满18周岁子女信息">
						<template slot="btn">
							<v-btn fab dark color="indigo" style="width: 32px;height: 32px;" @click="addJtcyFn"><v-icon dark>mdi-plus</v-icon></v-btn>
						</template>
					</bit-title>
					<bit-tip tip="据税务要求,不动产交易需统计买卖双方的配偶及未满18周岁子女信息。请如实填写！"></bit-tip>
				</div>
				<div class="seller-content">
					<div class="seller-div mb-3" v-for="(jt, index) in jtcy" :key="index">
						<v-card class="pt-2">
							<div class="btn mb-1 px-2" style="display: flex;justify-content: flex-end;align-items: center;">
								<v-btn fab dark color="pink" style="width: 32px;height: 32px;" @click="delJtcyFn(jt)"><v-icon dark>mdi-minus</v-icon></v-btn>
							</div>
							<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											label="关系"
											v-model="jt.grlb"
											:items="[{ value: '配偶', text: '配偶' }, { value: '未成年子女', text: '未成年子女' }]"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="姓名" v-model="jt.grqch" :rules="formRules.nameRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="身份证号" v-model="jt.zjhm" :rules="formRules.IDRules"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<!-- 合同约定信息 -->
			<template>
				<div class="bit-title"><bit-title title="合同约定信息"></bit-title></div>
				<div class="seller-content">
					<div class="seller-div mb-3">
						<v-card class="pt-2" elevation="5">
							<v-card-text class="py-2 px-0 pb-0">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
										<bit-input disabled auto-grow label="房屋基本信息" :value="' 坐落: ' + house[0].zl + '; 面积: ' + house[0].jzmj + '㎡'"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="成交金额" v-model="bussinfo.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											label="买受方是否贷款"
											v-if="ywbh == ''"
											v-model="bussinfo.sfxydk"
											@change="sfdkChangeFn"
											:items="[{ value: '是', text: '是' }, { value: '否', text: '否' }]"
										></bit-select>
										<bit-input label="买受方是否贷款" v-if="ywbh != ''" disabled :value="bussinfo.sfxydk"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="bussinfo.sfxydk == '是'">
										<bit-input label="买受方首付款金额" v-model="bussinfo.ht_dk_sfk" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="bussinfo.sfxydk == '是'">
										<bit-input label="买受方首付款时间" v-model="bussinfo.ht_zjjg_scsksj" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="bussinfo.sfxydk == '否'">
										<bit-input label="买受方付款时间" v-model="bussinfo.ht_zjjg_scsksj" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="收款方姓名" v-model="bussinfo.sk_skr" :items="skfOptions"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="收款方银行卡号" v-model="bussinfo.sk_skryhzh" :rules="formRules.bankRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="收款方银行开户行" auto-grow v-model="bussinfo.sk_skrkhh" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="资金监管金额" v-model="bussinfo.ht_zjjg_jgje" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="资金监管银行名称" v-model="bussinfo.ht_zjjg_khyh" :items="zjjgOptions"></bit-select>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<!-- 水、电、气、有线电视 过户 -->
			<template>
				<div class="bit-title">
					<bit-title title="水、电、气、有线电视联动过户"></bit-title>
					<bit-tip tip="线上过户时需填写,如果不需要线上过户请勿填写！"></bit-tip>
				</div>
				<div class="seller-content">
					<div class="seller-div mb-3">
						<v-card class="pt-2" elevation="5">
							<v-card-text class="py-2 px-0 pb-0">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="自来水用户号" placeholder="如不需线上过户请勿填写" v-model="ldgh.shh"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="供电用户号" placeholder="如不需线上过户请勿填写" v-model="ldgh.dhh"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="燃气用户号" placeholder="如不需线上过户请勿填写" v-model="ldgh.qhh"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="有线电视用户号" placeholder="如不需线上过户请勿填写" v-model="ldgh.yxdshh"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<!-- 上传资料 -->
			<template>
				<div class="bit-title">
					<bit-title title="上传资料"></bit-title>
					<bit-tip v-if="ywbh == ''" tip="温馨提示: 上传资料前,请确认已填信息真实无误,确认后部分数据不可修改,因资料数据需从证件库拉取,请耐心等待!"></bit-tip>
					<bit-tip v-if="ywbh != ''" tip="温馨提示: 在提交登记交易管理部门审核前,申请人可在详情页面补传或更改相关资料!"></bit-tip>
				</div>
			</template>
			<!-- 按钮 确认前 -->
			<template v-if="ywbh == ''">
				<div class="btn-div">
					<v-row justify="center">
						<v-col cols="12" sm="8" md="4" lg="2"><v-btn x-large block color="primary" @click="saveFn">已确认,上传资料</v-btn></v-col>
					</v-row>
				</div>
			</template>
			<!-- 按钮 确认后-->
			<template v-if="ywbh != ''">
				<div class="btn-div">
					<v-row justify="center">
						<v-col cols="12" sm="8" md="4" lg="2"><v-btn x-large block color="primary" @click="confirmFn">分享二维码</v-btn></v-col>
					</v-row>
				</div>
			</template>
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'seller',
	components: {},
	data() {
		return {
			grInfo: {},
			paramId: '',
			paramData: null,
			formRules,
			ywbh: '',
			c: null,
			zh: null,
			zd: null,
			house: null,
			yideng: null,
			bussinfo: {
				sfxydk: '是',
				sfxyzjjg: '是',
				ywxh: '2031'
			},
			ldgh: {},
			skfOptions: [],
			zjjgOptions: [
				{ value: '中国银行', text: '中国银行' },
				{ value: '建设银行', text: '建设银行' },
				{ value: '工商银行', text: '工商银行' },
				{ value: '农业银行', text: '农业银行' }
			],
			jtcy: [
				{
					grlb: '配偶',
					grqch: '',
					zjlb: '居民身份证',
					zjhm: '',
					sfyx: '1'
				}
			]
		};
	},
	async mounted() {
		await this.$loading.show();
		if (this.$route.query.paramId) {
			await this.getGrInfoFn();
			this.paramId = this.$route.query.paramId;
			this.paramData = JSON.parse(this.$bit.session.getItem(this.paramId));
			this.house = this.paramData.h;
			this.yideng = this.paramData.qlr;
			this.c = this.paramData.c;
			this.zh = this.paramData.zh;
			this.zd = this.paramData.zd;
			this.skfOptionsFn();
		}
		await this.$loading.hide();
	},
	methods: {
		//获取个人信息
		async getGrInfoFn() {
			this.$api
				.getGrInfo()
				.then(res => {
					this.grInfo.zjhm = res.userinfo.zjhm;
				})
				.catch(async err => {
					// this.$message.error('个人信息获取失败,正在重新获取!');
					// await this.getGrInfoFn();
				});
		},
		//收款方选项
		skfOptionsFn() {
			this.yideng.forEach(val => {
				let lsObj = {
					value: val.grqch,
					text: val.grqch
				};
				this.skfOptions.push(lsObj);
			});
		},
		//是否贷款 值改变 贷款ywxh 2031  不贷款ywxh 2011
		sfdkChangeFn(e) {
			if (e == '是') {
				this.bussinfo.ywxh = '2031';
			} else if (e == '否') {
				this.bussinfo.ywxh = '2011';
			}
			this.bussinfo.ht_dk_sfk = '';
		},
		//添加家庭成员
		addJtcyFn() {
			let canAdd = true;
			if (this.jtcy.length > 0) {
				this.jtcy.forEach(val => {
					if (+val.sfyx == 1) {
						if (val.grqch == '' || val.zjhm == '') {
							canAdd = false;
						}
					}
				});
			}
			if (canAdd) {
				this.jtcy.push({
					grlb: '未成年子女',
					grqch: '',
					zjlb: '居民身份证',
					zjhm: '',
					sfyx: '1'
				});
				this.$forceUpdate();
			} else {
				this.$message.error('请先完善已添加家庭成员信息!');
			}
		},
		//删除家庭成员
		async delJtcyFn(jt) {
			await this.$loading.show();
			jt.sfyx = '0';
			let lsArr = [];
			this.jtcy.forEach(val => {
				if (+val.sfyx == 1) {
					lsArr.push(Object.assign({}, val));
				}
			});
			this.jtcy = [];
			let timer = setTimeout(() => {
				this.jtcy = [...lsArr];
				clearTimeout(timer);
				this.$forceUpdate();
				let timer1 = setTimeout(() => {
					this.$loading.hide();
				}, 250);
			}, 50);
		},
		//确认并上传资料
		async saveFn() {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				let postData = {};
				//处理家庭成员
				this.yideng.forEach(val => {
					if (val.zjhm == this.grInfo.zjhm) {
						val.jtcy = this.jtcy;
					}
				});
				//业务序号
				postData['ywxh'] = this.bussinfo.ywxh;
				//业务编号
				if (this.ywbh) {
					postData['ywbh'] = this.ywbh;
				}
				//房屋信息
				postData['house'] = this.house[0];
				//已登
				postData['yideng'] = this.yideng;
				//交易信息
				postData['bussinfo'] = this.bussinfo;
				//联动过户
				postData['ldgh'] = this.ldgh;
				//层 宗地 幢
				postData['c'] = this.c[0];
				postData['zd'] = this.zd[0];
				postData['zh'] = this.zh[0];
				console.log('提交的数据:', postData);
				await this.$api.sellerSubmit(postData).then(async res => {
					this.ywbh = res;
					await this.$loading.hide();
				});
			} else {
				setTimeout(() => {
					let el = document.querySelector('.bit-input-com.error--text');
					let h = window.screen.availHeight;
					let scrollTop1 = el.parentElement.parentElement.parentElement.parentElement.parentElement.offsetTop;
					let scrollTop2 = el.parentElement.parentElement.offsetTop;
					window.scrollTo(0, scrollTop1 + scrollTop2 - Math.ceil(h / 5));
				}, 0);
			}
		},
		//确认同意
		async confirmFn() {
			await this.$api.ywConfirm({ ywbh: this.ywbh, sfty: true }).then(async res => {
				await this.$api.getQRCode({ ywbh: this.ywbh }).then(res1 => {
					console.log(res1);
				});
			});
		},
		//分享二维码
		async shareFn() {
			await this.$api.getQRCode({ ywbh: this.ywbh }).then(res => {
				localStorage.setItem('cscode', res.code);
			});
		}
	}
};
</script>
<style lang="scss" scoped></style>
