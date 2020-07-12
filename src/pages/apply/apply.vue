<template>
	<div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			<!-- 活动 -->
			<template v-if="showData && showData.hd">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="活动"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务大类" v-model="ywdy.ywdy.hdmc"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="业务细类" :items="ywdy.ywxl" item-text="hdmc" item-value="hdmc"></bit-select></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登房 -->
			<template v-if="showData && showData.yd_f">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登房"></bit-title></div>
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
										<bit-input disabled auto-grow label="建筑结构" v-model="modulesData.yd_f.zhlist[0].hlist[0].jzjg1"></bit-input>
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
			
			<!-- 水、电、气、有线电视过户 -->
			<!-- <template v-if="showData && showData.yd_f && ywdy.hddy.llywmc.indexOf('存量房')!=-1">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="水、电、气、有线电视过户"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="自来水用户号" v-model="ldgh.shh" placeholder="如不需过户请勿填写"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="供电用户号" v-model="ldgh.dhh" placeholder="如不需过户请勿填写"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="燃气用户号" v-model="ldgh.qhh" placeholder="如不需过户请勿填写"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="有线电视用户号" v-model="ldgh.yxdshh" placeholder="如不需过户请勿填写"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template> -->
			
			<!-- 已登人 -->
			<template v-if="showData && showData.yd_gr && modulesData.yd_gr.length>0">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登人"></bit-title></div>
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
			<template v-if="showData && showData.yd_ql.syq && modulesData.yd_gr.length>0">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（所有权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.syq.qlqsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.syq.qljsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登权利（抵押权） -->
			<template v-if="showData && showData.yd_ql.dyq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（抵押权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.dyq.qlqsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.dyq.qljsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登权利（限制权） -->
			<template v-if="showData && showData.yd_ql.xzq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（限制权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.xzq.qlqsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.xzq.qljsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登权利（用益权） -->
			<template v-if="showData && showData.yd_ql.yyq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（用益权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.yyq.qlqsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.yyq.qljsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 将登房 -->
			<template v-if="showData && showData.jd_f">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登房"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="登记代码" v-model="modulesData.jd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="坐落" v-model="modulesData.jd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="规划用途" v-model="modulesData.jd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="建筑结构" v-model="modulesData.jd_f.zhlist[0].hlist[0].jzjg1"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑面积" suffix="㎡" v-model="modulesData.jd_f.zhlist[0].hlist[0].jzmj"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="套内面积" suffix="㎡" v-model="modulesData.jd_f.zhlist[0].hlist[0].tnjzmj"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 将登人 -->
			<template v-if="showData && showData.jd_gr">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登人">
						<template slot="btn">
							<v-btn class="add-btn" depressed text color="primary" @click="addJdFn">
								<v-icon size="36">mdi-plus-circle</v-icon>
							</v-btn>
						</template>
					</bit-title></div>
					<div class="modules-content" v-for="(jd, index) in modulesData.jd_gr" :key="'index2_' + index">
						<v-card outlined>
							<v-btn v-if="index!=0" class="del-btn" depressed text color="error" @click="delJdFn(jd)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="名称" v-model="jd.grqch" :rules="formRules.nameRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow :label="jd.zjlb" v-model="jd.zjhm" :rules="formRules.IDRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系电话" v-model="jd.lxdh" :rules="formRules.mobileRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="微信号" v-model="jd.wxno" :rules="formRules.NOEmpty"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="modulesData.jd_ql.syq.gyqk=='按份共有'"><bit-input label="所占份额" v-model="jd.qlfe" :rules="formRules.qlfeRules"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 将登权利（所有权） -->
			<template v-if="showData && showData.jd_ql.syq && modulesData.jd_gr.length>0">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（所有权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="共有情况" v-model="modulesData.jd_ql.syq.gyqk" :items="gyqkOpts"></bit-select></v-col> -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="成交价格" v-model="modulesData.jd_ql.syq.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="modulesData.jd_ql.syq.qlqsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" v-model="modulesData.jd_ql.syq.qljsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（抵押权） -->
			<template v-if="showData && showData.jd_ql.dyq && grInfo.dwinfo && grInfo.dwinfo.dwlb=='银行'">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（抵押权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="modulesData.jd_ql.dyq.qlqsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" v-model="modulesData.jd_ql.dyq.qljsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 将登权利（限制权） -->
			<template v-if="showData && showData.jd_ql.xzq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（限制权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="modulesData.jd_ql.xzq.qlqsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" v-model="modulesData.jd_ql.xzq.qljsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 将登权利（用益权） -->
			<template v-if="showData && showData.jd_ql.yyq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（用益权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="modulesData.jd_ql.yyq.qlqsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" v-model="modulesData.jd_ql.yyq.qljsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 下一步 填写合同-->
			<template v-if="+applyCanNext != 1 || this.ywbh == ''">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="4" lg="2">
								<bit-tip tip="请仔细核对以上填写的信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="goContractFn">下一步</v-btn>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>

			<!-- 从填写合同后返回 -->
			<template v-if="+applyCanNext == 1 && this.ywbh != ''">
				<!-- 维护合同 -->
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="合同">
							<template slot="btn">
								<v-btn depressed text color="primary" @click="goContractFn"><span style="line-height: 20px;">修改合同></span></v-btn>
							</template>
						</bit-title>
						<bit-tip tip="温馨提示:若要修改合同内容,请点击修改合同"></bit-tip>
					</div>
				</div>
				<!-- 上传资料 拉取-->
				<div class="modules-div">
					<div class="bit-title"><bit-title title="附件资料"></bit-title></div>
					<template v-if="zjlbLoadSt != 'success'">
						<!-- 骨架加载 -->
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
					</template>
					<template v-if="zjlbLoadSt == 'success'">
						<div class="modules-content" v-for="(up, index) in zjlbData" :key="index">
							<div class="zj-title">
								<span>{{ up.wjmc }}:</span>
							</div>
							<up-load :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList"></up-load>
						</div>
					</template>
				</div>

				<!-- 按钮 -->
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="4" lg="2">
								<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="shareFn">已确认,分享二维码给购房人</v-btn>
							</v-col>
							<!-- <v-col cols="12" sm="8" md="4" lg="2" v-if="modulesData.yd_gr.length>1">
								<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="sureFn">已确认,提交给共有人确认</v-btn>
							</v-col> -->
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
export default {
	components: { upLoad },
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			isLoad: true,
			isErr: false,
			showData:null,
			applyCanNext: null,
			ywdy: null,
			hdjdydm: '',
			ywxh: '',
			ywbh: '',
			modulesData: {
				hd:{},
				yd_f:{},
				yd_gr:[],
				yd_ql:{
					dyq:{},
					syq:{},
					xzq:{},
					yyq:{}
				},
				jd_f:{},
				jd_gr:[{grqch:'',zjlb:'身份证',zjhm:'',lxdh:'',qlfe:'',wxno:'',sfyx:'1'}],
				jd_ql:{
					dyq:{},
					syq:{},
					xzq:{},
					yyq:{}
				}	
			},
			zjlbLoadSt: '',
			zjlbData: [],
			gyqkOpts:[{text:'单独所有',value:'单独所有'}],
			ldgh:{
				shh:'',
				dhh:'',
				qhh:'',
				yxdshh:''
			}
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let applyCanNext = await this.$bit.session.getItem('applyCanNext');
		this.applyCanNext = applyCanNext;
		if ((grInfo.zjhm != this.grInfo.zjhm) || (this.hdjdydm + '' != this.$route.query.hdjdydm + '') || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.isLoad = true;
			this.isErr = false;
			this.grInfo = grInfo;
			this.hdjdydm = this.$route.query.hdjdydm;
			this.ywxh = this.$route.query.ywxh;
			this.modulesData = {
				hd:{},
				yd_f:{},
				yd_gr:[],
				yd_ql:{
					dyq:{},
					syq:{},
					xzq:{},
					yyq:{}
				},
				jd_f:{},
				jd_gr:[{grqch:'',zjlb:'身份证',zjhm:'',lxdh:'',qlfe:'',wxno:'',sfyx:'1'}],
				jd_ql:{
					dyq:{},
					syq:{},
					xzq:{},
					yyq:{}
				}	
			}
			await this.init();
		} else {
			if (this.applyCanNext && +this.applyCanNext == 1) {
				await this.getZjlbFn();
			}
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht')!=-1) {
			await this.$bit.session.setItem('applyCanNext', '1');
		} else {
			this.ywbh = '';
			this.$refs.form.resetValidation();
			await this.$bit.session.removeItem('applyCanNext');
		}
		next();
	},
	methods: {
		//初始化
		async init() {
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					await this.getHouseDetail();
				}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//根据hdjdydm获取房屋信息
		async getHouseDetail() {
			await this.$api.getHouseDetail({ywxh:this.ywxh, hdjdydm: this.hdjdydm, dwqch: this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:'000' }).then(async res => {
					if(res.jd_ql){
						for(let key in res.jd_ql){
							if(!res.jd_ql[key]){res.jd_ql[key]={}}
						}
					}
					if(res.yd_ql){
						for(let key1 in res.yd_ql){
							if(!res.yd_ql[key1]){res.yd_ql[key1]={}}
						}
					}
					this.modulesData = {...this.modulesData, ...res };
					this.showData = this.$bit.moduleShow(this.ywdy.hddy);
					console.log('模块展示:',this.showData)
					this.isLoad = false;
					this.isErr = false;
					this.$forceUpdate();
					console.log('数据:', this.modulesData);
					await this.$loading.hide();
				}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//将登人改变
		jdGrChangeFn(){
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
		//添加将登人
		addJdFn(){
			let jdObj = {grqch:'',zjlb:'身份证',zjhm:'',gyqk:'',qlfe:'',sfyx:'1'};
			if(this.modulesData.jd_gr.length>0){
				let canAdd = true;
				this.modulesData.jd_gr.forEach(val=>{
					if(val.grqch==''||val.zjhm==''||val.lxdh==''){
						canAdd = false;
					}
				});
				if(canAdd){
					this.modulesData.jd_gr.push(jdObj)
				}else{
					this.$message.warning('请先完善已添加信息!')
				}
			}else{
				this.modulesData.jd_gr.push(jdObj)
			}
			let timer = setTimeout(()=>{
				clearTimeout(timer)
				this.jdGrChangeFn();
			})
		},
		//删除将登人
		delJdFn(jd){
			jd.sfyx = '0';
			let lsArr = [];
			this.modulesData.jd_gr.forEach(val=>{
				if(val.sfyx=='1'){
					lsArr.push(val)
				}
			});
			this.modulesData.jd_gr = [...lsArr];
			let timer = setTimeout(()=>{
				clearTimeout(timer)
				this.jdGrChangeFn();
			})
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				if (callback == void 0) {
					callback = () => {};
				}
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
					this.modulesData.ldgh = this.ldgh;
				}
				console.log(999888,this.modulesData)
				await this.$api.saveData(this.modulesData).then(async res => {
						this.ywbh = res;
						callback();
					})
					.catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//填写合同
		async goContractFn() {
			//保存数据后再跳转
			await this.saveFn(async () => {
				await this.$loading.show();
				if (this.ywdy.hddy.llywmc.indexOf('存量房') != -1) {
					this.$bit.router.push(`/ctt/ht/clfzxjy?ywbh=${this.ywbh}`);
				} else if (this.ywdy.hddy.llywmc.indexOf('现房') != -1) {
					this.$bit.router.push(`/ctt/ht/xf?ywbh=${this.ywbh}`);
				} else {
					this.$bit.router.push(`/ctt/ht/qf?ywbh=${this.ywbh}`);
				}
			});
		},
		//获取资料上传列表
		async getZjlbFn() {
			await this.$loading.show();
			await this.$api
				.getZjList({ ywbh: this.ywbh })
				.then(async res => {
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				})
				.catch(async err => {});
		},
		//分享二维码给购房人
		async shareFn() {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
					let shareConfig = {
						config1: '坐落:',
						config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
						config11: '业务编号:',
						config22: this.ywbh,
						config3: '请向购房人展示或分享此二维码'
					};
					let sessionId = 'shareConfig_' + this.$bit.uuid();
					await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
					await this.$loading.hide();
					this.$bit.router.replace('/share', {
						share: encodeURIComponent(`bitscan/validatecode?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
						shareType: sessionId
					});
				}).catch(async err=>{
					await this.$loading.hide();
				});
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
.add-btn{
	min-width: initial !important;
	padding: 0 !important;
}
.del-btn{
	position: absolute;
	right: 0;
	top: 0;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
