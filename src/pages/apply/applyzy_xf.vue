<template>
	<div class="page-apply-self" v-if="!isLoad">
		<div class="step px-3">
			<div v-for="(item, index) in groupData" :key="'index_groupData'+index" style="display: inline-block!important;">
				<div @click="Step = item.key" :class="item.key == Step ? 'tool_step_click' : 'tool_step'">{{ index + 1 }}.{{ item.name }}</div>
			</div>
		</div>

		<div style="height:100%" @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)" @scroll="listScroll($event)">
			<div class="pa-2" v-show="Step == 0">
				<v-form ref="form0" lazy-validation>
					<!-- 模块  转移 注释将登-->
					<template v-if="pageConfig && pageConfig.sort.length > 0">
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_hd' + index">
							<!-- 活动 -->
							<template v-if="sort.module == 'hd'">
								<span :class="inputGroup(configName.group_hd_name, 0)"></span>
								<div class="modules-div">
									<v-card flat>
										<!-- <div class="bit-title"><bit-title :title="sort.showName"></bit-title></div> -->
										<div class="modules-content">
											<div outlined>
												<v-card-text class="pa-2 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务大类名称" v-model="ywdy.ywdy.hdmc"></bit-input></v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-select label="业务细类名称" v-model="modulesData.hd.ywxlxh" @change="ywxlChangeFn" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
														</v-col>
														<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && ywdy.hddy.hdczqllb.indexOf('所有权') != -1">
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-date required auto-grow date label="合同生效日期" v-model="modulesData.yd_ql.syq[0].htsxrq" :rules="formRules.NOEmpty"></bit-date>
															</v-col>
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"  v-if="+modulesData.hd.ywxlxh!=18297">
																<bit-input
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
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-select
																	auto-grow
																	:label="ydStr + '全称'"
																	v-model="skfData.zjhm"
																	:items="skfOpts"
																	itemValue="zjhm"
																	itemText="grqch"
																></bit-select>
															</v-col>
															
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow :label="ydStr + '开户行'" v-model="skfData.khyh"></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow :label="ydStr + '银行账号'" v-model="skfData.yhzh"></bit-input></v-col>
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
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="保证企业银行账号" v-model="bzjgData.yhzh"></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																	<bit-input uppercase auto-grow label="托管金额" v-model="bzjgData.cjjg" suffix="元"></bit-input>
																</v-col>
															</template>
														</template>
														<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && ywdy.hddy.hdczqllb.indexOf('用益权') != -1">
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input
																	required
																	uppercase
																	auto-grow
																	label="出租价格"
																	v-model="modulesData.yd_ql.yyq[0].cjjg"
																	suffix="元"
																	:rules="formRules.moneyRules"
																></bit-input>
															</v-col>
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-date required auto-grow date label="合同生效日期" v-model="modulesData.yd_ql.yyq[0].htsxrq" :rules="formRules.NOEmpty"></bit-date>
															</v-col>
														</template>
														<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && ywdy.hddy.hdczqllb.indexOf('抵押权') != -1">
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow date label="申请日期" v-model="modulesData.hd.cjsj"></bit-input></v-col>
														</template>
													</v-row>
												</v-card-text>
											</div>
										</div>
									</v-card>
								</div>
							</template>
						</div>
					</template>
				</v-form>
			</div>
			
			<template>
				<!-- 合同维护 -->
				<div class="pa-2" v-show="Step == 8 + index" v-for="(ht, index) in htwh" :key="'index_htwh'+index">
					<template v-if="chaiQianAnZhi == false">
						<div class="modules-div" v-if="ht.lj.indexOf('editContract') != -1">
							<htwh :isComponent="true" :urlStr="ht.lj"><span :class="inputGroup((ht.mc + '').split('(')[0], 8 + index)"></span></htwh>
						</div>
						<div class="modules-div" v-else>
							<htyl :isComponent="true" :urlStr="ht.lj"><span :class="inputGroup((ht.mc + '').split('(')[0], 8 + index)"></span></htyl>
						</div>
					</template>
				</div>
				<!-- 合同预览 -->
				<div class="pa-2" v-show="Step == 15 + index" v-for="(ht, index) in htyl" :key="'index_htyl'+index">
					<template v-if="chaiQianAnZhi == false">
						<div class="modules-div" v-if="ht.lj.indexOf('editContract') != -1">
							<htwh :isComponent="true" :urlStr="ht.lj"><span :class="inputGroup((ht.mc + '').split('(')[0], 15 + index)"></span></htwh>
						</div>
						<div class="modules-div" v-else>
							<htyl :isComponent="true" :urlStr="ht.lj"><span :class="inputGroup((ht.mc + '').split('(')[0], 15 + index)"></span></htyl>
						</div>
					</template>
				</div>
			</template>
			

			<div class="pa-2" v-show="Step == 5">
				<v-form ref="form5" lazy-validation>
					<!-- 上传资料-->
					<div class="modules-div">
						<template v-if="zjlbLoadSt == 'success' && zjlbData.length > 0">
							<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
							<span :class="inputGroup('附件资料', 5)"></span>
						</template>
					</div>
				</v-form>
			</div>
			
			<div class="pa-2" v-show="Step == 14">
				<v-form ref="form14" lazy-validation>
					<div class="modules-div">
						<template>
							<ems :data="modulesData.kdxx" :isYd="$bit.isYDFn(modulesData,ywdy.hddy)=='是'?'是':''" :isJd="$bit.isJDFn(modulesData,ywdy.hddy)=='是'?'是':''"></ems>
							<span :class="inputGroup('EMS', 14)"></span>
						</template>
					</div>
				</v-form>
			</div>
			<div class="pa-2" v-show="Step == 16">
				<v-form ref="form1" lazy-validation>
					<!-- 模块 转移 注释将登-->
					<template v-if="pageConfig && pageConfig.sort.length > 0">
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_jdgr' + index">
							<!-- 将登人 -->
							<template v-if="sort.module == 'jd_gr'">
								<!-- :title="sort.showName" -->
								<jd-gr notitle :data="modulesData.jd_gr" :canAddQlr="false" :canDelQlr="false" :config="{ qllb: sort.qllb, ...ywdy.hddy }">
									<span :class="inputGroup(configName.group_jd_gr_name, 16)"></span>
								</jd-gr>
							</template>
						</div>
					</template>
				</v-form>
			</div>
			<div class="pa-2" v-show="Step == 17">
				<v-form ref="form3" lazy-validation>
					<!-- 模块 转移 注释将登-->
					<template v-if="pageConfig && pageConfig.sort.length > 0">
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_jdql' + index">
							<!-- 将登权 -->
							<template v-if="sort.module == 'jd_ql'">
								<jd-ql ref="jdql" notitle :data="modulesData.jd_ql" :editAble="true" :canDel="false" :grData="modulesData.jd_gr" :config="{ qllb: sort.qllb, ...ywdy.hddy }">
									<span :class="inputGroup(configName.group_jd_ql_name, 17)"></span>
								</jd-ql>
							</template>
						</div>
					</template>
				</v-form>
			</div>
			
			<div class="pa-2" v-show="Step == 2">
				<v-form ref="form2" lazy-validation>
					<!-- 模块 转移 注释将登-->
					<template v-if="pageConfig && pageConfig.sort.length > 0">
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_ydf' + index">
							<!-- 已登房 -->
							<template v-if="sort.module == 'yd_f'">
								<yd-f :data="modulesData.yd_f" :config="{ qllb: sort.qllb, ...ywdy.hddy }">
									<span :class="inputGroup(configName.group_yd_f_name, 2)"></span>
								</yd-f>
							</template>
						</div>
					</template>
				</v-form>
			</div>
			
			<div class="pa-2" v-show="Step == 1">
				<v-form ref="form1" lazy-validation>
					<!-- 模块 转移 注释将登-->
					<template v-if="pageConfig && pageConfig.sort.length > 0">
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_ydgr' + index">
							<!-- 已登人 -->
							<template v-if="sort.module == 'yd_gr'">
								<!-- :title="sort.showName" -->
								<yd-gr :data="modulesData.yd_gr" :canAddQlr="false" :canDelQlr="false" :config="{ qllb: sort.qllb, ...ywdy.hddy }">
									<span :class="inputGroup(configName.group_yd_gr_name, 1)"></span>
								</yd-gr>
							</template>
						</div>
					</template>
				</v-form>
			</div>

			<div class="pa-2" v-show="Step == 3">
				<v-form ref="form3" lazy-validation>
					<!-- 模块 转移 注释将登-->
					<template v-if="pageConfig && pageConfig.sort.length > 0">
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_ydql' + index">
							<!-- 已登权 -->
							<template v-if="sort.module == 'yd_ql'">
								<yd-ql :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{ qllb: sort.qllb, ...ywdy.hddy }">
									<span :class="inputGroup(configName.group_yd_ql_name, 3)"></span>
								</yd-ql>
							</template>
						</div>
					</template>
				</v-form>
			</div>
		</div>

		<!-- 按钮 -->
		<div class="classbts">
			<template v-if="btnType.btns.length > 0 && isFQR == '是'">
				<div class="btn-div">
					<v-row justify="center">
						<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
							<bit-tip :tip="btnType.tip" center nowrap></bit-tip>
							<div class="mt-2" style="display: flex;justify-content: center;align-items: center;width: 100%;min-width: 90px;">
								<v-btn v-for="(btn, index) in btnType.btns" :key="'index_btn'+index" class="bit-button px-2 mx-2" x-large min-width="90" dark :color="btn.color ? btn.color : '#FF9652'" @click="btn.fn">
									{{ btn.str }}
								</v-btn>
							</div>
						</v-col>
					</v-row>
				</div>
			</template>
		</div>
	</div>
</template>

<script>
import Vue from 'vue';
//VueTouch鼠標滑動
import VueTouch from 'vue-touch';
Vue.use(VueTouch, { name: 'v-touch' });

import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import ydGr from '@/components/modules/yd-gr.vue';
import jdGr from '@/components/modules/jd-gr.vue';
import ydF from '@/components/modules/yd-f.vue';
import jdF from '@/components/modules/jd-f.vue';
import ydQl from '@/components/modules/yd-ql.vue';
import jdQl from '@/components/modules/jd-ql.vue';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import ems from '@/components/modules/ems.vue';

export default {
	components: {
		ydGr,
		jdGr,
		ydF,
		ydQl,
		jdQl,
		upLoad,
		htwh,
		htyl,
		ems
	},
	data() {
		return {
			chaiQianAnZhi:false,
			ifChangeDanyuan: true,
			startPos: {
				x: null,
				y: null,
				time: null
			},
			endPos: {
				x: null,
				y: null,
				timeStemp: null
			},
			Step: 0,
			formRules,
			paramId: null,
			paramData: null,
			hdjdydm: null,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad: true,
			pageConfig: null,
			configName:{},
			ywbh: '',
			ywxh: '',
			ywdy: null,
			modulesData: {},
			zjlbData: [],
			zjlbLoadSt: '',
			htwh: null,
			htyl: null,
			ldgh: {
				shh: '',
				dhh: '',
				qhh: '',
				yxdshh: ''
			},
			confirmData: {},
			btnType: {
				btns: [],
				tip: ''
			},
			jdStr: '',
			ydStr: '',
			bzjgList: [],
			bzjgListChild: [],
			bzjgData: {},
			skfOpts: [],
			skfData: {},
			isFQR: null, //案列的发起人
			groupData: [],
			groupDataInite:[],//删除前的
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		this.grInfo = grInfo;
		this.paramId = this.$route.query.paramId;
		this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
		if (this.paramData.ywxh) {
			this.ywxh = this.paramData.ywxh;
			await this.init();
		}else{
			await this.$confirm('参数错误!', [
				{
					text: '知道了'
				}
			]);
		}
		
	},
	created() {},
	async beforeRouteLeave(to, from, next) {
		this.$bit.session.removeItem(`${this.paramId}`);
		next();
	},
	methods: {
		getAngle(angx, angy) {
			return (Math.atan2(angy, angx) * 180) / Math.PI;
		},
		getDirection(startx, starty, endx, endy) {
			var angx = endx - startx;
			var angy = endy - starty;
			var result = 0; //默认标记没有滑动
			//如果滑动距离太短
			if (Math.abs(angx) < 2 && Math.abs(angy) < 2) {
				return result;
			}
			var angle = this.getAngle(angx, angy);
			if (angle >= -135 && angle <= -45) {
				console.log('向上');
				result = 1; //向上
			} else if (angle > 45 && angle < 135) {
				console.log('向下');
				result = 2; //向下
			} else if ((angle >= 175 && angle <= 180) || (angle >= -180 && angle < -175)) {
				console.log('向左');
				console.log(angle);
				this.stepNext();
				// if(this.ifChangeDanyuan == true){//向左滑到底切换单元
				//   this.stepNext();
				// }
			} else if (angle >= -8 && angle <= 8) {
				console.log('向右');
				console.log(angle);
				this.stepBack();
				// if(this.ifChangeDanyuan == true){//向右滑到底切换单元
				//   this.stepBack();
				// }
			}
			return result;
		},
		start(event) {
			let tabbarRef = this.$refs.tabbarRef;
			let touchS = event.targetTouches[0]; //touches数组对象获得屏幕上所有的touch，取第一个touch
			this.startPos.x = touchS.pageX; //取第一个touch的坐标值
			this.startPos.y = touchS.pageY; //取第一个touch的坐标值
			this.startPos.time = new Date(); //取第一个touch的坐标值
		},
		move(event) {
			//当屏幕有多个touch或者页面被缩放过，就不执行move操作
			if (event.targetTouches.length > 1 || (event.scale && event.scale !== 1)) return;
		},
		end(event) {
			let touchE = event.changedTouches[0];
			this.endPos.x = touchE.pageX;
			this.endPos.y = touchE.pageY;
			this.endPos.timeStemp = new Date();
			let direction = this.getDirection(this.startPos.x, this.startPos.y, this.endPos.x, this.endPos.y);
		},

		ifNext(Step, groupData) {
			for (let i = 0; groupData.length > i; i++) {
				if (groupData[i].key == Step) {
					if (i == groupData.length - 1) {
						//最后一个
						return false;
					}
				}
			}
			return true;
		},
		inputGroup(name, key) {
			console.log("inputGroup===");
			console.log(name);
			let has = false;
			for (let i = 0; this.groupData.length > i; i++) {
				if (this.groupData[i].key == key) {
					has = true;
					this.groupData[i].name = name;
					break;
				}
			}
			if (has == false) {
				this.groupData.push({
					name: name,
					key: key
				});
			}
		},
		stepBack() {
			window.scrollTo(0, 0);
			for (let i = 0; this.groupData.length > i; i++) {
				if (this.groupData[i].key == this.Step) {
					if (i == 0) {
						//向右滑到底了就不能再滑了
						return;
					}
					this.Step = this.groupData[i - 1].key;
					break;
				}
			}
		},
		async stepNext() {
			let formA = 'form' + this.Step;
			if (this.$refs[formA]) {
				//有检验
				if (this.$refs[formA].validate()) {
					window.scrollTo(0, 0);
					for (let i = 0; this.groupData.length > i; i++) {
						if (this.groupData[i].key == this.Step) {
							if (i == this.groupData.length - 1) {
								//向左滑到底了就不能再滑了
								return;
							}
							i++;
							this.Step = this.groupData[i].key;
							break;
						}
					}
				} else {
					await this.$bit.scrollToErr();
				}
			} else {
				window.scrollTo(0, 0);
				for (let i = 0; this.groupData.length > i; i++) {
					if (this.groupData[i].key == this.Step) {
						i++;
						this.Step = this.groupData[i].key;
						break;
					}
				}
			}
		},
		
		
		
		//初始化
		async init() {
			await this.$loading.show();
			this.Step = 0;
			this.groupData = [];
			this.groupDataInite = [];
			this.pageConfig = null;
			this.configName = {};
			this.ywbh = '';
			this.ywdy = null;
			this.modulesData = {};
			this.zjlbData = [];
			this.zjlbLoadSt = '';
			this.htwh = null;
			this.htyl = null;
			this.ldgh = {
				shh: '',
				dhh: '',
				qhh: '',
				yxdshh: ''
			};
			this.confirmData = {};
			this.btnType = {
				btns: [],
				tip: ''
			};
			this.jdStr = '';
			this.ydStr = '';
			this.bzjgList = [];
			this.bzjgListChild = [];
			this.bzjgData = {};
			this.skfOpts = [];
			this.skfData = {};
			this.isFQR = null;
			if (this.ywxh) {
				this.isLoad = true;
				await this.getYwdyFn(async () => {
					await this.getPageConfigFn(async () => {
						await this.getHouseDetail();
					});
				});
			} else {
				await this.$loading.hide();
				await this.$confirm('参数错误,缺少ywxh!', [
					{
						text: '知道了'
					}
				]);
			}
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
						console.log('当前业务:现房转移 self');
						if (callback) {
							callback();
						}
					} else {
						await this.$loading.hide();
						await this.$confirm('参数错误', [
							{
								text: '知道了'
							}
						]);
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback, ywxlxh) {
			if (!ywxlxh) {
				ywxlxh = this.ywdy.ywxl[0].ywdyxh;
			}
			await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh, ywxlxh).then(async res => {
				if (res.sort.length > 0) {
					this.pageConfig = res;
					this.configName = this.$bit.returnConfigNameFn(this.pageConfig,this.ywdy.hddy);
					console.log(7775533,this.configName)
					if (callback) {
						callback();
					}
				} else {
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息', [
						{
							text: '知道了'
						}
					]);
				}
			});
		},
		//获取房屋信息
		async getHouseDetail(callback) {
			for (var index = 0; index < this.paramData.houseArr.length; index++) {
				let val = this.paramData.houseArr[index];
				let data = {...val,...this.paramData,ywxh: this.ywxh};
				await this.$http.post('/spxf/business/house/info',data,{bitload:false}).then(async res => {
						let indexModulesData = await this.$bit.modulesData(res);
						indexModulesData.ywxh = this.ywxh;
						indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
						indexModulesData.sfcjdyyw = val.sfcjdyyw;
						//获取联系信息
						await this.$bit.getLxxxFn(indexModulesData,this.ywdy.hddy).then(async (resModulesData) => {
							indexModulesData = resModulesData;
							//添加当前人为将登
							if(this.$bit.isKFQYFn()=='否'){
								indexModulesData = this.$bit.addJDGRFn(indexModulesData,this.ywdy.hddy);
								indexModulesData = this.$bit.addJDQLFn(indexModulesData,this.ywdy.hddy,this.grInfo);
							}else{
								indexModulesData = this.$bit.addDLRFn(indexModulesData,this.ywdy.hddy,'yd');
							}
							//获取房屋信息之后先保存一次,即先生成业务编号
							console.log('初次保存的数据:',indexModulesData)
							if (index == 0) {
								this.modulesData = indexModulesData;
							} else {
								indexModulesData.glywbh = this.ywbh;
							}
							await this.$api.saveData(indexModulesData).then(async res1 => {
									if (index == 0) {this.ywbh = res1;}
									if (index == this.paramData.houseArr.length - 1) {
										await this.getRightHolderConfirmData(async () => {
											await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async detailData => {
													this.isFQR = this.$bit.isFQRFn(detailData,this.ywdy.hddy);
													//获取合同
													await this.queryhtpageFn(async () => {
														await this.getZjlbFn(async () => {
																//判断房屋是否存在
																if (JSON.stringify(this.modulesData.yd_f) == '{}' || !this.modulesData.yd_f.zhlist || this.modulesData.yd_f.zhlist.length == 0) {
																	await this.$loading.hide();
																	await this.$confirm('无房屋信息!', [
																		{
																			text: '知道了',
																			onPress: () => {
																				this.$bit.router.back();
																			}
																		}
																	]);
																	return false;
																}
																this.modulesData = this.$bit.initKDXXFn(this.modulesData);
																this.isLoad = false;
																await this.$loading.hide();
																if (callback) {
																	callback();
																}
														});
													});
												}).catch(async err => {
													await this.$loading.hide();
												});
										});
									}
								}).catch(async err => {
									await this.$loading.hide();
								});
						});
					})
					.catch(async err => {
						await this.$loading.hide();
					});
			}
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback) {
			if (this.ywbh) {
				await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
						this.confirmData = res;
						this.btnTypeFn(async ()=>{
							if (callback) {
								callback();
							}
						})
					}).catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$confirm('缺少业务编号', [
					{
						text: '知道了'
					}
				]);
			}
		},
		//按钮判断 sfyd, qllb, grlb;
		async btnTypeFn(callback){
			//现房买卖
			//1.非开发企业发起
			//1.1 未预告 未备案 买方提交政府 无需开发企业确认
			//1.2 其余情况 买方->开发企业确认并提交
			//2.开发企业发起  开发企业->买方确认->开发企业提交
			//流程图请参考 《现房买卖流程图v20201201-1.pdf》
			
			let shareConfig1={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请共有人使用APP应用扫描此二维码`
			}
			let shareConfig2={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.jdStr}使用APP应用扫描此二维码`
			}
			let shareConfig3={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.ydStr}使用APP应用扫描此二维码`
			}
			
			if(this.ywdy.hddy.llywmc.indexOf('商品现房')!=-1){
				//所有权转移
				if(this.ywdy.hddy.hdczqllb=='所有权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1){
					if(this.$bit.isKFQYFn()=='否'&&this.$bit.isJDFn(this.modulesData,this.ywdy.hddy)=='是'){
						//非开发企业发起 作为将登 现在无法区分是否已预告和已网签。。。
						this.btnType = {
							tip: `请所有买方录入完成后，再提交管理部门`,
							btns:[
								{
									str: `分享二维码给共有人`,
									color: '#FF9652',
									fn: async () => {
										await this.bitKycFn(async () => {
											await this.signature(async () => {
												await this.saveFn(async () => {
													await this.ywConfirm(async () => {
														this.$bit.shareCodeFn(shareConfig1, '/validatecode', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
													},{sfyd:'将登',qllb:'所有权',grlb:'受让方'});
												});
											});
										});
									}
								},
								{
									str: `提交管理部门审核`,
									color: '#FF9652',
									fn: async () => {
										await this.bitKycFn(async () => {
											await this.signature(async () => {
												await this.saveFn(async () => {
													await this.ywConfirm(async () => {
														await this.submitFn(true);
													},{sfyd:'将登',qllb:'所有权',grlb:'受让方'});
												});
											});
										});
									}
								}
							]
						}
					}else if(this.$bit.isKFQYFn()=='是'&&this.$bit.isYDFn(this.modulesData,this.ywdy.hddy)=='是'){
						//开发企业发起 作为已登
						if(this.$bit.returnQLRLenFn(this.modulesData,this.ywdy.hddy).ydLen==1){
							this.btnType = {
								tip: `请确认以上信息如实无误!`,
								btns:[
									{
										str: `分享二维码给${this.configName.jdStr}`,
										color: '#FF9652',
										fn: async () => {
											await this.bitKycFn(async () => {
												await this.signature(async () => {
													await this.saveFn(async () => {
														await this.ywConfirm(async () => {
															this.$bit.shareCodeFn(shareConfig2, '/validatecode', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
														},{sfyd:'已登',qllb:'所有权',grlb:'出让方'});
													});
												});
											});
										}
									}
								]
							}
						}else if(this.$bit.returnQLRLenFn(this.modulesData,this.ywdy.hddy).ydLen>1){
							this.btnType = {
								tip: `请所有共有人确认后，再分享给${this.configName.ydStr}`,
								btns:[
									{
										str: `分享二维码给共有人`,
										color: '#FF9652',
										fn: async () => {
											await this.bitKycFn(async () => {
												await this.signature(async () => {
													await this.saveFn(async () => {
														await this.ywConfirm(async () => {
															this.$bit.shareCodeFn(shareConfig1, '/validatecode', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
														},{sfyd:'已登',qllb:'所有权',grlb:'出让方'});
													});
												});
											});
										}
									}
								]
							}
						}
						
					}
				}
				//抵押权转移 已登发起
				if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1){
					if(this.$bit.isYDFn(this.modulesData,this.ywdy.hddy)=='是'){
						//已登发起
						if(this.$bit.returnQLRLenFn(this.modulesData,this.ywdy.hddy).ydLen==1){
							this.btnType = {
								tip: `请确认以上信息如实无误!`,
								btns:[
									{
										str: `分享二维码给${this.configName.jdStr}`,
										color: '#FF9652',
										fn: async () => {
											await this.bitKycFn(async () => {
												await this.signature(async () => {
													await this.saveFn(async () => {
														await this.ywConfirm(async () => {
															this.$bit.shareCodeFn(shareConfig2, '/validatecode', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
														},{sfyd:'已登',qllb:'抵押权',grlb:'抵押人'});
													});
												});
											});
										}
									}
								]
							}
						}else if(this.$bit.returnQLRLenFn(this.modulesData,this.ywdy.hddy).ydLen>1){
							this.btnType = {
								tip: `请所有共有人确认后，再分享给${this.configName.ydStr}`,
								btns:[
									{
										str: `分享二维码给共有人`,
										color: '#FF9652',
										fn: async () => {
											await this.bitKycFn(async () => {
												await this.signature(async () => {
													await this.saveFn(async () => {
														await this.ywConfirm(async () => {
															this.$bit.shareCodeFn(shareConfig1, '/validatecode', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
														},{sfyd:'已登',qllb:'抵押权',grlb:'抵押人'});
													});
												});
											});
										}
									}
								]
							}
						}
					}
				}
				//用益权转移 已登发起
				if(this.ywdy.hddy.hdczqllb=='用益权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1){
					if(this.$bit.isYDFn(this.modulesData,this.ywdy.hddy)=='是'){
						//已登发起
						if(this.$bit.returnQLRLenFn(this.modulesData,this.ywdy.hddy).ydLen==1){
							this.btnType = {
								tip: `请确认以上信息如实无误!`,
								btns:[
									{
										str: `分享二维码给${this.configName.jdStr}`,
										color: '#FF9652',
										fn: async () => {
											await this.bitKycFn(async () => {
												await this.signature(async () => {
													await this.saveFn(async () => {
														await this.ywConfirm(async () => {
															this.$bit.shareCodeFn(shareConfig2, '/validatecode', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`);
														},{sfyd:'已登',qllb:'用益权',grlb:'出租方'});
													});
												});
											});
										}
									}
								]
							}
						}else if(this.$bit.returnQLRLenFn(this.modulesData,this.ywdy.hddy).ydLen>1){
							this.btnType = {
								tip: `请所有共有人确认后，再分享给${this.configName.ydStr}`,
								btns:[
									{
										str: `分享二维码给共有人`,
										color: '#FF9652',
										fn: async () => {
											await this.bitKycFn(async () => {
												await this.signature(async () => {
													await this.saveFn(async () => {
														await this.ywConfirm(async () => {
															this.$bit.shareCodeFn(shareConfig1, '/validatecode', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`);
														},{sfyd:'已登',qllb:'用益权',grlb:'出租方'});
													});
												});
											});
										}
									}
								]
							}
						}
					}
				}
				//限制权。。。
				
			}
			if (callback) {
				callback();
			}
		},
		//保存业务
		async saveFn(callback) {
			console.log(this.groupData);
			for (let i = 0; this.groupData.length > i; i++) {
				console.log(111);
				console.log(this.groupData[i]);
				let formB = 'form' + this.groupData[i].key;
				console.log(222);
				if (this.$refs[formB]) {
					if (this.$refs[formB].validate()) {
					} else {
						await this.$loading.hide();
						this.Step = this.groupData[i].key;
						await this.$bit.scrollToErr();
						await this.$message.warning('有必填项未填！');
						return;
					}
				}
			}

			await document.activeElement.blur();
			//组装数据
			this.modulesData.ywxh = this.ywxh;
			this.modulesData.ywbh = this.ywbh;
			if(this.modulesData.jd_ql.syq.length>0){
				this.modulesData.jd_ql.syq.forEach(val=>{
					val.cjjg = this.modulesData.yd_ql.syq[0].cjjg;
					val.pgjg = this.modulesData.yd_ql.syq[0].pgjg;
					val.htsxrq = this.modulesData.yd_ql.syq[0].htsxrq;
				})
			}
			if (this.ywdy.hddy.hdbgdnr.indexOf('所有权') != -1 && this.ywdy.hddy.llywmc.indexOf('存量房') != -1) {
				this.modulesData.ldgh = this.ldgh;
			}
			if (this.modulesData.yd_gr.length > 0) {
				this.modulesData.yd_gr.forEach(val => {
					if (val.zjhm == this.skfData.zjhm) {
						val.khyh = this.skfData.khyh;
						val.yhzh = this.skfData.yhzh;
					} else {
						delete val.khyh;
						delete val.yhzh;
					}
				});
			}
			this.modulesData.zjr = [];
			this.bzjgData.zjrlb = '资金托管';
			this.modulesData.zjr.push(this.bzjgData);

			//如果快递信息未填 全称 地址 电话
			this.modulesData.kdxx.forEach(val => {
				if (!val.grqch && !val.lxxxdz && !val.yddhhm) {
					val.lxs = '';
					val.lxshi = '';
					val.lxqx = '';
					val.lb = '';
				}
			});

			//保存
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
			//console.log(this.modulesData)
		},
		//确认 sfyd, qllb, grlb
		async ywConfirm(callback, opt) {
			if(opt == void 0){opt = {}}
			await this.$api.ywConfirm({ywbh: this.ywbh,sfty: '同意',...opt}).then(async res => {
					await this.$loading.hide();
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback) {
			let dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '';
			if(this.$bit.isYDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '已登';
			}
			if(this.$bit.isJDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '将登';
			}
			let sfkbj = 1;
			await this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj}).then(async res => {
					if (res.htwh) {
						this.htwh = res.htwh ? res.htwh : null;
					}
					if (res.htyl) {
						this.htyl = res.htyl ? res.htyl : null;
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//获取资料上传列表
		async getZjlbFn(callback) {
			await this.$loading.show();
			this.zjlbData = [];
			this.zjlbLoadSt = '';
			await this.$api.getZjList({ywbh: `${this.ywbh}`}).then(async res => {
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					if (callback) {
						callback();
					} else {
						await this.$loading.hide();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//签名确认
		async signature(callback) {
			//表单验证通过之后，在签名
			for (let i = 0; this.groupData.length > i; i++) {
				let formB = 'form' + this.groupData[i].key;
				if (this.$refs[formB]) {
					if (this.$refs[formB].validate()) {
					} else {
						await this.$loading.hide();
						this.Step = this.groupData[i].key;
						await this.$bit.scrollToErr();
						await this.$message.warning('有必填项未填！');
						return;
					}
				}
			}
			await this.$signature().then(async base64 => {
					await this.$loading.show();
					await this.$http.post('/file/upload',{
								zjxh: 15,
								ywbh: this.ywbh,
								zjmc: '电子签名',
								ywmcxh: -1,
								czzt: this.grInfo.grqch,
								czztdm: this.grInfo.zjhm,
								imgdata: base64.split(',')[1],
								suffix: 'png'
							},{bitload: false}).then(async res => {
							if (callback) {
								callback();
							}
						});
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//业务细类change
		async ywxlChangeFn(e){
			if (!this.isLoad) {
				if(this.ywbh){

					//业务细类选择的是拆迁安置时筛选合同========
					this.chaiQianAnZhi = false;
					for(let i = 0; this.ywdy.ywxl.length > i; i++){
						if((this.ywdy.ywxl[i].ywdyxh == this.modulesData.hd.ywxlxh)&&(this.ywdy.ywxl[i].hdmc == '拆迁安置')){
							//当前业务细类选择的是拆迁安置
							this.chaiQianAnZhi = true;
							break;
						}
					}
					if(this.chaiQianAnZhi){//当业务细类名称为 拆迁安置时 删除(隐藏)合同的分组
						if(!this.groupDataInite){
							this.groupDataInite = JSON.parse(JSON.stringify(this.groupData));//保存删除合同前的原数组
						}
						let groupData1 = [];//筛选合同维护后的分组
						let groupData2 = [];//筛选合同维护后再合同预览后的分组
						if(this.htwh){
							groupData1 = this.groupData.filter(item=>{
									let hasHtwh = false;
									this.htwh.forEach(itemHtwh=>{
										if(itemHtwh.mc.indexOf(item.name)!=-1){//包含
											hasHtwh = true;//该项是属于合同的
										}
									})
									if(hasHtwh){
										//该项是属于合同的，不返回
										return false;
									}else{
										return true;
									}
							});
						}else{
							groupData1 = JSON.parse(JSON.stringify(this.groupData));
						}
						if(this.htyl){
							groupData2 = groupData1.filter(item=>{
									let hashtyl = false;
									this.htyl.forEach(itemHtyl=>{
										if(itemHtyl.mc.indexOf(item.name)!=-1){//包含
											hashtyl = true;//该项是属于合同的
										}
									})
									if(hashtyl){
										//该项是属于合同的，不返回
										return false;
									}else{
										return true;
									}
							});
						}else{
							groupData2 = JSON.parse(JSON.stringify(groupData1));
						}
						this.groupData = JSON.parse(JSON.stringify(groupData2));
					}
					if((!this.chaiQianAnZhi)&&this.groupDataInite){//当业务细类名称不是拆迁安置时且groupDataInite有值说明之前分组有删除，需要还原到删除前的
						this.groupData = JSON.parse(JSON.stringify(this.groupDataInite));//还原到删除前的数组
					}
					//业务细类选择的是拆迁安置时筛选合同========

					//切换业务细类后重新保存并获取证件列表
					this.modulesData.ywbh = this.ywbh;
					await this.$api.saveData(this.modulesData).then(async res1=>{
						this.ywbh = res1;
						//获取合同
						await this.getPageConfigFn(async()=>{
							await this.getZjlbFn(async()=>{
								await this.queryhtpageFn(async () => {
									this.btnTypeFn(async ()=>{
										this.isLoad = false;
										this.$loading.hide();
									});	
								}, e);
							})
						})
						
					}).catch(async err => {
						await this.$loading.hide();
					});
				}else{
					await this.getPageConfigFn(async () => {
						this.btnTypeFn();
					}, e);
				}
				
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
					this.$confirm('请在手机上完成人脸识别!')
				}
			} else {
				if (callback) {
					callback();
				}
			}
		},
		//提交审核
		async submitFn(validate) {
			//validate true 不需要同意验证 validate 默认需要同意验证
			if (!validate) {
				validate = false;
			}
			await this.$loading.show();
			//验证数据 必须要有权利人
			let canSave1 = false;
			this.modulesData.jd_gr.forEach(val => {
				if (this.ywdy.hddy.hdczqllb == '所有权' && val.grlb == '受让方') {
					canSave1 = true;
				} else if (this.ywdy.hddy.hdczqllb == '抵押权' && val.grlb == '抵押权人') {
					canSave1 = true;
				} else if (this.ywdy.hddy.hdczqllb == '用益权' && val.grlb == '承租方') {
					canSave1 = true;
				} else if (this.ywdy.hddy.hdczqllb == '限制权' && val.grlb == '限制方') {
					canSave1 = true;
				}
			});
			let canSave2 = false;
			this.modulesData.yd_gr.forEach(val => {
				if (this.ywdy.hddy.hdczqllb == '所有权' && val.grlb == '出让方') {
					canSave2 = true;
				} else if (this.ywdy.hddy.hdczqllb == '抵押权' && val.grlb == '抵押人') {
					canSave2 = true;
				} else if (this.ywdy.hddy.hdczqllb == '用益权' && val.grlb == '出租方') {
					canSave2 = true;
				} else if (this.ywdy.hddy.hdczqllb == '限制权' && val.grlb == '被限制方') {
					canSave2 = true;
				}
			});
			//提交审核
			if (canSave1 && canSave2) {
				if ((this.confirmData.yd_qlrsfty == '同意' && this.confirmData.jd_qlrsfty == '同意') || validate) {
					await this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res => {
							//根据ywdy.hddy.hdjgx=='串案'来判断是否还有下一手
							if (this.ywdy.hddy.hdjgx && this.ywdy.hddy.hdjgx == '串案') {
								await this.getXSYWBH(async () => {
									if (this.xsywbhData) {
										await this.$loading.hide();
										await this.$confirm(`提交成功！请${this.jdStr}继续完成抵押业务`, [
											{
												text: '知道了',
												onPress: async () => {
													await this.$bit.router.replace('/detail', { ywbh: this.ywbh, ywxh: this.ywxh });
													this.refreshCurrentPageFn();
												}
											}
										]);
									} else {
										await this.$loading.hide();
										await this.$confirm('提交成功!', [
											{
												text: '知道了',
												onPress: async () => {
													await this.$bit.router.replace('/list_lsjl');
												}
											}
										]);
									}
								});
							} else {
								await this.$loading.hide();
								await this.$confirm('提交成功!', [
									{
										text: '知道了',
										onPress: async () => {
											await this.$bit.router.replace('/list_lsjl');
										}
									}
								]);
							}
						})
						.catch(async err => {
							await this.$loading.hide();
						});
				} else {
					await this.$loading.hide();
					await this.$confirm(`权利人未全部确认!`, [{ text: '知道了' }]);
				}
			} else {
				await this.$loading.hide();
				await this.$confirm(`缺少权利人!`, [{ text: '知道了' }]);
			}
		},
		
	}
	
};
</script>

<style lang="scss">
.page-apply-self {
	margin-top: 50px;
	font-size: 14px;
	.classbts {
		position: fixed;
		margin-left: auto;
		margin-right: auto;
		width: 100%;
		bottom: 0px;
	}
	.modules-content {
		margin: 8px auto;
		position: relative;
	}

	.step-tools {
		position: fixed;
		right: 16px;
		bottom: 140px;
		z-index: 4;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		.tool {
			display: flex;
			justify-content: center;
			align-items: center;
			background-image: linear-gradient(to left, #ffc35e, #ffa15b, #fb8633);
			color: #fff;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: 0.8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}

		.tool_none {
			display: flex;
			justify-content: center;
			align-items: center;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: 0.8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}

		.tool:hover {
			background-image: linear-gradient(to left, #fb8633, #fb8633, #fb8633);
		}

		.tool > i {
			color: #fff;
			font-size: 22px;
		}
	}

	.step {
		position: fixed;
		right: 0px;
		top: 60px;
		z-index: 4;
		width: 100%;
		height: 48px;
		// height: 60px;
		background-color: #ffffff;
		border-bottom: 4px solid #f8f6f5;
		overflow-y: hidden;
		overflow-x: auto;
		white-space: nowrap;
		.tool_step {
			cursor: pointer;
			position: relative;
			display: inline-block;
			width: initial;
			height: 48px;
			text-align: center;
			color: #777778;
			padding: 14px 10px 0;
		}

		.tool_step_click {
			position: relative;
			display: inline-block;
			width: initial;
			height: 48px;
			background-color: #fee6d7;
			border-bottom: solid 7px #f6844a;
			color: #f6844a;
			text-align: center;
			padding: 14px 10px 0;
		}
	}
}
</style>
