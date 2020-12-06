<template>
	<div class="page-apply-yuShou">
		<!-- 上一步、下一步 -->
		<div class="step-tools">
			<span class="tool" title="上一步" v-if="Step != 0" @click="stepBack"><v-icon>mdi-arrow-left</v-icon></span>
			<span class="tool_none" title="上一步" v-else></span>
			<span class="tool" title="下一步" v-if="(Step != 3)&&(this.ywbh == '') || (Step != 3)&&(!htwh&&(this.ywbh != '')) || (Step != 4)&&(htwh&&(this.ywbh != ''))" @click="stepNext"><v-icon>mdi-arrow-right</v-icon></span>
			<span class="tool_none" title="上一步" v-else></span>
		</div>
		<div class="step">
			<div>
				<v-tabs v-model="Step" center-active left>
					<v-tabs-slider color="#F6844A"></v-tabs-slider>
					<v-tab :value="0">1.活动</v-tab>
					<v-tab :value="1">2.开发企业</v-tab>
					<v-tab :value="2">3.不动产</v-tab>
					<v-tab :value="3">4.物权</v-tab>
					<v-tab :value="4" v-if="htwh&&(this.ywbh != '')">5.合同</v-tab>
					<!-- <v-tab :value="htwh&&(this.ywbh != '')? 5:4" v-if="zjlbLoadSt == 'success' && zjlbData.length > 0">{{htwh&&(this.ywbh != '')?6:5}}.资料</v-tab> -->
				</v-tabs>
			</div>
		</div>

		<div v-if="ifShow">
			<div class="pa-2" v-if="Step == 0">
				<v-form ref="form" lazy-validation>
					<!-- 活动 -->
					<template v-if="ywdy">
						<div class="modules-div">
							<v-card flat>
							<!-- <div class="bit-title"><bit-title title="活动"></bit-title></div> -->
							<div class="modules-content">
								<div outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务大类名称" v-model="ywdy.ywdy.hdmc"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select
													label="业务细类名称"
													v-model="modulesData.hd.ywxlxh"
													:items="ywdy.ywxl"
													itemText="hdmc"
													itemValue="ywdyxh"
												></bit-select>
											</v-col>
										</v-row>
									</v-card-text>
								</div>
							</div>
							</v-card>
						</div>
					</template>
				</v-form>
			</div>


			<div class="pa-2" v-if="Step == 1">
				<v-form ref="form" lazy-validation>
					<!-- 将登人 -->
					<template v-if="jdrData.length > 0">
						<div class="modules-div">
							<v-card flat>
							<div class="modules-content" v-for="(gr, index) in jdrData" :key="'index2_' + index">
								<div outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" itemValue="dicKey" disabled itemText="dicValue"></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="全称" disabled v-model="gr.grqch"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件名称" disabled v-model="gr.zjlb"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件号码" disabled v-model="gr.zjhm"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系电话" v-model="gr.lxdh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="微信号" v-model="gr.wxno"></bit-input></v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系地址" v-model="gr.lxdz"></bit-input></v-col> -->
										</v-row>
									</v-card-text>
								</div>
							</div>
							</v-card>
						</div>
					</template>
				</v-form>
			</div>


			<div class="pa-2" v-if="Step == 2">
				<v-form ref="form" lazy-validation>
					<!-- 将登房 -->
					<template v-if="zhlist && zhlist.length > 0">
						<div class="modules-div">
							<!-- <div class="bit-title">
								<bit-title title="幢">
								</bit-title>
							</div> -->
							<v-card flat>
							<!-- <div class="bit-title"><bit-title title="不动产"></bit-title></div> -->
							<div class="modules-content">
								<v-row class="pa-0 ma-0">
									<v-expansion-panels popout>
										<v-expansion-panel v-for="(item,i) in zhlist" :key="i" style="max-width: calc(100% - 5px);">
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" dense disabled v-model="item.lh"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总层数" dense disabled v-model="item.zcs"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" dense disabled v-model="item.xq"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" dense disabled v-model="item.zl"></bit-input></v-col>
												</v-row>
											</v-card-text>
										<v-expansion-panel-header>
											<v-row>
												<v-col class="pa-1 px-2" cols="6">
													{{"楼盘表"}}
												</v-col>
											</v-row>
											<template>
												
											</template>
										</v-expansion-panel-header>
										<v-expansion-panel-content class="panel-content" style="margin-left: -20px;margin-right: -20px;">
											
											<v-container fluid>
											<v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
												<v-col class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
														楼层
												</v-col>
													<v-col>
														<v-icon v-if="item.hlist.length > 1" @click="reduce(i)" color="#77b5e9">mdi-chevron-double-left</v-icon>
														<v-icon @click="moveLeft(i)" color="#77b5e9">mdi-chevron-left</v-icon>
													</v-col>
													<v-col class="pa-3" cols="4">
														{{item.hlist[danyuanIndex[i]].dy}}
														单元
													</v-col>
													<v-col>
														<v-icon @click="moveRight(i)" color="#77b5e9">mdi-chevron-right</v-icon>
														<v-icon v-if="item.hlist.length > 1" @click="add(i)" color="#77b5e9">mdi-chevron-double-right</v-icon>
													</v-col>
											</v-row>
											</v-container>
											
											<v-carousel style="height:auto!important;min-height:80px;max-height:100%;" v-model="carouselModel" hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false">
											<v-carousel-item v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1">
												<v-container v-fixed-scroll="test" no-gutters style="height:100%;overflow-y: hidden;max-width:100%;">
																	
												<v-row id="waibu_row" class="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
													<v-col cols="3" style="border: solid 1px #d1d4d6;">
													<v-col style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1">{{items1.qsc}}层</v-col>
													</v-col>
													<v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" cols="9" style="">
													<v-col id="bbb" v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1" style="border: solid 1px #fff;">
														<div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
															<v-card class="classCardWu2" v-if="!items2.choose" justify="center"  align="center">
															</v-card>
															<v-card color="#66CDAA" class="classCard" v-if="items2.choose && (items2.syq == 'true')" justify="center"  align="center">
																<span class="spanZi">{{items2.fh}}</span>
															</v-card>
															<v-card class="classCardWu" style="position: relative;" v-if="items2.choose && (items2.syq != 'true')" justify="center"  align="center">
																<span class="spanZi">{{items2.fh}}</span>
																<!-- <span class="spanZi" style="position: absolute;top: 3%;font-size: 14px;line-height: 14px;">{{items2.fh}}</span> -->
															</v-card>
														</div>
													</v-col>
													</v-col>
												</v-row>
												</v-container>
											</v-carousel-item>
											</v-carousel>
										</v-expansion-panel-content>
										</v-expansion-panel>
									</v-expansion-panels>
								</v-row>
							</div>
							</v-card>
						</div>
					</template>	
				</v-form>
			</div>

			<div class="pa-2" v-if="Step == 3">
				<v-form ref="form" lazy-validation>
					<!-- 将登权利 -->
					<template>
						<div class="modules-div">
							<v-card flat>
							<!-- <div class="bit-title"><bit-title title="物权"></bit-title></div> -->
							<div class="modules-content" v-for="(jdr, index) in jdrData" :key="'index3_' + index">
								<!-- 该个人是受让方才添加权利 -->
								<div outlined v-if="jdr.grlb == '受让方'">
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="全称" disabled v-model="jdr.grqch"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件号码" disabled v-model="jdr.zjhm"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="共有情况" :items="jdr.gyqkArr" v-model="jdr.gyqk"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="权利性质" :items="qlxzData" v-model="jdr.qlxz" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="权利类型" :items="qllxData" v-model="jdr.qllx" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="土地使用起始日期" v-model="jdr.qlqsrq" :max="jdr.qljsrq" :rules="formRules.NOEmpty" :required="true"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="土地使用结束日期" :min="jdr.qlqsrq" :rules="formRules.NOEmpty" :required="true" v-model="jdr.qljsrq" ></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次申请现售面积(㎡)" disabled v-model="bcysmj"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次现售套数" disabled v-model="bcysts"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</div>
							</div>
							</v-card>
						</div>
					</template>	

					<template v-if="this.ywbh == '' || zjlbLoadSt != 'success'">
						<div class="modules-div">
							<div class="btn-div">
								<v-row justify="center">
									<v-col cols="12" sm="8" md="4" lg="2">
										<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
										<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
										<v-btn class="px-3" x-large block dark color="#FF9652" @click="goNextFn">下一步</v-btn>
										</div>
									</v-col>
								</v-row>
							</div>
						</div>
					</template>
					<!-- 合同预览 -->
					<template v-if="this.ywbh != '' && htyl && htyl.length > 0">
						<div class="modules-div">
							<div class="bit-title"><bit-title title="预售方案"></bit-title></div>
							<div class="modules-content pa-2">
								<v-btn class="px-0 pr-3" v-for="(ht, index) in htyl" :key="index" depressed text color="primary" @click="goContractFn(ht)">
									<span style="line-height: 20px;font-size: 16px;">{{ ht.mc }}</span>
								</v-btn>
							</div>
						</div>
					</template>

					<template v-if="this.ywbh != ''">
						<!-- 上传资料 拉取-->
						<div class="modules-div" v-if="zjlbLoadSt == 'success'">
							<template v-if="zjlbData && zjlbData.length>0">
								<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
							</template>
						</div>

						<!-- 按钮 -->
						<div class="modules-div" v-if="(zjlbLoadSt == 'success')&&!htwh">
							<div class="btn-div">
								<v-row justify="center">
									<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
										<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
										<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
											<v-btn class="px-3" x-large dark color="#FF9652" @click="submitFn">提交管理部门</v-btn>
											<v-btn class="px-3" x-large dark color="#FF9652" @click="saveFn">保存</v-btn>
										</div>
									</v-col>
								</v-row>
							</div>
						</div>
					</template>

				</v-form>
			</div>

			<div class="pa-2" v-if="(Step == 4)&&htwh&&(this.ywbh != '')">
				<v-form ref="form" lazy-validation>
					<!-- 从填写合同后返回 -->
					<template v-if="this.ywbh != ''">
						<!-- 维护合同 -->
						<div class="modules-div" v-if="htwh">
							<div class="bit-title">
								<bit-title title="填写合同"></bit-title>
								<div class="modules-content">
									<v-btn class="px-0 pr-3" v-for="(ht,index) in htwh" :key="index"  depressed text dark color="#FF9652" @click="goContractFn(ht)"><span style="line-height: 20px;">{{ht.mc}}</span></v-btn>
								</div>
							</div>
						</div>


						<!-- 按钮 -->
						<div class="modules-div" v-if="(zjlbLoadSt == 'success')&&!htwh">
							<div class="btn-div">
								<v-row justify="center">
									<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
										<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
										<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
											<v-btn class="px-3" x-large dark color="#FF9652" @click="submitFn">提交管理部门</v-btn>
											<v-btn class="px-3" x-large dark color="#FF9652" @click="saveFn">保存</v-btn>
										</div>
									</v-col>
								</v-row>
							</div>
						</div>
					</template>
				</v-form>
			</div>

		</div>


		<!-- 未获取到或匹配到数据 start -->
		<template v-else>
			<bit-empty tip="未获取到数据">
				<template v-slot:btn>
					<v-btn depressed small @click="init1" dark color="#FF9652">
						<v-icon size="18">mdi-refresh</v-icon>
						<span style="line-height: 20px;">刷新</span>
					</v-btn>
				</template>
			</bit-empty>
		</template>
		<!-- 未获取到或匹配到数据 end -->
	</div>
</template>
<script>
import Vue from 'vue'
import { formRules } from '@/common/validate-rules.js';
import {nameExit} from './name';
import upLoad from '@/components/uploads/zjdata';
export default {
	components: { upLoad },
	data() {
		return {
			htyl:null,
			zh1Ix:null,
			bcysmj:0,
			bcysts:0,
			valid_piliang: true,
			Step:0,
			grlbOpts:[],
			ifShow:false,
			selectYwxl:null,
			qllxData: [],
			qlxzData: [],
			zhlist: JSON.parse(this.$bit.storage.getItem('_choosedArr')),
			qllxValue:"",
			qlxzValue:"",
			jdqlData:[],
			jdrData:[],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			showData:null,
			ywdy: null,
			ywxh: '',
			ywbh: '',
			zjlbLoadSt: '',
			zjlbData: [],
			gyqkOpts:[{text:'单独所有',value:'单独所有'}],
			ldgh:{
				shh:'',
				dhh:'',
				qhh:'',
				yxdshh:''
			},
			htwh:null,
			isgetList:true,
			
			//楼盘表
			carouselModel: 0,
			danyuanIndex:[],
			danYuanHao:0,
			listLpbData:[
				{
				c:[
					{
						"qsc": 0,
						"h":[
						],
					},
				],
				dy: "0"
				}
			],
			allChoose:[],
			hasChoose:true, 
			queryData:{},
			choosedArr:[
				{
					hlist:[]
				}
			],
			choosedArrIndex:0,
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let apply = await this.$bit.session.getItem('apply');
		if ((apply != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.grInfo = grInfo;
			await this.init1();
		}else if(this.ywbh){
			this.queryhtpageFn();
			this.getZjlbFn();
		}
		

	},
	async beforeRouteLeave(to, from, next) {
		
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('apply','NoRefresh');
		}else{
			this.bcysmj = 0;
			this.bcysts = 0;
			await this.$bit.session.removeItem('apply');
			if(this.$refs.form){
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		roundFun(value, n){
			return Math.round(value*Math.pow(10,n))/Math.pow(10,n)
		},
		test() {
		  // console.log(`scroll bar update`);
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
		async init1() {
			this.Step = 0;
			this.ywxh = this.$route.query.ywxh;
			this.zjlbLoadSt= '';
			this.htwh = null;
			this.ywbh = '';
			this.jdrData = [];
			this.zjlbData = [];
			this.jdqlData = [];

			if(JSON.parse(window.localStorage.getItem('tempSelectList'))){
				this.qllxData = JSON.parse(window.localStorage.getItem('tempSelectList')).qllx;
				this.qlxzData = JSON.parse(window.localStorage.getItem('tempSelectList')).qlxz;
			}

			this.zhlist = JSON.parse(this.$bit.storage.getItem('_choosedArr'));
			// console.log(this.zhlist)
			var a;
			for(let i = 0; this.zhlist.length > i; i++){
				
				a = this.$bit.housesGroupFn(this.zhlist[i].hlist).dy;
				this.zhlist[i].hlist = a
				for(let l = 0; this.zhlist[i].hlist.length > l; l++){
					for(let j = 0; this.zhlist[i].hlist[l].c.length > j; j++){
						for(let k = 0; this.zhlist[i].hlist[l].c[j].h.length > k; k++){
							Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"chooseFang",false);
							this.bcysts++;
							this.bcysmj += this.zhlist[i].hlist[l].c[j].h[k].jzmj;
						}
					}
					this.danyuanIndex[i]=0
					this.allChoose[i]=false
				}
			}
			this.bcysmj = this.roundFun(this.bcysmj,2)
			
			
			
			// console.log("this.zhlist",this.zhlist)
			//必须得登录
			if(!this.$bit.storage.getItem('isToken')){
				this.$confirm('你还没有登陆,请先登录!',[{text:'知道了'}])
				return false;
			}

			// //获取将登人
			// await this.$http.post("/v2/business/ysxk/cxkfs", {kfdwmc: this.$route.query.kfdwmc}).then(res => {
			// 	console.log("=====");
			// 	console.log(res);
			// 	if(res.jd_gr && res.jd_gr.length > 0){
			// 		this.jdrData = res.jd_gr;
			// 	}
			// }).catch(err=>{
			// 	console.log(err);
			// });

			//获取将登人从getSession
			if(this.jdrData.length == 0){
				await this.$http.get("/v1/user/getSession").then(res => {
					console.log("res");
					console.log(res);
					let aaa = {};
					if(res.dwinfo){
						aaa.grlb = "受让方";
						aaa.grqch = res.dwinfo.dwqch;
						aaa.zjhm = res.dwinfo.zjhm;
						aaa.zjlb = res.dwinfo.zjlb;
						aaa.lxdh = res.dwinfo.lxdh;
						aaa.wxno = res.userinfo.wxno;
					}else{
						aaa.grlb = "受让方";
						aaa.grqch = res.userinfo.grqch;
						aaa.zjhm = res.userinfo.zjhm;
						aaa.zjlb = res.userinfo.zjlb;
						aaa.lxdh = res.userinfo.lxdh;
						aaa.wxno = res.userinfo.wxno;
					}
					this.jdrData.push(aaa);
				}).catch(err=>{
					console.log(err);
				});
			}
			//根据将登人来添加物权(物权放到将登人里面)
			// this.jdqlData = [];
			for(let i = 0; this.jdrData.length > i; i++){
				this.jdrData[i].gyqkArr = ["单独所有"];
				this.jdrData[i].gyqk = "单独所有";
				this.jdrData[i].qlqsrq = null;
				this.jdrData[i].qljsrq = null;
				this.jdrData[i].qllx = '';
				this.jdrData[i].qlxz = '';
			}
			await this.init();
		},
		//初始化
		async init() {
			this.ywxh = this.$route.query.ywxh;
			this.htwh = null;
			this.ywbh = '';
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
					this.ywdy = res;
					this.ywdy.ywdy.hdmc=nameExit(this.ywdy.ywdy.hdmc)
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.ywdy);
						this.ifShow = true;
						await this.$loading.hide();
					}
					this.selectYwxl = this.ywdy.ywdy.ywdyxh;
				}).catch(async err => {
					await this.$loading.hide();
				});

			//获取角色数据
			let data = {};
			data.qllb = '所有权';
			await this.$api.getGrlbDic(data).then(res=>{
				this.grlbOpts = res;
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
				let data = {};
				data.ywbh = this.ywbh;
				data.ywxh = this.ywxh;
					//活动
				data.hd = {};
				data.hd.ywxlxh = this.selectYwxl;  //业务序号细类
				data.businessinfo = {};

					//将登人
				data.jd_gr = [];
				for(let i = 0;this.jdrData.length > i; i++){
					let aaa = {};
					// data.jd_gr.qllb = this.ywdy.hddy.hdczqllb;//"所有权"
					aaa.qllb = "所有权";//"所有权"
					aaa.grlb = this.jdrData[i].grlb;//单位类别
					aaa.grqch = this.jdrData[i].grqch;//单位全称
					aaa.zjlb = this.jdrData[i].zjlb;//证件类别
					aaa.zjhm = this.jdrData[i].zjhm;//证件号码
					aaa.lxdh = this.jdrData[i].lxdh;//联系电话
					aaa.wxno = this.jdrData[i].wxno;
					// if(this.grInfo.dwinfo){
					// 	aaa.grlb = "受让方";//单位类别
					// 	// aaa.grlb = this.grInfo.dwinfo.dwlb;//单位类别
					// 	aaa.grqch = this.grInfo.dwinfo.dwqch;//单位全称
					// 	aaa.zjlb = this.grInfo.dwinfo.zjlb;//证件类别
					// 	aaa.zjhm = this.grInfo.dwinfo.zjhm;//证件号码
					// 	aaa.lxdh = this.grInfo.dwinfo.lxdh;//联系电话
					// }else{
					// 	aaa.grlb = "受让方";
					// 	// aaa.grlb = "个人";//个人
					// 	aaa.grqch = this.grInfo.grqch;//单位全称
					// 	aaa.zjlb = this.grInfo.zjlb;//证件类别
					// 	aaa.zjhm = this.grInfo.zjhm;//证件号码
					// 	aaa.lxdh = this.grInfo.lxdh;//联系电话
					// }
					data.jd_gr.push(aaa);
				}

					//将登权利（从将登人里面取得）
				data.jd_ql = {};
				data.jd_ql.syq = [];
				for(let i = 0; this.jdrData.length > i; i++){
					if(this.jdrData[i].grlb == "受让方"){//该个人是受让方才添加权利
						let syq = {};
						syq.grqch = this.jdrData[i].grqch;
						syq.zjhm = this.jdrData[i].zjhm;
						syq.qllx = this.jdrData[i].qllx;
						syq.qlxz = this.jdrData[i].qlxz;
						syq.qllb = "所有权";
						syq.qljsrq = this.jdrData[i].qljsrq;
						syq.qlqsrq = this.jdrData[i].qlqsrq;
						syq.gyqk = "单独所有";
						syq.bcysmj = this.bcysmj;
						syq.bcysts = this.bcysts;
						// syq.wqqk = this.jdrData[i].wqqk;

						data.jd_ql.syq.push(syq);
					}
				}


					//将登房
				data.jd_f = {};
				let zlist = this.zhlist
				
				for(let i = 0; zlist.length > i; i++){
					// console.log(zlist)
					let hlist = [];
					zlist[i].xqyh = zlist[i].xq
					for(let j = 0; zlist[i].hlist.length > j; j++){
						for(let k = 0; zlist[i].hlist[j].c.length > k; k++){
							for(let l = 0; zlist[i].hlist[j].c[k].h.length > l; l++){
								hlist.push(zlist[i].hlist[j].c[k].h[l])
							}
						}
					}
					
					zlist[i].hlist = hlist
				}
				data.jd_f.zhlist = zlist;
				console.log("data----")
				console.log(data)
				await this.$api.saveData(data).then(async res => {
						this.ywbh = res;
						
						for(let i = 0; this.zhlist.length > i; i++){
							
							var a = this.$bit.housesGroupFn(this.zhlist[i].hlist).dy;
							this.zhlist[i].hlist = a
						}
						await this.$message.success('保存成功!');
						callback();
						
					}).catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//预览合同
		async goContractFn(ht) {
			await this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + ht.lj) });
		},
		async goNextFn() {
			//保存数据后再跳转
			await this.saveFn(async () => {
				await this.queryhtpageFn(async ()=>{
					/* if(this.htwh){
						this.$bit.router.push(`${this.htwh[0].lj}`);
					}else{
						this.getZjlbFn();
					} */
					this.getZjlbFn();
				});
			});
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
					console.log('ht111',res.htyl)
					this.htyl = res.htyl ? res.htyl : null;
				}
				callback();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//获取资料上传列表
		async getZjlbFn() {
			await this.$loading.show();
			await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
				console.log(78999,res)
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				})
				.catch(async err => {});
		},
		//提交
		async submitFn(){
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
					await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
						await this.$loading.hide();
						await this.$message.success('提交成功!');
						this.$bit.router.replace('/index');
					}).catch(err=>{this.$loading.hide();});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		moveLeft(zh1Index){
			this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft - 88;
		},
		moveRight(zh1Index){
			this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft + 88;
		},
		add(i){
			if(this.zhlist[i].hlist.length < 2){//单元数量少于2时，不切换
				return;
			}
			this.carouselModel++;
		
			if( (this.danyuanIndex[i] + 1) == this.zhlist[i].hlist.length){
				this.danyuanIndex[i] = 0;
			}else{
				this.danyuanIndex[i]++;
			}
			
			// console.log("zhlist==");
			// console.log(this.zhlist);
			// this.danYuanHao = this.zhlist[i][this.danyuanIndex[i]].dy;
		
		},
		reduce(i){
			if(this.zhlist[i].hlist.length < 2){//单元数量少于2时，不切换
				return;
			}
			
			if(this.carouselModel == 0){
				this.carouselModel = this.zhlist[i].hlist.length - 1;
			}else{
				this.carouselModel --;
			}
			if( this.danyuanIndex[i] == 0){
				this.danyuanIndex[i] = this.zhlist[i].hlist.length - 1;
			}else{
				this.danyuanIndex[i]--;
			}
			// this.danYuanHao = this.zhlist[i][this.danyuanIndex[i]].dy;
		},
	}
};
</script>
<style lang="scss">
.page-apply-yuShou{
	margin-top: 50px;
	background-color: #F8F6F5;
	font-size: 14px;
	.modules-content {
		margin: 8px auto;
		position: relative;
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
//楼盘表的-----
		.stepper1{
			.error--text{
				color: rgb(85, 85, 85)!important;
			}
		}
		.stepperA{
			.v-carousel__item{
				height: auto!important;
				min-height:80px;
				// max-height:calc(100% - 100px); 
				max-height: calc(100vh - 100px); 
				// max-height: 400x;
			}
		}
		
		.ps__rail-x {
		  display: block;
		  z-index: 99; /*大于fixed table 的z-index*/
		}
		.aaa{
		  color:#3b8347;
		  border: solid 1px #d1d4d6;
		  text-align: center;
		  background-color: #f56839;
		  overflow-x: hidden;
		}
		.chaoChu{
		  white-space: nowrap;
		  overflow-x: scroll;
		}
		.chaoChu_col{
		  display:inline-block;
		  width: 100px;
		  margin-right: 10px;
		  margin-top: 12px;
		}
		
		.neibu_col{
		  position: relative;
		  top: 0;
		  height:100%;
		  overflow-x: scroll;
		  white-space: nowrap;
		  padding: 0;
		}
		.classCard{
		  /* background-color: #007ae1!important;
		  color: #000; */
		  width: 100px;
		  height: 30px;
		}
		.classCardWu{
		  width: 100px;
		  height: 26px;
		  border: dashed 1px #66CDAA;
		}
		.classCardWu2{
		  width: 100px;
		  height: 26px;
		}
		.spanZi{
		  position: absolute;
		  top:10%;
		  bottom: 0%;
		  left: 0;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		.spanZi_jg{
		  position: absolute;
		  bottom: 10%;
		  left: 5%;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		
		.spanIcon{
		  position: absolute;
		  left: 0%;
		  z-index: 5
		}
		#bbb{
		  padding: 0;
		//   margin-top: 15.9px;
		  margin-left: 10px;
		  /*  */
		  height: 50px;
		}
		.checkBox{
		  display: inline;
		}
		//楼盘表的-----
</style>
