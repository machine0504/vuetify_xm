<template>
	<div class="page-zjjg" ref="pageZjjg" v-if="!isLoad">
		<v-tabs
			v-model="tab"
			class="bit-tabs"
			:class="{'vertical':$bit.deviceType=='PC'}"
			dark
			center-active
			:centered="false"
			:vertical="$bit.deviceType=='PC'?true:false"
			:grow="$bit.deviceType=='PC'?false:true"
			:prev-icon="undefined"
			:next-icon="undefined"
		  >
			<!-- 业务 -->
			<template>
				<v-tab href="#tab_hd_1" key="index_hd_1" title="业务">
					<span>业务</span>
					<span class="bit-hidden">{{initTabFn(`tab_hd_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_hd_1" key="index_hd_1">
					<div class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select disabled label="业务名称" v-model="ywData.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务编号" v-model="ywData.hd.ywbh"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 单位和个人 -->
			<template>
				<v-tab href="#tab_gr_1" key="tab_gr_1" title="单位/个人">
					<span>单位/个人</span>
					<span class="bit-hidden">{{initTabFn(`tab_gr_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_gr_1" key="tab_gr_1">
					<div class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<template v-for="(gr,index) in ywData.jd_gr">
								<!-- 开发企业 -->
								<div v-if="gr.dwlb==='开发企业'" :key="index">
									<div class="bit-title">
										<bit-title title="开发企业"></bit-title>
									</div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="开发企业名称" v-model="gr.dwqch"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="开发企业信用代码" v-model="gr.zjhm"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="开发企业地址" v-model="gr.dz"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="开发企业电话" v-model="gr.lxdh"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="法定代表人全称"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="法定代表人身份证号码"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="法定代表人电话"></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<!-- 代理人 -->
									<template v-for="(dl,index1) in gr.grxx">
										<div class="modules-content mt-2" :key="index1">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow label="代理人全称" v-model="dl.grqch"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow label="代理人身份证号码" v-model="dl.zjhm"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow label="代理人电话" v-model="dl.lxdh"></bit-input>
														</v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</template>
								</div>
								<!-- 监管银行 -->
								<div v-if="gr.dwlb==='监管银行'" :key="index">
									<div class="bit-title">
										<bit-title title="监管银行"></bit-title>
									</div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="监管银行名称" v-model="gr.dwqch"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="监管银行信用代码" v-model="gr.zjhm"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="监管银行地址" v-model="gr.dz"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="监管银行电话" v-model="gr.lxdh"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="法定代表人全称"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="法定代表人身份证号码"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="法定代表人电话"></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<!-- 代理人 -->
									<template v-for="(dl,index1) in gr.grxx">
										<div class="modules-content mt-2" :key="index1">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow label="代理人全称" v-model="dl.grqch"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow label="代理人身份证号码" v-model="dl.zjhm"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow label="代理人电话" v-model="dl.lxdh"></bit-input>
														</v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</template>
								</div>
								<!-- 监理企业 -->
								<div v-if="gr.dwlb==='监理企业'" :key="index">
									<div class="bit-title">
										<bit-title title="监理企业"></bit-title>
									</div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="监理企业全称" v-model="gr.dwqch"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="监理企业信用代码" v-model="gr.zjhm"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="监理企业地址" v-model="gr.dz"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="监理企业电话" v-model="gr.lxdh"></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</div>
								<!-- 施工企业 -->
								<div v-if="gr.dwlb==='施工企业'" :key="index">
									<div class="bit-title">
										<bit-title title="施工企业"></bit-title>
									</div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="施工企业全称" v-model="gr.dwqch"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="施工企业信用代码" v-model="gr.zjhm"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="施工企业地址" v-model="gr.dz"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow label="施工企业电话" v-model="gr.lxdh"></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</div>
							</template>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 项目 -->
			<template>
				<v-tab href="#tab_xm_1" key="tab_xm_1" title="项目">
					<span>项目</span>
					<span class="bit-hidden">{{initTabFn(`tab_xm_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_xm_1" key="tab_xm_1">
					<div class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<!-- 项目数据 -->
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="省"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="市"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="区县"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目名称" v-model="ywData.yd_f.xmmc"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目坐落" v-model="ywData.yd_f.xmzl"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目监管协议编号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="项目监管资金额" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="开发贷款银行全称"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="开发贷款金额" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-date date :today="false" auto-grow label="开发贷款起始日期" placeholder="请选择日期"></bit-date>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-date date :today="false" auto-grow label="开发贷款结束日期" placeholder="请选择日期"></bit-date>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="按揭贷款银行全称"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							<!-- 幢数据 -->
							<template v-for="(zh,index) in ywData.yd_f.zhlist">
								<div class="modules-content mt-2" :key="index">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="幢号"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="幢坐落"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="幢监管资金账号"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input-2 auto-grow label="幢监管金额" suffix="万元"></bit-input-2>
												</v-col>
												<!-- 户数据 直接展示-->
												<!-- <template v-for="(h,index1) in zh.hlist">
													<div class="modules-content ma-1" :key="index1">
														<v-card outlined>
															<v-card-text class="pa-1 pb-3 pt-1">
																<v-row class="pa-0 ma-0">
																	<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																		<bit-input auto-grow label="户号" v-model="h.hh"></bit-input>
																	</v-col>
																	<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																		<bit-input auto-grow label="户坐落" v-model="h.zl"></bit-input>
																	</v-col>
																	<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																		<bit-input auto-grow label="户监管资金账号"></bit-input>
																	</v-col>
																	<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																		<bit-input-2 auto-grow label="户监管资金额" suffix="万元"></bit-input-2>
																	</v-col>
																</v-row>
															</v-card-text>
														</v-card>
													</div>
												</template> -->
												<!-- 户数据 楼盘表 -->
												<template>
													<div class="modules-content ma-1">
														<v-card outlined>
															<v-card-text class="pa-1 pb-3 pt-1">
																<v-row class="pa-0 ma-0">
																	<lpb type="read" :data="$bit.housesGroupFn(zh.hlist)" tip="点击房号可查看详细" :tipzd="[{zd:'fh',text:'房号'}]"></lpb>
																</v-row>
															</v-card-text>
														</v-card>
													</div>
												</template>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</template>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 附件 -->
			<template>
				<v-tab href="#tab_fj_1" key="tab_fj_1" title="附件">
					<span>附件</span>
					<span class="bit-hidden">{{initTabFn(`tab_fj_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
					<div class="modules-div">
						附件
					</div>
				</v-tab-item>
			</template>
		</v-tabs>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>

	</div>
</template>

<script>
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {btn,lpb},
	data() {
		return {
			nameExit,
			formRules,
			isLoad:true,
			tabArr:[],
			tab:'',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			btnType:{},
			ywxh:'',
			hddy:{},
			ywbh:'',
			ywData:{
				hd:{},
				jd_gr:[],
				yd_f:{}
			}
		};
	},
	async mounted() {
		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			await this.init();
		}else{
			await this.$confirm('参数错误!', [
				{
					text: '知道了'
				}
			]);
		}
	},
	methods: {
		//初始化tab
		initTabFn(refTab){
			if(this.tabArr.indexOf(refTab)==-1){
				this.tabArr.push(refTab);
			}
			return '';
		},
		//初始化
		async init() {
			await this.$loading.show();
			this.hiddenLoadFn(true);
			await this.getYwdyFn(async ()=>{
				await this.getDetailDataFn(async()=>{
					this.btnTypeFn()
				})
			})
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				if (callback) {
					callback();
				}
			});
		},
		//获取业务详情
		async getDetailDataFn(callback){
			this.ywData = {
			"businessinfo": {},
				"hd": {
					"ywxlxh": "18601",
					"ywbh":"测试业务编号"
				},
				"yd_f": {
					"xmmc": "项目",
					"xmzl": "项目z坐落",
					"zhlist": [{
						"hlist": [{
							"hdjdydm": "320902020001GB00043F00130167",
							"hh": 702,
							"fh": 702,
							"hxh": 106667,
							"jzjg": "钢筋混凝土结构",
							"jzmj": 105.41,
							"mjdw": "平方米",
							"mylc": "8",
							"qsc": 8,
							"tnjzmj": 87.96,
							"zhzhc": 8,
							"zl": "盐城市亭湖区黄海东路55号万泰时代城华府9幢702室",
							"zxh": 112911,
							"zxjl": 106660,
							"dy":1
						},{
							"hdjdydm": "320902020001GB00043F00130168",
							"hh": 703,
							"fh": 703,
							"hxh": 106667,
							"jzjg": "钢筋混凝土结构",
							"jzmj": 105.41,
							"mjdw": "平方米",
							"mylc": "8",
							"qsc": 8,
							"tnjzmj": 87.96,
							"zhzhc": 8,
							"zl": "盐城市亭湖区黄海东路55号万泰时代城华府9幢702室",
							"zxh": 112911,
							"zxjl": 106660,
							"dy":2
						}],
						"jzmj": 18301.07,
						"ysdm": "6001030120",
						"ywbh": 2021062200056,
						"zcs": 19,
						"zdxh": 47255,
						"zxh": 112911
					}]
				},
				"jd_gr": [{
					"dwlb": "开发企业",
					"dwqch": "房地产开发有限公司",
					"zjlb": "社会统一代码",
					"zjhm": "3649F09E0293848EF",
					"grxx": [{
						"grlb": "代理人",
						"grqch": "王小天",
						"zjhm": "500521198603125632",
						"zjlb": "居民身份证",
						"lxdh": "",
						"wxno": ""
					}]
				}, {
					"dwlb": "监管银行",
					"dwqch": "盐城市盐都区农业银行",
					"zjlb": "社会统一代码",
					"zjhm": "36ELD098323",
					"grxx": [{
						"grlb": "法定代表人",
						"grqch": "王二小",
						"zjhm": "3401261199603125632",
						"zjlb": "居民身份证",
						"lxdh": "",
						"wxno": ""
					}]
				},
				{
					"dwlb": "监理企业",
					"dwqch": "盐城市盐都区农业银行",
					"zjlb": "社会统一代码",
					"zjhm": "36ELD098323",
					"grxx": [{
						"grlb": "法定代表人",
						"grqch": "王二小",
						"zjhm": "3401261199603125632",
						"zjlb": "居民身份证",
						"lxdh": "",
						"wxno": ""
					}]
				},
				{
					"dwlb": "施工企业",
					"dwqch": "盐城市盐都区农业银行",
					"zjlb": "社会统一代码",
					"zjhm": "36ELD098323",
					"grxx": [{
						"grlb": "法定代表人",
						"grqch": "王二小",
						"zjhm": "3401261199603125632",
						"zjlb": "居民身份证",
						"lxdh": "",
						"wxno": ""
					}]
				}],
				"jd_ql": {},
				"kdxx": [],
				"xgr": {
					"jd_xgr": {
						"dwlb": "经纪企业",
						"dwqch": "盐城市一帆房产经纪有限公司",
						"grxh": 1599223,
						"grqch": "卞雪娇",
						"zjhm": "320928199112264328",
						"zjlb": "居民身份证"
					}
				},
				"jd_f": {},
				"yd_gr": [],
				"yd_ql": {},
				"ywbh": 2021062200056,
				"ywxh": 18019
			}
			// await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
			// 	this.ywData = res;
			// 	console.log('获取的数据:',this.ywData)
			// })
			console.log('楼盘表数据:',this.$bit.housesGroupFn(this.ywData.yd_f.zhlist[0].hlist))
			if (callback) {
				callback();
			}
		},
		
		
		//按钮判断
		btnTypeFn(){
			if(this.ywdy.hddy.hdwzh==='首活动'&&this.ywData.hd.hdwzh==='首活动'){
				this.btnType = {
					tip:'测绘',
					btns:[
						{
							str: `保存`,
							color: '#FF9652',
							fn: async () => {
								
							}
						},
						{
							str: `提交管理部门`,
							color: '#FF9652',
							fn: async () => {
								
							}
						}
					]
				}
			}
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight+60}px)`;
				this.loadOnceFn();
			},0)
			this.$loading.hide();
		},
		//初始化先加载一次
		async loadOnceFn(){
			if(this.tabArr.length>0){
				await this.$loading.show();
				let count = 1;
				let timer = setInterval(async ()=>{
					await this.$loading.show();
					count++;
					this.tab = `${this.tabArr[count-1]}`;
					if(count==this.tabArr.length){
						this.tab = `${this.tabArr[0]}`;
					}
					if(count>this.tabArr.length+2){
						clearInterval(timer);
						this.hiddenLoadFn(false);
						await this.$loading.hide();
					}
				},150)
			}else{
				this.hiddenLoadFn(false);
			}
		}
	}
};
</script>
<style lang="scss" scoped>
.page-zjjg{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
.modules-content{
	width: 100%;
}
</style>
