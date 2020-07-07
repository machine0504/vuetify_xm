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
							<!-- 申请 -->
							<v-stepper vertical class="bit-stepper">
								<template v-if="shenQing.zt+''=='1'">
									<!-- 已完成的业务 -->
									<v-stepper-step complete step="">
										<span class="bz">{{shenQing.hdmc}}</span>
										<template>
											<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1011')">申请表</v-btn>
										</template>
									</v-stepper-step>
									<v-stepper-content step="" class="py-0">
										<div class="sj">开始时间: {{shenQing.cjsj}}</div>
										<div class="sj">完成时间: {{shenQing.wcsj}}</div>
									</v-stepper-content>
								</template>
								<template v-if="shenQing.zt+''=='0'">
									<!-- 进行中的业务 -->
									<v-stepper-step complete complete-icon="" step="">
										<span class="bz">{{shenQing.hdmc}}</span>
										<template>
											<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1011')">申请表</v-btn>
										</template>
									</v-stepper-step>
									<v-stepper-content step="" class="py-0">
										<div class="sj">开始时间: {{shenQing.cjsj}}</div>
										<div class="sj" v-if="!shenQing.tips">业务进行中</div>
										<bit-tip v-if="shenQing.tips" :tip="'温馨提示: '+shenQing.tips"></bit-tip>
									</v-stepper-content>
								</template>
								<template v-if="shenQing.zt+''=='null'">
									<v-stepper-step step="">
										<span class="bz">{{shenQing.hdmc}}</span>
										<template>
											<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1011')">申请表</v-btn>
										</template>
									</v-stepper-step>
									<v-stepper-content step="" class="py-0">
										<div class="zw"></div>
									</v-stepper-content>
								</template>
								<v-divider v-if="false" style="display: none !important;"></v-divider>
							</v-stepper>

							<v-expansion-panels>
								<v-expansion-panel  
								v-for="(item,i) in 3"
								:key="i"
								>
								<v-expansion-panel-header>{{danYuan[item-1]}}</v-expansion-panel-header>
								<v-expansion-panel-content>
									<v-stepper vertical class="bit-stepper">
										<div v-for="(lc,index) in processData" :key="index">
											<template v-if="lc.zt+''=='1'">
												<!-- 已完成的业务 -->
												<v-stepper-step complete step="">
													<span class="bz">{{lc.hdmc}}</span>
													<template v-if="lc.hdmc=='申请'">
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1011')">申请表</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1005')">网签合同</v-btn>
													</template>
													<template v-if="lc.hdmc=='抵押信息录入'">
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1006')">抵押合同</v-btn>
													</template>
													<template v-if="lc.hdmc=='交易受理'">
														<!-- //"登记受理,交易受理,税务受理" -->
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1012')">买卖证明</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1010')">抵押证明</v-btn>
													</template>
													<template v-if="lc.hdmc=='缴费'">
														<!-- 缴费 -->
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('51445')">登记费收据</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('51446')">完税证明</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goToPay">去支付</v-btn>
													</template>
													<template v-if="lc.hdmc=='簿记'">
														<v-btn :disabled="false" small outlined color="primary" @click="wqHeTong1">预告登记证明</v-btn>
													</template>
													<template v-if="lc.hdmc=='归档'">
														<v-btn :disabled="true" small outlined color="primary">查看物流</v-btn>
													</template>
												</v-stepper-step>
												<v-stepper-content step="" class="py-0">
													<div class="sj">开始时间: {{lc.cjsj}}</div>
													<div class="sj">完成时间: {{lc.wcsj}}</div>
												</v-stepper-content>
											</template>
											<template v-if="lc.zt+''=='0'">
												<!-- 进行中的业务 -->
												<v-stepper-step complete complete-icon="" step="">
													<span class="bz">{{lc.hdmc}}</span>
													<!-- <template v-if="lc.hdmc=='网签备案'">
														<v-btn disabled small outlined color="primary" @click="goPdfViewFn">查看网签合同</v-btn>
													</template>
													<template v-if="lc.hdmc=='资金监管'">
														<v-btn :disabled="lc.yjnr!='资金监管系统已受理'" small outlined color="primary"  @click="goPdfViewFn">查看资金监管协议</v-btn>
													</template> -->
													<template v-if="lc.hdmc=='申请'">
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1011')">申请表</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1005')">网签合同</v-btn>
													</template>
													<template v-if="lc.hdmc=='抵押信息录入'">
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1006')">抵押合同</v-btn>
													</template>
													<template v-if="lc.hdmc=='交易受理'">
														<!-- //"登记受理,交易受理,税务受理" -->
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1012')">买卖证明</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1010')">抵押证明</v-btn>
													</template>
													<template v-if="lc.hdmc=='缴费'">
														<!-- 缴费 -->
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('51445')">登记费收据</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('51446')">完税证明</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goToPay">去支付</v-btn>
													</template>
													<template v-if="lc.hdmc=='簿记'">
														<v-btn :disabled="false" small outlined color="primary" @click="wqHeTong1">预告登记证明</v-btn>
													</template>
													<template v-if="lc.hdmc=='归档'">
														<v-btn :disabled="true" small outlined color="primary">查看物流</v-btn>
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
													<template v-if="lc.hdmc=='申请'">
														<!-- <v-btn :disabled="!(lc.zt=='1')" small outlined color="primary" @click="goPdfViewFn('1011')">申请表</v-btn>
														<v-btn :disabled="!(lc.zt=='1')" small outlined color="primary" @click="goPdfViewFn('1005')">网签合同</v-btn> -->
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1011')">申请表</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1005')">网签合同</v-btn>
													</template>
													<template v-if="lc.hdmc=='抵押信息录入'">
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1006')">抵押合同</v-btn>
													</template>
													<template v-if="lc.hdmc=='交易受理'">
														<!-- //"登记受理,交易受理,税务受理" -->
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1012')">买卖证明</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('1010')">抵押证明</v-btn>
													</template>
													<template v-if="lc.hdmc=='缴费'">
														<!-- 缴费 -->
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('51445')">登记费收据</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goPdfViewFn('51446')">完税证明</v-btn>
														<v-btn :disabled="false" small outlined color="primary" @click="goToPay">去支付</v-btn>
													</template>
													<template v-if="lc.hdmc=='簿记'">
														<v-btn :disabled="false" small outlined color="primary" @click="wqHeTong1">预告登记证明</v-btn>
													</template>
													<template v-if="lc.hdmc=='归档'">
														<v-btn :disabled="true" small outlined color="primary">查看物流</v-btn>
													</template>
												</v-stepper-step>
												<v-stepper-content step="" class="py-0">
													<div class="zw"></div>
												</v-stepper-content>
											</template>
											<v-divider v-if="index<processData.length-1" style="display: none !important;"></v-divider>
										</div>
									</v-stepper>
								</v-expansion-panel-content>
								</v-expansion-panel>
							</v-expansion-panels>

						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="0" md="1" lg="1"></v-col>
					</v-row>
				</div>
			</div>
		</template>

		<v-dialog v-model="dialog" fullscreen hide-overlay transition="fab-transition">
		<v-card>
			<v-toolbar dark color="primary">
				<v-btn icon dark @click="closeDialog">
					<v-icon large>mdi-close</v-icon>
				</v-btn>
				<v-spacer></v-spacer>
			</v-toolbar>
			<v-list three-line subheader>
				<v-row justify="start" class="wrap">
					<iframe class="pdf-iframe" :src="allUrlBazm" id="pdfIframe" ref="pdfIframe"></iframe>
				</v-row>
			</v-list>
			<v-divider></v-divider>
		</v-card>
		</v-dialog>
	</div>
</template>
<script>
import baseUrl from '@/common/baseurl.js';
export default {
	components: {},
	data() {
		return {
			allUrlBazm:null,
			dialog: false,
			isLoad:true,
			paramData:null,
			ywbh:'',
			ywmc:'',
			danYuan:["交易","税收","登记"],
			processData:[],
			shenQing:{
				"cjsj": "2020-07-06 15:22:32",
				"wcsj": "2020-07-06 15:27:11",
				"hdmc": "申请",
				"cjrmc": "王小天",
				"ywxh": "7387",
				"zt": 1,
				"tips": ""
			},
			processJiaoYi:[
				{
					"cjsj": "2020-07-06 15:22:32",
					"wcsj": "2020-07-06 15:27:11",
					"hdmc": "受理",
					"cjrmc": "王小天",
					"ywxh": "7387",
					"zt": 1,
					"tips": ""
				},
				{
					"cjsj": "2020-07-06 15:22:32",
					"wcsj": "2020-07-06 15:31:11",
					"hdmc": "收款",
					"cjrmc": "王小天",
					"ywxh": "7387",
					"zt": 1,
					"tips": ""
				},
				{
					"cjsj": "2020-07-06 15:22:32",
					"hdmc": "一审",
					"cjrmc": "王小天",
					"ywxh": "7387",
					"zt": 0,
					"tips": ""
				},
				{
					"cjsj": "2020-07-06 15:22:32",
					"hdmc": "二审",
					"cjrmc": "王小天",
					"ywxh": "7387",
					"zt": null,
					"tips": ""
				},
				{
					"cjsj": "2020-07-06 15:22:32",
					"hdmc": "三审",
					"cjrmc": "王小天",
					"ywxh": "7387",
					"zt": null,
					"tips": ""
				},
				{
					"cjsj": "2020-07-06 15:22:32",
					"hdmc": "簿记",
					"cjrmc": "王小天",
					"ywxh": "7387",
					"zt": null,
					"tips": ""
				},
				{
					"cjsj": "2020-07-06 15:22:32",
					"hdmc": "出证",
					"cjrmc": "王小天",
					"ywxh": "7387",
					"zt": null,
					"tips": ""
				},
				{
					"cjsj": "2020-07-06 15:22:32",
					"hdmc": "归档",
					"cjrmc": "王小天",
					"ywxh": "7387",
					"zt": null,
					"tips": ""
				}
			],
			indexBz:0
		};
	},
	async mounted() {
				this.ywbh = "2020070600022";
				this.ywmc = "aaa";
				this.processData = this.processJiaoYi;
				this.isLoad = false;
		// await this.$loading.show();
		// if(this.$route.query){
		// 	this.paramData = this.$route.query;
		// 	await this.getProcessFn();
		// }
		// await this.$loading.hide();
	},
	created() {

	},
	methods: {
		closeDialog() {
			this.dialog = false;
		},
		wqHeTong1(){
			//http://111.38.12.221/ii-ui/export/file/download?id=1005&ywbh=2020063000024
			let viewerUrlBazm = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
			let pdfUrlBazm = baseUrl.baseUrl + `/export/file/download?id=1023&qlzl=ygdj&ywbh=${this.paramData.ywbh}`
			console.log("pdfUrlBazm",pdfUrlBazm)
			this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(pdfUrlBazm);
			this.dialog = true;
		},
		wqHeTong2(){
			//http://111.38.12.221/ii-ui/export/file/download?id=1005&ywbh=2020063000024
			let viewerUrlBazm = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
			let pdfUrlBazm = baseUrl.baseUrl + `/export/file/download?id=1023&qlzl=dyyg&ywbh=${this.paramData.ywbh}`
			console.log("pdfUrlBazm",pdfUrlBazm)
			this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(pdfUrlBazm);
			this.dialog = true;
		},
		wqHeTong(id){
			//http://111.38.12.221/ii-ui/export/file/download?id=1005&ywbh=2020063000024
			let viewerUrlBazm = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
			let pdfUrlBazm = baseUrl.baseUrl + `/export/file/download?id=${id}&ywbh=${this.paramData.ywbh}`
			console.log("pdfUrlBazm",pdfUrlBazm)
			this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(pdfUrlBazm);
			this.dialog = true;
		},
		//去支付
		goToPay(){
			this.$bit.router.push('/pay',{ywbh:this.paramData.ywbh})
		},
		//获取流程
		async getProcessFn(){
			await this.$api.getProcess({ywbh:this.paramData.ywbh}).then(async res=>{
				this.processData = res.ywlc;
				console.log("processData");
				console.log(this.processData);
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
		goPdfViewFn(mbid){
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(baseUrl.baseUrl + `/export/file/download?id=${mbid}&ywbh=${this.ywbh}`)});
			// this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent('/iiui/111.pdf')})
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
    .pdf-iframe{
        width: 100%;
        height: calc(100vh - 60px);
        padding: 0;
        margin: 0;
        background-color: black;
    }   
</style>
