<template>
	<div class="page-validatecode pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation>
			<!-- 模块-->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<div v-for="(sort, index) in pageConfig.sort" :key="'index_sort' + index">
					<!-- 活动 -->
					<!-- <template v-if="sort.module=='hd'&&modulesData.jd_gr.length>1">
							<hd :title="sort.showName" :data="modulesData.hd" ></hd>
						</template > -->
					<template v-if="sort.module == 'hd'">
						<div class="modules-div">
							<div class="bit-title"><bit-title :title="sort.showName"></bit-title></div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="modulesData.hd.ywbh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务大类名称" v-model="modulesData.hd.sjywmc"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select disabled label="业务细类名称" v-model="modulesData.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
											</v-col>
											<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && ywdy.hddy.hdczqllb.indexOf('所有权') != -1">
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date disabled required auto-grow date label="合同生效日期" v-model="modulesData.yd_ql.syq[0].htsxrq" :rules="formRules.NOEmpty"></bit-date>
												</v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="+modulesData.hd.ywxlxh!=18297">
													<bit-input
														disabled
														required
														uppercase
														auto-grow
														label="成交价格"
														v-model="modulesData.yd_ql.syq[0].cjjg"
														suffix="元"
														:rules="formRules.moneyRules"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="+modulesData.hd.ywxlxh==18297">
													<bit-input
														disabled
														required
														uppercase
														auto-grow
														label="实付金额"
														v-model="modulesData.yd_ql.syq[0].cjjg"
														suffix="元"
														:rules="formRules.moneyRules"
													></bit-input>
												</v-col>
												<template v-if="+modulesData.hd.ywxlxh!=18297">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="ydStr + '全称'" v-model="skfData.grqch"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="ydStr + '开户行'" v-model="skfData.khyh"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input disabled auto-grow :label="ydStr + '银行账号'" v-model="skfData.yhzh"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="监管银行全称" v-model="bzjgData.qc"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="监管银行开户行" v-model="bzjgData.khyh"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="监管银行账号" v-model="bzjgData.yhzh"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input disabled uppercase auto-grow label="监管金额" v-model="bzjgData.cjjg" suffix="元"></bit-input>
													</v-col>
												</template>
											</template>
											<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && ywdy.hddy.hdczqllb.indexOf('用益权') != -1">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														disabled
														required
														uppercase
														auto-grow
														label="出租价格"
														v-model="modulesData.yd_ql.yyq[0].cjjg"
														suffix="元"
														:rules="formRules.moneyRules"
													></bit-input>
												</v-col>
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date disabled required auto-grow date label="合同生效日期" v-model="modulesData.yd_ql.yyq[0].htsxrq" :rules="formRules.NOEmpty"></bit-date>
												</v-col> -->
											</template>
											<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && ywdy.hddy.hdczqllb.indexOf('抵押权') != -1">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="申请日期" v-model="modulesData.hd.cjsj"></bit-input>
												</v-col>
											</template>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</div>
					</template>

					<!-- 将登人 -->
					<template v-if="modulesData.jd_gr.length > 0 && sort.module == 'jd_gr' && sort.qllb != '抵押权'">
						<jd-gr
							:title="sort.showName"
							:editAble="autofill == 'jd_syq' && hasDyqr != '是'"
							:canAddQlr="false"
							:canDelQlr="false"
							:data="modulesData.jd_gr"
							:config="{ qllb: sort.qllb, ...ywdy.hddy }"
						></jd-gr>
					</template>
					<template v-if="modulesData.jd_gr.length > 0 && sort.module == 'jd_gr' && sort.qllb == '抵押权' && hasDyqr == '是'">
						<jd-gr
							:title="sort.showName"
							:editAble="autofill == 'jd_dyq'"
							:canAddQlr="false"
							:canDelQlr="false"
							:data="modulesData.jd_gr"
							:config="{ qllb: sort.qllb, ...ywdy.hddy }"
						></jd-gr>
					</template>

					<!-- 已登人 -->
					<template v-if="sort.module == 'yd_gr'">
						<yd-gr :title="sort.showName" :editAble="false" :data="modulesData.yd_gr" :canAddQlr="false" :config="{ qllb: sort.qllb, ...ywdy.hddy }" :jtinfo="jtinfo"></yd-gr>
					</template>

					<!-- 将登房 -->
					<template v-if="sort.module == 'jd_f'">
						<jd-f :title="sort.showName" :data="modulesData.jd_f" :config="{ qllb: sort.qllb, ...ywdy.hddy }"></jd-f>
					</template>

					<!-- 已登房 -->
					<template v-if="sort.module == 'yd_f'">
						<yd-f :title="sort.showName" :data="modulesData.yd_f" :config="{ qllb: sort.qllb, ...ywdy.hddy }"></yd-f>
					</template>

					<!-- 将登权 -->
					<template v-if="sort.module == 'jd_ql' && sort.qllb == '所有权'">
						<jd-ql
							:ywbh="ywbh"
							:title="sort.showName"
							:editAble="autofill == 'jd_syq' && hasDyqr != '是'"
							:data="modulesData.jd_ql"
							:grData="modulesData.jd_gr"
							:config="{ qllb: sort.qllb, ...ywdy.hddy }"
							:qlDefaultData="qlDefaultData.jd"
						></jd-ql>
					</template>
					<template v-if="sort.module == 'jd_ql' && sort.qllb == '抵押权' && hasDyqr == '是'">
						<jd-ql
							:ywbh="ywbh"
							:title="$bit.isSCDYFn(modulesData) == '是' ? '抵押权' : sort.showName"
							:editAble="autofill == 'jd_dyq'"
							:data="modulesData.jd_ql"
							:grData="modulesData.jd_gr"
							:config="{ qllb: sort.qllb, ...ywdy.hddy }"
							:qlDefaultData="qlDefaultData.jd"
						></jd-ql>
					</template>
					<template v-if="sort.module == 'jd_ql' && (sort.qllb == '用益权' || sort.qllb == '限制权')">
						<jd-ql
							:ywbh="ywbh"
							:title="sort.showName"
							:editAble="autofill == 'jd_yyq'"
							:data="modulesData.jd_ql"
							:grData="modulesData.jd_gr"
							:config="{ qllb: sort.qllb, ...ywdy.hddy }"
							:qlDefaultData="qlDefaultData.jd"
						></jd-ql>
					</template>
					<!-- 已登权 -->
					<template v-if="sort.module == 'yd_ql'">
						<template v-if="sort.qllb == '抵押权'">
							<template v-if="modulesData.yd_ql.dyq.length > 0 && $bit.isSCDYFn(modulesData) == '否'">
								<yd-ql :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{ qllb: sort.qllb, ...ywdy.hddy }"></yd-ql>
							</template>
						</template>
						<template v-else>
							<yd-ql :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{ qllb: sort.qllb, ...ywdy.hddy }"></yd-ql>
						</template>
					</template>
				</div>
			</template>
			
			<template v-if="+modulesData.hd.ywxlxh!=18297">
				<!-- 合同维护 银行可维护-->
				<template v-if="htwh && htwh.length > 0 && ywdy.hddy.hdwzh == '首活动' && modulesData.hd.hdwzh == '首活动' && ywdy.hddy.xtmc == '一体化' && autofill">
					<div class="modules-div">
						<div class="bit-title"><bit-title title="合同维护"></bit-title></div>
						<div class="modules-content pa-2">
							<v-btn class="px-0 pr-3" v-for="(ht, index) in htwh" :key="index" depressed text color="primary" @click="goContractFn(ht)">
								<span style="line-height: 20px;font-size: 16px;">{{ ht.mc }}</span>
							</v-btn>
						</div>
					</div>
				</template>
				
				<!-- 合同预览 -->
				<template v-if="htyl && htyl.length > 0">
					<div class="modules-div">
						<div class="bit-title"><bit-title title="合同预览"></bit-title></div>
						<div class="modules-content pa-2">
							<v-btn class="px-0 pr-3" v-for="(ht, index) in htyl" :key="index" depressed text color="primary" @click="goContractFn(ht)">
								<span style="line-height: 20px;font-size: 16px;">{{ ht.mc }}</span>
							</v-btn>
						</div>
					</div>
				</template>
			</template>
			

			<!-- EMS -->
			<template v-if="(autofill.indexOf('yd') != -1)&&(window.baseConfig.versionType.indexOf('连云港')==-1)">
				<ems title="EMS" :data="modulesData.kdxx" :isYd="'是'" :editAble="false"></ems>
			</template>
			<template v-if="autofill.indexOf('jd') != -1">
				<template v-if="ywdy.hddy.hdczqllb == '所有权'">
					<ems title="EMS" :data="modulesData.kdxx" :isJd="'是'" :editAble="autofill == 'jd_syq' && hasDyqr != '是'"></ems>
				</template>
				<template v-if="ywdy.hddy.hdczqllb == '抵押权' && hasDyqr == '是'">
					<ems title="EMS" :data="modulesData.kdxx" :isJd="'是'" :editAble="autofill == 'jd_dyq'"></ems>
				</template>
			</template>

			<!-- 水电气有线电视过户-卖方 -->
			<!-- <template>
				<gh :title="ghinfo" v-if="modulesData.yd_gr.length>0&& ywdy.hddy.llywmc.indexOf('存量房转移') !== -1"></gh>
			</template> -->
			<!-- 水电气有线电视过户-买方 -->
			<!-- <template>
				<ghm :title="ghinfo" v-if="modulesData.jd_gr.length>0&& ywdy.hddy.llywmc.indexOf('存量房转移') !== -1"></ghm>
			</template> -->
			<!-- 水电气有线电视过户-买卖方 -->
			<template>
				<ghd :title="ghinfo" v-if="ywdy.hddy.llywmc.indexOf('存量房转移') !== -1"></ghd>
			</template>

			<!-- 上传资料 -->
			<template v-if="zjlbData && zjlbData.length > 0">
				<up-load :uploadAble="ywdy.hddy.hdwzh == '首活动'" :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
			</template>
			<!-- 家庭详情 -->
            <template>
                <homedeta ref="home"></homedeta>
            </template>

            <!-- 加入家庭 -->
            <template>
                <selecthome :dataYd="modulesData.yd_gr" @updatePage="refresh" :dataJd="modulesData.jd_gr" :autofill="$route.query.autofill"></selecthome>
            </template>

			<!-- 按钮 -->
			<template v-if="ywdy.hddy.xtmc == '一体化' && ywdy.hddy.hdwzh == '首活动'">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
								<bit-tip :tip="btnType.tip" center nowrap></bit-tip>
								<div class="mt-2" style="display: flex;justify-content: center;align-items: center; width: 100%;min-width: 90px;">
									<v-btn v-for="(btn, index) in btnType.btns" :key="index" class="px-5 mx-2" x-large min-width="100" :color="btn.color ? btn.color : 'primary'" @click="btn.fn">
										{{ btn.str }}
									</v-btn>
								</div>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>
		</v-form>

		<!-- 意见内容 -->
		<template>
			<v-dialog v-model="yjData.show">
				<v-card outlined>
					<v-card-text class="pa-2">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2 pt-2" cols="12" sm="12" md="12" lg="12">
								<v-textarea class="mb-1" auto-grow hide-details outlined rows="5" placeholder="请输入不同意的原因!" v-model="yjData.yjnr"></v-textarea>
							</v-col>
							<v-col class="pa-0 px-0 pt-3" cols="12" sm="12" md="12" lg="12" style="display: flex;justify-content: center;align-items: center;">
								<v-btn class="px-5 mx-2" large min-width="100" color="error" @click="yjData.show = false">取消</v-btn>
								<v-btn class="px-5 mx-2" large min-width="100" color="primary" v-if="yjData.type == 'yd'" @click="ywDisagree1">提交意见</v-btn>
								<v-btn class="px-5 mx-2" large min-width="100" color="primary" v-if="yjData.type == 'jd'" @click="ywDisagree">提交意见</v-btn>
							</v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</v-dialog>
		</template>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import hd from '@/components/modules/hd.vue';
import ydGr from '@/components/modules/yd-gr.vue';
import jdGr from '@/components/modules/jd-gr.vue';
import ydF from '@/components/modules/yd-f.vue';
import jdF from '@/components/modules/jd-f.vue';
import ydQl from '@/components/modules/yd-ql.vue';
import jdQl from '@/components/modules/jd-ql.vue';
// import gh from "@/components/modules/gh.vue";
// import ghm from "@/components/modules/ghm.vue";
import ghd from '@/components/modules/ghd.vue';
import homedeta from '@/components/modules/homedetail.vue';
import selecthome from '@/components/modules/selecthome.vue';
import ems from '@/components/modules/ems.vue';
import {nameExit} from '@/pages/apply/name';
export default {
	components: { upLoad, ydGr, jdGr, ydF, jdF, ydQl, jdQl, ghd, ems ,homedeta,selecthome },
	data() {
		return {
			window:window,
			formRules,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad: true,
			pageConfig: null,
			ywbh: '',
			ywxh: '',
			ywdy: null,
			modulesData: {},
			zjlbData: [],
			zjlbLoadSt: '',
			htwh: null,
			htyl: null,
			autofill: null,
			qlDefaultData: {
				jd: {
					syq: {},
					dyq: {},
					yyq: {},
					xzq: {}
				},
				yd: {
					syq: {},
					dyq: {},
					yyq: {},
					xzq: {}
				}
			},
			btnType: {
				btns: [],
				tip: ''
			},
			hasDyqr: '否',
			ghinfo: '水、电、气、有线电视联动过户',
			ydht: '收款信息',
			jdht: '付款信息',
			express: 'EMS快递',
			//不显示家庭信息
			jtinfo: 0,
			yjData: {
				show: false,
				yjnr: ''
			},
			jdStr: '',
			ydStr: '',
			bzjgData: {},
			skfData: {}
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let validatecode = await this.$bit.session.getItem('validatecode');
		if (validatecode != 'NoRefresh' || grInfo.zjhm != this.grInfo.zjhm || this.ywbh + '' != this.$route.query.ywbh + '' || this.ywxh + '' != this.$route.query.ywxh + '') {
			this.grInfo = grInfo;
			await this.init();
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht') != -1 || to.path.indexOf('/pdf-view') != -1) {
			await this.$bit.session.setItem('validatecode', 'NoRefresh');
		} else {
			await this.$bit.session.removeItem('validatecode');
			if (this.$refs.form) {
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		//刷新当前页面
        refresh(){
            //调用子组件方法
            this.$refs.home.getFamily()
        },
		//初始化
		async init() {
			await this.$loading.show();
			this.pageConfig = null;
			this.ywbh = '';
			this.ywxh = '';
			this.ywdy = null;
			this.modulesData = {};
			this.zjlbData = [];
			this.zjlbLoadSt = '';
			this.htwh = null;
			this.htyl = null;
			this.autofill = null;
			this.qlDefaultData = {
				jd: {
					syq: {},
					dyq: {},
					yyq: {},
					xzq: {}
				},
				yd: {
					syq: {},
					dyq: {},
					yyq: {},
					xzq: {}
				}
			};
			this.btnType = {
				btns: [],
				tip: ''
			};
			this.yjData = {
				show: false,
				yjnr: ''
			};
			this.jdStr = '';
			this.ydStr = '';
			this.bzjgData = {};
			this.skfData = {};
			if (this.$route.query.ywbh && this.$route.query.ywxh && this.$route.query.autofill) {
				this.isLoad = true;
				this.ywbh = this.$route.query.ywbh;
				this.ywxh = this.$route.query.ywxh;
				this.autofill = this.$route.query.autofill;
				await this.getBzjgList(async () => {
					await this.getYwdyFn(async () => {
						await this.getDetailDataFn(async () => {
							await this.getZjlbFn(async () => {
								await this.getPageConfigFn(async () => {
									await this.getLxxxFn(async () => {
										await this.queryhtpageFn(async () => {
											await this.getRightHolderConfirmData();
										});
									});
								});
							});
						});
					});
				});
			} else {
				await this.$loading.hide();
				await this.$confirm('二维码无效!', [
					{
						text: '知道了',
						onPress: () => {
							this.$bit.router.back();
						}
					}
				]);
			}
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback) {
			await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh, this.modulesData.hd.ywxlxh).then(async res => {
				if (res.sort.length > 0) {
					this.pageConfig = res;
					console.log('配置:', this.pageConfig);
					this.pageConfig.sort.forEach(val => {
						if (this.ywdy.hddy.hdczqllb.indexOf('所有权') != -1 && val.qllb == '所有权' && val.module == 'jd_gr') {
							this.jdStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '抵押权' && val.qllb == '抵押权' && val.module == 'jd_gr') {
							this.jdStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '用益权' && val.qllb == '用益权' && val.module == 'jd_gr') {
							this.jdStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '限制权' && val.qllb == '限制权' && val.module == 'jd_gr') {
							this.jdStr = val.showName;
						}
						if (this.jdStr == '') {
							this.jdStr = '将登';
						}

						if (this.ywdy.hddy.hdczqllb.indexOf('所有权') != -1 && val.qllb == '所有权' && val.module == 'yd_gr') {
							this.ydStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '抵押权' && val.qllb == '抵押权' && val.module == 'yd_gr') {
							this.ydStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '用益权' && val.qllb == '用益权' && val.module == 'yd_gr') {
							this.ydStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '限制权' && val.qllb == '限制权' && val.module == 'yd_gr') {
							this.ydStr = val.showName;
						}
						if (this.jdStr == '') {
							this.jdStr = '已登';
						}
					});
					if (callback) {
						callback();
					}
				} else {
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息', [
						{
							text: '知道了',
							onPress: () => {
								this.$bit.router.back();
							}
						}
					]);
				}
			});
		},
		//获取保证企业
		async getBzjgList(callback) {
			await this.$api.getZjjgjgList().then(async res => {
				this.bzjgList = res;
				if (callback) {
					callback();
				}
			});
		},
		//保证企业change
		async bzjgChangeFn(e) {
			this.bzjgList.forEach(val => {
				if (val.zjhm == e) {
					this.bzjgData.xh = val.dwxh;
					this.bzjgData.qc = val.dwqch;
					this.bzjgData.zjlb = val.zjlb;
					this.bzjgData.zjhm = val.zjhm;
					this.bzjgData.khyh = val.khyh;
					this.bzjgData.yhzh = val.yhzh;
					this.bzjgData.zjrlb = val.zhlb;
				}
			});
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api
				.getYwdy({ ywmcxh: this.ywxh })
				.then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					if (callback) {
						callback();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据ywbh获取详情
		async getDetailDataFn(callback) {
			await this.$api
				.queryDetailData({ ywbh: this.ywbh })
				.then(async res => {
					this.modulesData = await this.$bit.modulesData(res);
					this.modulesData.hd.sjywmc=nameExit(this.modulesData.hd.sjywmc)
					//初始赋值
					this.qlDefaultData.jd.syq = this.modulesData.jd_ql.syq[0] ? this.modulesData.jd_ql.syq[0] : {};
					this.qlDefaultData.jd.dyq = this.modulesData.jd_ql.dyq[0] ? this.modulesData.jd_ql.dyq[0] : {};
					this.qlDefaultData.jd.yyq = this.modulesData.jd_ql.yyq[0] ? this.modulesData.jd_ql.yyq[0] : {};
					this.qlDefaultData.jd.xzq = this.modulesData.jd_ql.xzq[0] ? this.modulesData.jd_ql.xzq[0] : {};
					this.qlDefaultData.yd.syq = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0] : {};
					this.qlDefaultData.yd.dyq = this.modulesData.yd_ql.dyq[0] ? this.modulesData.yd_ql.dyq[0] : {};
					this.qlDefaultData.yd.yyq = this.modulesData.yd_ql.yyq[0] ? this.modulesData.yd_ql.yyq[0] : {};
					this.qlDefaultData.yd.xzq = this.modulesData.yd_ql.xzq[0] ? this.modulesData.yd_ql.xzq[0] : {};

					this.qlDefaultData.jd.syq.qlqsrq = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].qlqsrq : '';
					this.qlDefaultData.jd.syq.qljsrq = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].qljsrq : '';
					this.qlDefaultData.jd.syq.qllx = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].qllx : '';
					this.qlDefaultData.jd.syq.qlxz = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].qlxz : '';

					//所有权
					if (this.ywdy.hddy.hdczqllb.indexOf('所有权') != -1 && this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1) {
						if (!this.modulesData.yd_ql.syq[0].cjjg) {
							if (this.modulesData.jd_ql.syq && this.modulesData.jd_ql.syq[0]) {
								this.modulesData.yd_ql.syq[0].cjjg = this.modulesData.jd_ql.syq[0].cjjg;
							}
						}
						if (!this.modulesData.yd_ql.syq[0].htsxrq) {
							if (this.modulesData.jd_ql.syq && this.modulesData.jd_ql.syq[0]) {
								this.modulesData.yd_ql.syq[0].htsxrq = this.modulesData.jd_ql.syq[0].htsxrq;
							}
						}
						if (this.modulesData.jd_gr.length == 0) {
							this.qlDefaultData.jd.syq.cjjg = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].cjjg : '';
							this.qlDefaultData.jd.syq.htsxrq = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].htsxrq : '';
						} else {
							this.qlDefaultData.jd.syq.cjjg = this.modulesData.jd_ql.syq[0] ? this.modulesData.jd_ql.syq[0].cjjg : '';
							this.qlDefaultData.jd.syq.htsxrq = this.modulesData.jd_ql.syq[0] ? this.modulesData.jd_ql.syq[0].htsxrq : '';
							this.qlDefaultData.jd.syq.djywzmzshm = this.modulesData.jd_ql.syq[0].djywzmzshm;
							this.qlDefaultData.jd.syq.jyywzmzshm = this.modulesData.jd_ql.syq[0].jyywzmzshm;
						}
					} else {
						this.qlDefaultData.jd.syq.djywzmzshm = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].djywzmzshm : '';
						this.qlDefaultData.jd.syq.jyywzmzshm = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].jyywzmzshm : '';
					}

					//用益权
					if (this.ywdy.hddy.hdczqllb.indexOf('用益权') != -1 && this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1) {
						if (this.modulesData.jd_gr.length == 0) {
							this.qlDefaultData.jd.yyq.cjjg = this.modulesData.yd_ql.yyq[0] ? this.modulesData.yd_ql.yyq[0].cjjg : '';
							this.qlDefaultData.jd.yyq.htsxrq = this.modulesData.yd_ql.yyq[0] ? this.modulesData.yd_ql.yyq[0].htsxrq : '';
						} else {
							this.qlDefaultData.jd.yyq.cjjg = this.modulesData.jd_ql.yyq[0] ? this.modulesData.jd_ql.yyq[0].cjjg : '';
							this.qlDefaultData.jd.yyq.htsxrq = this.modulesData.jd_ql.yyq[0] ? this.modulesData.jd_ql.yyq[0].htsxrq : '';
						}
					}

					//付款方选项
					this.modulesData.yd_gr.forEach(val => {
						if ((val.grlb == '出让方' || val.grlb == '抵押人' || val.grlb == '承租方' || val.grlb == '被限制方') && val.khyh && val.yhzh) {
							this.skfData = {
								grqch: val.grqch,
								zjhm: val.zjhm,
								khyh: val.khyh,
								yhzh: val.yhzh
							};
						}
					});
					//zjr
					this.modulesData.zjr.forEach(val => {
						if (val.zjrlb == '资金托管') {
							this.bzjgData = val;
						}
					});
					if (callback) {
						callback();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback) {
			await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(async res => {
					this.confirmData = res;
					console.log('确认的状态：', this.confirmData);

					//判断当前业务是否可以扫码
					//20200925 改成一个业务一个权利了 所有权抵押权分成2个业务编号一次一个
					if (this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动' && this.autofill) {
						let canValidateCode = false;
						if (this.ywdy.hddy.hdczqllb == '所有权') {
							if (this.autofill.indexOf('syq') != -1) {
								canValidateCode = true;
							}
						} else if (this.ywdy.hddy.hdczqllb == '抵押权') {
							if (this.autofill.indexOf('dyq') != -1) {
								canValidateCode = true;
							}
						} else if (this.ywdy.hddy.hdczqllb == '用益权') {
							if (this.autofill.indexOf('yyq') != -1) {
								canValidateCode = true;
							}
						} else if (this.ywdy.hddy.hdczqllb == '限制权') {
							if (this.autofill.indexOf('xzq') != -1) {
								canValidateCode = true;
							}
						}

						if (canValidateCode) {
							if (this.autofill.indexOf('yd') != -1) {
								//应该是  如果是单位  判断是否有代理人  没有则加上代理人
								//现在代理人是代理的一方 已登没有添加…………
								//代理人应该代理的是具体的某一个单位
								//。。。。。。。
								if (this.isYdQlrFn()) {
									this.btnType = {
										tip: '确认以上信息如实有效!',
										btns: [
											{
												str: '不同意',
												color: 'error',
												fn: async () => {
													await this.disagreeDialogShow('yd');
												}
											},
											{
												str: '同意',
												color: 'primary',
												fn: async () => {
													await this.bitKycFn(async () => {
														await this.saveAndConfirm();
													});
												}
											}
										]
									};
								}
								if (this.modulesData.jd_gr.length > 0 && this.ywdy.hddy.hdczqllb == '抵押权') {
									this.modulesData.jd_gr.forEach(val => {
										if (val.qllb == '抵押权') {
											this.hasDyqr = '是';
										}
									});
								} else {
									this.hasDyqr = '否';
								}
								console.log('是否有抵押权人1', this.hasDyqr);
								//初始化EMS 默认值为空
								let yd_kdxx_exist = false;
								this.modulesData.kdxx.forEach(val => {
									if (val.lb == '已登快递信息') {
										yd_kdxx_exist = true;
									}
								});
								if (!yd_kdxx_exist) {
									this.modulesData.kdxx.push({
										grqch: '',
										yzbm: '',
										yddhhm: '',
										lxs: '',
										lxshi: '',
										lxqx: '',
										lxxxdz: '',
										lb: '已登快递信息'
									});
								}
								this.isLoad = false;
								await this.$loading.hide();
							}

							if (this.autofill.indexOf('jd') != -1) {
								//将登扫码 已登同意状态
								if (this.confirmData.yd_qlrsfty == '同意'||this.modulesData.hd.ywxlxh==18297) {
									this.btnTypeFn(async () => {
										//自动添加当前人
										this.autoFillFn(async () => {
											if (this.modulesData.jd_gr.length > 0 && this.ywdy.hddy.hdczqllb == '抵押权') {
												this.modulesData.jd_gr.forEach(val => {
													if (val.qllb == '抵押权') {
														this.hasDyqr = '是';
													}
												});
											} else {
												this.hasDyqr = '否';
											}

											console.log('是否有抵押权人2', this.hasDyqr);
											//银行扫码后自动保存一次 权利赋值默认值
											//初始化EMS 默认值为空
											let jd_kdxx_exist = false;
											this.modulesData.kdxx.forEach(val => {
												if (val.lb == '将登快递信息') {
													jd_kdxx_exist = true;
												}
											});
											if (!jd_kdxx_exist) {
												console.log('将登快递信息', jd_kdxx_exist);
												this.modulesData.kdxx.push({
													grqch: '',
													yzbm: '',
													yddhhm: '',
													lxs: '',
													lxshi: '',
													lxqx: '',
													lxxxdz: '',
													lb: '将登快递信息'
												});
											}
											this.isLoad = false;
											if (this.hasDyqr == '是') {
												this.$nextTick(async () => {
													await this.saveFn(async () => {
														//初始化EMS 默认值为空
														let jd_kdxx_exist = false;
														this.modulesData.kdxx.forEach(val => {
															if (val.lb == '将登快递信息') {
																jd_kdxx_exist = true;
															}
														});
														if (!jd_kdxx_exist) {
															console.log('将登快递信息', jd_kdxx_exist);
															this.modulesData.kdxx.push({
																grqch: '',
																yzbm: '',
																yddhhm: '',
																lxs: '',
																lxshi: '',
																lxqx: '',
																lxxxdz: '',
																lb: '将登快递信息'
															});
														}
														this.isLoad = false;
														await this.$loading.hide();
													}, true);
												});
											} else {
												await this.$loading.hide();
											}
										});
									});
								} else {
									await this.$loading.hide();
									await this.$confirm('业务发生改变,二维码无效!', [
										{
											text: '知道了',
											onPress: () => {
												this.$bit.router.back();
											}
										}
									]);
								}
							}
						} else {
							await this.$loading.hide();
							await this.$confirm('二维码解析失败!', [
								{
									text: '知道了',
									onPress: () => {
										this.$bit.router.back();
									}
								}
							]);
						}
					} else {
						await this.$loading.hide();
						await this.$confirm('二维码无效!', [
							{
								text: '知道了',
								onPress: () => {
									this.$bit.router.back();
								}
							}
						]);
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//已登扫码时,判断当前登录人是否是在已登权利人中
		isYdQlrFn() {
			let isYdQlr = false;
			if (this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
				console.log(1);
				this.modulesData.yd_gr.forEach(val => {
					if (val.grqch == this.grInfo.dwinfo.dwqch) {
						isYdQlr = true;
					}
				});
			} else {
				this.modulesData.yd_gr.forEach(val => {
					console.log(2);
					if (val.grqch == this.grInfo.grqch && val.zjhm == this.grInfo.zjhm) {
						isYdQlr = true;
					}
				});
			}
			console.log('isYdQlr', isYdQlr);
			return isYdQlr;
		},
		//自动添加当前人
		async autoFillFn(callback) {
			let autofill = this.$route.query.autofill ? this.$route.query.autofill : '';
			if (autofill && autofill.indexOf('_') != -1) {
				let fillGR = autofill.split('_')[0];
				let fillQL = autofill.split('_')[1];
				let fillQLStr;
				if (fillQL == 'syq') {
					fillQLStr = '所有权';
				}
				if (fillQL == 'dyq') {
					fillQLStr = '抵押权';
				}
				if (fillQL == 'yyq') {
					fillQLStr = '用益权';
				}
				if (fillQL == 'xzq') {
					fillQLStr = '限制权';
				}
				let isExist = false;
				if (!isExist) {
					//代表单位 且不是有房家庭
					if (this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
						if (fillGR == 'jd') {
							this.modulesData.jd_gr.forEach(val => {
								if (val.grqch == this.grInfo.dwinfo.dwqch && val.qllb == fillQLStr) {
									isExist = true;
								}
							});
						} else if (fillGR == 'yd') {
							this.modulesData.yd_gr.forEach(val => {
								if (val.grqch == this.grInfo.dwinfo.dwqch && val.qllb == fillQLStr) {
									isExist = true;
								}
							});
						}
					} else if (this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
						//有房家庭
						if (fillGR == 'jd') {
							this.modulesData.jd_gr.forEach(val => {
								if (val.zjhm == this.grInfo.zjhm && val.grqch == this.grInfo.grqch && val.qllb == fillQLStr) {
									isExist = true;
								}
							});
						} else if (fillGR == 'yd') {
							this.modulesData.yd_gr.forEach(val => {
								if (val.zjhm == this.grInfo.zjhm && val.grqch == this.grInfo.grqch && val.qllb == fillQLStr) {
									isExist = true;
								}
							});
						}
					}
				}
				if (!isExist) {
					let grObj_grlb;
					let grObj_qllb;
					if (fillGR == 'jd') {
						if (fillQL == 'syq' && this.ywdy.hddy.hdczqllb.indexOf('所有权') != -1) {
							grObj_grlb = '受让方';
							grObj_qllb = '所有权';
						} else if (fillQL == 'dyq' && this.ywdy.hddy.hdczqllb.indexOf('抵押权') != -1) {
							grObj_grlb = '抵押权人';
							grObj_qllb = '抵押权';
						}
						if (fillQL == 'yyq' && this.ywdy.hddy.hdczqllb.indexOf('用益权') != -1) {
							grObj_grlb = '承租方';
							grObj_qllb = '用益权';
						}
						if (fillQL == 'xzq' && this.ywdy.hddy.hdczqllb.indexOf('限制权') != -1) {
							grObj_grlb = '限制方';
							grObj_qllb = '限制权';
						}
					} else if (fillGR == 'yd') {
						if (fillQL == 'syq' && this.ywdy.hddy.hdczqllb.indexOf('所有权') != -1) {
							grObj_grlb = '出让方委托代理';
							grObj_qllb = '所有权';
						} else if (fillQL == 'dyq' && this.ywdy.hddy.hdczqllb.indexOf('抵押权') != -1) {
							grObj_grlb = '抵押人委托代理';
							grObj_qllb = '抵押权';
						}
						if (fillQL == 'yyq' && this.ywdy.hddy.hdczqllb.indexOf('用益权') != -1) {
							grObj_grlb = '出租方委托代理';
							grObj_qllb = '用益权';
						}
						if (fillQL == 'xzq' && this.ywdy.hddy.hdczqllb.indexOf('限制') != -1) {
							grObj_grlb = '被限制方委托代理';
							grObj_qllb = '限制权';
						}
					}
					if (!grObj_grlb || !grObj_qllb) {
						await this.$loading.hide();
						await this.$confirm('二维码错误!', [
							{
								text: '知道了',
								onPress: () => {
									this.$bit.router.back();
								}
							}
						]);
						return false;
					}
					let grObj;
					if (this.grInfo.dwinfo) {
						if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
							grObj = {
								grlb: grObj_grlb,
								qllb: grObj_qllb,
								grqch: this.grInfo.grqch,
								zjlb: this.grInfo.zjlb,
								zjhm: this.grInfo.zjhm,
								lxdh: this.grInfo.lxdh,
								hj: this.grInfo.hj,
								wxno: this.grInfo.wxno,
								dz: this.grInfo.dz,
								mz: this.grInfo.mz,
								gj: this.grInfo.gj,
								sshy: this.grInfo.sshy,
								fzjg: this.grInfo.fzjg,
								xgrxh: this.grInfo.grxh
							};
						} else {
							grObj = {
								grlb: grObj_grlb,
								qllb: grObj_qllb,
								grqch: this.grInfo.dwinfo.dwqch,
								zjlb: this.grInfo.dwinfo.zjlb,
								zjhm: this.grInfo.dwinfo.zjhm,
								lxdh: this.grInfo.dwinfo.lxdh,
								hj: this.grInfo.dwinfo.hj,
								wxno: this.grInfo.dwinfo.wxno,
								dz: this.grInfo.dwinfo.dz,
								mz: this.grInfo.dwinfo.mz,
								gj: this.grInfo.dwinfo.gj,
								sshy: this.grInfo.dwinfo.sshy,
								fzjg: this.grInfo.dwinfo.fzjg,
								xgrxh: this.grInfo.grxh
							};
						}
					} else {
						await this.$loading.hide();
						await this.$confirm('请先注册单位信息!', [
							{
								text: '知道了',
								onPress: () => {
									this.$bit.router.back();
								}
							}
						]);
					}
					if (fillGR == 'jd') {
						console.log('自动添加jd', grObj_grlb, grObj_qllb);
						this.modulesData.jd_gr.unshift(grObj);
						if (this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
							let grlbStr = '',
								qllbStr = '';
							if (this.ywdy.hddy.hdczqllb.indexOf('所有权') != -1) {
								if (this.autofill == 'jd_syq') {
									grlbStr = '受让方';
									qllbStr = '所有权';
								} else if (this.autofill == 'jd_dyq') {
									grlbStr = '抵押权人';
									qllbStr = '抵押权';
								}
							} else if (this.ywdy.hddy.hdczqllb == '抵押权' && this.autofill == 'jd_dyq') {
								grlbStr = '抵押权人';
								qllbStr = '抵押权';
							} else if (this.ywdy.hddy.hdczqllb == '用益权' && this.autofill == 'jd_yyq') {
								grlbStr = '承租方';
								qllbStr = '用益权';
							} else if (this.ywdy.hddy.hdczqllb == '限制权' && this.autofill == 'jd_xzq') {
								grlbStr = '限制方';
								qllbStr = '限制权';
							}
							this.modulesData.jd_gr.push({
								grlb: grlbStr + '受托代理',
								qllb: qllbStr,
								grqch: this.grInfo.grqch,
								zjlb: this.grInfo.zjlb,
								zjhm: this.grInfo.zjhm,
								lxdh: this.grInfo.lxdh,
								hj: this.grInfo.hj,
								wxno: this.grInfo.wxno,
								dz: this.grInfo.dz,
								mz: this.grInfo.mz,
								gj: this.grInfo.gj,
								sshy: this.grInfo.sshy,
								fzjg: this.grInfo.fzjg,
								xgrxh: this.grInfo.grxh
							});
						}
					} else if (fillGR == 'yd') {
						console.log('yd', grObj_grlb, grObj_qllb);
						//this.modulesData.yd_gr.unshift(grObj);
					}
				}
				if (callback) {
					callback();
				}
			}
		},
		//判断按钮 shareFn
		async btnTypeFn(callback) {
			if (this.autofill == 'jd_syq' && this.ywdy.hddy.hdczqllb == '所有权') {
				this.btnType = {
					tip: '确认以上信息如实有效!',
					btns: [
						{
							str: '不同意',
							color: 'error',
							fn: async () => {
								await this.disagreeDialogShow('jd');
							}
						},
						{
							str: '同意',
							color: 'primary',
							fn: async () => {
								await this.bitKycFn(async () => {
									await this.saveAndConfirm();
								});
							}
						}
					]
				};
			} else if (this.autofill == 'jd_dyq' && this.ywdy.hddy.hdczqllb == '抵押权') {
				console.log('银行扫码!!');
				//20201116 需求：抵押  银行扫码时，自动保存 显示保存按钮
				this.btnType = {
					tip: '确认以上信息如实有效!',
					btns: [
						{
							str: `保存`,
							color: 'primary',
							fn: async () => {
								await this.$loading.show();
								await this.saveFn(async () => {
									await this.$loading.hide();
									await this.$confirm('保存成功!', [{ text: '知道了' }]);
								}, true);
							}
						},
						{
							str: `分享二维码给${this.ydStr}`,
							color: 'primary',
							fn: async () => {
								await this.bitKycFn(async () => {
									await this.saveAndConfirm(async () => {
										await this.shareFn(this.ydStr, '/validatecode', 'autofill=yd_dyq');
									});
								});
							}
						}
					]
				};
			} else if (this.autofill == 'jd_yyq' && this.ywdy.hddy.hdczqllb == '用益权') {
				this.btnType = {
					tip: '确认以上信息如实有效!',
					btns: [
						{
							str: '不同意',
							color: 'error',
							fn: async () => {
								await this.disagreeDialogShow('jd');
							}
						},
						{
							str: '同意',
							color: 'primary',
							fn: async () => {
								await this.bitKycFn(async () => {
									await this.saveAndConfirm();
								});
							}
						}
					]
				};
			} else if (this.autofill == 'jd_xzq' && this.ywdy.hddy.hdczqllb == '限制权') {
				this.btnType = {
					tip: '确认以上信息如实有效!',
					btns: [
						{
							str: '不同意',
							color: 'error',
							fn: async () => {
								await this.disagreeDialogShow('jd');
							}
						},
						{
							str: '同意',
							color: 'primary',
							fn: async () => {
								await this.bitKycFn(async () => {
									await this.saveAndConfirm();
								});
							}
						}
					]
				};
			}

			if (callback) {
				callback();
			}
		},
		//根据hddy操作类别返回当前的个人类别
		returnGRLBFn(type) {
			if (type == 'yd') {
				this.modulesData.yd_gr.forEach(val => {
					if (this.grInfo.dwinfo) {
						if (this.grInfo.dwinfo.dwqch == val.grqch && this.ywdy.hddy.hdczqllb == val.qllb) {
							console.log(8888, val.grlb);
							return val.grlb;
						}
					} else {
						if (this.grInfo.zjhm == val.zjhm && this.grInfo.grqch == val.grqch && this.ywdy.hddy.hdczqllb == val.qllb) {
							console.log(8888, val.grlb);
							return val.grlb;
						}
					}
				});
			}
			if (type == 'jd') {
				this.modulesData.jd_gr.forEach(val => {
					if (this.grInfo.dwinfo) {
						if (this.grInfo.dwinfo.dwqch == val.grqch && this.ywdy.hddy.hdczqllb == val.qllb) {
							console.log(8888, val.grlb);
							return val.grlb;
						}
					} else {
						if (this.grInfo.zjhm == val.zjhm && this.grInfo.grqch == val.grqch && this.ywdy.hddy.hdczqllb == val.qllb) {
							console.log(8888, val.grlb);
							return val.grlb;
						}
					}
				});
			}
		},
		//确认 不保存
		async ywConfirm(callback) {
			await this.$loading.show();
			let sfyd, qllb;
			if (this.autofill == 'jd_syq') {
				sfyd = '将登';
				qllb = '所有权';
			} else if (this.autofill == 'jd_dyq') {
				sfyd = '将登';
				qllb = '抵押权';
			} else if (this.autofill == 'jd_yyq') {
				sfyd = '将登';
				qllb = '用益权';
			} else if (this.autofill == 'jd_xzq') {
				sfyd = '将登';
				qllb = '限制权';
			} else if (this.autofill == 'yd_syq') {
				sfyd = '已登';
				qllb = '所有权';
			} else if (this.autofill == 'yd_dyq') {
				sfyd = '已登';
				qllb = '抵押权';
			} else if (this.autofill == 'yd_yyq') {
				sfyd = '已登';
				qllb = '用益权';
			} else if (this.autofill == 'yd_xzq') {
				sfyd = '已登';
				qllb = '限制权';
			}
			//增加传入grlb 未知问题
			let grlb;
			if (this.autofill.indexOf('jd') != -1) {
				grlb = this.returnGRLBFn('jd');
			} else if (this.autofill.indexOf('yd') != -1) {
				grlb = this.returnGRLBFn('yd');
			}
			await this.$api
				.ywConfirm({ ywbh: this.ywbh, sfty: '同意', ...{ sfyd, qllb, grlb } })
				.then(async res => {
					if (callback) {
						callback();
					} else {
						await this.$loading.hide();
						await this.$confirm('确认成功', [
							{
								text: '知道了',
								onPress: async () => {
									await this.$bit.router.replace('/detail', { ywxh: this.ywxh, ywbh: this.ywbh });
								}
							}
						]);
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//不同意 保存
		async ywDisagree() {
			await document.activeElement.blur();
			if (this.yjData.yjnr != '' && this.yjData.yjnr != ' ' && this.yjData.yjnr != null && this.yjData.yjnr != undefined) {
				await this.$loading.show();
				this.yjData.type = null;
				this.yjData.show = false;
				let sfyd, qllb;
				if (this.autofill == 'jd_syq') {
					sfyd = '将登';
					qllb = '所有权';
				} else if (this.autofill == 'jd_dyq') {
					sfyd = '将登';
					qllb = '抵押权';
				} else if (this.autofill == 'jd_yyq') {
					sfyd = '将登';
					qllb = '用益权';
				} else if (this.autofill == 'jd_xzq') {
					sfyd = '将登';
					qllb = '限制权';
				} else if (this.autofill == 'yd_syq') {
					sfyd = '已登';
					qllb = '所有权';
				} else if (this.autofill == 'yd_dyq') {
					sfyd = '已登';
					qllb = '抵押权';
				} else if (this.autofill == 'yd_yyq') {
					sfyd = '已登';
					qllb = '用益权';
				} else if (this.autofill == 'yd_xzq') {
					sfyd = '已登';
					qllb = '限制权';
				}
				//增加传入grlb 未知问题
				let grlb;
				if (this.autofill.indexOf('jd') != -1) {
					grlb = this.returnGRLBFn('jd');
				} else if (this.autofill.indexOf('yd') != -1) {
					grlb = this.returnGRLBFn('yd');
				}
				await this.saveFn(async () => {
					await this.$api
						.ywDisagree({ ywbh: this.ywbh, sfty: '不同意', yjnr: this.yjData.yjnr, ...{ sfyd, qllb, grlb } })
						.then(async res => {
							await this.$loading.hide();
							await this.$confirm('提交成功', [
								{
									text: '知道了',
									onPress: async () => {
										await this.$bit.router.back();
									}
								}
							]);
						})
						.catch(async err => {
							await this.$loading.hide();
						});
				}, true);
			} else {
				await this.$message.warning('请输入不同意的原因!');
			}
		},
		//不同意 不保存
		async ywDisagree1() {
			await document.activeElement.blur();
			if (this.yjData.yjnr != '' && this.yjData.yjnr != ' ' && this.yjData.yjnr != null && this.yjData.yjnr != undefined) {
				await this.$loading.show();
				this.yjData.type = null;
				this.yjData.show = false;
				let sfyd, qllb;
				if (this.autofill == 'jd_syq') {
					sfyd = '将登';
					qllb = '所有权';
				} else if (this.autofill == 'jd_dyq') {
					sfyd = '将登';
					qllb = '抵押权';
				} else if (this.autofill == 'jd_yyq') {
					sfyd = '将登';
					qllb = '用益权';
				} else if (this.autofill == 'jd_xzq') {
					sfyd = '将登';
					qllb = '限制权';
				} else if (this.autofill == 'yd_syq') {
					sfyd = '已登';
					qllb = '所有权';
				} else if (this.autofill == 'yd_dyq') {
					sfyd = '已登';
					qllb = '抵押权';
				} else if (this.autofill == 'yd_yyq') {
					sfyd = '已登';
					qllb = '用益权';
				} else if (this.autofill == 'yd_xzq') {
					sfyd = '已登';
					qllb = '限制权';
				}
				//增加传入grlb 未知问题
				let grlb;
				if (this.autofill.indexOf('jd') != -1) {
					grlb = this.returnGRLBFn('jd');
				} else if (this.autofill.indexOf('yd') != -1) {
					grlb = this.returnGRLBFn('yd');
				}
				await this.$api
					.ywDisagree({ ywbh: this.ywbh, sfty: '不同意', yjnr: this.yjData.yjnr, ...{ sfyd, qllb, grlb } })
					.then(async res => {
						await this.$loading.hide();
						await this.$confirm('提交成功', [
							{
								text: '知道了',
								onPress: async () => {
									await this.$bit.router.back();
								}
							}
						]);
					})
					.catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$message.warning('请输入不同意的原因!');
			}
		},
		//不同意弹框
		async disagreeDialogShow(type) {
			await document.activeElement.blur();
			if (true) {
				this.yjData.type = type;
				this.yjData.show = true;
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback) {
			let dqwqlb = '';
			dqwqlb = this.ywdy.hddy.hdczqllb;

			let ydjd;
			if (this.autofill.indexOf('jd') != -1) {
				ydjd = '将登';
			} else if (this.autofill.indexOf('yd') != -1) {
				ydjd = '已登';
			}
			let sfkbj;
			if (this.autofill.indexOf('jd') != -1) {
				sfkbj = 1;
			} else if (this.autofill.indexOf('yd') != -1) {
				sfkbj = 0;
			}
			await this.$api
				.queryhtpage({ ywbh: `${this.ywbh}`, dqwqlb, ydjd, sfkbj })
				.then(async res => {
					if (res.htwh) {
						this.htwh = res.htwh ? res.htwh : null;
					}
					if (res.htyl) {
						this.htyl = res.htyl ? res.htyl : null;
					}
					if (callback) {
						callback();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//获取资料上传列表
		async getZjlbFn(callback) {
			await this.$loading.show();
			this.zjlbData = [];
			this.zjlbLoadSt = '';
			await this.$api
				.getZjList({ ywbh: `${this.ywbh}` })
				.then(async res => {
					this.zjlbData = res.total;
					this.zjlbLoadStr = 'success';
					if (callback) {
						callback();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//合同
		async goContractFn(ht) {
			if (ht.lj.indexOf('editContract') != -1) {
				await this.$bit.router.push(`${ht.lj}`);
			} else {
				await this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + ht.lj) });
			}
		},
		//签名确认
		async signature(callback) {
			//签名前 表单验证要通过
			if (this.$refs.form.validate()) {
				await this.$signature()
					.then(async base64 => {
						await this.$http
							.post('/file/upload', {
								zjxh: 15,
								ywbh: this.ywbh,
								zjmc: '电子签名',
								ywmcxh: -1,
								czzt: this.grInfo.grqch,
								czztdm: this.grInfo.zjhm,
								imgdata: base64.split(',')[1],
								suffix: 'png'
							})
							.then(async res => {
								if (callback) {
									callback();
								}
							});
					})
					.catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//保存业务
		async saveFn(callback, validate) {
			//validate false表示要验证 true不验证
			await document.activeElement.blur();
			if (validate == void 0) {
				validate = false;
			}
			await this.$loading.show();
			if (validate || this.$refs.form.validate()) {
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				//如果快递信息未填 全称 地址 电话
				this.modulesData.kdxx.forEach(val => {
					if (!val.grqch && !val.lxxxdz && !val.yddhhm) {
						val.lxs = '';
						val.lxshi = '';
						val.lxqx = '';
						val.lb = '';
					}
				});

				await this.$api
					.saveData(this.modulesData)
					.then(async res => {
						this.ywbh = res;
						if (callback) {
							callback();
						}
					})
					.catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
		},
		//确认保存
		async saveAndConfirm(callback) {
			if (this.$refs.form.validate()) {
				await this.signature(async () => {
					await this.saveFn(async () => {
						await this.ywConfirm(async () => {
							await this.$loading.hide();
							if (callback) {
								callback();
							} else {
								await this.$bit.router.replace(`/detail?ywbh=${this.ywbh}&ywxh=${this.ywxh}`);
							}
						});
					});
				});
			} else {
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
		},
		//分享二维码
		async shareFn(str, path, param) {
			if (str && path) {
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
		},
		//人脸识别
		async bitKycFn(callback) {
			//根据业务定义的sfsmrz 来判断是否要人脸识别 1需要
			if (this.ywdy.hddy.sfsmrz == 1) {
				if (this.$bit.deviceType == 'Mobile') {
					window.bitPlugins.bitKyc({ grqch: this.grInfo.grqch, zjhm: this.grInfo.zjhm }).then(async res1 => {
						if (res1.msg == '活体核验成功') {
							if (callback) {
								callback();
							}
						} else {
							await this.$loading.hide();
							this.$message.error(res1.msg);
						}
					});
				} else {
					await this.$loading.hide();
					this.$bit.router.replace('/index');
				}
			} else {
				if (callback) {
					callback();
				}
			}
		},
		//查询 将登 已登的联系电话 微信
		async getLxxxFn(callback) {
			let yd_gr_length = 0;
			let yd_gr_count = 0;
			let jd_gr_length = 0;
			let jd_gr_count = 0;
			if (this.modulesData.yd_gr.length > 0) {
				this.modulesData.yd_gr.forEach(val => {
					if (val.qllb == this.ywdy.hddy.hdczqllb) {
						yd_gr_length++;
						this.$api
							.getLxxx({
								grqch: val.grqch,
								zjlb: val.zjlb ? val.zjlb : '',
								zjhm: val.zjhm ? val.zjhm : ''
							})
							.then(res => {
								val.lxdh = res.lxdh ? res.lxdh : val.lxdh ? val.lxdh : '';
								val.wxno = res.wxno ? res.wxno : val.wxno ? val.wxno : '';
								yd_gr_count++;
								if (jd_gr_length == jd_gr_count && yd_gr_length == yd_gr_count) {
									if (callback) {
										callback();
									}
								}
							})
							.catch(err => {
								yd_gr_count++;
								if (jd_gr_length == jd_gr_count && yd_gr_length == yd_gr_count) {
									if (callback) {
										callback();
									}
								}
							});
					}
				});
			}

			if (this.modulesData.jd_gr.length > 0) {
				this.modulesData.jd_gr.forEach(val => {
					if (val.qllb == this.ywdy.hddy.hdczqllb) {
						jd_gr_length++;
						this.$api
							.getLxxx({
								grqch: val.grqch,
								zjlb: val.zjlb ? val.zjlb : '',
								zjhm: val.zjhm ? val.zjhm : ''
							})
							.then(res => {
								val.lxdh = res.lxdh ? res.lxdh : val.lxdh ? val.lxdh : '';
								val.wxno = res.wxno ? res.wxno : val.wxno ? val.wxno : '';
								jd_gr_count++;
								if (jd_gr_length == jd_gr_count && yd_gr_length == yd_gr_count) {
									if (callback) {
										callback();
									}
								}
							})
							.catch(err => {
								jd_gr_count++;
								if (jd_gr_length == jd_gr_count && yd_gr_length == yd_gr_count) {
									if (callback) {
										callback();
									}
								}
							});
					}
				});
			}

			if (this.modulesData.yd_gr.length == 0 && this.modulesData.jd_gr.length == 0) {
				if (callback) {
					callback();
				}
			}
		}
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
	position: relative;
}
.zj-title {
	padding: 0 10px;
	color: #999;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
}
.del-btn {
	position: absolute;
	right: 0;
	top: 0;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
