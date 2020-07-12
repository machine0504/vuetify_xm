<template>
    <div class="page-detail pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			
			<!-- 活动 -->
			<template v-if="showData && showData.hd">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="活动"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="业务大类" v-model="ywdy.ywdy.hdmc"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="业务细类" :items="ywdy.ywxl" item-text="hdmc" item-value="hdmc"></bit-select>
									</v-col>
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
			
			<!-- 已登人 -->
			<template v-if="showData && showData.yd_gr">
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
			<template v-if="showData && showData.yd_ql.syq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（所有权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.yd_ql.syq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.yd_ql.syq.qljsrq"></bit-date>
									</v-col>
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
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.yd_ql.dyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.yd_ql.dyq.qljsrq"></bit-date>
									</v-col>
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
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.yd_ql.xzq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.yd_ql.xzq.qljsrq"></bit-date>
									</v-col>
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
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.yd_ql.yyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.yd_ql.yyq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 合同 -->
			<template v-if="showData">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="合同">
							<template slot="btn">
								<v-btn depressed text color="primary" @click="goContractFn">
									<span style="line-height: 20px;">预览买卖合同</span>
								</v-btn>
								<v-btn v-if="ywdy.hddy.hdczqllb.indexOf('抵押权')!=-1 && modulesData.hd.hdmc!='申请'" depressed text color="primary" @click="goContractFn1">
									<span style="line-height: 20px;">预览抵押合同</span>
								</v-btn>
							</template>
						</bit-title>
					</div>
				</div>
				<div class="modules-content"></div>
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
										<bit-input disabled auto-grow label="登记代码" v-model="modulesData.jd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="坐落" v-model="modulesData.jd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="规划用途" v-model="modulesData.jd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="建筑结构" v-model="modulesData.jd_f.zhlist[0].hlist[0].jzjg1"></bit-input>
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
			<template v-if="showData && showData.jd_gr">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登人"></bit-title></div>
					<div class="modules-content" v-for="(jd, index) in modulesData.jd_gr" :key="'index2_' + index">
						<v-card outlined v-if="(ywdy.hddy.hdczqllb!='所有权抵押权')||(ywdy.hddy.hdczqllb=='所有权抵押权'&&jd.qllb=='所有权')">
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="名称" v-model="jd.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="jd.zjlb" v-model="jd.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="联系电话" v-model="jd.lxdh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="所占份额" v-model="jd.qlfe"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登抵押权人 -->
			<template v-if="showData && showData.jd_gr && ywdy.hddy.hdczqllb.indexOf('抵押权')!=-1">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登抵押权人"></bit-title></div>
					<div class="modules-content" v-for="(jd, index) in modulesData.jd_gr" :key="'index2_' + index">
						<v-card outlined v-if="jd.qllb=='抵押权'">
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="名称" v-model="jd.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="jd.zjlb" v-model="jd.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系电话" v-model="jd.lxdh" :rules="formRules.mobileRules"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（所有权） -->
			<template v-if="showData && showData.jd_ql.syq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（所有权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="共有情况" v-model="modulesData.jd_ql.syq.gyqk"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="成交价格" v-model="modulesData.jd_ql.syq.cjjg"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.jd_ql.syq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.jd_ql.syq.qljsrq"></bit-date>
									</v-col>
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
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date label="起始日期" v-model="jd_ql.dyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date label="结束日期" v-model="jd_ql.dyq.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="评估价格" v-model="jd_ql.dyq.pgjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="债权数额" v-model="jd_ql.dyq.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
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
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.jd_ql.xzq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.jd_ql.xzq.qljsrq"></bit-date>
									</v-col>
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
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.jd_ql.yyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.jd_ql.yyq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 上传资料 -->
			<template v-if="zjlbData.length>0">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="已上传附件资料"></bit-title>
					</div>
					<div class="modules-content" v-for="(up, index) in zjlbData" :key="index">
						<div class="zj-title"><span>{{up.wjmc}}:</span></div>
						<up-load :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList"></up-load>
					</div>
				</div>
			</template>
			
			<!-- 意见内容 -->
			<template v-if="showData && grInfo.dwinfo && (grInfo.dwinfo.dwlb=='银行'||grInfo.dwinfo.dwlb=='住建/房管'||grInfo.dwinfo.dwlb=='资规局')">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="意见内容"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-0" cols="12" sm="12" md="12" lg="12">
										<v-chip class="ma-1 l0" color="primary" @click="setYJFn('同意','同意')"> 同意 </v-chip>
										<v-chip class="ma-1 l0" color="error" @click="setYJFn('资料不全','不同意')"> 资料不全 </v-chip>
										<v-chip class="ma-1 l0" color="error" @click="setYJFn('资料错误','不同意')"> 资料错误 </v-chip>
										<v-chip class="ma-1 l0" color="error" @click="setYJFn('资料模糊','不同意')"> 资料模糊 </v-chip>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
										<v-textarea  class="mb-1" auto-grow :error="yijian.error" rows="4" v-model="yijian.val" placeholder="请输入意见内容!"></v-textarea>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 按钮 -->
			<template  v-if="showData && grInfo.dwinfo && (grInfo.dwinfo.dwlb=='银行'||grInfo.dwinfo.dwlb=='住建/房管'||grInfo.dwinfo.dwlb=='资规局')">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="5" lg="3"  >
								<div class="my-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
									<v-btn x-large color="error" @click="ysDisagreeFn">返回</v-btn>
									<v-btn x-large color="primary" @click="ysAgreeFn">{{grInfo.dwinfo.dwlb=='银行'?'提交并通知购房人':'提交'}}</v-btn>
								</div>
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
    components:{upLoad},
	data(){
	    return{
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
				formRules,
				isLoad: true,
				isErr: false,
				ywdy: null,
				hdjdydm: '',
				ywxh: '',
				ywbh: '',
				modulesData:{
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
					jd_gr:[],
					jd_ql:{
						dyq:{},
						syq:{},
						xzq:{},
						yyq:{}
					}	
				},
				showData:null,
				gyqkOpts:[],
				zjlbData:[],
				jd_ql:{
					dyq:{
						qlqsrq:'',
						qljsrq:''
					}
				},
				yijian:{
					error:false,
					val:''
				}
	    }
	},
	async activated(){
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		if(grInfo.dwinfo.dwlb=='银行'||grInfo.dwinfo.dwlb=='住建/房管'||grInfo.dwinfo.dwlb=='资规局'){
			
		}else{
			this.$bit.router.replace('/index');
		}
		//必须得登录
		if(!this.$bit.storage.getItem('isToken')){
			this.$confirm('你还没有登陆,请先登录!',[{text:'知道了'}])
			return false;
		}else{
			if(this.$route.query.ywbh&&this.$route.query.ywxh){
				if(grInfo.zjhm!=this.grInfo.zjhm||this.ywbh+''!=this.$route.query.ywbh+''||this.ywxh+''!=this.$route.query.ywxh+'' ){
					this.grInfo = grInfo;
					this.ywbh = this.$route.query.ywbh;
					this.ywxh = this.$route.query.ywxh;
					this.hd = {};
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
						jd_gr:[],
						jd_ql:{
							dyq:{},
							syq:{},
							xzq:{},
							yyq:{}
						}	
					};
					this.zjlbData = {};
					this.gyqkOpts = [];
					this.yijian = {
						error:false,
						val:''
					}
					this.isLoad = true;
					this.isErr = false;
					this.init();
				}
			}else{
				this.$confirm('参数错误!',[{text:'知道了'}])
			}
			
		}
	},
	async beforeRouteLeave(to,from,next){
		this.$refs.form.resetValidation();
		next();
	},
	methods:{
		//初始化
		async init(){
			await this.getYwdyFn();
			await this.getDetailDataFn();
		},
		//根据ywbh获取详情
		async getDetailDataFn(){
			await this.$loading.show();
			await this.$api.queryDetailData({ywbh:this.ywbh}).then(async res1=>{
				this.ywxh = res1.ywxh;
				this.ywbh = res1.ywbh;
				if(res1.jd_ql){
					for(let key in res1.jd_ql){
						if(!res1.jd_ql[key]){res1.jd_ql[key]={}}
					}
				}
				if(res1.yd_ql){
					for(let key1 in res1.yd_ql){
						if(!res1.yd_ql[key1]){res1.yd_ql[key1]={}}
					}
				}
				this.modulesData = { ...this.modulesData,...res1 };
				this.showData = this.$bit.moduleShow(this.ywdy.hddy);
				//添加抵押权人
				let isExist = false;
				this.modulesData.jd_gr.forEach(val=>{
					if(val.zjhm==this.grInfo.dwinfo.zjhm){
						isExist = true;
					}
				})
				if(!isExist){
					this.modulesData.jd_gr.push({
						qllb:'抵押权',
						grlb:this.grInfo.dwinfo.dwlb,
						grqch:this.grInfo.dwinfo.dwqch,
						zjlb:this.grInfo.dwinfo.zjlb,
						zjhm:this.grInfo.dwinfo.zjhm,
					})
				}
				
				//获取资料
				await this.$api.getZjList({ywbh:this.ywbh}).then(async res => {
					this.zjlbData = res.buyer;
					this.isLoad = false;
					this.isErr = false;
					await this.$loading.hide();
				}).catch(async err=>{});
			}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//根据ywxh 获取定义
		async getYwdyFn(){
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(res=>{
				this.ywdy = res;
				if(this.ywdy.ywxl.length==0){
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
			})
		},
		//查看合同
		goContractFn(){
			let mbid = null;
			if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
					mbid = 1016
				}else if(this.ywdy.hddy.llywmc.indexOf('现房')!=-1){
					mbid = 1001
				}else{
					mbid = 1005
				}
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(baseUrl.baseUrl + `/export/file/download?id=${mbid}&ywbh=${this.ywbh}`)});
		},
		goContractFn1(){
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(baseUrl.baseUrl + `/export/file/download?id=1006&ywbh=${this.ywbh}&cjjg=${this.jd_ql.dyq.cjjg}&qlqsrq=${this.jd_ql.dyq.qlqsrq}&qljsrq=${this.jd_ql.dyq.qljsrq}`)});
		},
		//快捷输入意见
		setYJFn(yj,type){
			if(this.yijian.type){
				if(this.yijian.type == type){
					let yjStr = this.yijian.val + (this.yijian.val?';':'') + yj;
					this.$set(this.yijian,'val',yjStr);
				}else{
					this.yijian.type = type;
					let yjStr = yj;
					this.$set(this.yijian,'val',yjStr);
				}
			}else{
				this.yijian.type = type;
				let yjStr = yj;
				this.$set(this.yijian,'val',yjStr);
			}
		},
		//预审审核
		async ysDisagreeFn(){
			//不同意时 先返回
			this.$bit.router.replace('/index');
		},
		async ysAgreeFn(){
			//同意时 审核意见默认同意
			await document.activeElement.blur();
			if(this.$refs.form.validate()){
				await this.$loading.show();
				this.yijian.error = false;
				this.modulesData.jd_ql.dyq = this.jd_ql.dyq
				if(this.grInfo.dwinfo.dwlb=='银行'){
					// console.log(this.modulesData)
					await this.$api.saveData(this.modulesData).then(async res=>{
						await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:(this.yijian.val!='')?this.yijian.val:'同意'}).then(async res => {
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
								share: encodeURIComponent(`${window.location.href.replace(window.location.hash, `#/detail?ywbh=${this.ywbh}&ywxh=${this.ywxh}`)}`),
								shareType: sessionId
							});
						}).catch(err=>{this.$loading.hide();});
					}).catch(err=>{this.$loading.hide();});
				}
				
			}else{
				await this.$bit.scrollToErr();
			}	
		}
		
		
	}
	
}
</script>
<style lang="scss" scoped>
   .modules-content{
   	margin: 8px auto;
   }
   .zj-title{
   	padding: 0 10px;
   	color: #999;
   }
</style>

