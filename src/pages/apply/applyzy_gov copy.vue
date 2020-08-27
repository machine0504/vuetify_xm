<template>
	<div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation >
			<!-- 模块 所有权抵押权 所有权 转移 注释将登-->
			<template v-if="pageConfig &&pageConfig.length>0">
				<div v-for="(sort,index) in pageConfig" :key="'index_sort'+index">
						<!-- 活动 -->
						<template v-if="sort.module=='hd'">
							<div class="modules-div">
								<div class="bit-title"><bit-title :title="sort.showName"></bit-title></div>
								<div class="modules-content">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="业务大类" v-model="ywdy.ywdy.hdmc"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="业务细类" v-model="modulesData.hd.ywxlxh" :items="ywdy.ywxl" item-text="hdmc" item-value="ywdyxh"></bit-select>
												</v-col>
												<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('所有权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input required uppercase auto-grow label="成交价格" v-model="modulesData.hd.jd_cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-date required auto-grow date label="合同生效日期" v-model="modulesData.hd.jd_htsxrq" :rules="formRules.NOEmpty"></bit-date>
													</v-col>
												</template>
												<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('用益权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input required uppercase auto-grow label="出租价格" v-model="modulesData.hd.jd_cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
													</v-col>
												</template>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</template >
						
						<!-- 将登人 -->
						<template v-if="sort.module=='jd_gr'">
							<jd-gr :title="sort.showName" :canEdit="canEdit" ref="jdgr" :data="modulesData.jd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}"></jd-gr>
						</template>
						
						<!-- 已登人 -->
						<template v-if="sort.module=='yd_gr'">
							<yd-gr :title="sort.showName" :canEdit="canEdit" :data="modulesData.yd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-gr>
						</template>
						
						<!-- 将登房 -->
						<template v-if="sort.module=='jd_f'">
							<jd-f :title="sort.showName" :canEdit="canEdit" :data="modulesData.jd_f" :config="{qllb:sort.qllb,...ywdy.hddy}"></jd-f>
						</template>
						
						<!-- 已登房 -->
						<template v-if="sort.module=='yd_f'">
							<yd-f :title="sort.showName" :canEdit="canEdit" :data="modulesData.yd_f" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-f>
						</template>
						
						<!-- 将登权 -->
						<template v-if="sort.module=='jd_ql'">
							<jd-ql :title="sort.showName" :canEdit="canEdit" :data="modulesData.jd_ql" :grData="modulesData.jd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}" :qlDefaultData="qlDefaultData.jd" :watchhd="modulesData.hd"></jd-ql>
						</template>
						
						<!-- 已登权 -->
						<template v-if="sort.module=='yd_ql'">
							<yd-ql  :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{qllb:sort.qllb,ql:sort.ql,...ywdy.hddy}"></yd-ql>
						</template>
						
				</div>
			</template>
			
			<!-- 收款信息 -->
			<template>
				<ydht title="收款信息" :item="modulesData.yd_gr" v-if="modulesData.yd_gr.length>0" :data="modulesData.businessinfo"></ydht>
			</template>

			<!-- EMS -->
			<!-- <template>
				<ems title="EMS" :data="modulesData.kdxx"></ems>
			</template> -->
			<div class="modules-div">
				<div class="bit-title">
					<bit-title title="EMS"></bit-title>
				</div>
				<template>
					<div class="modules-content" v-for="(kdxx, index) in modulesData.kdxx" :key="'index2_' + index">
						<v-card class="pt-6" outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required :rules="formRules.NOEmpty" auto-grow label="收件人姓名" v-model="kdxx.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required :rules="formRules.NOEmpty" auto-grow label="收件人电话" v-model="kdxx.yddhhm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required :rules="formRules.NOEmpty" label="所在省" :items="provinceData" v-model="provinceValue" item-text="name" item-value="name" @change="selectProvince"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required :rules="formRules.NOEmpty" label="所在市" :items="cityData" v-model="cityVaule" item-text="name" item-value="name" @change="selectCity"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required :rules="formRules.NOEmpty" label="所在区县" :items="areaData" v-model="areaValue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required :rules="formRules.NOEmpty" auto-grow label="详细地址" v-model="kdxx.lxxxdz"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required :rules="formRules.NOEmpty" auto-grow label="收件人邮编" v-model="kdxx.yzbm"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</template>
			</div>


			<!-- 水电气有线电视过户-卖方 -->
			<template>
				<gh title="水、电、气、有线电视联动过户" v-if="modulesData.yd_gr.length>0&& ywdy.hddy.llywmc.indexOf('存量房转移') !== -1"></gh>
			</template>
			
			<!-- 下一步 填写合同-->
			<template v-if="this.ywbh == ''">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="5" lg="3">
								<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="goNextFn">下一步</v-btn>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>
			
			<!-- 从维护合同返回后 -->
			<template v-if="this.ywbh != ''">
				<!-- 维护合同 -->
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="合同维护"></bit-title>
					</div>
					<div class="modules-content pa-2">
						<v-btn class="px-0 pr-3" v-for="(ht,index) in htwh" :key="index"  depressed text color="primary" @click="goContractFn(ht)">
							<span style="line-height: 20px;font-size: 16px;">{{ht.mc}}</span>
						</v-btn>
					</div>
				</div>
				<!-- 登记费和工本费 -->
				<template v-if="ywbh&&fyData.length>0">
					<div class="modules-div">
						<div class="bit-title"><bit-title title="登记费和工本费"></bit-title></div>
						<div class="modules-content">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-for="(fy,index) in fyData" :key="index">
											<bit-input required uppercase auto-grow :label="fy.sfzjlb" v-model="fy.xzhbqfs" suffix="元" :rules="formRules.moneyRules"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</div>
				</template>
				<!-- 上传资料-->
				<div class="modules-div">
					<template v-if="zjlbLoadSt != 'success'">
						<div class="bit-title"><bit-title title="附件资料"></bit-title></div>
						<!-- 骨架加载 -->
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
					</template>
					<template v-if="zjlbLoadSt == 'success'&&zjlbData.length>0">
						<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
					</template>
				</div>
				
				<!-- 按钮 -->
				<template v-if="ywdy.hddy.xtmc=='一体化' && ywdy.hddy.hdwzh=='首活动'">
					<div class="modules-div">
						<div class="btn-div">
							<v-row justify="center">
								<template v-if="btnType.type=='share'">
									<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
										<bit-tip tip="请确认以上信息及合同真实有效" center nowrap></bit-tip>
										<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
											<v-btn class="px-3" x-large color="primary" @click="submitFn">提交管理部门</v-btn>
										</div>
									</v-col>
								</template>
							</v-row>
						</div>
					</div>
				</template>
				
			</template>
			
			
		</v-form>
	</div>
</template>
<script>
import modulesConfig from '@/common/modulesConfig.js';
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import ydGr from '@/components/modules/yd-gr.vue';
import jdGr from '@/components/modules/jd-gr.vue';
import ydF from '@/components/modules/yd-f.vue';
import jdF from '@/components/modules/jd-f.vue';
import ydQl from '@/components/modules/yd-ql-1.vue';
import jdQl from '@/components/modules/jd-ql.vue';
import ydht from "@/components/modules/ydht.vue";
import ems from "@/components/modules/ems.vue";
import gh from "@/components/modules/gh.vue";

import provinceList from '@/common/address';
export default {
	components: { ydGr,jdGr,ydF,jdF,ydQl,jdQl,upLoad,ydht,gh },
	data() {
		return {
			formRules,
			hdjdydm:null,
			grInfo:JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad:true,
			pageConfig:null,
			ywbh:'',
			ywxh:'',
			hxh:'',
			ywdy:null,
			modulesData:{},
			zjlbData: [],
			zjlbLoadSt: '',
			htwh:null,
			htyl:null,
			ldgh:{shh:'',dhh:'',qhh:'',yxdshh:''},
			confirmData:{},
			btnType:{
				type:'',
				str:'',
				path:'',
				param:''
			},
			qlDefaultData:{
				jd:{
					syq:{},
					dyq:{},
					yyq:{},
					xzq:{}
				},
				yd:{
					syq:{},
					dyq:{},
					yyq:{},
					xzq:{}
				}
			},
			fyData:[],
			canEdit:true,
			//ems------
			provinceData:[],
			provinceValue:null,
			cityData:[],
			cityVaule:null,
			areaData:[],
			areaValue:null,
		  	//ems-------
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let apply = await this.$bit.session.getItem('apply');
		if ((apply != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.hdjdydm + '' != this.$route.query.hdjdydm + '') || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.grInfo = grInfo;
			//ems----
			this.initeAddress();
			//ems----
			await this.init();
		}else{
			if(this.ywbh!=''&&this.zjlbData.length==0){
				this.getZjlbFn();
			}
		}

	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('apply','NoRefresh');
		}else{
			await this.$bit.session.removeItem('apply');
			if(this.$refs.form){
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		//ems-----------
		selectProvince(item){
			console.log("selectProvince");
			console.log(item);
			this.cityData = [];
			this.cityVaule = null;
			this.areaData = [];
			this.areaValue = null;
			console.log("provinceData3333");
			console.log(this.provinceData);
			for(let i = 0; this.provinceData.length > i; i++){
			if(this.provinceData[i].name == item){
				this.cityData = this.provinceData[i].cityList;
			}
			}
			this.cityVaule = this.cityData[0].name;
		},
		selectCity(item){
			console.log("selectCity");
			console.log(item);
			console.log("this.cityData");
			console.log(this.cityData);
			this.areaData = [];
			for(let i = 0; this.cityData.length > i; i++){
			if(this.cityData[i].name == item){
				this.areaData = this.cityData[i].areaList;
			}
			}
			if(!this.areaData[0]){
			this.areaData[0] = item;
			}
			this.areaValue = this.areaData[0];
		},
		initeAddress(){
			this.provinceData = provinceList.provinceList;
			console.log("provinceData");
			console.log(this.provinceData);
			this.cityData = this.provinceData[0].cityList;
			console.log("cityData");
			console.log(this.cityData);
			this.areaData = this.cityData[0].areaList;
			console.log("areaData");
			console.log(this.areaData);

		},
		//ems-----------

		//初始化
		async init() {
			await this.$loading.show();
			this.hdjdydm = null;
			this.pageConfig = null;
			this.ywbh = '';
			this.ywxh = '';
			this.hxh = '';
			this.ywdy = null;
			this.modulesData = {};
			this.zjlbData =  [];
			this.zjlbLoadSt =  '';
			this.htwh = null;
			this.htyl = null;
			this.ldgh = {shh:'',dhh:'',qhh:'',yxdshh:''};
			this.confirmData = {};
			this.btnType = {
				type:'',
				str:'',
				path:'',
				param:''
			};
			this.qlDefaultData={
				jd:{
					syq:{},
					dyq:{},
					yyq:{},
					xzq:{}
				},
				yd:{
					syq:{},
					dyq:{},
					yyq:{},
					xzq:{}
				}
			};
			if(this.$route.query.ywxh){
				this.isLoad = true;
				this.hdjdydm = this.$route.query.hdjdydm?this.$route.query.hdjdydm:'';
				this.ywxh = this.$route.query.ywxh;
				this.hxh = this.$route.query.hxh?this.$route.query.hxh:'';
				await this.getYwdyFn(async()=>{
					await this.getPageConfigFn(async ()=>{
						await this.getHouseDetail();
					})
				})
			}else{
				await this.$loading.hide();
				await this.$confirm('参数错误',[{text:'知道了'}]);
			}
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback){
			console.log(this.ywdy.hddy.llywmc)
			let res;
			if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
				modulesConfig.clfConfig.forEach(val=>{
					if(this.ywxh==val.ywxh){
						res = val.sort;
					}
				})
			}
			console.log(res)
			if(res.length>0){
				this.pageConfig = res;
				if(callback){callback()}
			}else{
				await this.$loading.hide();
				await this.$confirm('未获取到页面配置信息',[{text:'知道了'}])
			}
			// await this.$api.getPageConfig({ywxh:`${this.ywxh}`}).then(async res=>{
			// 	if(res.length>0){
			// 		this.pageConfig = JSON.parse(res[0].px);
			// 		if(callback){callback()}
			// 	}else{
			// 		await this.$loading.hide();
			// 		await this.$confirm('未获取到页面配置信息',[{text:'知道了'}])
			// 	}
			// }).catch(async err=>{
			// 	await this.$loading.hide();
			// })
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback){
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				console.log('gov申请')
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据hdjdydm hxh获取房屋信息
		async getHouseDetail() {
			let data = {...this.$route.query,...{ywxh:this.ywxh,hdjdydm:this.hdjdydm,hxh:this.hxh}};
			await this.$api.getHouseDetail(data).then(async res=>{
				this.modulesData = await this.$bit.modulesData(res);
				
				this.qlDefaultData.jd.syq = this.modulesData.jd_ql.syq[0]?this.modulesData.jd_ql.syq[0]:{};
				this.qlDefaultData.jd.dyq = this.modulesData.jd_ql.dyq[0]?this.modulesData.jd_ql.dyq[0]:{};
				this.qlDefaultData.jd.yyq = this.modulesData.jd_ql.yyq[0]?this.modulesData.jd_ql.yyq[0]:{};
				this.qlDefaultData.jd.xzq = this.modulesData.jd_ql.xzq[0]?this.modulesData.jd_ql.xzq[0]:{};
				this.qlDefaultData.yd.syq = this.modulesData.yd_ql.syq[0]?this.modulesData.yd_ql.syq[0]:{};
				this.qlDefaultData.yd.dyq = this.modulesData.yd_ql.dyq[0]?this.modulesData.yd_ql.dyq[0]:{};
				this.qlDefaultData.yd.yyq = this.modulesData.yd_ql.yyq[0]?this.modulesData.yd_ql.yyq[0]:{};
				this.qlDefaultData.yd.xzq = this.modulesData.yd_ql.xzq[0]?this.modulesData.yd_ql.xzq[0]:{};
				
				this.qlDefaultData.jd.syq.cjjg = this.qlDefaultData.jd.syq.cjjg?this.qlDefaultData.jd.syq.cjjg:this.modulesData.hd.jd_cjjg;
				this.qlDefaultData.jd.syq.htsxrq = this.qlDefaultData.jd.syq.htsxrq?this.qlDefaultData.jd.syq.htsxrq:this.modulesData.hd.jd_htsxrq;
				this.qlDefaultData.jd.syq.qlqsrq = this.qlDefaultData.jd.syq.qlqsrq?this.qlDefaultData.jd.syq.qlqsrq:this.modulesData.yd_ql.syq[0].qlqsrq;
				this.qlDefaultData.jd.syq.qljsrq = this.qlDefaultData.jd.syq.qljsrq?this.qlDefaultData.jd.syq.qljsrq:this.modulesData.yd_ql.syq[0].qljsrq;
				this.qlDefaultData.jd.syq.djywzmzsh = this.qlDefaultData.jd.syq.djywzmzsh?this.qlDefaultData.jd.syq.djywzmzsh:this.modulesData.yd_ql.syq[0].djywzmzsh;
				this.qlDefaultData.jd.syq.qllx = this.qlDefaultData.jd.syq.qllx?this.qlDefaultData.jd.syq.qllx:this.modulesData.yd_ql.syq[0].qllx;
				this.qlDefaultData.jd.syq.qlxz = this.qlDefaultData.jd.syq.qlxz?this.qlDefaultData.jd.syq.qlxz:this.modulesData.yd_ql.syq[0].qlxz;
				
				this.qlDefaultData.jd.dyq.qllx = this.qlDefaultData.jd.dyq.qllx?this.qlDefaultData.jd.dyq.qllx:this.modulesData.yd_ql.syq[0].qllx;
				this.qlDefaultData.jd.dyq.qlxz = this.qlDefaultData.jd.dyq.qlxz?this.qlDefaultData.jd.dyq.qlxz:this.modulesData.yd_ql.syq[0].qlxz;
				
				//ems-----------
				if(!this.modulesData.kdxx || this.modulesData.kdxx.length == 0){
					this.modulesData.kdxx = [];
					let kdxx = {};
					kdxx.grqch = '';
					kdxx.yzbm = '';
					kdxx.yddhhm = '';
					kdxx.lxs = '';
					kdxx.lxshi = '';
					kdxx.lxqx = '';
					kdxx.lxxxdz = '';
					this.modulesData.kdxx.push(kdxx);
				}
				//ems-----------
				
				this.isLoad = false;
				await this.$loading.hide();
				this.$refs.jdgr.forEach(val=>{
					val.addGrFn()
				})
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback){
			if(this.ywbh){
				await this.$api.getRightHolderConfirmData({ywbh:`${this.ywbh}`}).then(res=>{
					this.confirmData = res;
					let hasCoowner = false;
					let brsfty = false;
					this.btnType.type = 'share';
					this.btnType.str = '转入方';
					this.btnType.path = '/validatecode';
					this.btnType.param = 'autofill=jd_syq';
					console.log('confirmData',this.confirmData)
					if(callback){callback()}
				}).catch(async err=>{
					await this.$loading.hide();
				})
			}else{
				await this.$confirm('缺少业务编号',[{text:'知道了'}]);
			}
			
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				if(this.ywdy.hddy.hdbgdnr.indexOf('所有权')!=-1&&this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
					this.modulesData.ldgh = this.ldgh;
				}
				//验证数据
				let canSave = true;
				// ems--------------
					this.modulesData.kdxx[0].lxs = this.provinceValue;
					this.modulesData.kdxx[0].lxshi = this.cityVaule;
					this.modulesData.kdxx[0].lxqx = this.areaValue;
				// ems--------------

				//保存数据
				if(canSave){
					await this.$api.saveData(this.modulesData).then(async res=>{
						this.ywbh = res;
						if(callback){callback()}
					}).catch(async err=>{
						await this.$loading.hide();
					})
				}else{
					await this.$loading.hide();
					await this.$confirm(`已登缺少角色!`,[{text:'知道了'}]);
				}
				
			}else{
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
		},
		//下一步填写合同
		async goNextFn() {
			await this.$loading.show();
			//保存
			await this.saveFn(async()=>{
				await this.getRightHolderConfirmData(async ()=>{
					await this.getBdcFeiYongFn(async ()=>{
						//获取合同
						await this.queryhtpageFn(async()=>{
							if(this.htwh){
								await this.$bit.router.push(`${this.htwh[0].lj}`);
							}else{
								await this.getZjlbFn();
							}
						});
					})
				})
			});
		},
		//根据ywbh获取登记费和工本费
		async getBdcFeiYongFn(callback){
			await this.$http.post('/sfzj/dealBdcFeiYong',{ywbh:this.ywbh},{bitload:false}).then(async res=>{
				this.fyData = res;
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//保存登记费和工本费
		async saveBdcFeiYongFn(callback){
			await this.$http.post('/sfzj/saveBdcFeiYong',{ywbh:this.ywbh,bdcfy:this.fyData},{bitload:false}).then(async res=>{
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback){
			let dqwqlb = '';
			if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
				dqwqlb = '所有权';
			}else{
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}`,dqwqlb }).then(async res=>{
				if(res.htwh){
					this.htwh = res.htwh?res.htwh:null;
				}
				if(res.htyl){
					this.htyl = res.htyl?res.htyl:null;
				}
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//维护合同
		async goContractFn(ht){
			await this.$bit.router.push(`${ht.lj}`);
		},
		//获取资料上传列表
		async getZjlbFn() {
			await this.$loading.show();
			await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
				this.zjlbData = res.total;
				this.zjlbLoadSt = 'success';
				await this.$loading.hide();
			}).catch(async err => {
				await this.$loading.hide();
			});
		},
		//提交审核
		async submitFn(){
			await this.$loading.show();
			//验证数据
			let canSave1 = false;
			let canSave2 = false;
			this.modulesData.jd_gr.forEach(val=>{
				if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='抵押权人'){
					canSave2 = true;
				}
				if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='受让方'){
					canSave1 = true;
				}else if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='受让方'){
					canSave1 = true;
				}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押权人'){
					canSave1 = true;
				}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='承租方'){
					canSave1 = true;
				}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.grlb=='限制方'){
					canSave1 = true;
				}
			});
			let canSave3 = false;
			this.modulesData.yd_gr.forEach(val=>{
				if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='出让方'){
					canSave3 = true;
				}else if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='出让方'){
					canSave3 = true;
				}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押人'){
					canSave3 = true;
				}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='出租方'){
					canSave3 = true;
				}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.grlb=='被限制方'){
					canSave3 = true;
				}
			});
			//保存数据
			if((this.ywdy.hddy.hdczqllb=='所有权抵押权'&&canSave1&&canSave2&&canSave3)||(this.ywdy.hddy.hdczqllb!='所有权抵押权'&&canSave1&&canSave3)){
				await this.saveFn(async ()=>{
					await this.saveBdcFeiYongFn(async ()=>{
						await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
							await this.$loading.hide();
							await this.$confirm('提交成功!',[{text:'知道了',onPress:async ()=>{
								await this.$bit.router.back();
							}}])
						}).catch(async err=>{
							await this.$loading.hide();
						});
					})
				})
			}else{
				await this.$loading.hide();
				await this.$confirm(`缺少权利人!`,[{text:'知道了'}]);
			}
		}
		
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
}
</style>
