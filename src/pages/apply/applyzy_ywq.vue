<template>
	<div class="page-apply-self" v-if="!isLoad">
		<!-- 上一步、下一步 -->
		<!-- <div class="step-tools">
			<span class="tool" title="上一步" v-if="Step != 0" @click="stepBack"><v-icon>mdi-arrow-left</v-icon></span>
			<span class="tool_none" title="上一步" v-else></span>
			<span class="tool" title="下一步" v-if="ifNext(Step, groupData)" @click="stepNext"><v-icon>mdi-arrow-right</v-icon></span>
			<span class="tool_none" title="下一步" v-else></span>
		</div> -->

		<div class="step px-3">
			<div v-for="(item, index) in groupData" :key="index" style="display: inline-block!important;">
				<div @click="Step = item.key" :class="item.key == Step ? 'tool_step_click' : 'tool_step'">{{ index + 1 }}.{{ item.name }}</div>
			</div>
		</div>

		<div style="height:100%" @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)" @scroll="listScroll($event)">
			<div class="pa-2" v-show="Step == 0">
				<v-form ref="form0" lazy-validation>
					<!-- 模块  转移 注释将登-->
					<template v-if="pageConfig && pageConfig.sort.length > 0">
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_sort' + index">
							<!-- 活动 -->
							<template v-if="sort.module == 'hd'">
								<span :class="inputGroup('业务', 0)"></span>
								<div class="modules-div">
									<v-card flat>
										<!-- <div class="bit-title"><bit-title :title="sort.showName"></bit-title></div> -->
										<div class="modules-content">
											<div outlined>
												<v-card-text class="pa-2 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input disabled auto-grow label="业务大类名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-select
																label="业务细类名称"
																v-model="modulesData.hd.ywxlxh"
																@change="ywxlChangeFn"
																:items="ywdy.ywxl"
																itemText="hdmc"
																itemValue="ywdyxh"
															></bit-select>
														</v-col>
														<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && ywdy.hddy.hdczqllb.indexOf('所有权') != -1">
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input uppercase auto-grow label="成交价格" v-model="modulesData.jd_ql.syq[0].cjjg" suffix="元"></bit-input>
															</v-col>
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('马鞍山')==-1">
																<bit-input
																	auto-grow
																	label="不动产单元号"
																	@click:append-outer="getHouseDetail1"
																	:appendOuterIcon="'mdi-magnify'"
																	placeholder="请输入28位不动产单元号"
																	v-model="hdjdydm"
																></bit-input>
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

			<!-- 合同维护 -->
			<div class="pa-2" v-show="Step == 8 + index" v-for="(ht, index) in htwh" :key="index">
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
			<div class="pa-2" v-show="Step == 15 + index" v-for="(ht, index) in htyl" :key="index">
				<template v-if="chaiQianAnZhi == false">
					<div class="modules-div" v-if="ht.lj.indexOf('editContract') != -1">
						<htwh :isComponent="true" :urlStr="ht.lj"><span :class="inputGroup((ht.mc + '').split('(')[0], 15 + index)"></span></htwh>
					</div>
					<div class="modules-div" v-else>
						<htyl :isComponent="true" :urlStr="ht.lj"><span :class="inputGroup((ht.mc + '').split('(')[0], 15 + index)"></span></htyl>
					</div>
				</template>
			</div>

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
						<template v-if="window.baseConfig.versionType.indexOf('连云港')==-1">
							<ems :data="modulesData.kdxx" :isJd="'是'"></ems>
							<span :class="inputGroup('EMS', 14)"></span>
						</template>
					</div>
				</v-form>
			</div>

			<div class="pa-2" v-show="Step == 6">
				<v-form ref="form6" lazy-validation>
					<!-- 模块 转移 注释将登-->
					<template v-if="pageConfig && pageConfig.sort.length > 0">
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_sort' + index">
							<!-- 将等人 -->
							<template v-if="sort.module == 'jd_gr'">
								<!-- :title="sort.showName" -->
								<jd-gr :data="modulesData.jd_gr" :canAddQlr="false" :canDelQlr="false" :notitle="true" :config="{ qllb: sort.qllb, ...ywdy.hddy }">
									<span :class="inputGroup(jd_gr_name, 6)"></span>
								</jd-gr>
							</template>
						</div>
					</template>
				</v-form>
			</div>

			<div class="pa-2" v-show="Step == 7">
				<v-form ref="form7" lazy-validation>
					<!-- 模块 转移 注释将登-->
					<template v-if="pageConfig && pageConfig.sort.length > 0">
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_sort' + index">
							<!-- 将登权 -->
							<template v-if="sort.module == 'jd_ql'">
								<jd-ql :data="modulesData.jd_ql" :grData="modulesData.jd_gr" :canAdd="false" :canDel="false" :notitle="true" :config="{ qllb: sort.qllb, ...ywdy.hddy }">
									<span :class="inputGroup(jd_ql_name, 7)"></span>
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
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_sort' + index">
							<!-- 已登房 -->
							<template v-if="sort.module == 'yd_f'">
								<yd-f :data="modulesData.yd_f" :notitle="true" :config="{ qllb: sort.qllb, ...ywdy.hddy }"><span :class="inputGroup(yd_f_name, 2)"></span></yd-f>
							</template>
						</div>
					</template>
				</v-form>
			</div>

			<div class="pa-2" v-show="Step == 1">
				<v-form ref="form1" lazy-validation>
					<!-- 模块 转移 注释将登-->
					<template v-if="pageConfig && pageConfig.sort.length > 0">
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_sort' + index">
							<!-- 已登人 -->
							<template v-if="sort.module == 'yd_gr'">
								<!-- :title="sort.showName" -->
								<yd-gr :data="modulesData.yd_gr" :canAddQlr="false" :canDelQlr="false" :notitle="true" :config="{ qllb: sort.qllb, ...ywdy.hddy }">
									<span :class="inputGroup(yd_gr_name, 1)"></span>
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
						<div v-for="(sort, index) in pageConfig.sort" :key="'index_sort' + index">
							<!-- 已登权 -->
							<template v-if="sort.module == 'yd_ql'">
								<yd-ql :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :notitle="true" :config="{ qllb: sort.qllb, ...ywdy.hddy }">
									<span :class="inputGroup(yd_ql_name, 3)"></span>
								</yd-ql>
							</template>
						</div>
					</template>
				</v-form>
			</div>
		</div>

		<!-- 按钮 -->
		<div class="classbts">
			<template>
				<div class="btn-div">
					<v-row justify="center">
						<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
							<bit-tip :tip="btnType.tip" center nowrap></bit-tip>
							<div class="mt-2" style="display: flex;justify-content: center;align-items: center;width: 100%;min-width: 90px;">
								<v-btn v-for="(btn, index) in btnType.btns" :key="index" class="px-5 mx-2" x-large min-width="100" dark :color="btn.color ? btn.color : '#FF9652'" @click="btn.fn">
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
import {nameExit} from './name';
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import ydGr from '@/components/modules/yd-gr.vue';
import jdGr from '@/components/modules/jd-gr.vue';
import ydF from '@/components/modules/yd-f.vue';
import jdF from '@/components/modules/jd-f.vue';
import ydQl from '@/components/modules/yd-ql.vue';
import jdQl from '@/components/modules/jd-ql.vue';
import gh from '@/components/modules/gh.vue';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import ems from '@/components/modules/ems.vue';

export default {
	components: {
		jdGr,
		jdQl,
		ydGr,
		ydF,
		ydQl,
		upLoad,
		htwh,
		htyl,
		ems
	},
	data() {
		return {
			nameExit,
			window:window,
			chaiQianAnZhi:false,
			versionType:window.baseConfig.versionType,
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
			yd_gr_name: '',
			hd_name: '',
			yd_f_name: '',
			yd_ql_name: '',
			jd_gr_name: '',
			jd_ql_name: '',
			Step: 0,
			formRules,
			hdjdydm: '',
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
			ghinfo: '水、电、气、有线电视联动过户',
			ydht: '收款信息',
			jdht: '付款信息',
			express: 'EMS快递',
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
			isGetDataFromZJ:false,
			isGetDataFromBDC:false
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let apply = await this.$bit.session.getItem('apply');
		if (apply != 'NoRefresh' || grInfo.zjhm != this.grInfo.zjhm || this.ywxh + '' != this.$route.query.ywxh + '') {
			this.grInfo = grInfo;
			await this.init();
		} else {
			if (this.ywbh != '' && this.zjlbData.length == 0) {
				this.getZjlbFn();
			}
		}
	},
	created() {},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht') != -1 || to.path.indexOf('/pdf-view') != -1) {
			await this.$bit.session.setItem('apply', 'NoRefresh');
		} else {
			await this.$bit.session.removeItem('apply');
			let formA = 'form' + this.Step;
			if (this.$refs[formA]) {
				this.$refs[formA].resetValidation();
			}
		}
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
			// console.log("inputGroup===");
			// console.log(name);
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
			this.hdjdydm = '';
			this.pageConfig = null;
			this.ywbh = '';
			this.ywxh = '';
			this.hxh = '';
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
			if (this.$route.query.ywxh) {
				this.isLoad = true;
				this.hdjdydm = this.$route.query.hdjdydm ? this.$route.query.hdjdydm : '';
				this.ywxh = this.$route.query.ywxh;
				this.hxh = this.$route.query.hxh ? this.$route.query.hxh : '';
				await this.getBzjgList(async () => {
					await this.getYwdyFn(async () => {
						await this.getPageConfigFn(async () => {
							await this.getHouseDetail();
						});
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
				if (val.dwqch == e) {
					this.bzjgListChild = val.list;
				}
			});
		},
		//保证企业listchange
		async bzjgListChangeFn(e) {
			this.bzjgListChild.forEach(val => {
				if (val.khyh == e) {
					this.bzjgData.xh = val.dwxh;
					this.bzjgData.qc = val.dwqch;
					this.bzjgData.zjlb = val.zjlb;
					this.bzjgData.zjhm = val.zjhm;
					this.bzjgData.khyh = val.khyh;
					this.bzjgData.yhzh = val.yhzh;
					this.bzjgData.zjrlb = val.zhlb;
				}
			});
			this.$forceUpdate();
			console.log(77555, this.bzjgData);
		},
		//skf change
		async skfChangeFn(e) {
			this.skfOpts.forEach(val => {
				if (val.zjhm == e) {
					this.skfData.grqch = val.grqch;
				}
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
					console.log('pageConfig');
					console.log(this.pageConfig);
					for (let i = 0; this.pageConfig.sort.length > i; i++) {
						if (this.pageConfig.sort[i].module == 'yd_gr') {
							this.yd_gr_name = this.pageConfig.sort[i].showName;
						}
						if (this.pageConfig.sort[i].module == 'hd') {
							this.hd_name = this.pageConfig.sort[i].showName;
						}
						if (this.pageConfig.sort[i].module == 'yd_f') {
							this.yd_f_name = this.pageConfig.sort[i].showName;
						}
						if (this.pageConfig.sort[i].module == 'yd_ql') {
							this.yd_ql_name = this.pageConfig.sort[i].showName;
						}
						if (this.pageConfig.sort[i].module == 'jd_gr') {
							this.jd_gr_name = this.pageConfig.sort[i].showName;
						}
						if (this.pageConfig.sort[i].module == 'jd_ql') {
							this.jd_ql_name = this.pageConfig.sort[i].showName;
						}
					}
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
							text: '知道了'
						}
					]);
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
					//判断当前业务是否适用本页面
					if (this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1) {
						console.log('当前业务:转移 self');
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
		//获取房屋信息 住建返回的数据
		async getHouseDetail(callback) {
			let data = {
				...this.$route.query,
				...{
					ywxh: this.ywxh,
					hdjdydm: this.hdjdydm,
					hxh: this.hxh
				},
				...{dqdwlb:this.grinfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}
			};
			await this.$http.post('/businesswqba/getwqba', data, { bitload: false }).then(async res => {
					this.modulesData = await this.$bit.modulesDataFn(res);
					this.modulesData.ywxh = this.ywxh;
					this.modulesData.ywbh = this.ywbh;
					this.modulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
					//初始化EMS 默认值为空
					let yd_kdxx_exist = false;
					let jd_kdxx_exist = false;
					this.modulesData.kdxx.forEach(val => {
						if (val.kdxx.lb == '将登快递信息') {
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
							lb: '将登快递信息'
						});
					}
					await this.getLxxxFn(async () => {
						//添加代理人
						await this.addAgentFn('yd');
						this.isGetDataFromZJ = true;
						if(this.modulesData.yd_gr.length>0){
							if(this.versionType.indexOf('马鞍山')!=-1){
								this.isGetDataFromBDC = true;
								//获取房屋信息之后先保存一次即先生成业务编号
								await this.$api.saveData(this.modulesData).then(async res1=>{
									this.ywbh = res1;
									//获取合同
									await this.queryhtpageFn(async()=>{
										await this.getZjlbFn(async()=>{
											await this.btnTypeFn(async () => {
												//重新生成tab
												this.groupData = [];
												this.isLoad = true;
												setTimeout(async ()=>{
													this.isLoad = false;
													await this.$loading.hide();
												},0)
											});
										})
									})
								}).catch(async err => {
									await this.$loading.hide();
								});
							}else if (this.hdjdydm && this.hdjdydm.length == 28) {
								this.getHouseDetail1();
							}else{
								this.isLoad = false;
								await this.$loading.hide();
							}
						}else{
							this.isLoad = false;
							await this.$loading.hide();
							await this.$confirm('未返回已登信息!',[{text:'知道了',onPress:async()=>{
								this.$bit.router.back();
							}}])
						}
						
					})
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//获取房屋信息 不动产返回的数据
		async getHouseDetail1(callback) {
			if (!this.hdjdydm || this.hdjdydm.length != 28) {
				await this.$message.warning('请输入28位不动产单元号!');
				return false;
			}
			this.modulesData.yd_f.zhlist[0].hlist[0].hdjdydm = this.hdjdydm;
			await this.$loading.show();
			console.log('查询单元码:', this.modulesData.yd_f.zhlist[0].hlist[0].hdjdydm);
			let data = {
				...this.$route.query,
				...{
					grqch: this.modulesData.yd_gr[0].grqch,
					zjhm: this.modulesData.yd_gr[0].zjhm
				},
				...{
					hdjdydm: this.modulesData.yd_f.zhlist[0].hlist[0].hdjdydm,
					hxh: this.hxh
				},
				...{dqdwlb:this.grinfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}
			};
			await this.$api.getHouseDetail(data).then(async res => {
					let newModulesData = await this.$bit.modulesDataFn(res);
					this.modulesData.yd_f = newModulesData.yd_f;
					this.modulesData.yd_ql = newModulesData.yd_ql;
					this.isGetDataFromBDC = true;
					//获取房屋信息之后先保存一次即先生成业务编号
					await this.$api.saveData(this.modulesData).then(async res1=>{
						this.ywbh = res1;
						//获取合同
						await this.queryhtpageFn(async()=>{
							await this.getZjlbFn(async()=>{
								await this.btnTypeFn(async () => {
									//重新生成tab
									this.groupData = [];
									this.isLoad = true;
									setTimeout(async ()=>{
										this.isLoad = false;
										await this.$loading.hide();
									},0)
								});
							})
						})
					}).catch(async err => {
						await this.$loading.hide();
					});
					
				}).catch(async err => {
					await this.$loading.hide();
				});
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
		},
		//如果是单位添加代理人 非限制权发起业务  该房屋为登录人所有或登录人代表的单位所有
		//因此直接添加代理人
		async addAgentFn(type) {
			console.log('调用添加代理人方法')
			if (this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
				//判断登录人是否已经是代理人了
				let isYdDlr = false;
				let isJdDlr = false;

				this.modulesData.yd_gr.forEach(val => {
					if (val.grlb.indexOf('代理') != -1 && val.grqch == this.grInfo.grqch && val.zjhm == this.grInfo.zjhm) {
						isYdDlr = true;
					}
				});
				this.modulesData.jd_gr.forEach(val => {
					if (val.grlb.indexOf('代理') != -1 && val.grqch == this.grInfo.grqch && val.zjhm == this.grInfo.zjhm) {
						isJdDlr = true;
					}
				});

				let grlbStr = '',
					qllbStr = '';
				if (this.ywdy.hddy.hdczqllb.indexOf('所有权') != -1) {
					grlbStr = '出让方';
					qllbStr = '所有权';
				} else if (this.ywdy.hddy.hdczqllb == '抵押权') {
					grlbStr = '抵押人';
					qllbStr = '抵押权';
				} else if (this.ywdy.hddy.hdczqllb == '用益权') {
					grlbStr = '出租方';
					qllbStr = '用益权';
				} else if (this.ywdy.hddy.hdczqllb == '限制权') {
					grlbStr = '被限制方';
					qllbStr = '限制权';
				}
				if (type == 'jd' && !isJdDlr) {
					console.log('添加将登代理人');
					this.modulesData.jd_gr.unshift({
						grlb: '限制方受托代理',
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
						fzjg: this.grInfo.fzjg
					});
				} else if (type == 'yd' && !isYdDlr) {
					console.log('添加已登代理人');
					this.modulesData.yd_gr.unshift({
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
						fzjg: this.grInfo.fzjg
					});
				}
			}
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback) {
			//已网签 不需要获取同意
			if (this.ywbh) {
				this.btnTypeFn(async () => {
					if (callback) {
						callback();
					}
				});
			} else {
				await this.$confirm('缺少业务编号', [
					{
						text: '知道了'
					}
				]);
			}
		},
		//按钮判断
		async btnTypeFn(callback) {
			if(this.isGetDataFromZJ&&!this.isGetDataFromBDC){
				// this.btnType = {
				// 	tip: `确认以上信息如实有效`,
				// 	btns: [
				// 		{
				// 			str: `查询`,
				// 			color: 'primary',
				// 			fn: async () => {
				// 				console.log('查询不动产')
				// 			}
				// 		}
				// 	]
				// };
			}else if(this.isGetDataFromZJ&&this.isGetDataFromBDC){
				this.btnType = {
					tip: `确认以上信息如实有效`,
					btns: [
						{
							str: `提交管理部门受理`,
							color: 'primary',
							fn: async () => {
								console.log('提交管理部门');
								await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
									await this.signature(async () => {
										await this.saveFn(async () => {
											await this.submitFn();
										});
									});
								})	
							}
						}
					]
				};
			}
			
			console.log('按钮,', JSON.stringify(this.btnType));
			if (callback) {
				callback();
			}
		},
		//根据hddy操作类别返回当前的个人类别
		returnGRLBFn() {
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
		//确认
		async ywConfirm(callback, opt) {
			await this.$api
				.ywConfirm({
					ywbh: this.ywbh,
					sfty: '同意',
					...opt
				})
				.then(async res => {
					await this.$loading.hide();
					if (callback) {
						callback();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback) {
			let dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '将登';
			let sfkbj = 0;
			await this.$api
				.queryhtpage({
					ywbh: `${this.ywbh}`,
					dqwqlb,
					ydjd,
					sfkbj
				})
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
		//合同
		async goContractFn(ht) {
			if (ht.lj.indexOf('editContract') != -1) {
				await this.$bit.router.push(`${ht.lj}`);
			} else {
				await this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + ht.lj) });
			}
		},
		//获取资料上传列表
		async getZjlbFn(callback) {
			await this.$loading.show();
			this.zjlbData = [];
			this.zjlbLoadSt = '';
			await this.$api
				.getZjList({
					ywbh: `${this.ywbh}`
				})
				.then(async res => {
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					if (callback) {
						callback();
					} else {
						await this.$loading.hide();
					}
				})
				.catch(async err => {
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
			await this.$signature()
				.then(async base64 => {
					await this.$loading.show();
					await this.$http
						.post(
							'/file/upload',
							{
								zjxh: 15,
								ywbh: this.ywbh,
								zjmc: '电子签名',
								ywmcxh: -1,
								czzt: this.grInfo.grqch,
								czztdm: this.grInfo.zjhm,
								imgdata: base64.split(',')[1],
								suffix: 'png'
							},
							{
								bitload: false
							}
						)
						.then(async res => {
							if (callback) {
								callback();
							}
						});
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//提交审核
		async submitFn() {
			//验证数据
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
				if(this.modulesData.jd_ql.syq.length>0&&this.ywdy.hddy.hdczqllb=='所有权'){
					this.modulesData.jd_ql.syq.forEach(val=>{
						val.htsxrq = val.htsxrq?val.htsxrq:this.$bit.returnTodayFn().dateStr;
					})
				}
				await this.saveFn(async()=>{
					await this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res => {
							await this.$loading.hide();
							await this.$confirm('提交成功!', [
								{
									text: '知道了',
									onPress: async () => {
										await this.$bit.router.replace('/list_lsjl');
									}
								}
							]);
						})
						.catch(async err => {
							await this.$loading.hide();
						});
				})
				
			} else {
				await this.$loading.hide();
				await this.$confirm(`缺少权利人!`, [{ text: '知道了' }]);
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
		//业务细类change
		async ywxlChangeFn(e) {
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
						await this.getZjlbFn(async()=>{
							await this.getPageConfigFn(async () => {
								this.btnTypeFn(async ()=>{
									this.isLoad = false;
									this.$loading.hide();
								});	
							}, e);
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
		}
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
	.modules-div {
		padding-bottom: 50px;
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
