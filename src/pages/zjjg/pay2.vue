<template>
	<div class="page-zjjg" ref="pageZjjg" v-if="!isLoad">
		<v-tabs
			v-model="tab"
			class="bit-tabs"
			:class="{ vertical: $bit.deviceType == 'PC' }"
			dark
			center-active
			:centered="false"
			:vertical="$bit.deviceType == 'PC' ? true : false"
			:grow="$bit.deviceType == 'PC' ? false : true"
			:prev-icon="undefined"
			:next-icon="undefined"
		>
			<!-- 业务 -->
			<template>
				<v-tab href="#tab_hd_1" key="index_hd_1" title="业务">
					<span>业务</span>
					<span class="bit-hidden">{{ initTabFn(`tab_hd_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_hd_1" key="index_hd_1">
					<div class="modules-div">
						<v-form lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务名称" v-model="ywData.hd.llywmc"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywData.ywbh"></bit-input></v-col>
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
					<span class="bit-hidden">{{ initTabFn(`tab_gr_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_gr_1" key="tab_gr_1">
					<div class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<!-- 开发企业 -->
							<template v-for="(gr, index) in ywData.jd_gr">
								<div v-if="gr.js === '开发企业'" :key="'index1_'+index">
									<div class="bit-title"><bit-title title="开发企业"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="开发企业名称" v-model="gr.dwqch" disabled></bit-input></v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<template v-for="(dl, index1) in gr.grxx">
										<div class="modules-content mt-2" v-if="dl.grlb=='代理人'" :key="'index1_'+index1">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人全称" v-model="dl.grqch" disabled></bit-input></v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人电话" v-model="dl.lxdh" disabled></bit-input></v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</template>
								</div>
								<!-- 监管银行 -->
								<div v-if="gr.js === '监管银行'" :key="'index2_'+index">
									<div class="bit-title"><bit-title title="监管银行"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="监管银行名称" v-model="gr.dwqch" disabled></bit-input></v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<template v-for="(dl, index2) in gr.grxx">
										<div class="modules-content mt-2" v-if="dl.grlb=='代理人'" :key="'index2_'+index2">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人全称" v-model="dl.grqch" disabled></bit-input></v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人电话" v-model="dl.lxdh" disabled></bit-input></v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</template>
								</div>
								<!-- 监理企业 -->
								<div v-if="gr.js === '监理企业'" :key="'index3_'+index">
									<div class="bit-title"><bit-title title="监理企业"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="监理企业全称" v-model="gr.dwqch" disabled></bit-input></v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</div>
								<!-- 施工企业 -->
								<div v-if="gr.js === '施工企业'" :key="'index4_'+index">
									<div class="bit-title"><bit-title title="施工企业"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="施工企业全称" v-model="gr.dwqch" disabled></bit-input></v-col>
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
					<span class="bit-hidden">{{ initTabFn(`tab_xm_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_xm_1" key="tab_xm_1">
					<div class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<!-- 项目数据 -->
							<div class="select-title">
								<div class="select-icon"></div>
								<div class="select-text">
									项目信息
									<v-icon style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
								</div>
							</div>
							<div class="modules-content" v-if="showXiangMu">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="省" disabled v-model="ywData.yd_f.sh1mc"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="市" v-model="ywData.yd_f.sh2mc" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="区县" v-model="ywData.yd_f.qxmc" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="项目名称" disabled v-model="ywData.yd_f.xmmc"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="项目坐落" disabled v-model="ywData.yd_f.xmzl"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目监管协议编号" v-model="ywData.yd_f.jgxybh" disabled></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目监管资账号" v-model="ywData.yd_f.jgzjzh" disabled></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select
                                                        :disabled="!canEditFn()"
                                                        label="付款幢"
                                                        :items="zhuang"
                                                        itemText="lh"
                                                        itemValue="lh"
                                                        returnItem
                                                        noDefault
														@change='selectchangezhuang($event)'
														:rules="formRules.NOEmpty"
														v-model='showzhuang'
                                                    ></bit-select>
												</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							<!-- 幢数据 -->
							<template v-for="(zh, indext) in zhuang" >
								<div class="select-title" :key="'indext1_'+indext" v-if='zh.lh==showzhuang'>
									<div class="select-icon"></div>
									<div class="select-text">
										{{ zh.lh }}
										<v-icon style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
									</div>
								</div>
								<div class="modules-content mt-2" v-if='zh.lh==showzhuang' :key="'indext2_'+indext" >
									<v-card outlined>
										<v-card-text class="pa-1 pb-1 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow v-model="zh.lh" label="幢号" disabled></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow v-model="zh.zl" label="幢坐落" disabled></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select
                                                        :disabled="!canEditFn()"
                                                        label="资金类别"
                                                        :items="zjlbARR"
                                                        itemText="dickey"
                                                        itemValue="id"
														@change='selectchange($event,indext)'
                                                        returnItem
                                                        noDefault
														:rules="formRules.NOEmpty"
                                                        v-model='zh.zjlb'
                                                    ></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select
                                                        disabled
                                                        label="付款节点"
                                                        :items="fkjdArr"
                                                        itemText="dickey"
                                                        itemValue="id"
                                                        returnItem
														:rules="formRules.NOEmpty"
                                                        noDefault
                                                        v-model='zh.fkjd'
                                                    ></bit-select>
												</v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input  disabled :rules="formRules.NOEmpty"  v-model='zh.fkjdbl' auto-grow label="节点比例" suffix="%"></bit-input>
												</v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select
                                                        :disabled="!canEditFn()"
                                                        label="付款用途"
                                                        :items="fkytArr"
                                                        itemText="dickey"
                                                        itemValue="id"
                                                        returnItem
                                                        noDefault
														:rules="formRules.NOEmpty"
                                                        v-model='zh.fkyt'
                                                    ></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled v-model='zh.wqhtzje' auto-grow label="网签合同总金额" suffix="万元"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled v-model='zh.bqsrjy' auto-grow label="网签合同到账总金额" suffix="万元"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow uppercase label="幢监管金额" v-model="zh.jgzjzje" disabled suffix="万元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input required uppercase auto-grow label="本次可支付的重点监管资金额" v-model="zh.sqzcjy" disabled suffix="万元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														v-model="zh.bqzcfs"
														:rules="formRules.moneyRules"
														auto-grow
														required
														uppercase
													    v-if='!canEditFn()'
														label="本次支付的重点监管资金额"
														disabled
														suffix="万元"
													></bit-input>
													<bit-input
														v-model="zh.bqzcfs"
														:rules="formRules.moneyRules"
														auto-grow
														required
														v-else
														uppercase
														@input="watchMoneyInput($event, indext)"
														label="本次支付的重点监管资金额"
														:disabled="zh.zjlb!='重点'"
														suffix="万元"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled required uppercase v-model="zh.bqzcjy" auto-grow label="本次剩余重点监管资金额" suffix="万元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input  required uppercase auto-grow label="本次可支付的非重点监管资金额" v-model="zh.feisqzcjy" suffix="万元" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														:rules="formRules.moneyRules"
														v-model="zh.feibqzcfs"
														disabled
														required
														uppercase
														v-if='!canEditFn()'
														@input="watchfeiMoneyInput($event, indext)"
														auto-grow
														label="本次支付的非重点监管资金额"
														suffix="万元"
													></bit-input>
													<bit-input
													    v-else
														:rules="formRules.moneyRules"
														v-model="zh.feibqzcfs"
														:disabled="zh.zjlb!='非重点'"
														required
														uppercase
														@input="watchfeiMoneyInput($event, indext)"
														auto-grow
														label="本次支付的非重点监管资金额"
														suffix="万元"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled required uppercase v-model="zh.feibqzcjy" auto-grow suffix="万元" label="本次剩余非重点监管资金额"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="收款企业全称"  v-model="zh.skdw[0].dwqch" :disabled="!canEditFn()" :rules="formRules.NOEmpty"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select :rules="formRules.NOEmpty" v-model="zh.skdw[0].khh" :items="yinhang" :disabled="!canEditFn()" itemText="dwqch" itemValue="dwxh" label="收款企业开户行"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :rules="formRules.NOEmpty" :disabled="!canEditFn()" v-model="zh.skdw[0].yhzh" auto-grow label="收款企业账号"></bit-input>
												</v-col>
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
					<span class="bit-hidden">{{ initTabFn(`tab_fj_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
					<div class="modules-div">
						<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动' && ywData.hd.hdwzh == '首活动'"></up-load>
					</div>
				</v-tab-item>
			</template>
		</v-tabs>

		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
	</div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';

import upLoad from '@/components/uploads/zjdata';
export default {
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
	components: { btn, upLoad },
	data() {
		return {
			nameExit,
			formRules,
			isLoad: true,
			tabArr: [],
			tab: '',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			btnType: {},
			ywxh: '',
			hddy: {},
			ywbh: '',
			ywData: {
				hd: {},
				jd_gr: [],
				yd_f: {}
			},

			showXiangMu: true,
			showDong: [],

			LouPanBiaoHu: [
				{ zd: 'fh', text: '户号' },
				{ zd: 'zl', text: '户座落' },
				{ zd: 'jgzjzzh', text: '户监管资金账号' },
				{ zd: 'sqsrjy', text: '户上期支出结余（万元）', dw: '万元' },
				{ zd: 'bqsrfs', text: '户本期支出（万元）', dw: '万元' },
				{ zd: 'bqzcjy', text: '户本期支出结余（万元）', dw: '万元' }
			],

			isSubmit: false,

			peopleInfo: {
				kaifaqiye: {
					mc: '',
					dlr: '',
					dh: ''
				},
				yinhang: {
					mc: '',
					dlr: '',
					dh: ''
				},
				jianliqiyemc: '',
				shigongqiyemingc: ''
			},
			//资料上传列表数组
			zjlbData: [],
			//重点资金监管数组
			zdzj: [],
			//非重点资金监管数组
			fzdzj: [],

			//付款节点数组
			fkjdArr: [],

			//付款用途数组
			fkytArr: [],

			//开户行数组
			yinhangarr: [],

			//判断对应幢里面选择的付款用途
			stateArr: [],

			//付款数组
			fukuanArr: [],

			//幢数组
			zhuang: null,


			testA: '请先选择付款用途',
			confirmDataResItems: [],
			confirmData:{},
			type: null,
   
            //付款资金类别数组
			zjlbARR:[{
				dickey: "重点",
                id: '重点'
			},{
				dickey: "非重点",
                id: '非重点'
			}],

			showzhuang:'',
			sfty_JGYH:''
	
		};
	},
	async mounted() {
		if (this.$route.query.ywbh) {
			this.ywbh = this.$route.query.ywbh;
			if (this.$route.query.type) {
				this.type = this.$route.query.type;
			}
			await this.init();
		} else {
			await this.$confirm('参数错误!', [
				{
					text: '知道了'
				}
			]);
		}
	},
	watch: {},
	methods: {
		//初始化tab
		initTabFn(refTab) {
			if (this.tabArr.indexOf(refTab) == -1) {
				this.tabArr.push(refTab);
			}
			return '';
		},
		//改变幢的方法
		selectchangezhuang(v){
			this.zhuang.forEach(item=>{
				if(item.lh!=v){
					this.$nextTick(()=>{
						item.bqzcfs = 0
						item.bqzcjy = parseFloat(item.sqzcjy) - parseFloat(item.bqzcfs);
						item.feibqzcfs = 0
						item.feibqzcjy = parseFloat(item.feisqzcjy) - parseFloat(item.feibqzcfs);
					})
				}
			})
		},
		selectchange(v,index) {
			this.$nextTick(()=>{
				if(v=='非重点'){
					this.zhuang[index].bqzcfs = 0
					this.zhuang[index].bqzcjy = parseFloat(this.zhuang[index].sqzcjy) - parseFloat(this.zhuang[index].bqzcfs);
				}else{
					this.zhuang[index].feibqzcfs = 0
					this.zhuang[index].feibqzcjy = parseFloat(this.zhuang[index].feisqzcjy) - parseFloat(this.zhuang[index].feibqzcfs);
				    
				}
			})
		},
		//初始化
		async init() {
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.fkjdArr = JSON.parse(localStorage.getItem('tempSelectList')).fkjd;
			this.fkytArr = JSON.parse(localStorage.getItem('tempSelectList')).fkyt;

			
			//获取银行信息
			this.yinhang = await this.initYinhang();
			//获取付款相关信息
			await this.getDetailDataFn().then(async res1=>{
				//获取ywdy信息
				await this.getYwdyFn().then(async res2=>{
					await this.getRightHolderConfirmData().then(async res3=>{
						//获取资料上传列表
						await this.getZjlbFn().then(async res4=>{
							this.btnTypeFn();
							
						});
					});
				})
			});
			
		},
		//监听付款重点付款金额是否超过上限制 如果付款用途无重点将值改成0
		watchMoneyInput(v, index) {
			// let arr = [33927, 33934, 33941, 33948];
			// let iszhongdian = false;
			// if (this.zhuang[index].fkyt == null || this.zhuang[index].fkyt == '') {
			// 	this.$message.error('请先选择付款用途');
			// 	//this.zhuang[index].bqzcfs = 0
			// 	this.$nextTick(() => {
			// 		this.zhuang[index].bqzcfs = 0;
			// 	});
			// 	return false;
			// } else {
			// 	arr.forEach(item => {
			// 		this.zhuang[index].fkyt.forEach(itemt => {
			// 			if (item == itemt) {
			// 				iszhongdian = true;
			// 			}
			// 		});
			// 	});
			// }
			// if (!iszhongdian) {
			// 	this.$message.error('请先选择其中一种重点付款用途,1建筑材料,2设备,3进度款,4法定税费');
			// 	this.$nextTick(() => {
			// 		this.zhuang[index].bqzcfs = 0;
			// 	});
			// 	return false;
			// }
			// if(this.zhuang[index].sqzcjy<=0){
			// 	this.$message.error('输入的金额超过最大值')
			// 	 this.$nextTick(()=>{
			// 		this.zhuang[index].bqzcfs = 0
			// 	})
			// 	return false
			// }
			// if(this.zhuang[index].sqzcjy<v){
			// 	this.$message.error('输入的金额超过最大值')
			// 	this.$nextTick(()=>{
			// 		 this.zhuang[index].bqzcfs = this.zhuang[index].sqzcjy
			// 	})
			// }
			this.$nextTick(() => {
				this.zhuang[index].bqzcjy = (parseFloat(this.zhuang[index].sqzcjy)*10000000 - parseFloat(this.zhuang[index].bqzcfs)*10000000)/10000000;
				if (isNaN(this.zhuang[index].bqzcjy)) {
					this.zhuang[index].bqzcjy = parseFloat(this.zhuang[index].sqzcjy) - 0;
				}
			});
		},
		//监听非重点付款金额是否超过上线 如果付款用途无非重点将值改成0
		watchfeiMoneyInput(v, index) {
			// let arr = [33955, 33962];
			// let isfeizhongdian = false;
			// if (this.zhuang[index].fkyt == null || this.zhuang[index].fkyt == '') {
			// 	this.$message.error('请先选择付款用途');
			// 	this.$nextTick(() => {
			// 		this.zhuang[index].feibqzcfs = 0;
			// 	});
			// 	return false;
			// } else {
			// 	//判断选中的付款用途有没有非重点
			// 	arr.forEach(item => {
			// 		this.zhuang[index].fkyt.forEach(itemt => {
			// 			if (item == itemt) {
			// 				isfeizhongdian = true;
			// 			}
			// 		});
			// 	});
			// }
			// if (!isfeizhongdian) {
			// 	this.$message.error('请先选择其中一种非重点付款用途,1还贷,2其他');
			// 	this.$nextTick(() => {
			// 		this.zhuang[index].feibqzcfs = 0;
			// 	});
			// 	return false;
			// }
			// if(this.zhuang[index].feisqzcjy<=0){
			// 	this.$message.error('输入的金额超过最大值')
			// 	 this.$nextTick(()=>{
			// 		this.zhuang[index].feibqzcfs = 0
			// 	})
			// 	return false
			// }
			// if(this.zhuang[index].feisqzcjy<v){
			// 	this.$message.error('输入的金额超过最大值')
			// 	 this.$nextTick(()=>{
			// 		this.zhuang[index].feibqzcfs = this.zhuang[index].feisqzcjy
			// 	})
			// }
			this.$nextTick(() => {
				this.zhuang[index].feibqzcjy = (parseFloat(this.zhuang[index].feisqzcjy)*10000000 - parseFloat(this.zhuang[index].feibqzcfs)*10000000)/10000000;
				if (isNaN(this.zhuang[index].bqzcjy)) {
					this.zhuang[index].feibqzcjy = parseFloat(this.zhuang[index].feisqzcjy) - 0;
				}
			});
		},

		//获取开户行列表
		initYinhang() {
			return this.$http.post('/v2/business/query/queryDwListInfoByDwlb', { dwlb: '银行' });
		},

		//根据ywxh获取ywdy
		getYwdyFn() {
			this.$loading.show();
			return new Promise((reslove, reject) => {
				this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					this.$loading.hide();
					reslove();
				});
			});
		},
		//是否可编辑
		canEditFn() {
			if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
				if (this.confirmData.isFQR === '是' && this.confirmData.sfty_JGYH != '同意') {
					return true;
				} else {
					return false;
				}
			} else {
				return false;
			}
		},
		//获取业务详情
		getDetailDataFn(callback) {
			this.zhuang = [];
			return new Promise((reslove, rej) => {
				this.$http
					.get('/v2/business/queryDetailData?ywbh=' + this.ywbh)
					.then(res => {
						this.ywData = res;
						this.ywxh = res.ywxh;
						this.zhuang = [];
						//将项目/个人信息取出来进行展示 防止因为缺失信息导致页面不显示或报错
						try {
							//传值过来为两个数组，现在合并到一个数组上面去
							this.ywData.yd_f.zhlist.forEach((item, index) => {
								if (item.zjlb == '重点') {
									this.zhuang.push({ ...item, feisqzcjy: '', feibqzcfs: '', feibqzcjy: '' });
								}
							});
							
							this.zhuang.forEach((item, index) => {
								//为幢显示数组赋值
								item.jgzjzje = item.jgzjzje/10000
								this.zhuang[index].sqzcjy = this.zhuang[index].sqzcjy ? this.zhuang[index].sqzcjy : 0;
								this.zhuang[index].bqzcjy = this.zhuang[index].bqzcjy==0||this.zhuang[index].bqzcjy ? this.zhuang[index].bqzcjy : this.zhuang[index].sqzcjy ? this.zhuang[index].sqzcjy : 0;
								this.ywData.yd_f.zhlist.forEach(itemt => {
									if (item.zl == itemt.zl && itemt.zjlb == '非重点') {
										this.zhuang[index].feisqzcjy = itemt.sqzcjy ? itemt.sqzcjy : 0;
										this.zhuang[index].feibqzcfs = itemt.bqzcfs;
										this.zhuang[index].feibqzcjy = itemt.bqzcjy==0||itemt.bqzcjy? itemt.bqzcjy : itemt.sqzcjy ? itemt.sqzcjy : 0;
									}
								});
							});

							//根据支出发生的金额来判断是否为重点资金 或非重点资金
							let ismoney = 2
                            this.zhuang.forEach((item,index)=>{
								if(item.skdw.length<1){
                                   item.skdw.push({
									khh:null,
									yhzh:'',
									dwqch:''
								})
								}
								if(item.bqzcfs!=null&item.bqzcfs!=0){
									this.zhuang[index].zjlb = '重点'
									this.showzhuang = item.lh
									ismoney =1
								}else if(item.feibqzcfs!=null&item.feibqzcfs!=0){
									this.zhuang[index].zjlb = '非重点'
									this.showzhuang = item.lh
									ismoney =1
								}else{
									this.zhuang[index].zjlb = ''
								}
                               
							})
							if(ismoney==2){
								this.showzhuang = this.zhuang[0].lh
							}
							reslove();
						} catch (e) {
                         
						}
						//上面执行完毕  执行promise reslove方法
						
					})
					.catch(() => {
						rej();
					});
			});
		},
		//获取同意状态  添加银行代理人
		async getRightHolderConfirmData() {
			return new Promise((resolve, reject)=>{
				if (this.ywbh) {
					this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
							this.confirmDataResItems = res.items ? res.items : [];
							if (this.ywData.jd_gr && this.ywData.jd_gr.length > 0) {
								this.ywData.jd_gr.forEach(val => {
									if(this.grInfo.dwinfo.dwlb=='开发企业'){
										this.confirmData.isFQR = '是';
									}
									if (val.js === '监管银行') {
				                        //判断代理人是否同意
										if(val.grxx&&val.grxx.length>0&&this.confirmDataResItems.length>0){
											val.grxx.forEach(item=>{
												this.confirmDataResItems.forEach(gr=>{
													if(gr.grqch == item.grqch){
														if(gr.qlrsfty == '同意'){
															console.log('aaa')
															this.sfty_JGYH = '同意'
														}
													}
												})
											})
										}
										

										if(this.grInfo.dwinfo.dwqch==val.dwqch){
											this.confirmData.isJGYH = '是';
											

											if (val.grxx && val.grxx.length > 0) {
												let isgr = false
												val.grxx.forEach(gr => {
													if (gr.grlb == '代理人') {
														if(gr.grqch==this.grInfo.grqch){
															isgr = true
														}
													}
												});
												//如果当前登录人不在grxx里面则添加
												if(!isgr){
													if(this.grInfo.dwinfo.dwlb=='银行'){
													
													val.grxx.push({
														grlb: "代理人",
														grqch:this.grInfo.grqch,
														js: "代理人",
														lxdh:this.grInfo.lxdh,
														zjlb: "居民身份证",
														zjhm:this.grInfo.zjhm,
													})
													reject('aaaa')
													
													this.$loading.show()
													this.isLoad = true
													this.zhuanginfotwo( ()=>{
														this.init()
													})
												}
												}
											}else{
												if(this.grInfo.dwinfo.dwlb=='银行'){
													val.grxx = []
													val.grxx.push({
														grlb: "代理人",
														grqch:this.grInfo.grqch,
														js: "代理人",
														lxdh:this.grInfo.lxdh,
														zjlb: "居民身份证",
														zjhm:this.grInfo.zjhm,
													})
													reject()
													this.$loading.show()
													this.isLoad = true
													this.zhuanginfotwo(()=>{
														this.init()
													})
												}
											}
										}else{

										}
										
									}
								});
							}
							resolve();
						}).catch(async err => {
							await this.$loading.hide();
							reject();
						});
				} else {
					this.$confirm('缺少业务编号', [
						{
							text: '知道了'
						}
					]);
					reject();
				}
			})
		},
		//视图幢转换成为逻辑幢
		zhuanginfo(callback){
		  if (this.$refs.form_hd_1.validate()) {
			  this.zhuang.forEach(item=>{
				item.jgzjzje = item.jgzjzje*10000
				if(item.lh!=this.showzhuang){
						item.bqzcfs = 0
						item.bqzcjy = parseFloat(item.sqzcjy) - parseFloat(item.bqzcfs);
						item.feibqzcfs = 0
						item.feibqzcjy = parseFloat(item.feisqzcjy) - parseFloat(item.feibqzcfs);
				}
			})
			  this.ywData.yd_f.zhlist.forEach((item, index) => {
				this.zhuang.forEach(itemt => {
					if (item.zl == itemt.zl) {
						this.ywData.yd_f.zhlist[index].skdw = itemt.skdw;
						this.ywData.yd_f.zhlist[index].fkjdbl = itemt.fkjdbl
						this.ywData.yd_f.zhlist[index].fkyt = itemt.fkyt;
						this.ywData.yd_f.zhlist[index].fkjd = itemt.fkjd;
						if (item.zjlb == '重点') {
							this.ywData.yd_f.zhlist[index].sqzcjy = itemt.sqzcjy;
							this.ywData.yd_f.zhlist[index].bqzcfs = itemt.bqzcfs;
							this.ywData.yd_f.zhlist[index].bqzcjy = itemt.bqzcjy;
						} else {
							this.ywData.yd_f.zhlist[index].sqzcjy = itemt.feisqzcjy;
							this.ywData.yd_f.zhlist[index].bqzcfs = itemt.feibqzcfs;
							this.ywData.yd_f.zhlist[index].bqzcjy = itemt.feibqzcjy;
						}
					}
				});
			});
			this.$http.post('/v2/business/saveFkData', this.ywData).then(async res => {
				this.ywbh = res;
				this.$message.success('保存成功');
				await this.getDetailDataFn().then(async ()=>{
					
					if(callback){
						callback()
					}
			});
			
			});
		  }else{
			  this.tab = 'tab_xm_1';
			this.$message.error('必填信息未填写完整，或格式错误');
		  }
          
		},
		zhuanginfotwo(callback){
		  
			this.zhuang.forEach(item=>{
				item.jgzjzje = item.jgzjzje*10000
				if(item.lh!=this.showzhuang){
						item.bqzcfs = 0
						item.bqzcjy = parseFloat(item.sqzcjy) - parseFloat(item.bqzcfs);
						item.feibqzcfs = 0
						item.feibqzcjy = parseFloat(item.feisqzcjy) - parseFloat(item.feibqzcfs);
				}
			})
			
			this.ywData.yd_f.zhlist.forEach((item, index) => {
				this.zhuang.forEach(itemt => {
					if (item.zl == itemt.zl) {
						this.ywData.yd_f.zhlist[index].skdw = itemt.skdw;
						this.ywData.yd_f.zhlist[index].fkjdbl = itemt.fkjdbl
						this.ywData.yd_f.zhlist[index].fkyt = itemt.fkyt;
						this.ywData.yd_f.zhlist[index].fkjd = itemt.fkjd;
						if (item.zjlb == '重点') {
							this.ywData.yd_f.zhlist[index].sqzcjy = itemt.sqzcjy;
							this.ywData.yd_f.zhlist[index].bqzcfs = itemt.bqzcfs;
							this.ywData.yd_f.zhlist[index].bqzcjy = itemt.bqzcjy;
						} else {
							this.ywData.yd_f.zhlist[index].sqzcjy = itemt.feisqzcjy;
							this.ywData.yd_f.zhlist[index].bqzcfs = itemt.feibqzcfs;
							this.ywData.yd_f.zhlist[index].bqzcjy = itemt.feibqzcjy;
						}
					}
				});
			});
				
			this.$http.post('/v2/business/saveFkData', this.ywData).then(async res => {
				this.ywbh = res;
			
				if(callback){
						callback()
					}
			});
		},
		//获取资料上传列表
		getZjlbFn() {
			this.$loading.show();
			return new Promise((resolve, reject) => {
				this.zjlbData = [];
				this.$api
					.getZjList({ ywbh: `${this.ywbh}` })
					.then(async res => {
						this.zjlbData = res.total;
						this.$loading.hide();
						resolve();
					})
					.catch(async err => {});
			});
		},
		//按钮判断
		btnTypeFn() {
			console.log('确认:', this.confirmData);
			if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
				if (this.confirmData.isJGYH === '是'&&this.sfty_JGYH!='同意') {
					this.btnType = {
						tip: '请确认以上信息,如实无误!',
						btns: [
							{
								str: '不同意',
								color: 'error',
								fn: async () => {
									await this.$bit.router.back();
								}
							},
							{
								str: `同意`,
								color: 'primary',
								fn: async () => {
									console.log(this.ywData);
									await this.$loading.show();
										this.$api.ywConfirm({
												ywbh: this.ywbh,
												sfty: '同意',
												sfyd: '将登',
												qllb: '准所有权',
												grlb: ''
											}).then(async res1 => {
												await this.$loading.hide();
											    await this.$confirm('意见提交成功',[
												   { 
													text: '知道了',
														onPress: async () => {
															await this.$bit.router.replace('/list_history');
														}
												   }
											   ])
												
											});
									
								}
							}
						]
					};
				}
				if (this.confirmData.isFQR === '是') {
					if ( this.sfty_JGYH != '同意') {
						this.btnType = {
							tip: '请确认以上信息,如实无误!',
							btns: [
								{
									str: `保存`,
									color: '#FF9652',
									fn: async () => {
										//保存方法
										this.zhuanginfo()
									}
								},
								{
									str: `分享二维码给监管银行`,
									color: '#FF9652',
									fn: async () => {
										this.zhuanginfo(async ()=>{
                                           await this.$loading.hide();
											this.$bit.shareCodeFn(
												{
													config1: '业务名称:',
													config2: this.ywData.hd.sjywmc,
													config11: '业务编号:',
													config22: this.ywbh,
													config3: `请监管银行使用APP应用扫描此二维码`
												},
												'/zjjg_pay',
												`ywbh=${this.ywbh}&ywxh=${this.ywxh}&type=validatecode_jgyh`
											);
										})
									}
								}
							]
						};
					} else if ( this.sfty_JGYH == '同意') {
						this.btnType = {
							tip: '请确认以上信息,如实无误!',
							btns: [
								{
									str: `提交管理部门`,
									color: '#FF9652',
									fn: async () => {
									this.$loading.show()
									this.$api
										.submitData({
											ywxh:this.ywxh,
											ywbh: this.ywbh,
											yijian: '同意'
										})
										.then(res => {
											this.$message.success('提交付款成功');
											this.$loading.hide()
											this.$router.push('/index');
										})
										.catch(err => {});
								}
								}
							]
						};
					}
				}
			}
			//动态设置高度
			this.isLoad = false;
			let timer = setTimeout(() => {
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
				this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight + 60}px)`;
				this.loadOnceFn();
			}, 0);
			this.$loading.hide();
		},
		//初始化将tab标签展示一遍防止元素未渲染
		async loadOnceFn() {
			if (this.tabArr.length > 0) {
				let count = 1;
				this.hiddenLoadFn(true);
				let timer = setInterval(async () => {
					await this.$loading.show();
					count++;
					this.tab = `${this.tabArr[count - 1]}`;
					if (count == this.tabArr.length) {
						this.tab = `${this.tabArr[0]}`;
					}
					if (count > this.tabArr.length + 2) {
						clearInterval(timer);
						this.hiddenLoadFn(false);
						await this.$loading.hide();
					}
					this.$nextTick(() => {});
				}, 150);
			} else {
				this.hiddenLoadFn(false);
			}
		}
	}
};
</script>
<style lang="scss" scoped>
.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
.modules-content {
	width: 100%;
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.del-btn-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -12px;
}
.del-btn {
	position: relative;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
.select-title {
	height: 44px;
	width: 100%;
	padding-left: 13px;
	box-sizing: border-box;
	position: relative;
	.select-text {
		font-size: 17px;
		letter-spacing: 1px;
		line-height: 44px;
		text-align: left;
	}
	.select-icon {
		width: 6px;
		height: 13px;
		background-color: #ffb25a;
		position: absolute;
		top: 50%;
		left: 0px;
		transform: translate(0, -50%);
	}
}
::v-deep .v-list-item__action {
	display: none !important;
}
</style>
