<template>
	<div class="page-apply-self" v-if="!isLoad">
		<!-- 上一步、下一步 -->
		<div class="step-tools">
			<span class="tool" title="上一步" v-if="Step != 0" @click="stepBack"><v-icon>mdi-arrow-left</v-icon></span>
			<span class="tool_none" title="上一步" v-else></span>
			<span class="tool" title="下一步" v-if="(Step != 3)&&(this.ywbh == '') || (Step != 6)&&(modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1) || (Step != 5)&&!(modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1)&&(this.ywbh != '')" @click="stepNext"><v-icon>mdi-arrow-right</v-icon></span>
			<span class="tool_none" title="上一步" v-else></span>
		</div>
		<div class="step">
			<div>
				<v-tabs v-model="Step" center-active left @change="test">
					<v-tabs-slider color="#F6844A"></v-tabs-slider>
					<v-tab :value="0">1.{{hd_name}}</v-tab>
					<v-tab :value="1">2.{{yd_gr_name}}</v-tab>
					<v-tab :value="2">3.{{yd_f_name}}</v-tab>
					<v-tab :value="3">4.{{yd_ql_name}}</v-tab>
					<v-tab :value="4" v-if="modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1">5.水电气</v-tab>
					<v-tab :value="(modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1)? 5:4" v-if="this.ywbh != ''">{{(modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1)?6:5}}.合同</v-tab>
					<v-tab :value="(modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1)? 6:5" v-if="zjlbLoadSt == 'success' && zjlbData.length > 0">{{(modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1)?7:6}}.资料</v-tab>
				</v-tabs>
			</div>
			<!-- <div class="title1">步骤：</div>
			<div class="step_1">
				<div :class="Step==1?'valuePre':'value'">1</div>
				<div class="title_1" v-if="Step == 1">{{yd_gr_name}}</div>
			</div>
			<div class="step_1">
				<div :class="Step==2?'valuePre':'value'">2</div>
				<div class="title_1" v-if="Step == 2">{{hd_name}}</div>
			</div>
			<div class="step_1">
				<div :class="Step==3?'valuePre':'value'">3</div>
				<div class="title_1" v-if="Step == 3">{{yd_f_name}}</div>
			</div>

			<div class="step_1">
				<div :class="Step==4?'valuePre':'value'">4</div>
				<div class="title_1" v-if="Step == 4">{{yd_ql_name}}</div>
			</div> -->
		</div>



		<div class="pa-2" v-if="Step == 0">
			<v-form ref="form" lazy-validation>
				<!-- 模块 所有权抵押权 所有权 转移 注释将登-->
				<template v-if="pageConfig &&pageConfig.sort.length>0">
					<div v-for="(sort,index) in pageConfig.sort" :key="'index_sort'+index">
							<!-- 活动 -->
							<template v-if="sort.module=='hd'">
								<div class="modules-div">
									<v-card flat>
									<!-- <div class="bit-title"><bit-title :title="sort.showName"></bit-title></div> -->
									<div class="modules-content">
										<div outlined>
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
															<bit-date required auto-grow date label="合同生效日期" v-model="modulesData.yd_ql.syq[0].htsxrq" :rules="formRules.NOEmpty"></bit-date>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input required uppercase auto-grow label="成交价格" v-model="modulesData.yd_ql.syq[0].cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-select auto-grow :label="ydStr+'开户名称'" v-model="skfData.zjhm"  @change="skfChangeFn" :items="skfOpts" itemValue="zjhm" itemText="grqch"></bit-select>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow :label="ydStr+'开户行'" v-model="skfData.khyh"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow :label="ydStr+'银行账号'" v-model="skfData.yhzh"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow label="保证企业全称" v-model="bzjgData.qc"></bit-input>
															<!-- <bit-autocomplete auto-grow label="保证企业全称" v-model="bzjgData.qc" @change="bzjgChangeFn" :items="bzjgList" itemValue="dwqch" itemText="dwqch" :rules="formRules.NOEmpty"></bit-autocomplete> -->
															<!-- <bit-select auto-grow label="保证企业全称" v-model="bzjgData.qc" @change="bzjgChangeFn" :items="bzjgList" itemValue="dwqch" itemText="dwqch" :rules="formRules.NOEmpty"></bit-select> -->
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow label="保证企业开户行" v-model="bzjgData.khyh"></bit-input>
															<!-- <bit-autocomplete auto-grow label="保证企业开户行" v-model="bzjgData.khyh" @change="bzjgListChangeFn" :items="bzjgListChild" itemValue="khyh" itemText="khyh" :rules="formRules.NOEmpty"></bit-autocomplete> -->
															<!-- <bit-select auto-grow label="保证企业开户行" v-model="bzjgData.khyh" @change="bzjgListChangeFn" :items="bzjgListChild" itemValue="khyh" itemText="khyh" :rules="formRules.NOEmpty"></bit-select> -->
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow label="保证企业银行账号" v-model="bzjgData.yhzh"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input uppercase auto-grow label="托管金额" v-model="bzjgData.cjjg" suffix="元"></bit-input>
														</v-col>
													</template>
													<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('用益权')!=-1">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input required uppercase auto-grow label="出租价格" v-model="modulesData.yd_ql.yyq[0].cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-date required auto-grow date label="合同生效日期" v-model="modulesData.yd_ql.yyq[0].htsxrq" :rules="formRules.NOEmpty"></bit-date>
														</v-col>
													</template>
												</v-row>
											</v-card-text>
										</div>
									</div>
									</v-card>
								</div>
							</template >
					</div>
				</template>
			</v-form>
		</div>


		<div class="pa-2" v-if="Step == 1">
			<v-form ref="form" lazy-validation>
				<!-- 模块 所有权抵押权 所有权 转移 注释将登-->
				<template v-if="pageConfig &&pageConfig.sort.length>0">
					<div v-for="(sort,index) in pageConfig.sort" :key="'index_sort'+index">
							
							<!-- 已登人 -->
							<template v-if="sort.module=='yd_gr'">
								<!-- :title="sort.showName" -->
								<yd-gr :data="modulesData.yd_gr" :canAddQlr="false" :canDelQlr="false" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-gr>
							</template>
							
					</div>
				</template>

			</v-form>
		</div>

		<div class="pa-2" v-if="Step == 2">
			<v-form ref="form" lazy-validation>
				<!-- 模块 所有权抵押权 所有权 转移 注释将登-->
				<template v-if="pageConfig &&pageConfig.sort.length>0">
					<div v-for="(sort,index) in pageConfig.sort" :key="'index_sort'+index">
							
							<!-- 已登房 -->
							<template v-if="sort.module=='yd_f'">
								<yd-f :data="modulesData.yd_f" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-f>
							</template>
							
					</div>
				</template>

			</v-form>
		</div>

		<div class="pa-2" v-if="Step == 3">
			<v-form ref="form" lazy-validation>
				<!-- 模块 所有权抵押权 所有权 转移 注释将登-->
				<template v-if="pageConfig &&pageConfig.sort.length>0">
					<div v-for="(sort,index) in pageConfig.sort" :key="'index_sort'+index">
							<!-- 已登权 -->
							<template v-if="sort.module=='yd_ql'">
								<yd-ql :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-ql>
							</template>
					</div>
				</template>

				<!-- 下一步 填写合同-->
				<template v-if="this.ywbh == ''">
					<div class="modules-div">
						<div class="btn-div">
							<v-row justify="center">
								<v-col cols="12" sm="8" md="5" lg="3">
									<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
									<div class="mt-2" style="display: flex;justify-content: center;align-items: center; width: 100%;">
										<v-btn dark class="px-5 mx-2" x-large min-width="100" color="#FF9652" @click="goNextFn">下一步</v-btn>
									</div>
								</v-col>
							</v-row>
						</div>
					</div>
				</template>

			</v-form>
		</div>

		<div class="pa-2" v-if="(Step == 4)&&(modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1)">
			<v-form ref="form" lazy-validation>
				<!-- 水电气有线电视过户 -->
				<template>
					<gh :title="ghinfo" v-if="modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1" :data="modulesData.ldgh"></gh>
				</template>
			</v-form>
		</div>

		<div class="pa-2" v-if="((Step == 5)&&(modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1))||((Step == 4)&&!(modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1))">
			<v-form ref="form" lazy-validation>
				<!-- 从维护合同返回后 -->
				<template v-if="this.ywbh != ''">
					<!-- 维护合同 -->
					<div class="modules-div">
						<div class="bit-title"><bit-title title="合同维护"></bit-title></div>
						<div class="modules-content pa-2">
							<v-btn class="px-0 pr-3" v-for="(ht, index) in htwh" :key="index" depressed text dark color="#FF9652" @click="goContractFn(ht)">
								<span style="line-height: 20px;font-size: 16px;">{{ ht.mc }}</span>
							</v-btn>
						</div>
					</div>

				</template>
			</v-form>
		</div>

		<div class="pa-2" v-if="((Step == 6)&&(modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1))||((Step == 5)&&!(modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1))">
			<v-form ref="form" lazy-validation>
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
					<template v-if="zjlbLoadSt == 'success' && zjlbData.length > 0">
						<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
					</template>
				</div>

				<!-- 按钮 -->
				<div class="modules-div">
					<template v-if="btnType.btns.length>0">
						<div class="btn-div">
							<v-row justify="center">
								<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
									<bit-tip :tip="btnType.tip" center nowrap></bit-tip>
									<div class="mt-2" style="display: flex;justify-content: center;align-items: center; width: 100%;">
										<v-btn v-for="(btn,index) in btnType.btns" :key="index" class="px-5 mx-2" x-large min-width="100" dark :color="btn.color?btn.color:'#FF9652'" @click="btn.fn">{{btn.str}}</v-btn>
									</div>
								</v-col>
							</v-row>
						</div>
					</template>
				</div>
			</v-form>
		</div>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import ydGr from '@/components/modules/yd-gr.vue';
import jdGr from '@/components/modules/jd-gr.vue';
import ydF from '@/components/modules/yd-f.vue';
import jdF from '@/components/modules/jd-f.vue';
import ydQl from '@/components/modules/yd-ql.vue';
import jdQl from '@/components/modules/jd-ql.vue';
import gh from '@/components/modules/gh.vue';
import express from '@/components/modules/express.vue';
export default {
	components: { ydGr,ydF,ydQl, upLoad, gh },
	data() {
		return {
			yd_gr_name:'',
			hd_name:'',
			yd_f_name :'',
			yd_ql_name:'',
			Step:0,
			formRules,
			hdjdydm: null,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad: true,
			pageConfig: null,
			ywbh: '',
			ywxh: '',
			hxh: '',
			ywdy: null,
			modulesData: {},
			zjlbData: [],
			zjlbLoadSt: '',
			htwh: null,
			htyl: null,
			ldgh: { shh: '', dhh: '', qhh: '', yxdshh: '' },
			confirmData:{},
			btnType:{
				btns:[],
				tip:''
			},
			ghinfo: '水、电、气、有线电视联动过户',
			ydht: '收款信息',
			jdht: '付款信息',
			express: 'EMS快递',
			jdStr:'',
			ydStr:'',
			bzjgList:[],
			bzjgListChild:[],
			bzjgData:{},
			skfOpts:[],
			skfData:{}
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let apply = await this.$bit.session.getItem('apply');
		if (apply != 'NoRefresh' || grInfo.zjhm != this.grInfo.zjhm || this.hdjdydm + '' != this.$route.query.hdjdydm + '' || this.ywxh + '' != this.$route.query.ywxh + '') {
			this.grInfo = grInfo;
			await this.init();
		} else {
			if (this.ywbh != '' && this.zjlbData.length == 0) {
				this.getZjlbFn();
			}
		}
	},
	created(){

	},
	async beforeRouteLeave(to, from, next) {
		console.log(123)
		if (to.path.indexOf('/ctt/ht') != -1 || to.path.indexOf('/pdf-view') != -1) {
			await this.$bit.session.setItem('apply', 'NoRefresh');
		} else {
			await this.$bit.session.removeItem('apply');
			if (this.$refs.form) {
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		test(item){
			console.log("item");
			console.log(item);
		},
		stepBack(){
			window.scrollTo(0, 0);
			this.Step --;
		},
		async stepNext(){
			if (this.$refs.form.validate()) {
				window.scrollTo(0, 0);
				this.Step ++;
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//初始化
		async init() {
			await this.$loading.show();
			this.Step = 0;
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
				btns:[],
				tip:''
			};
			this.jdStr = '';
			this.ydStr = '';
			this.bzjgList = [];
			this.bzjgListChild = [];
			this.bzjgData = {};
			this.skfOpts = [];
			this.skfData = {};
			if (this.$route.query.ywxh) {
				this.isLoad = true;
				this.hdjdydm = this.$route.query.hdjdydm ? this.$route.query.hdjdydm : '';
				this.ywxh = this.$route.query.ywxh;
				this.hxh = this.$route.query.hxh ? this.$route.query.hxh : '';
				await this.getBzjgList(async ()=>{
					await this.getYwdyFn(async ()=>{
						await this.getPageConfigFn(async ()=>{
							await this.getHouseDetail();
						})
					})
				})
			} else {
				await this.$loading.hide();
				await this.$confirm('参数错误,缺少ywxh!', [{ text: '知道了' }]);
			}
		},
		//获取保证企业
		async getBzjgList(callback){
			await this.$api.getZjjgjgList().then(async res=>{
				this.bzjgList = res;
				if(callback){callback()}
			})
		},
		//保证企业change
		async bzjgChangeFn(e){
			this.bzjgList.forEach(val=>{
				if(val.dwqch==e){
					this.bzjgListChild = val.list
				}
			})
		},
		//保证企业listchange
		async bzjgListChangeFn(e){
			this.bzjgListChild.forEach(val=>{
				if(val.khyh==e){
					this.bzjgData.xh = val.dwxh;
					this.bzjgData.qc = val.dwqch;
					this.bzjgData.zjlb = val.zjlb;
					this.bzjgData.zjhm = val.zjhm;
					this.bzjgData.khyh = val.khyh;
					this.bzjgData.yhzh = val.yhzh;
					this.bzjgData.zjrlb = val.zhlb;
				}
			})
			this.$forceUpdate()
			console.log(77555,this.bzjgData)
		},
		//skf change
		async skfChangeFn(e){
			this.skfOpts.forEach(val=>{
				if(val.zjhm==e){
					this.skfData.grqch = val.grqch;
				}
			})
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback) {
			await this.$bit.returnModulesConfigFn(this.ywdy,this.ywxh).then(async res=>{
				if (res.sort.length>0) {
					this.pageConfig = res;
					console.log("pageConfig");
					console.log(this.pageConfig);
					for(let i = 0;this.pageConfig.sort.length > i; i++){
						if(this.pageConfig.sort[i].module=='yd_gr'){
							this.yd_gr_name = this.pageConfig.sort[i].showName;
						}
						if(this.pageConfig.sort[i].module=='hd'){
							this.hd_name = this.pageConfig.sort[i].showName;
						}
						if(this.pageConfig.sort[i].module=='yd_f'){
							this.yd_f_name = this.pageConfig.sort[i].showName;
						}
						if(this.pageConfig.sort[i].module=='yd_ql'){
							this.yd_ql_name = this.pageConfig.sort[i].showName;
						}
					}
					this.pageConfig.sort.forEach(val=>{
						if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&val.qllb=='所有权'&&val.module=='jd_gr'){
							this.jdStr=val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.qllb=='抵押权'&&val.module=='jd_gr'){
							this.jdStr=val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.qllb=='用益权'&&val.module=='jd_gr'){
							this.jdStr=val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.qllb=='限制权'&&val.module=='jd_gr'){
							this.jdStr=val.showName;
						}
						if(this.jdStr==''){this.jdStr='将登'}
						
						if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&val.qllb=='所有权'&&val.module=='yd_gr'){
							this.ydStr = val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.qllb=='抵押权'&&val.module=='yd_gr'){
							this.ydStr=val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.qllb=='用益权'&&val.module=='yd_gr'){
							this.ydStr=val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.qllb=='限制权'&&val.module=='yd_gr'){
							this.ydStr=val.showName;
						}
						if(this.jdStr==''){this.jdStr='已登'}
					})
					if (callback) {callback();}
				} else {
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息', [{ text: '知道了' }]);
				}
			})
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					//判断当前业务是否适用本页面
					if (this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1) {
						console.log('当前业务:转移 self');
						if (callback) {
							callback();
						}
					} else {
						await this.$loading.hide();
						await this.$confirm('参数错误', [{ text: '知道了' }]);
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//获取房屋信息
		async getHouseDetail(callback) {
			let data = {
				...this.$route.query,
				...{ ywxh: this.ywxh, hdjdydm: this.hdjdydm, hxh: this.hxh }
			};
			await this.$api.getHouseDetail(data).then(async res => {
					this.modulesData = await this.$bit.modulesData(res);
					//判断房屋是否存在
					if((JSON.stringify(this.modulesData.yd_f)=='{}')||(!this.modulesData.yd_f.zhlist)||(this.modulesData.yd_f.zhlist.length==0)){
						await this.$loading.hide();
						await this.$confirm('未获取到房屋信息!',[{text:'知道了',onPress:()=>{
							this.$bit.router.back();
						}}]);
						return false;
					}
					//四大权利及权利人是否一致
					// if(this.modulesData.yd_gr.length>=4){
					// 	let qlr_syq = this.modulesData.yd_gr.filter(item=>{return item.grlb=='出让方';})[0];
					// 	let qlr_syq_str = `${qlr_syq.grqch}_${qlr_syq.zjhm}_${qlr_syq.zjlb}`;
					// 	let canNext = true;
					// 	let hasSyqr = false;
					// 	let hasDyqr = false;
					// 	let hasYyqr = false;
					// 	let hasXzqr = false;
					// 	this.modulesData.yd_gr.forEach(val=>{
					// 		if(val.grlb=='出让方'){
					// 			hasSyqr = true;
					// 			if(`${val.grqch}_${val.zjhm}_${val.zjlb}`!=qlr_syq_str){
					// 				canNext = false;
					// 			}
					// 		}
					// 		if(val.grlb=='抵押人'){
					// 			hasDyqr = true;
					// 			if(`${val.grqch}_${val.zjhm}_${val.zjlb}`!=qlr_syq_str){
					// 				canNext = false;
					// 			}
					// 		}
					// 		if(val.grlb=='出租方'){
					// 			hasYyqr = true;
					// 			if(`${val.grqch}_${val.zjhm}_${val.zjlb}`!=qlr_syq_str){
					// 				canNext = false;
					// 			}
					// 		}
					// 		if(val.grlb=='被限制方'){
					// 			hasXzqr = true;
					// 			if(`${val.grqch}_${val.zjhm}_${val.zjlb}`!=qlr_syq_str){
					// 				canNext = false;
					// 			}
					// 		}
					// 	});
					// 	if(!(canNext&&hasSyqr&&hasDyqr&&hasYyqr&&hasXzqr)){
					// 		await this.$loading.hide();
					// 		await this.$confirm('权利人不一致,不能申请,请与交易登记管理部门联系!',[{text:'知道了',onPress:async ()=>{
					// 			await this.$bit.router.back();
					// 		}}]);
					// 		return false;
					// 	}
					// }else{
					// 	await this.$loading.hide();
					// 	await this.$confirm('权利人不一致,不能申请,请与交易登记管理部门联系!',[{text:'知道了',onPress:async ()=>{
					// 		await this.$bit.router.back();
					// 	}}]);
					// 	return false;
					// }
					//收款方选项
					this.modulesData.yd_gr.forEach(val=>{
						if(val.grlb=='出让方'||val.grlb=='抵押人'||val.grlb=='出租方'||val.grlb=='被限制方'){
							this.skfOpts.push(val);
						}
					})
					//如果是单位添加代理人
					await this.addAgentFn();
					this.isLoad = false;
					await this.$loading.hide();
					if(callback){callback()}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//如果是单位添加代理人
		async addAgentFn(){
			if(this.grInfo.dwinfo){
				let grlbStr = '',qllbStr = '';
				if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1){
					grlbStr = '出让方';
					qllbStr = '所有权';
				}else if(this.ywdy.hddy.hdczqllb=='抵押权'){
					grlbStr = '抵押人';
					qllbStr = '抵押权';
				}else if(this.ywdy.hddy.hdczqllb=='用益权'){
					grlbStr = '出租方';
					qllbStr = '用益权';
				}else if(this.ywdy.hddy.hdczqllb=='限制权'){
					grlbStr = '被限制方';
					qllbStr = '限制权';
				}
				this.modulesData.yd_gr.unshift({
					grlb:grlbStr+'受托代理',
					qllb:qllbStr,
					grqch:this.grInfo.grqch,
					zjlb:this.grInfo.zjlb,
					zjhm:this.grInfo.zjhm,
					lxdh:this.grInfo.lxdh,
					hj:this.grInfo.hj,
					wxno:this.grInfo.wxno,
					dz:this.grInfo.dz,
					mz:this.grInfo.mz,
					gj:this.grInfo.gj,
					sshy:this.grInfo.sshy,
					fzjg:this.grInfo.fzjg
				});
			}
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback){
			if(this.ywbh){
				await this.$api.getRightHolderConfirmData({ywbh:`${this.ywbh}`}).then(res=>{
					this.confirmData = res;
					//已登去重
					let yd_gr_arr = [];
					this.modulesData.yd_gr.forEach(val=>{
						if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1){
							if(!yd_gr_arr.includes(val.zjhm)&&val.qllb=='所有权'&&val.grlb.indexOf('代理')==-1){
								yd_gr_arr.push(val.zjhm);
							}
						}else{
							if(!yd_gr_arr.includes(val.zjhm)&&val.qllb==this.ywdy.hddy.hdczqllb&&val.grlb.indexOf('代理')==-1){
								yd_gr_arr.push(val.zjhm);
							}
						}
						
					})
					console.log('已登权利人长度:',yd_gr_arr.length)
					let jdQl,ydQl,sfyd,qllb,grlb;
					if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1){
						jdQl = 'jd_syq';
						sfyd = '将登';
						qllb = '所有权';
					}else if(this.ywdy.hddy.hdczqllb=='抵押权'){
						jdQl = 'jd_dyq';
						sfyd = '将登';
						qllb = '抵押权';
					}else if(this.ywdy.hddy.hdczqllb=='用益权'){
						jdQl = 'jd_yyq';
						sfyd = '将登';
						qllb = '用益权';
					}else if(this.ywdy.hddy.hdczqllb=='限制权'){
						jdQl = 'jd_xzq';
						sfyd = '将登';
						qllb = '限制权';
					}
					if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1){
						ydQl = 'yd_syq';
						sfyd = '已登';
						qllb = '所有权';
					}else if(this.ywdy.hddy.hdczqllb=='抵押权'){
						ydQl = 'yd_dyq';
						sfyd = '已登';
						qllb = '抵押权';
					}else if(this.ywdy.hddy.hdczqllb=='用益权'){
						ydQl = 'yd_yyq';
						sfyd = '已登';
						qllb = '用益权';
					}else if(this.ywdy.hddy.hdczqllb=='限制权'){
						ydQl = 'yd_xzq';
						sfyd = '已登';
						qllb = '限制权';
					}
					grlb = this.returnGRLBFn();
					//已登只有一个人
					if(yd_gr_arr.length==1){
						this.btnType={
							tip:'确认以上信息如实有效!',
							btns:[
								{
									str:`分享二维码给${this.jdStr}`,
									color:'#FF9652',
									fn:async ()=>{
										await this.signature(async ()=>{
											await this.saveFn(async ()=>{
												await this.ywConfirm(async ()=>{
													await this.shareFn(this.jdStr,'/validatecode','autofill='+jdQl);
												},{sfyd,qllb,grlb})
											})
										})
									}
								}
							]
						}
					}else if(yd_gr_arr.length>1){
						this.btnType={
							tip:'确认以上信息如实有效!',
							btns:[
								{
									str:`分享二维码给其他${this.ydStr}同意`,
									color:'#FF9652',
									fn:async ()=>{
										await this.signature(async ()=>{
											await this.saveFn(async ()=>{
												await this.ywConfirm(async ()=>{
													await this.shareFn(this.ydStr,'/validatecode','autofill='+ydQl);
												},{sfyd,qllb,grlb})
											})
										})
									}
								}
							]
						}
					}
					if(callback){callback()}
				}).catch(async err=>{
					await this.$loading.hide();
				})
			}else{
				await this.$confirm('缺少业务编号',[{text:'知道了'}]);
			}
			
		},
		//根据hddy操作类别返回当前的个人类别
		returnGRLBFn(){
			this.modulesData.yd_gr.forEach(val=>{
				if((this.grInfo.zjhm==val.zjhm&&this.grInfo.grqch==val.grqch)||(this.grInfo.dwinfo&&this.grInfo.dwinfo.dwqch==val.grqch)){
					if((this.ywdy.hddy.hdczqllb==val.qllb)||(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.qllb=='所有权')){
						console.log(8888,val.grlb)
						return val.grlb;
					}
				}
			})
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				if (this.ywdy.hddy.hdbgdnr.indexOf('所有权') != -1 && this.ywdy.hddy.llywmc.indexOf('存量房') != -1) {
					this.modulesData.ldgh = this.ldgh;
				}
				if(this.modulesData.yd_gr.length>0){
					this.modulesData.yd_gr.forEach(val=>{
						if(val.zjhm==this.skfData.zjhm){
							val.khyh = this.skfData.khyh;
							val.yhzh = this.skfData.yhzh;
						}else{
							delete val.khyh;
							delete val.yhzh;
						}
					})
				}
				this.modulesData.zjr = [];
				this.bzjgData.zjrlb='资金托管';
				this.modulesData.zjr.push(this.bzjgData);
				//保存
				await this.$api.saveData(this.modulesData).then(async res => {
						this.ywbh = res;
						if (callback) {callback();}
					}).catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
			//console.log(this.modulesData)
		},
		//确认
		async ywConfirm(callback,opt){
			await this.$api.ywConfirm({ywbh:this.ywbh,sfty:'同意',...opt}).then(async res=>{
				await this.$loading.hide();
				if (callback) {callback();}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback) {
			let dqwqlb = '';
			if (this.ywdy.hddy.hdczqllb == '所有权抵押权') {
				dqwqlb = '所有权';
			} else {
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			let ydjd='已登';
			let sfkbj = 1;
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}`, dqwqlb,ydjd,sfkbj }).then(async res => {
					if (res.htwh) {
						this.htwh = res.htwh ? res.htwh : null;
					}
					if (res.htyl) {
						this.htyl = res.htyl ? res.htyl : null;
					}
					if (callback) {callback();}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//维护合同
		async goContractFn(ht) {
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
		//签名确认
		async signature(callback){
			await this.$signature().then(async base64=>{
				await this.$loading.show();
				await this.$http.post("/file/upload", {zjxh: 15,ywbh: this.ywbh,zjmc: '电子签名',ywmcxh:-1,czzt:this.grInfo.grqch,czztdm:this.grInfo.zjhm,imgdata: base64.split(',')[1],suffix:'png'},{bitload:false}).then(async res=>{
					if (callback) {callback();}
				})   
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//下一步填写合同
		async goNextFn() {
			await this.$loading.show();
			await this.saveFn(async()=>{
				await this.getRightHolderConfirmData(async ()=>{
					await this.queryhtpageFn(async()=>{
						if(this.htwh){
							await this.$bit.router.push(`${this.htwh[0].lj}`);
						}else{
							await this.getZjlbFn();
						}
					});
				})
			});
		},
		//分享二维码
		async shareFn(str,path,param) {
			if(str&&path){
				let shareConfig = {
					config1: '坐落:',
					config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
					config11: '业务编号:',
					config22: this.ywbh,
					config3: `请${str}使用APP应用扫描此二维码`
				};
				let sessionId = 'shareConfig_' + this.$bit.uuid();
				await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
				await this.$loading.hide();
				this.$bit.router.replace('/share', {
					share: encodeURIComponent(`bitscan${path}?ywbh=${this.ywbh}&ywxh=${this.ywxh}&${param}`),
					shareType: sessionId
				});
			}
		}
	}
};
</script>
<style lang="scss">
.page-apply-self{
	margin-top: 50px;
	background-color: #F8F6F5;
	font-size: 14px;
	.modules-content {
		margin: 8px auto;
	}
	.step-tools{
		position: fixed;
		right:16px;
		bottom: 140px;
		z-index: 4;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		.tool{
			display: flex;
			justify-content: center;
			align-items: center;
			background-image: linear-gradient(to left, #FFC35E, #FFA15B, #FB8633);
			color: #fff;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool_none{
			display: flex;
			justify-content: center;
			align-items: center;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool:hover{
			background-image: linear-gradient(to left, #FB8633, #FB8633, #FB8633);
		}
		.tool>i{
			color: #fff;
			font-size: 22px;
		}
	}



	.step{
		position: fixed;
		right:0px;
		top: 60px;
		z-index: 4;
		width: 100%;
		// height: 60px;
		background-color: #ffffff;
		// padding-top: 9px;
		// padding-left: 8px;
		.title1{
			color: #545454;
			float: left;
			margin-right: 20px;
			margin-top: 5px;
		}
		.step_1{
			float: left;
			width: 80px;
			margin-left: -40px;
		}
		.value{
			margin-left: auto;
			margin-right: auto;
			width: 30px;
			height: 30px;
			border-radius: 30px;
			border: solid 1px #BEBEBE;
			text-align: center;
			padding-top: 3px;
			color: #BEBEBE;
		}
		.valuePre{
			margin-left: auto;
			margin-right: auto;
			width: 30px;
			height: 30px;
			border-radius: 30px;
			text-align: center;
			padding-top: 1px;
			background-color: #FFA95B;
			font-size: 18px;
			color: #ffffff;
		}
		.title_1{
			color: #FFA95B;
			text-align: center;
			margin-top: 4px;
		}
		.v-slide-group__prev{
			display: none!important;
		}
		.v-tab--active{
			background-color: #FFF2E8!important;
			color:#F6844A!important;
		}
	}
}
</style>
