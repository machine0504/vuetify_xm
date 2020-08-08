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
				<bit-title :title="'业务流程进度'+'(共用时:'+zongYongShi+')'">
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
										<!-- 已完成的业务 -->
										<v-stepper-step complete step="">
											<span class="bz">{{index + 1}}.{{lc.hdmc}}<span v-if="lc.yongShi">(用时{{lc.yongShi}})</span></span>
											<!-- <v-btn :disabled="lc.zt!='0'" v-if="lc.hdmc=='缴费'" style="margin-right:60px;" small outlined color="primary" @click="goToPay()">去支付</v-btn> -->
											<div  :class="btPositionGet(index)" v-for="(ht,htIndex) in processHtData" :key="htIndex">
												<v-speed-dial
												class="speed_dial"
												v-model="ht.fab"
												v-if="(lc.hdmc==ht.jd)&&(lc.zt=='1' || lc.hdmc=='申请')"
												:top="false"
												:bottom="true"
												:right="true"
												:left="false"
												:direction="directionGet(index)"
												:open-on-hover="false"
												transition="slide-y-reverse-transition"
												>
													<template v-slot:activator>
														<v-btn
														v-model="ht.fab"
														color="blue darken-2"
														small
														dark
														fab
														>
														<v-icon v-if="ht.fab">mdi-close</v-icon>
														<v-icon v-else>mdi-plus</v-icon>
														</v-btn>
													</template>
													<v-btn
														v-for="(htBt,htBtIndex) in ht.wj" :key="htBtIndex"
														dark
														small
														color="indigo"
														@click="goPdfViewFn(htBt.lj)"
													>
														<span>{{htBt.mc}}</span>
													</v-btn>
												</v-speed-dial>
											</div>
										</v-stepper-step>
										<v-stepper-content step="" class="py-0">
											<div class="sj">开始时间: {{lc.cjsj}}</div>
											<div class="sj">完成时间: {{lc.wcsj}}</div>
											<div class="sj" v-if="(lc.hdmc == '审批') && (jysp.length>0)">房管意见: <span >{{jysp}}</span></div>
											<div class="sj" v-if="(lc.hdmc == '审批') && (swsp.length>0)">税务意见: <span>{{swsp}}</span></div>
											<div class="sj" v-if="(lc.hdmc == '审批') && (djsp.length>0)">登记意见: <span>{{djsp}}</span></div>
										</v-stepper-content>
									</template>
									<template v-if="(lc.zt+''=='0')">
										<!-- 进行中的业务 -->
										<v-stepper-step complete complete-icon="" step="">
											<span class="bz">{{index + 1}}.{{lc.hdmc}}<span v-if="lc.yongShi">(用时{{lc.yongShi}})</span></span>
											<!-- <v-btn :disabled="lc.zt!='0'" v-if="lc.hdmc=='缴费'" style="margin-right:60px;" small outlined color="primary" @click="goToPay()">去支付</v-btn> -->
											<div  :class="btPositionGet(index)" v-for="(ht,htIndex) in processHtData" :key="htIndex">
												<v-speed-dial
												class="speed_dial"
												v-model="ht.fab"
												v-if="(lc.hdmc==ht.jd)&&(lc.zt=='1' || lc.hdmc=='申请')"
												:top="false"
												:bottom="true"
												:right="true"
												:left="false"
												:direction="directionGet(index)"
												:open-on-hover="false"
												transition="slide-y-reverse-transition"
												>
													<template v-slot:activator>
														<v-btn
														v-model="ht.fab"
														color="blue darken-2"
														small
														dark
														fab
														>
														<v-icon v-if="ht.fab">mdi-close</v-icon>
														<v-icon v-else>mdi-plus</v-icon>
														</v-btn>
													</template>
													<v-btn
														v-for="(htBt,htBtIndex) in ht.wj" :key="htBtIndex"
														dark
														small
														color="indigo"
														@click="goPdfViewFn(htBt.lj)"
													>
														<span>{{htBt.mc}}</span>
													</v-btn>
												</v-speed-dial>
											</div>
										</v-stepper-step>
										<v-stepper-content step="" class="py-0">
											<div class="sj">开始时间: {{lc.cjsj}}</div>
											<div class="sj" v-if="!lc.tips">业务进行中</div>
											<bit-tip v-if="lc.tips" :tip="'温馨提示: '+lc.tips"></bit-tip>
										</v-stepper-content>
									</template>
									<!-- 未进行的业务 -->
									<template v-if="lc.zt+''=='null'">
										<v-stepper-step step="">
											<span class="bz">{{index + 1}}.{{lc.hdmc}}<span v-if="lc.yongShi">(用时{{lc.yongShi}})</span></span>
												<!-- <v-btn :disabled="!(lc.zt=='1')" small outlined color="primary" @click="goPdfViewFn('1011')">申请表</v-btn>
												<v-btn :disabled="!(lc.zt=='1')" small outlined color="primary" @click="goPdfViewFn('1005')">网签合同</v-btn> -->
											<!-- <div  class="btPosition" v-for="(ht,htIndex) in processHtData" :key="htIndex">
												<template v-if="lc.hdmc==ht.jd">
													<v-btn :disabled="lc.zt!='0'" v-if="lc.hdmc=='缴费'" style="float:right;" small outlined color="primary" @click="goToPay()">去支付</v-btn>
													<v-btn  style="float:right;" v-for="(htBt,htBtIndex) in ht.wj" :key="htBtIndex" :disabled="!((lc.zt=='1') || lc.hdmc=='申请')" small outlined color="primary" @click="goPdfViewFn(htBt.lj)">{{htBt.mc}}</v-btn>
												</template>

											</div> -->
											<!-- <v-btn :disabled="lc.zt!='0'" v-if="lc.hdmc=='缴费'" style="margin-right:60px;" small outlined color="primary" @click="goToPay()">去支付</v-btn> -->
											<div :class="btPositionGet(index)" v-for="(ht,htIndex) in processHtData" :key="htIndex">
												<v-speed-dial
												class="speed_dial"
												v-model="ht.fab"
												v-if="(lc.hdmc==ht.jd)&&(lc.zt=='1' || lc.hdmc=='申请')"
												:top="false"
												:bottom="true"
												:right="true"
												:left="false"
												:direction="directionGet(index)"
												:open-on-hover="false"
												transition="slide-y-reverse-transition"
												>
													<template v-slot:activator>
														<v-btn
														v-model="ht.fab"
														color="blue darken-2"
														small
														dark
														fab
														>
														<v-icon v-if="ht.fab">mdi-close</v-icon>
														<!-- <span v-else>合同</span> -->
														<v-icon v-else>mdi-plus</v-icon>
														</v-btn>
													</template>
													<v-btn
														v-for="(htBt,htBtIndex) in ht.wj" :key="htBtIndex"
														dark
														small
														color="indigo"
														@click="goPdfViewFn(htBt.lj)"
													>
														<span>{{htBt.mc}}</span>
													</v-btn>
												</v-speed-dial>
											</div>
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
import {timeTypeChange} from '@/common/access'
import Vue from 'vue'
export default {
	components: {},
	data() {
		return {
			zongYongShi:0,
			jysp:"", 
			swsp:"", 
			djsp:"",
			allUrlBazm:null,
			dialog: false,
			isLoad:true,
			paramData:null,
			ywbh:'',
			ywmc:'',
			processData:[
				{
					"cjrmc": null,//名称
					"cjsj": null,//开始时间
					"hdmc": "申请",
					"tips": "",//备注
					"tjfx": null,
					"wcrmc": null,//名称
					"wcsj": null,//结束时间
					"yjnr": null,//同意
					"ywxh": "",//业务序号
					"zt": null//状态
				},
				{
					"cjrmc": null,//名称
					"cjsj": null,//开始时间
					"hdmc": "受理",
					"tips": "",//备注
					"tjfx": null,
					"wcrmc": null,//名称
					"wcsj": null,//结束时间
					"yjnr": null,//同意
					"ywxh": "",//业务序号
					"zt": null//状态
				},
				{
					"cjrmc": null,//名称
					"cjsj": null,//开始时间
					"hdmc": "交款",
					"tips": "",//备注
					"tjfx": null,
					"wcrmc": null,//名称
					"wcsj": null,//结束时间
					"yjnr": null,//同意
					"ywxh": "",//业务序号
					"zt": null//状态
				},
				{
					"cjrmc": null,//名称
					"cjsj": null,//开始时间
					"hdmc": "审批",
					"tips": "",//备注
					"tjfx": null,
					"wcrmc": null,//名称
					"wcsj": null,//结束时间
					"yjnr": null,//同意
					"ywxh": "",//业务序号
					"zt": null//状态
				},
				{
					"cjrmc": null,//名称
					"cjsj": null,//开始时间
					"hdmc": "出证",
					"tips": "",//备注
					"tjfx": null,
					"wcrmc": null,//名称
					"wcsj": null,//结束时间
					"yjnr": null,//同意
					"ywxh": "",//业务序号
					"zt": null//状态
				},
			],
			processHtData:[],
			indexBz:0
		};
	},
	async mounted() {
		await this.$loading.show();
		if(this.$route.query){
			this.paramData = this.$route.query;
			await this.getProcessFn();
			await this.getProcessHt();
		}
		await this.$loading.hide();
	},
	created() {

	},
	methods: {
		directionGet(index){
			if(index == this.processData.length - 1){//最后一个
				return "top"
			}else{
				return "bottom"
			}
		},
		btPositionGet(index){
			if(index == "0"){//第一个
				return "btPositionOne"
			}else{
				return "btPositionNoOne"
			}
		},
		closeDialog() {
			this.dialog = false;
		},
		wqHeTong(id){
			//http://111.38.12.221/ii-ui/export/file/download?id=1005&ywbh=2020063000024
			let viewerUrlBazm = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
			let pdfUrlBazm = window.baseConfig.baseUrl + `/export/file/download?id=${id}&ywbh=${this.paramData.ywbh}`
			console.log("pdfUrlBazm",pdfUrlBazm)
			this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(pdfUrlBazm);
			this.dialog = true;
		},
		//去支付
		goToPay(){
			//人脸识别----
			// let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
			// this.$bit.plugins.bitKyc({
			// grqch: grInfo.grqch,//姓名
			// zjhm: grInfo.zjhm//身份证号
			// }).then(res=>{
			// if(res.msg == "活体核验成功"){
			// 	if(window.baseConfig.version == "test"){
			// 		this.$router.push({
			// 		path: "/goPay",
			// 		query: {
			// 			ywbh:this.paramData.ywbh,
			// 			ywxh:this.paramData.ywxh
			// 		}
			// 		});
			// 	}else{
			// 		this.$bit.router.push('/pay',{ywbh:this.paramData.ywbh})
			// 	}
			// }else{
			// 	this.$message.error(res.msg);
			// }
			// }).catch(err=>{
			// this.$message.error(res);
			
			// })
			if(window.baseConfig.versionType.indexOf('test')!=-1){
                this.$router.push({
                path: "/goPay",
                query: {
					ywbh:this.paramData.ywbh,
					ywxh:this.paramData.ywxh
                }
                });
			}else{
                this.$router.push({
                path: "/pay",
                query: {
					ywbh:this.paramData.ywbh,
					ywxh:this.paramData.ywxh
                }
                });
			}
			
		},
		//获取流程合同信息
		async getProcessHt(){
			await this.$http.post("/v1/business/queryPdfForWorkflow", {ywbh:this.paramData.ywbh}).then(res => {
				console.log("流程合同信息=====");
				console.log(res);
				this.processHtData = res;
				for(let i = 0; this.processHtData.length > i; i++){
					// this.processHtData[i].fab = false;
					Vue.set(this.processHtData[i],"fab",false);
				}
			});
		},
		//获取流程
		async getProcessFn(){
			await this.$api.getProcess({ywbh:this.paramData.ywbh}).then(async res=>{
				console.log("res");
				console.log(res);
				for(let i = 0; res.ywlc.length > i; i++){
					if(res.ywlc[i].hdmc == "申请"){
						this.processData[0] = JSON.parse(JSON.stringify(res.ywlc[i]));
					}

					if(res.ywlc[i].hdmc == "交款"){
						this.processData[2] = JSON.parse(JSON.stringify(res.ywlc[i]));
					}
					if(res.ywlc[i].hdmc == "出证"){
						this.processData[4] = JSON.parse(JSON.stringify(res.ywlc[i]));
					}
					if(res.ywlc[i].hdmc == "交易受理"){//交易受理
						this.processData[1] = JSON.parse(JSON.stringify(res.ywlc[i]));
					}
					if(res.ywlc[i].hdmc == "登记受理"){//登记受理
						this.processData[1] = JSON.parse(JSON.stringify(res.ywlc[i]));
					}
					if(res.ywlc[i].hdmc == "税务受理"){//税务受理
						this.processData[1] = JSON.parse(JSON.stringify(res.ywlc[i]));
					}

					if(res.ywlc[i].hdmc == "登记审批"){//登记审批
						this.processData[3] = JSON.parse(JSON.stringify(res.ywlc[i]));
					}
					if(res.ywlc[i].hdmc == "税务审批"){//税务审批
						this.processData[3] = JSON.parse(JSON.stringify(res.ywlc[i]));
					}
					if(res.ywlc[i].hdmc == "交易审批"){//交易审批
						this.processData[3] = JSON.parse(JSON.stringify(res.ywlc[i]));
					}


				}

				for(let i = 0; res.ywlc.length > i; i++){
					if(res.ywlc[i].hdmc.length == 14){// "税务受理,交易受理,登记受理"或 登记审批,税务审批,交易审批
						let aaa = res.ywlc[i].hdmc.split(',');
						for(let k = 0; aaa.length > k; k++){
							if(aaa[k] == "交易受理"){//税务受理,交易受理,登记受理
								this.processData[1] = JSON.parse(JSON.stringify(res.ywlc[i]));
							}
						}
					}
				}
				for(let i = 0; res.ywlc.length > i; i++){
					if(res.ywlc[i].hdmc.length == 9){// "税务受理,交易受理,登记受理"或 登记审批,税务审批,交易审批
						let aaa = res.ywlc[i].hdmc.split(',');
						for(let k = 0; aaa.length > k; k++){
							if(aaa[k] == "交易受理"){//税务受理,交易受理,登记受理
								this.processData[1] = JSON.parse(JSON.stringify(res.ywlc[i]));
								break;
							}
							if(aaa[k] == "登记受理"){//税务受理,交易受理,登记受理
								this.processData[1] = JSON.parse(JSON.stringify(res.ywlc[i]));
								break;
							}
							if(aaa[k] == "税务受理"){//税务受理,交易受理,登记受理
								this.processData[1] = JSON.parse(JSON.stringify(res.ywlc[i]));
								break;
							}
						}
					}
				}
				this.processData[1].hdmc = "受理"

				
				for(let i = 0; res.ywlc.length > i; i++){
					if(res.ywlc[i].hdmc.length == 14){// "税务受理,交易受理,登记受理"或 登记审批,税务审批,交易审批
						let aaa = res.ywlc[i].hdmc.split(',');
						for(let k = 0; aaa.length > k; k++){
							if(aaa[k] == "登记审批"){//登记审批,税务审批,交易审批
								this.processData[3] = JSON.parse(JSON.stringify(res.ywlc[i]));
							}
						}
					}
				}
				for(let i = 0; res.ywlc.length > i; i++){
					if(res.ywlc[i].hdmc.length == 9){// "税务受理,交易受理,登记受理"或 登记审批,税务审批,交易审批
						let aaa = res.ywlc[i].hdmc.split(',');
						for(let k = 0; aaa.length > k; k++){
							if(aaa[k] == "登记审批"){//登记审批,税务审批,交易审批
								this.processData[3] = JSON.parse(JSON.stringify(res.ywlc[i]));
								break;
							}
							if(aaa[k] == "税务审批"){//登记审批,税务审批,交易审批
								this.processData[3] = JSON.parse(JSON.stringify(res.ywlc[i]));
								break;
							}
							if(aaa[k] == "交易审批"){//登记审批,税务审批,交易审批
								this.processData[3] = JSON.parse(JSON.stringify(res.ywlc[i]));
								break;
							}
						}
					}
				}
				this.processData[3].hdmc = "审批"

				for(let i = 0; res.ywlc.length > i; i++){
					//修改申请状态的状态------------
					if(res.ywlc[i].hdmc == "申请"){
						if(res.ywlc[i].zt == 0){
							this.processData[0].zt = 0;
							break;
						}
					}
					if(res.ywlc[i].hdmc == "抵押信息录入"){
						if(res.ywlc[i].zt == 0){
							this.processData[0].zt = 0;
							break;
						}
					}
					if(res.ywlc[i].hdmc == "买方确认"){
						if(res.ywlc[i].zt == 0){
							this.processData[0].zt = 0;
							break;
						}
					}
					//修改申请状态的状态------------
				}
				this.processData[0].hdmc = "申请"

				//修改受理的状态------------
				for(let i = 0; res.ywlc.length > i; i++){
					
					if(res.ywlc[i].hdmc == "税务受理"){
						if(res.ywlc[i].zt == 0){
							this.processData[1].zt = 0;
							break;
						}
					}
					if(res.ywlc[i].hdmc == "交易受理"){
						if(res.ywlc[i].zt == 0){
							this.processData[1].zt = 0;
							break;
						}
					}
					if(res.ywlc[i].hdmc == "登记受理"){
						if(res.ywlc[i].zt == 0){
							this.processData[1].zt = 0;
							break;
						}
					}

					if(res.ywlc[i].hdmc.length == 9){// "税务受理,交易受理,登记受理"或 登记审批,税务审批,交易审批
						let aaa = res.ywlc[i].hdmc.split(',');
						for(let k = 0; aaa.length > k; k++){
							if(aaa[k] == "登记审批"){//登记审批,税务审批,交易审批
								this.processData[1].zt = 0;
								break;
							}
							if(aaa[k] == "税务审批"){//登记审批,税务审批,交易审批
								this.processData[1].zt = 0;
								break;
							}
							if(aaa[k] == "交易审批"){//登记审批,税务审批,交易审批
								this.processData[1].zt = 0;
								break;
							}
						}
					}

				}
				//修改受理的状态------------

				//修改审批的状态------------
				for(let i = 0; res.ywlc.length > i; i++){
					if(res.ywlc[i].hdmc == "登记审批"){
						if(res.ywlc[i].zt == 0){
							this.processData[3].zt = 0;
							break;
						}
					}
					if(res.ywlc[i].hdmc == "税务审批"){
						if(res.ywlc[i].zt == 0){
							this.processData[3].zt = 0;
							break;
						}
					}
					if(res.ywlc[i].hdmc == "交易审批"){
						if(res.ywlc[i].zt == 0){
							this.processData[3].zt = 0;
							break;
						}
					}

					if(res.ywlc[i].hdmc.length == 9){// "税务受理,交易受理,登记受理"或 登记审批,税务审批,交易审批
						let aaa = res.ywlc[i].hdmc.split(',');
						for(let k = 0; aaa.length > k; k++){
							if(aaa[k] == "登记审批"){//登记审批,税务审批,交易审批
								this.processData[3].zt = 0;
								break;
							}
							if(aaa[k] == "税务审批"){//登记审批,税务审批,交易审批
								this.processData[3].zt = 0;
								break;
							}
							if(aaa[k] == "交易审批"){//登记审批,税务审批,交易审批
								this.processData[3].zt = 0;
								break;
							}
						}
					}
				}
				//修改审批的状态------------

				//审批意见---------
				let index = 0;
				this.processData[3].yjnr = "";
				for(let i = 0; res.ywlc.length > i; i++){
					if((res.ywlc[i].hdmc == "登记审批") && res.ywlc[i].yjnr){
						// if(index == 0){
						// 	this.processData[3].yjnr =res.ywlc[i].yjnr;
						// }else{
						// 	this.processData[3].yjnr = this.processData[3].yjnr + "/" + res.ywlc[i].yjnr;
						// }
						// index ++;
						this.djsp = res.ywlc[i].yjnr;
					}
					if((res.ywlc[i].hdmc == "税务审批" && res.ywlc[i].yjnr)){
						// if(index == 0){
						// 	this.processData[3].yjnr =res.ywlc[i].yjnr;
						// }else{
						// 	this.processData[3].yjnr = this.processData[3].yjnr + "/" + res.ywlc[i].yjnr;
						// }
						// index ++;
						this.swsp = res.ywlc[i].yjnr;
					}
					if((res.ywlc[i].hdmc == "交易审批" && res.ywlc[i].yjnr)){
						// if(index == 0){
						// 	this.processData[3].yjnr =res.ywlc[i].yjnr;
						// }else{
						// 	this.processData[3].yjnr = this.processData[3].yjnr + "/" + res.ywlc[i].yjnr;
						// }
						// index ++;
						this.jysp = res.ywlc[i].yjnr;
					}
				}
				//审批意见---------
				console.log("djsp",this.djsp);
				console.log("swsp",this.swsp);
				console.log("jysp",this.jysp);


				if(this.processData[4].zt == 0){
					this.processData[4].zt = 1;
					let aaa = this.processData[4].cjsj;
					aaa = aaa.substr(0, aaa.length - 1);
					aaa = aaa + "" + "9"
					this.processData[4].wcsj = aaa;
				}
				
				this.zongYongShi = 0;
				for(let i = 0; this.processData.length > i; i++){
					if(this.processData[i].wcsj){
						this.processData[i].yongShi = (new Date(this.processData[i].wcsj) - new Date(this.processData[i].cjsj))/1000;

						this.zongYongShi = this.zongYongShi + this.processData[i].yongShi;

						this.processData[i].yongShi = (this.processData[i].yongShi/60).toFixed(2) + "分钟";
						// if(this.processData[i].yongShi > 59){
						// 	this.processData[i].yongShi = (this.processData[i].yongShi/60).toFixed(2) + "分钟";
						// }else{
						// 	this.processData[i].yongShi = this.processData[i].yongShi + "秒";
						// }
					}else{
						this.processData[i].yongShi = null;
					}
				}
				this.zongYongShi = (this.zongYongShi/60).toFixed(2) + "分钟";
				// let aaa = timeTypeChange("2020-07-10 06:27:05");
				// console.log("aaa");
				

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
		goPdfViewFn(url){
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(window.baseConfig.baseUrl + url + this.paramData.ywbh)});
		},
		wqHeTong1(){
			// let viewerUrlBazm = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
			// let pdfUrlBazm = window.baseConfig.baseUrl + `/export/file/download?id=1023&qlzl=ygdj&ywbh=${this.paramData.ywbh}`
			// console.log("pdfUrlBazm",pdfUrlBazm)
			// this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(pdfUrlBazm);
			// this.dialog = true;
			
			let mbid = 1023;
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(window.baseConfig.baseUrl + `/export/file/download?id=${mbid}&qlzl=ygdj&ywbh=${this.paramData.ywbh}`)});
		},
		wqHeTong2(){
			let mbid = 1023;
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(window.baseConfig.baseUrl + `/export/file/download?id=${mbid}&qlzl=dyyg&ywbh=${this.paramData.ywbh}`)});
		},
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
	.btPosition{
		display: block;
		position: absolute;
		right: 0;
		max-width: 65%;
	}
	.btPosition2{
		position: absolute;
		right: 0;
		// z-index: 11!important;
	}
	.btPositionOne{
		position: absolute;
		right: 0;
		z-index: 11;
	}
	.btPositionNoOne{
		position: absolute;
		right: 0;
		z-index: 2;
	}
	.speed_dial{
		margin-top: 28px;
		margin-right: 22px;
		// z-index: 55!important;
	}
</style>
