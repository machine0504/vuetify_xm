<template>
	<div class="page-apply pa-4">
		<v-form v-if="ifShow" ref="form" lazy-validation>
			<!-- 活动 -->
			<template v-if="ywdy">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="活动"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务大类" v-model="ywdy.ywdy.hdmc"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select v-model="selectYwxl" label="业务细类" disabled :items="ywdy.ywxl" item-text="hdmc" item-value="ywdyxh"></bit-select></v-col> -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="业务大类名称" v-model="ywdy.ywdy.sjywmc"></bit-input>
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
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="预售资金监管银行" :disabled="!canEdit" v-model="businessinfo.yszjjgyh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="预售资金监管账号" :disabled="!canEdit" v-model="businessinfo.yszjjgjgzh"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>


			<!-- 将登人 -->
			<template v-if="listData.jd_gr.length > 0">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="开发企业">
						</bit-title>
					</div>
					<div class="modules-content" v-for="(gr, index) in listData.jd_gr" :key="'index2_' + index">
						<v-card outlined v-if="gr.qllb == '所有权'">
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="角色" disabled :rules="formRules.NOEmpty" v-model="gr.grlb"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="全称" disabled :rules="formRules.NOEmpty" v-model="gr.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件名称" disabled :rules="formRules.NOEmpty" v-model="gr.zjlb"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件号码" disabled :rules="formRules.NOEmpty" v-model="gr.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系电话" :disabled="!canEdit" v-model="gr.lxdh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="微信号" :disabled="!canEdit" v-model="gr.wxno"></bit-input></v-col>
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系地址" v-model="gr.lxdz"></bit-input></v-col> -->
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>



			<!-- 将登房 -->
			<template v-if="listData.jd_f && listData.jd_f.zhlist.length > 0">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="不动产"></bit-title></div>
					<div class="modules-content">
						<v-row class="pa-0 ma-0">
							<v-expansion-panels popout>
								<v-expansion-panel v-for="(item,i) in listData.jd_f.zhlist" :key="i" style="max-width: calc(100% - 5px);">
									<v-card-text class="pa-2 pb-3">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" dense disabled v-model="item.lh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总层数" dense disabled v-model="item.zcs"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" dense disabled v-model="item.xqyh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" dense disabled v-model="item.zl"></bit-input></v-col>
										</v-row>
									</v-card-text>
										<v-expansion-panel-header  @click="removeChoosed">
											
											<template v-slot:default="{ open }">
											    <v-row no-gutters>
											        <v-col cols="4">楼盘表</v-col>
													<v-col cols="8" v-if="open" dense float class="float-right">
														<v-col  class="" v-if="canEdit">
															<v-btn  top float small right max-width="80" class="mr-2 blue lighten-1 float-right"
															 rounded dark @click.stop="openQuick(i)">拟售单价</v-btn>
														</v-col>
													</v-col>
											    </v-row>
											</template>
										</v-expansion-panel-header>
										<v-expansion-panel-content class="panel-content" style="margin-left: -20px;margin-right: -20px;">
											<!-- <div v-for="(item2,j) in item.hlist" :key="j">{{item2.fh}}</div> -->
											<!-- <v-row align="start" justify="center">
												<v-chip class="ma-2" dark color="#f0ad4e" v-for="(item2,j) in item.hlist" :key="j">
												<v-icon left>mdi-home</v-icon>
												{{item2.fh}}
												</v-chip>
											</v-row> -->
											<v-container fluid>
											<v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
												<v-col @click="chooseFangBt(i,'all')" class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
														楼层
														<v-icon v-if="allChoose[i] && hasChoose && canEdit" color="#77b5df">mdi-check-circle-outline</v-icon>
														<v-icon v-if="!allChoose[i] && hasChoose && canEdit" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
												</v-col>
													<v-col>
														<v-icon v-if="item.hlist.length > 1" @click="reduce(i)" color="#77b5e9">mdi-chevron-double-left</v-icon>
														<v-icon @click="moveLeft(i)" color="#77b5e9">mdi-chevron-left</v-icon>
													</v-col>
													<v-col @click="chooseFangBt(i,'danyuan')" class="pa-3" cols="4">
														{{item.hlist[danyuanIndex[i]].dy}}
														单元
														<v-icon v-if="item.hlist[danyuanIndex[i]].chooseDanYuan && hasChoose && canEdit" color="#77b5df">mdi-check-circle-outline</v-icon>
														<v-icon v-if="!item.hlist[danyuanIndex[i]].chooseDanYuan && hasChoose && canEdit" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
													</v-col>
													<v-col>
														<v-icon @click="moveRight(i)" color="#77b5e9">mdi-chevron-right</v-icon>
														<v-icon v-if="item.hlist.length > 1" @click="add(i)" color="#77b5e9">mdi-chevron-double-right</v-icon>
													</v-col>
											</v-row>
											</v-container>
											
											<v-carousel style="height:auto!important;min-height:80px;max-height:100%;" v-model="carouselModel" hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false">
											<v-carousel-item v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1">
												<v-container  no-gutters style="height:100%;overflow-y: hidden;max-width:100%;">
																	
												<v-row id="waibu_row" class="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
													<v-col cols="3" style="border: solid 1px #d1d4d6;">
													<v-col @click="chooseFangBt(i,'ceng',index1)" style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1">{{items1.qsc}}层</v-col>
													</v-col>
													<v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" cols="9" style="">
													<v-col id="bbb" v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1" style="border: solid 1px #fff;">
														<div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
															<v-card class="classCardWu2" v-if="!items2.choose" justify="center"  align="center">
															</v-card>
															<v-card class="classCardWu" v-if="items2.choose && (items2.syq == 'false')" justify="center"  align="center" @click="chooseWu()">
																<span class="spanZi">{{items2.fh}}</span>
															</v-card>
															<v-card color="#66CDAA" class="classCard" style="position: relative;" v-if="items2.choose && (items2.syq == 'true')" justify="center"  align="center" @click="chooseFangHao2(i,items2.hdjdydm,index1,index2)">
																<span v-if="items2.nsdj == null" class="spanZi">{{items2.fh}}</span>
																<span v-if="items2.nsdj != null"  class="spanZi" style="position: absolute;top: 3%;font-size: 14px;line-height: 14px;">{{items2.fh}}</span>
																<span v-if="items2.nsdj != null" class="spanZi_jg" style="position: absolute;bottom: 2%;color: #FE9501;font-size: 10px;line-height: 14px;">{{items2.nsdj}}元/㎡</span>
																<span v-if="items2.chooseFang == true && canEdit" class="spanIcon"><v-icon dark >mdi-checkbox-marked-circle</v-icon></span>
																<!-- <span class="spanIconI" @click="showh(items2,i,index1,index2)"><v-icon dark >mdi-cursor-pointer</v-icon></span> -->
															</v-card>
															<!-- <v-card color="#66CDAA" class="classCardS"  v-if="items2.choose && (items2.syq == 'true')" justify="center"  align="center">
																<span class="spanIconI" @click="showh(items2)"><v-icon dark >mdi-cursor-pointer</v-icon></span>
															</v-card> -->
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
				</div>
				<!-- <template>
					<v-row justify="center">
						<v-dialog v-model="dialogh" max-width="600px">
							<v-card>
								<v-form ref="form_h" v-model="valid_h">
									<v-card-text class="pb-0">
										<v-row>
											<v-col cols="12" class="py-0">
												<bit-input auto-grow label="规划用途" v-model="chooseH.ghyt" disabled></bit-input>
											</v-col>
											<v-col cols="12" class="py-0">
												<bit-input auto-grow label="建筑面积" v-model="chooseH.jzmj" suffix="㎡" disabled></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
									<v-card-actions>
										<v-col class="pt-0 d-flex justify-space-around" cols="12">
											<v-btn color="primary" @click="dialogh = !dialogh">关闭</v-btn>
										</v-col>
									</v-card-actions>
								</v-form>
							</v-card>
						</v-dialog>
					</v-row>
				</template> -->
				<template>
					<v-row justify="center">
						<v-dialog v-model="dialog" max-width="600px">
							<v-card>
								<v-form ref="form_piliang" v-model="valid_piliang">
									<v-card-text class="pb-0">
										<v-row>
											<v-col cols="12" class="py-0">
												<bit-input required auto-grow label="拟售单价(元/㎡)" v-model="nsdj" :rules="formRules.float2Rules"
												 clearable></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
									<v-card-actions>
										<v-col class="pt-0 d-flex justify-space-around" cols="12">
											<v-btn color="primary" @click="quickCreate()">保存</v-btn>
										</v-col>
									</v-card-actions>
								</v-form>
							</v-card>
						</v-dialog>
					</v-row>
				</template>
			</template>	

			<!-- 将登权利 -->
			<template v-if="listData.jd_ql.syq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="物权"></bit-title></div>
					<div class="modules-content" v-for="(syq, index) in listData.jd_ql.syq" :key="'index3_' + index">
						<v-card outlined v-if="index < jdgrNum">
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="全称" disabled v-model="syq.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件号码" disabled v-model="syq.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="共有情况" :disabled="!canEdit" :items="gyqkArr" v-model="syq.gyqk"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="权利性质" :disabled="!canEdit" :items="qlxzData" v-model="syq.qlxz" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="权利类型" :disabled="!canEdit" :items="qllxData" v-model="syq.qllx" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date :disabled="!canEdit" label="土地使用起始日期" v-model="syq.qlqsrq" :max="syq.qljsrq" :rules="formRules.NOEmpty" :required="true"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date :disabled="!canEdit" label="土地使用结束日期" :min="syq.qlqsrq" :rules="formRules.NOEmpty" :required="true" v-model="syq.qljsrq" ></bit-date></v-col>
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="申请预售范围" v-model="syq.wqqk"></bit-input></v-col> -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次申请预售面积(㎡)" disabled v-model="bcysmj"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次预售套数" disabled v-model="bcysts"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>	

			<!-- 合同预览 -->
			<template v-if="htyl && htyl.length > 0">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="预售方案"></bit-title></div>
					<div class="modules-content pa-2">
						<v-btn class="px-0 pr-3" v-for="(ht, index) in htyl" :key="index" depressed text color="primary" @click="goContractFn(ht)">
							<span style="line-height: 20px;font-size: 16px;">{{ ht.mc }}</span>
						</v-btn>
					</div>
				</div>
			</template>
			
			<!-- 从填写合同后返回 -->
			<template v-if="this.ywbh != ''">
				<!-- 维护合同 -->
				<div class="modules-div" v-if="htwh">
					<div class="bit-title">
						<bit-title title="修改合同">
							<template slot="btn">
								<v-btn depressed text color="primary" @click="goNextFn"><span style="line-height: 20px;">{{htwh.mc}}></span></v-btn>
							</template>
						</bit-title>
						<bit-tip tip="温馨提示:若要修改合同内容,请点击修改合同"></bit-tip>
						<div class="modules-content"></div>
					</div>
				</div>

				<!-- 上传资料 -->
				<template v-if="zjlbData && zjlbData.length>0">
					<up-load :uploadAble="canEdit" :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
				</template>

				<!-- 按钮 -->
				<!-- <div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<template v-if="zjlbLoadSt == 'success'">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="submitFn">提交管理部门</v-btn>
								</v-col>
							</template>
						</v-row>
					</div>
				</div> -->


				<!-- 按钮 -->
				<div class="modules-div" v-if="canEdit">
					<div class="btn-div">
						<v-row justify="center">
							<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
								<bit-tip tip="请确认以上信息及合同真实有效" center nowrap></bit-tip>
								<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
									<v-btn class="px-3" x-large color="primary" @click="submitFn">提交管理部门</v-btn>
									<v-btn class="px-3" x-large color="primary" @click="saveFn">保存</v-btn>
								</div>
							</v-col>
						</v-row>
					</div>
				</div>

			</template>
		</v-form>

		<!-- 未获取到或匹配到数据 start -->
		<template v-else>
			<bit-empty tip="未获取到数据">
				<template v-slot:btn>
					<v-btn depressed small @click="init" color="primary">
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
import Vue from 'vue';
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import {nameExit} from '@/pages/apply/name';
export default {
	components: { upLoad },
	data() {
		return {
			// chooseH:{},
			// dialogh: false,
			// valid_h: true,
			dialog: false,
			valid_piliang: true,
			zh1Ix:null,
			bcysmj:0,
			bcysts:0,
			nsdj:null,//拟售单价
			htyl: null,
			ifShow:false,
			selectYwxl:null,
			qllxData: [],
			qlxzData: [],
			zhlist: [],
			qllxValue:"",
			jdqlData:{
				"gyqk":"单独所有",
				"qlqsrq":null,
				"qljsrq":null,
				"qlxz":"",
				"qllx":"",
			},
			jdgrNum:0,
			gyqkArr:["单独所有"],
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
			canEdit:false,
			htwh:null,
			listData:{},
			businessinfo:{},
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
		await this.init();
		if(JSON.parse(window.localStorage.getItem('tempSelectList'))){
			this.qllxData = JSON.parse(window.localStorage.getItem('tempSelectList')).qllx;
			this.qlxzData = JSON.parse(window.localStorage.getItem('tempSelectList')).qlxz;
		}

	},
	async beforeRouteLeave(to, from, next) {
		this.yszjjgyh = "";
		this.yszjjgzh = "";
		this.bcysmj = 0;
		this.bcysts = 0;
		this.nsdj = null;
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
		// showh(h,zh1Index,index1,index2){
		// 	this.chooseH = h
		// 	this.dialogh = !this.dialogh
		// 	this.chooseFangBt(zh1Index,"fang",index1,index2);
		// },
		roundFun(value, n){
			return Math.round(value*Math.pow(10,n))/Math.pow(10,n)
		},
		removeChoosed(){
			for(let i = 0; this.zhlist.length > i; i++){
				for(let l = 0; this.zhlist[i].hlist.length > l; l++){
					for(let j = 0; this.zhlist[i].hlist[l].c.length > j; j++){
						for(let k = 0; this.zhlist[i].hlist[l].c[j].h.length > k; k++){
							Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"chooseFang",false);
							// Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"choose",false);
						}
					}
					// this.danyuanIndex[i]=0
					// this.allChoose[i]=false
				}
			}
		},
		//初始化
		async init() {
			this.htwh = null;
			this.ywbh = '';
			this.jdrData = [];
			this.zjlbData = [];
			this.jdqlData = {
				"gyqkArr":["单独所有"],
				"gyqk":"单独所有",
				"qlqsrq":null,
				"qljsrq":null,
			};
			//必须得登录
			if(!this.$bit.storage.getItem('isToken')){
				this.$confirm('你还没有登录,请先登录!',[{text:'知道了'}])
				return false;
			}else{
				if(this.$route.query.ywbh&&this.$route.query.ywxh){
					//下一步
				}else{
					this.$confirm('参数错误!',[{text:'知道了'}])
					return false;
				}
			}

			this.zhlist = [];
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			this.htwh = null;
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
					this.ywdy = res;
					this.ywdy.ywdy.sjywmc=nameExit(this.ywdy.ywdy.sjywmc)
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.ywdy);
					}
					this.selectYwxl = this.ywdy.ywdy.ywdyxh;
					if(this.ywdy.hddy.hdwzh=='首活动' && this.ywdy.hddy.xtmc == '一体化' ){
						this.canEdit = true;
					}else{
						this.canEdit = false;
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
			await this.$api.queryDetailData({ywbh:this.ywbh}).then(async res1=>{
				console.log("queryDetailData");
				console.log(res1);
					this.ywxh = res1.ywxh;
					this.ywbh = res1.ywbh;
					
					this.zhlist = res1.jd_f.zhlist;
					//this.zhlist = JSON.parse(res1.jd_f.zhlist.hlist);
					console.log('kk',this.zhlist)
					var a;
					for(let i = 0; this.zhlist.length > i; i++){
						a = this.$bit.housesGroupFn(this.zhlist[i].hlist).dy;
						console.log('aaa',a)
						this.zhlist[i].hlist = a
						
						for(let l = 0; this.zhlist[i].hlist.length > l; l++){
							for(let j = 0; this.zhlist[i].hlist[l].c.length > j; j++){
								for(let k = 0; this.zhlist[i].hlist[l].c[j].h.length > k; k++){
									Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"chooseFang",false);
									Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"choose","true");
									Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"syq","true");
									this.bcysts++;
									this.bcysmj += this.zhlist[i].hlist[l].c[j].h[k].jzmj;
								}
							}
							this.danyuanIndex[i]=0
							this.allChoose[i]=false
						}
					}
					this.bcysmj=this.roundFun(this.bcysmj,2)
					
					this.businessinfo=res1.businessinfo;
					this.jdqlData = res1.jd_ql.syq;
					this.jdrData = res1.jd_gr;
					this.jdgrNum = 0;
					for(let i = 0; this.jdrData.length > i; i++){
						if(this.jdrData[i].qllb == "所有权"){
							this.jdgrNum++;
						}
					}
					this.listData = res1;
					this.$loading.hide();
					this.ifShow = true;
				}).catch(async err => {
					console.log("err");
					await this.$loading.hide();
				});
			await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				}).catch(async err => {
					await this.$loading.hide();
				});
			this.queryhtpageFn();
		},
		//保存业务
		async saveFn(callback) {
			
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				if (callback == void 0) {
					callback = () => {};
				}
				for(let i = 0;this.listData.jd_gr.length > i; i++){
					if(this.listData.jd_gr[i].qllb == "所有权"){
						let data = JSON.parse(JSON.stringify(this.listData.jd_gr[i]));
						for(let j = 0;this.listData.jd_gr.length > j; j++){
							if(data.grxh == this.listData.jd_gr[j].grxh){
								this.listData.jd_gr[j].grqch = data.grqch;
								this.listData.jd_gr[j].zjlb = data.zjlb;
								this.listData.jd_gr[j].zjhm = data.zjhm;
								this.listData.jd_gr[j].lxdh = data.lxdh;
								this.listData.jd_gr[j].wxno = data.wxno;
							}
						}
					}
				}
				
				delete this.listData.jd_ql["dyq"]
				delete this.listData.jd_ql["xzq"]
				delete this.listData.jd_ql["yyq"]
				for(let i = 0; this.jdgrNum > i; i++){
					let data = JSON.parse(JSON.stringify(this.listData.jd_ql.syq[i]));
					var syq = {}
					syq.grqch = data.grqch;
					syq.zjhm = data.zjhm;
					syq.qllx = data.qllx;
					syq.qlxz = data.qlxz;
					syq.qllb = data.qllb;
					syq.qljsrq = data.qljsrq;
					syq.qlqsrq = data.qlqsrq;
					syq.gyqk = data.gyqk;
					syq.bcysmj = this.bcysmj;
					syq.bcysts = this.bcysts;
					this.listData.jd_ql["syq"]=[]
					this.listData.jd_ql["syq"].push(syq)
					// for(let j = 0; this.listData.jd_ql.dyq.length > j; j++){
					// 	if(data.grxh == this.listData.jd_ql.dyq[j].grxh){
					// 		this.listData.jd_ql.dyq[j].gyqk = data.gyqk;
					// 		this.listData.jd_ql.dyq[j].qlxz = data.qlxz;
					// 		this.listData.jd_ql.dyq[j].qllx = data.qllx;
					// 		this.listData.jd_ql.dyq[j].qlqsrq = data.qlqsrq;
					// 		this.listData.jd_ql.dyq[j].qljsrq = data.qljsrq;
					// 	}
					// }
					// for(let j = 0; this.listData.jd_ql.syq.length > j; j++){
					// 	if(data.grxh == this.listData.jd_ql.syq[j].grxh){
					// 		this.listData.jd_ql.syq[j].gyqk = data.gyqk;
					// 		this.listData.jd_ql.syq[j].qlxz = data.qlxz;
					// 		this.listData.jd_ql.syq[j].qllx = data.qllx;
					// 		this.listData.jd_ql.syq[j].qlqsrq = data.qlqsrq;
					// 		this.listData.jd_ql.syq[j].qljsrq = data.qljsrq;
					// 	}
					// }
					// for(let j = 0; this.listData.jd_ql.xzq.length > j; j++){
					// 	if(data.grxh == this.listData.jd_ql.xzq[j].grxh){
					// 		this.listData.jd_ql.xzq[j].gyqk = data.gyqk;
					// 		this.listData.jd_ql.xzq[j].qlxz = data.qlxz;
					// 		this.listData.jd_ql.xzq[j].qllx = data.qllx;
					// 		this.listData.jd_ql.xzq[j].qlqsrq = data.qlqsrq;
					// 		this.listData.jd_ql.xzq[j].qljsrq = data.qljsrq;
					// 	}
					// }
					// for(let j = 0; this.listData.jd_ql.yyq.length > j; j++){
					// 	if(data.grxh == this.listData.jd_ql.yyq[j].grxh){
					// 		this.listData.jd_ql.yyq[j].gyqk = data.gyqk;
					// 		this.listData.jd_ql.yyq[j].qlxz = data.qlxz;
					// 		this.listData.jd_ql.yyq[j].qllx = data.qllx;
					// 		this.listData.jd_ql.yyq[j].qlqsrq = data.qlqsrq;
					// 		this.listData.jd_ql.yyq[j].qljsrq = data.qljsrq;
					// 	}
					// }
				}
				
				
				var a ;
				for(let i = 0;this.listData.jd_gr.length > i; i++){
					if(this.listData.jd_gr[i].qllb == "所有权"){
						a = this.listData.jd_gr[i]
					}
				}
				
				let zlist = this.listData.jd_f.zhlist
				
				for(let i = 0; zlist.length > i; i++){
					// console.log(zlist)
					let hlist = [];
					// zlist[i].xqyh = zlist[i].xq
					for(let j = 0; zlist[i].hlist.length > j; j++){
						for(let k = 0; zlist[i].hlist[j].c.length > k; k++){
							for(let l = 0; zlist[i].hlist[j].c[k].h.length > l; l++){
								hlist.push(zlist[i].hlist[j].c[k].h[l])
							}
						}
					}
					
					zlist[i].hlist = hlist
				}
				this.listData.jd_f.zhlist = zlist;
				
				this.listData.jd_gr=[]
				this.listData.jd_gr.push(a)
				this.listData.businessinfo.yszjjgyh=this.businessinfo.yszjjgyh;
				this.listData.businessinfo.yszjjgjgzh=this.businessinfo.yszjjgjgzh;
				console.log("listData1111");
				console.log(this.listData);
				await this.$api.saveData(this.listData).then(async res => {
						this.ywbh = res;
						for(let i = 0; this.listData.jd_f.zhlist.length > i; i++){
							var a = this.$bit.housesGroupFn(this.listData.jd_f.zhlist[i].hlist).dy;
							this.listData.jd_f.zhlist[i].hlist = a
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
		//填写合同
		async goNextFn() {
			//保存数据后再跳转
			await this.saveFn(async () => {
				await this.queryhtpageFn(async ()=>{
					if(this.htwh){
						this.$bit.router.push(`${this.htwh.lj}`);
					}else{
						// console.log(123)
						this.getZjlbFn();
					}
				});
			});
		},
		//预览合同
		async goContractFn(ht) {
			if (ht.lj.indexOf('editContract') != -1) {
				await this.$bit.router.push(`${ht.lj}`);
			} else {
				await this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + ht.lj) });
			}
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback){
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}` }).then(async res=>{
				if(res.htwh){
					this.htwh = res.htwh[0]?res.htwh[0]:null;
				}
				if(res.htyl){
					console.log('ht',res.htyl)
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
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				}).catch(async err => {});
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
		returnBt(){
			this.$bit.router.back();
		},
		
		//楼盘表
		chooseWu(){
			this.$message.error("该房屋不能选择！");
		},
		chooseFangHao2(zh1Index,Hdjdydm,index1,index2){//單選
			if(this.hasChoose){
			this.chooseFangBt(zh1Index,"fang",index1,index2);
			}else{
			this.$router.push({
				path: "/apply",
				query:{ hdjdydm:Hdjdydm, ...this.$route.query}
			});
			}
		
		},
		chooseFangBt(zh1Index,type,louCengIndex,fangIndex){
			if(type == "all")
			{
				if(this.allChoose[zh1Index]){
					for(let i = 0; this.zhlist[zh1Index].hlist.length > i; i++){
						for(let j = 0; this.zhlist[zh1Index].hlist[i].c.length > j; j++){
							for(let k = 0; this.zhlist[zh1Index].hlist[i].c[j].h.length > k; k++){
								if( this.zhlist[zh1Index].hlist[i].c[j].h[k].syq == 'true' ){//未做过预售许可的才能被点击
									if(this.zhlist[zh1Index].hlist[i].c[j].h[k].chooseFang){//是要取消，所以要从打勾的数组中去掉
										for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
											if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhlist[zh1Index].hlist[i].c[j].h[k].hdjdydm){
												this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
												break;
											}
										}
									}
									Vue.set(this.zhlist[zh1Index].hlist[i].c[j].h[k],"chooseFang",false);
								}
		
							}
						Vue.set(this.zhlist[zh1Index].hlist[i].c[j],"chooseLouCeng",false);
						}
					}
					this.allChoose[zh1Index] = false;
				}else{
					for(let i = 0; this.zhlist[zh1Index].hlist.length > i; i++){
						for(let j = 0; this.zhlist[zh1Index].hlist[i].c.length > j; j++){
							for(let k = 0; this.zhlist[zh1Index].hlist[i].c[j].h.length > k; k++){
								if( this.zhlist[zh1Index].hlist[i].c[j].h[k].syq == 'true' ){//未做过预售许可的才能被点击
									if(!this.zhlist[zh1Index].hlist[i].c[j].h[k].chooseFang){
										this.choosedArr[this.choosedArrIndex].hlist.push(this.zhlist[zh1Index].hlist[i].c[j].h[k]);
									}
									Vue.set(this.zhlist[zh1Index].hlist[i].c[j].h[k],"chooseFang",true);
								}
							}
							Vue.set(this.zhlist[zh1Index].hlist[i].c[j],"chooseLouCeng",true);
						}
					}
					this.allChoose[zh1Index] = true;
				}
			}
			if(type == "danyuan")
			{
				if(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].chooseDanYuan){
					for(let i = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c.length > i; i++){
						for(let j = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h.length > j; j++){
							if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].syq == 'true' ){//未做过预售许可的才能被点击
								if(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].chooseFang){
									for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
										if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].hdjdydm){
											this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
											break;
										}
									}
								}
								Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j],"chooseFang",false);
							}
						}
						Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i],"chooseLouCeng",false);
					}
					Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]],"chooseDanYuan",false);
				}else{
					for(let i = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c.length > i; i++){
						for(let j = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h.length > j; j++){
							if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].syq == 'true' ){//未做过预售许可的才能被点击
								if(!this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].chooseFang){
									this.choosedArr[this.choosedArrIndex].hlist.push(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j]);
								}
								Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j],"chooseFang",true);
							}
						}
						Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i],"chooseLouCeng",true);
					}
					Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]],"chooseDanYuan",true);
				}
			}
			if(type == "ceng")
			{
				if(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].chooseLouCeng){
					for(let i = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h.length > i; i++){
						if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].syq == 'true' ){//未做过预售许可的才能被点击
							if(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].chooseFang){
								for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
									if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].hdjdydm){
										this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
										break;
									}
								}
							}
							Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i],"chooseFang",false);
						}
					}
					Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex],"chooseLouCeng",false);
				}else{
					for(let i = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h.length > i; i++){
						if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].syq == 'true' ){//未做过预售许可的才能被点击
							if(!this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].chooseFang){
								this.choosedArr[this.choosedArrIndex].hlist.push(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i]);
							}
							Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i],"chooseFang",true);
						}
					}
					Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex],"chooseLouCeng",true);
				}
			}
			if(type == "fang"){
				if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].syq == 'true' ){//未做过预售许可的才能被点击
					if(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].chooseFang){
						for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
							if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].hdjdydm){
								this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
								break;
							}
						}
						Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex],"chooseFang",false);
					}else{
						Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex],"chooseFang",true);
						this.choosedArr[this.choosedArrIndex].hlist.push(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex]);
					}
				}
		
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
		openQuick(i){
			if(this.choosedArr[0].hlist.length != 0){
				this.dialog = !this.dialog;
				this.zh1Ix = i;
			} else {
				this.$message.error("请选择房屋!");
			}
		},
		quickCreate(){
			
			this.$refs.form_piliang.validate()
			if (this.valid_piliang) {
				let changeData = {
					hxh:[],
				}
				for(let i = 0; this.choosedArr.length > i; i++){
					for(let j = 0; this.choosedArr[i].hlist.length > j; j++){
						this.choosedArr[i].hlist[j].nsdj = this.nsdj;
						this.choosedArr[i].hlist[j].nszj = this.roundFun(this.nsdj * this.choosedArr[i].hlist[j].jzmj,2);
						changeData.hxh.push(this.choosedArr[i].hlist[j].hxh)
					}
					this.choosedArr[i].hlist=[];
				}
				changeData.nsdj = this.nsdj
				console.log(changeData)
				this.$http.post("/updateYsxkNsdj", 
						changeData
				    )
				this.removeChoosed()
				console.log('mm',this.choosedArr)
				this.dialog = !this.dialog;
				
			} else {
				// this.$message.error(this.$CT.ERR_NOT_NULL);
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

.spanIconI{
  position: absolute;
  right: 0%;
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
