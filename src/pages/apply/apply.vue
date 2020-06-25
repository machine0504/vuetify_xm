<template>
    <div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation>
			
			<!-- 房屋信息 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="房屋信息"></bit-title></div>
				<div class="apply-content">
					<v-card>
						<v-card-text>
							<span style="font-size: 16px;word-break: break-all;">坐落: {{house.zl}}; 面积: {{house.jzmj}}㎡</span>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 已登人 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="人--已登"></bit-title></div>
				<div class="apply-content" v-for="(yd,index) in yideng" :key=index>
					<v-card>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="已登人" :value="yd.grqch"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="证件号码" :value="yd.zjhm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="联系电话" v-model="yd.lxdh"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 将登权利 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="权利--将登"></bit-title></div>
				<div class="apply-content">
					<v-card>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<!-- 已登方 -->
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="成交金额" v-model="bussinfo.cjjg" suffix="元"  :rules="formRules.moneyRules"></bit-input>
								</v-col>
								<!-- 贷款 -->
								<template v-if="bussinfo.sfxydk == '是'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="首付款金额" v-model="bussinfo.ht_dk_sfk" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date label="首付款时间" v-model="bussinfo.ht_zjjg_scsksj"></bit-date>
									</v-col>
								</template>
								<!-- 不贷款 -->
								<template v-if="bussinfo.sfxydk == '否'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="付款时间" v-model="bussinfo.ht_zjjg_scsksj" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
								</template>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="收款方姓名" v-model="bussinfo.sk_skr" :items="skfOpts"></bit-select>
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
									<bit-select label="资金监管银行名称" v-model="bussinfo.ht_zjjg_khyh" :items="zjjgOpts"></bit-select>
								</v-col>
								
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
		</v-form>
		
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
    components:{},
	data(){
	    return{
			grInfo: this.$store.getters['userInfo/get'],
			formRules,
			isLoad:true,
			house:null,
			yideng:[],
			bussinfo:{sfxydk:'是'},
			skfOpts:[],
			zjjgOpts: [
				{ value: '中国农业银行铜陵分行营业部', text: '中国农业银行铜陵分行营业部' },
				{ value: '中国工商银行铜陵牡丹支行', text: '中国工商银行铜陵牡丹支行' },
				{ value: '中国银行铜陵市长新支行', text: '中国银行铜陵市长新支行' },
				{ value: '中国建设银行红星所', text: '中国建设银行红星所' },
				{ value: '中国建设银行铜陵分行开发区支行', text: '中国建设银行铜陵分行开发区支行' }
			],
	    }
	},
	async mounted() {
		await this.init();
	},
	methods:{
		//初始化
		async init(){
			await this.$loading.show();
			await this.getApplyData();
		},
		//获取房屋信息
		async getApplyData(){
			await this.$http.post('businesslpb/getHouseDetail',{b:1}).then(async res=>{
				this.house = res.h[0];
				this.yideng = res.gr;
				await this.skfOptsFn();
				this.isLoad = false;
				await this.$loading.hide();
			})
		},
		//收款方选项
		skfOptsFn() {
			this.yideng.forEach(val => {
				val.jtcy=[];
				let lsObj = {
					value: val.grqch,
					text: val.grqch
				};
				this.skfOpts.push(lsObj);
			});
		}
	}
	
}
</script>
<style lang="scss" scoped>
    .apply-content{
		margin: 8px auto;
	}
</style>
