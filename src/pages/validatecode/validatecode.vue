<template>
	<div class="page-validatecode pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			<!-- 活动 -->
			<template v-if="showData && showData.hd.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.hd.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务大类" v-model="ywdy.ywdy.hdmc"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select disabled label="业务细类" :items="ywdy.ywxl" item-text="hdmc" item-value="hdmc"></bit-select></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登房 -->
			<template v-if="showData && showData.jd_f.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_f.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="登记代码" v-model="modulesData.jd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="坐落" v-model="modulesData.jd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="规划用途" v-model="modulesData.jd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="建筑结构" v-model="modulesData.jd_f.zhlist[0].hlist[0].jzjg"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="建筑面积" suffix="㎡" v-model="modulesData.jd_f.zhlist[0].hlist[0].jzmj"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="套内面积" suffix="㎡" v-model="modulesData.jd_f.zhlist[0].hlist[0].tnjzmj"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登人 -->
			<template v-if="showData && showData.jd_gr.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_gr.name"></bit-title></div>
					<div class="modules-content" v-for="(jd, index) in modulesData.jd_gr" :key="'index2_' + index">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="名称" v-model="jd.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="jd.zjlb" v-model="jd.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="联系电话" v-model="jd.lxdh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="微信号" v-model="jd.wxno"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="modulesData.jd_ql.syq.gyqk == '按份共有'">
										<bit-input label="所占份额" v-model="jd.qlfe" :rules="formRules.qlfeRules"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（所有权） -->
			<template v-if="showData && showData.jd_ql.syq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_ql.syq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="成交价格" v-model="modulesData.jd_ql.syq.cjjg" suffix="元"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="共有情况" v-model="modulesData.jd_ql.syq.gyqk" :items="gyqkOpts"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.jd_ql.syq.qlqsrq" :max="modulesData.jd_ql.syq.qljsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.jd_ql.syq.qljsrq" :min="modulesData.jd_ql.syq.qlqsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（抵押权） -->
			<template v-if="showData && showData.jd_ql.dyq.show && ywdy.hddy.hdczqllb!='所有权抵押权'">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_ql.dyq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="评估价格" v-model="modulesData.jd_ql.dyq.pgjg" suffix="元" :rules="formRules.moneyRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="债权数额" v-model="modulesData.jd_ql.dyq.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="modulesData.jd_ql.dyq.qlqsrq" :max="modulesData.jd_ql.dyq.qljsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" v-model="modulesData.jd_ql.dyq.qljsrq" :min="modulesData.jd_ql.dyq.qlqsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（限制权） -->
			<template v-if="showData && showData.jd_ql.xzq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_ql.xzq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="modulesData.jd_ql.xzq.qlqsrq" :max="modulesData.jd_ql.xzq.qljsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" v-model="modulesData.jd_ql.xzq.qljsrq" :min="modulesData.jd_ql.xzq.qlqsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（用益权） -->
			<template v-if="showData && showData.jd_ql.yyq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_ql.yyq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="出租价格" v-model="modulesData.jd_ql.yyq.cjjg" suffix="元"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="modulesData.jd_ql.yyq.qlqsrq" :max="modulesData.jd_ql.yyq.qljsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" v-model="modulesData.jd_ql.yyq.qljsrq" :min="modulesData.jd_ql.yyq.qlqsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登房 -->
			<template v-if="showData && showData.yd_f.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_f.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="登记代码" v-model="modulesData.yd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="坐落" v-model="modulesData.yd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="规划用途" v-model="modulesData.yd_f.zhlist[0].hlist[0].ghyt"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="建筑结构" v-model="modulesData.yd_f.zhlist[0].hlist[0].jzjg"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="建筑面积" suffix="㎡" v-model="modulesData.yd_f.zhlist[0].hlist[0].jzmj"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="套内面积" suffix="㎡" v-model="modulesData.yd_f.zhlist[0].hlist[0].tnjzmj"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登人 -->
			<template v-if="showData && showData.yd_gr.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_gr.name"></bit-title></div>
					<div class="modules-content" v-for="(yd, index) in modulesData.yd_gr" :key="'index1_' + index">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="名称" v-model="yd.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="yd.zjlb" v-model="yd.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="联系电话" v-model="yd.lxdh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="所占份额" v-model="yd.qlfe"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登权利（所有权） -->
			<template v-if="showData && showData.yd_ql.syq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_ql.syq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.syq.qlqsrq" :max="modulesData.yd_ql.syq.qljsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.syq.qljsrq" :min="modulesData.yd_ql.syq.qlqsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登权利（抵押权） -->
			<template v-if="showData && showData.yd_ql.dyq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_ql.dyq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.dyq.qlqsrq" :max="modulesData.yd_ql.dyq.qljsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.dyq.qljsrq" :min="modulesData.yd_ql.dyq.qlqsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登权利（限制权） -->
			<template v-if="showData && showData.yd_ql.xzq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_ql.syq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.xzq.qlqsrq" :max="modulesData.yd_ql.xzq.qljsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.xzq.qljsrq" :min="modulesData.yd_ql.xzq.qlqsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登权利（用益权） -->
			<template v-if="showData && showData.yd_ql.yyq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_ql.syq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.yyq.qlqsrq" :max="modulesData.yd_ql.yyq.qljsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.yyq.qljsrq" :min="modulesData.yd_ql.yyq.qlqsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 合同 -->
			<template v-if="showData && htyl">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="合同预览"></bit-title>
					</div>
				</div>
				<div class="modules-content">
					<v-btn class="px-0 pr-3" v-for="(ht,index) in htyl" :key="index"  depressed text color="primary" @click="goContractFn(ht)"><span style="line-height: 20px;">{{ht.mc}}</span></v-btn>
				</div>
			</template>

			<!-- 上传资料 -->
			<template v-if="showData && zjlbData.length > 0">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="附件资料"></bit-title></div>
					<div class="modules-content" v-for="(up, index) in zjlbData" :key="index">
						<div class="zj-title">
							<span>{{ up.wjmc }}:</span>
						</div>
						<up-load :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList"></up-load>
					</div>
				</div>
			</template>

			<!-- 按钮 -->
			<template v-if="showData">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="4" lg="2">
								<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="saveFn">已确认,保存</v-btn>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/index';
import baseUrl from '@/common/baseurl.js';
export default {
	components: { upLoad },
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			isLoad: true,
			isErr: false,
			ywdy: null,
			hdjdydm: '',
			ywxh: '',
			ywbh: '',
			modulesData: {},
			showData: null,
			gyqkOpts: [],
			zjlbData: [],
			htyl:null
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		//必须得登录
		if (!this.$bit.storage.getItem('isToken')) {
			this.$confirm('你还没有登陆,请先登录!', [{ text: '知道了',onPress:()=>{this.$bit.router.replace('/index')}}]);
			return false;
		} else {
			if (this.$route.query.ywbh && this.$route.query.ywxh) {
				let validatecode = await this.$bit.session.getItem('validatecode');
				if (validatecode != 'NoRefresh'||grInfo.zjhm != this.grInfo.zjhm || this.ywbh + '' != this.$route.query.ywbh + '' || this.ywxh + '' != this.$route.query.ywxh + '') {
					this.grInfo = grInfo;
					this.init();
				}
			} else {
				this.$confirm('参数错误!', [{ text: '知道了',onPress:()=>{this.$bit.router.replace('/index')}}]);
			}
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('validatecode','NoRefresh');
		}else{
			await this.$bit.session.removeItem('validatecode');
			if(this.$refs.form){
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		//初始化
		async init() {
			this.ywbh = this.$route.query.ywbh;
			this.ywxh = this.$route.query.ywxh;
			this.hd = {};
			this.modulesData = {};
			this.zjlbData = {};
			this.gyqkOpts = [];
			this.isLoad = true;
			this.isErr = false;
			this.getYwdyFn();
			this.queryhtpageFn();
			await this.getDetailDataFn();
		},
		//根据ywbh获取详情
		async getDetailDataFn() {
			await this.$loading.show();
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res1 => {
					this.ywxh = res1.ywxh;
					this.ywbh = res1.ywbh;
					let moduleConfig =  this.$bit.moduleConfig(this.ywdy.hddy,res1)
					this.showData = moduleConfig.returnShowData;
					this.modulesData = moduleConfig.returnModuleData;
					this.modulesData.jd_ql.syq.cjjg = this.modulesData.hd.cjjg;
					console.log('模块展示:', this.showData);
					console.log('数据:', this.modulesData);
					//添加将登
					this.setGrToJdFn();
					//共有情况 设置
					this.setGyqkOptsFn();
					
					//获取资料
					await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
							this.zjlbData = res.total;
							this.isLoad = false;
							this.isErr = false;
							console.log('数据:', this.modulesData);
							await this.$loading.hide();
						}).catch(async err => {});
				}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//将当前人添加到将登人
		setGrToJdFn(){
			if(this.modulesData.jd_gr.length>0){
				let isExist = false;
				this.modulesData.jd_gr.forEach(val=>{
					if(val.zjhm == this.grInfo.zjhm){
						isExist = true;
					}
				});
				if(!isExist){
					this.modulesData.jd_gr.push({
						grqch:this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:this.grInfo.grqch,
						zjlb:this.grInfo.dwinfo?this.grInfo.dwinfo.zjlb:this.grInfo.zjlb,
						zjhm:this.grInfo.dwinfo?this.grInfo.dwinfo.zjhm:this.grInfo.zjhm,
						lxdh:this.grInfo.dwinfo?this.grInfo.dwinfo.lxdh:this.grInfo.lxdh,
						wxno:this.grInfo.dwinfo?this.grInfo.dwinfo.wxno:this.grInfo.wxno,
					});
				}
			}else{
				this.modulesData.jd_gr.push({
					grqch:this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:this.grInfo.grqch,
					zjlb:this.grInfo.dwinfo?this.grInfo.dwinfo.zjlb:this.grInfo.zjlb,
					zjhm:this.grInfo.dwinfo?this.grInfo.dwinfo.zjhm:this.grInfo.zjhm,
					lxdh:this.grInfo.dwinfo?this.grInfo.dwinfo.lxdh:this.grInfo.lxdh,
					wxno:this.grInfo.dwinfo?this.grInfo.dwinfo.wxno:this.grInfo.wxno,
				});
			}
		},
		//当前登录人是否为将登
		async isJDFn(){
			let isJD = false;
			if(this.modulesData.jd_gr.length>0){
				this.modulesData.jd_gr.forEach(val=>{
					if(val.zjhm == this.grInfo.zjhm){
						isJD = true;
					}
				})
			}
			if(!isJD){
				console.log(123)
				await this.$loading.hide();
				await this.$bit.router.replace('/index');
			}
		},
		//共有情况 设置
		setGyqkOptsFn() {
			//共有情况 gyqkOpts
			if(this.modulesData.jd_gr.length==0){
				this.gyqkOpts = [{text:'单独所有',value:'单独所有'}];
				this.modulesData.jd_ql.syq.gyqk='';
			}else if(this.modulesData.jd_gr.length==1){
				this.gyqkOpts = [{text:'单独所有',value:'单独所有'}];
				this.modulesData.jd_ql.syq.gyqk='单独所有';
			}else if(this.modulesData.jd_gr.length>1){
				this.gyqkOpts =  [{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}];
				if(this.modulesData.jd_ql.syq.gyqk=='单独所有'){
					this.modulesData.jd_ql.syq.gyqk = '共同共有';
				}
			}
		},
		//根据ywxh 获取定义
		getYwdyFn() {
			this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
			});
		},
		//根据ywbh获取合同
		async queryhtpageFn(){
			let dqwqlb = '';
			if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
				dqwqlb = '所有权';
			}else{
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}`,dqwqlb}).then(async res=>{
				this.htyl = res.htyl.length>0?res.htyl:null
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//预览合同
		goContractFn(ht){
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(baseUrl.baseUrl + ht.lj)});
		},
		//保存业务
		async saveFn() {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				await this.$api.saveData(this.modulesData).then(async res => {
						this.ywbh = res;
						await this.$loading.hide();
						this.$message.success('保存成功');
						this.$bit.router.replace('/index');
					}).catch(async err => {});
			} else {
				await this.$bit.scrollToErr();
			}
		}
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
}
.zj-title {
	padding: 0 10px;
	color: #999;
}
</style>
