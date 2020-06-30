<template>
	<div class="page-process  px-3 py-4" v-if="!isLoad">
		<!-- 业务基本信息 -->
		<template>
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
			<div class="process-content">
				<div class="process-div mb-3">
					<v-card>
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="业务名称" :value="ywmc"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" :value="ywbh"></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 业务流程进度 -->
		<template>
			<div class="bit-title">
				<bit-title title="业务流程进度">
					<template slot="btn">
						<v-btn depressed text color="primary" @click="refreshFn">
							<v-icon size="18">mdi-refresh</v-icon>
							<span style="line-height: 20px;">刷新</span>
						</v-btn>
					</template>
				</bit-title>
			</div>
			<div class="process-content">
				<div class="process-div my-3">
					<v-row class="pa-0 ma-0">
						<v-col class="pa-0 px-2" cols="12" sm="0" md="1" lg="1"></v-col>
						<v-col class="pa-0 px-0" cols="12" sm="12" md="10" lg="10" v-if="processData.length>0">
							<v-stepper vertical class="bit-stepper">
								<div v-for="(lc,index) in processData" :key="index">
									<template v-if="lc.zt+''=='1'">
										<v-stepper-step complete step="">
											<span class="bz">{{lc.hdmc}}</span>
											<template v-if="lc.hdmc=='网签备案'">
												<v-btn small outlined color="primary">查看网签合同</v-btn>
											</template>
											<template v-if="lc.hdmc=='资金监管'">
												<v-btn small outlined color="primary">查看资金监管协议</v-btn>
											</template>
										</v-stepper-step>
										<v-stepper-content step="" class="py-0">
											<div class="sj">开始时间: {{lc.cjsj}}</div>
											<div class="sj">完成时间: {{lc.wcsj}}</div>
										</v-stepper-content>
									</template>
									<template v-if="lc.zt+''=='0'">
										<v-stepper-step complete complete-icon="" step="">
											<span class="bz">{{lc.hdmc}}</span>
											<template v-if="lc.hdmc=='网签备案'">
												<v-btn disabled small outlined color="primary" @click="goPdfViewFn">查看网签合同</v-btn>
											</template>
											<template v-if="lc.hdmc=='资金监管'">
												<v-btn :disabled="lc.yjnr!='资金监管系统已受理'" small outlined color="primary"  @click="goPdfViewFn">查看资金监管协议</v-btn>
											</template>
										</v-stepper-step>
										<v-stepper-content step="" class="py-0">
											<div class="sj">开始时间: {{lc.cjsj}}</div>
											<div class="sj" v-if="!lc.tips">业务进行中</div>
											<bit-tip v-if="lc.tips" :tip="'温馨提示: '+lc.tips"></bit-tip>
										</v-stepper-content>
									</template>
									<template v-if="lc.zt+''=='null'">
										<v-stepper-step step="">
											<span class="bz">{{lc.hdmc}}</span>
											<template v-if="lc.hdmc=='缴费'">
												<v-btn small outlined color="primary" @click="goToPay">去支付</v-btn>
											</template>
											<template v-if="lc.hdmc=='办结'">
												<v-btn disabled small outlined color="primary">查看物流</v-btn>
											</template>
										</v-stepper-step>
										<v-stepper-content step="" class="py-0">
											<div class="zw"></div>
										</v-stepper-content>
									</template>
									<v-divider v-if="index<processData.length-1" style="display: none !important;"></v-divider>
								</div>
							</v-stepper>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="0" md="1" lg="1"></v-col>
					</v-row>
				</div>
			</div>
		</template>
	</div>
</template>
<script>
export default {
	components: {},
	data() {
		return {
			isLoad:true,
			paramData:null,
			ywbh:'',
			ywmc:'',
			processData:[],
			indexBz:0
		};
	},
	async mounted() {
		await this.$loading.show();
		if(this.$route.query){
			this.paramData = this.$route.query;
			await this.getProcessFn();
		}
		await this.$loading.hide();
	},
	methods: {
		//去支付
		goToPay(){
			this.$bit.router.push('/pay',{ywbh:this.paramData.ywbh})
		},
		//获取流程
		async getProcessFn(){
			await this.$api.getProcess({ywbh:this.paramData.ywbh}).then(async res=>{
				this.processData = res.ywlc;
				this.ywbh = res.jbxx.ywbh;
				this.ywmc = res.jbxx.llywmc;
				this.isLoad = false;
				await this.$loading.hide();
			})
		},
		//刷新
		async refreshFn(){
			await this.$loading.show();
			await this.getProcessFn();
		},
		//查看合同
		goPdfViewFn(){
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent('/iiui/111.pdf')})
		}
	}
};
</script>
<style lang="scss" scoped>
	.bz{
		font-size: 17px;
		font-weight: 600;
		line-height: 24px;
	}
	.sj{
		font-size: 15px;
		opacity: .85;
		margin-bottom: 6px;
		padding: 0 3px;
	}
	.zw{
		min-height: 30px;
	}
</style>
