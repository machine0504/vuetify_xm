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
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="成交价格" v-model="modulesData.hd.cjjg" suffix="元"></bit-input>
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
									<span style="line-height: 20px;">预览合同></span>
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
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="联系电话" v-model="jd.lxdh" :rules="formRules.mobileRules"></bit-input></v-col>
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
										<bit-input disabled label="成交价格" v-model="modulesData.jd_ql.syq.cjjg" suffix="元"></bit-input>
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
			<template v-if="showData && showData.jd_ql.dyq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（抵押权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.jd_ql.dyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.jd_ql.dyq.qljsrq"></bit-date>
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
			<template v-if="showData && zjlbData.length>0">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="已上传附件资料"></bit-title>
					</div>
					<div class="modules-content" v-for="(up, index) in zjlbData" :key="index">
						<div class="zj-title"><span>{{up.wjmc}}:</span></div>
						<up-load :display="false" :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList"></up-load>
					</div>
				</div>
			</template>
			
			<!-- 按钮 -->
			<template v-if="showData">
				<div class="modules-div">
					<div class="btn-div">
					<v-row justify="center">
						<v-col cols="12" sm="8" md="4" lg="2"  v-if="modulesData.hd&&modulesData.hd.hdmc=='申请'&&+modulesData.hd.cjrxh==+grInfo.grxh&&modulesData.jd_gr.length>0">
							<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
							<v-btn class="mt-3" x-large block color="primary" @click="submitFn">提交给管理部门审核</v-btn>
						</v-col>
						<v-col cols="12" sm="8" md="4" lg="2" v-if="modulesData.hd&&modulesData.hd.hdmc=='申请'&&+modulesData.hd.cjrxh==+grInfo.grxh&&modulesData.jd_gr.length==0">
							<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
							<v-btn class="mt-3" x-large block color="primary" @click="shareFn">分享二维码给购房人</v-btn>
						</v-col>
						<v-col cols="12" sm="8" md="4" lg="2" v-if="modulesData.hd&&modulesData.hd.hdmc=='抵押信息录入'&&modulesData.jd_gr.length>0&&this.ywdy.hddy.hdczqllb.indexOf('抵押')!=-1">
							<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
							<v-btn class="mt-3" x-large block color="primary" @click="shareToBankFn">分享二维码给银行</v-btn>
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
			grInfo:JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			isLoad: true,
			isErr: false,
			isEdit:'0',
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
			zjlbData:[]
	    }
	},
	async activated(){
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		//必须得登录
		if(!this.$bit.storage.getItem('isToken')){
			this.$confirm('你还没有登陆,请先登录!',[{text:'知道了'}])
			return false;
		}else{
			if(this.$route.query.ywbh&&this.$route.query.ywxh){
				if((grInfo.zjhm!=this.grInfo.zjhm)||(this.ywbh+''!=this.$route.query.ywbh+'')||(this.ywxh+''!=this.$route.query.ywxh+'') ){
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
						jd_gr:[{grqch:'',zjlb:'身份证',zjhm:'',gyqk:'',qlfe:'',sfyx:'1'}],
						jd_ql:{
							dyq:{},
							syq:{},
							xzq:{},
							yyq:{}
						}	
					};
					this.zjlbData = {};
					this.gyqkOpts = [];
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
				console.log('模块展示:',this.showData)
				console.log('数据:',this.modulesData)
				//获取资料
				await this.$api.getZjList({ywbh:this.ywbh}).then(async res => {
					this.zjlbData = res.total;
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
//分享二维码给购房人
		async shareFn(){
			await document.activeElement.blur();
			let shareConfig = {
				config1:'坐落:',
				config2:this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11:'业务编号:',
				config22:this.ywbh,
				config3:'请向购房人展示或分享此二维码'
			}
			let sessionId = 'shareConfig_'+this.$bit.uuid();
			await this.$bit.session.setItem(sessionId,JSON.stringify(shareConfig));
			this.$bit.router.push('/share',{
				share:encodeURIComponent(`${window.location.href.replace(window.location.hash,`#/validatecode?ywbh=${this.ywbh}&ywxh=${this.ywxh}`)}`),
				shareType:sessionId
			})
		},
		//提交审核
		async submitFn(){
			await document.activeElement.blur();
			await this.$loading.show();
			if(this.$refs.form.validate()){
				await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
					await this.$loading.hide();
					this.$message.success('提交成功!');
					await this.init();
				}).catch(err=>{this.$loading.hide();});
			}else{
				await this.$bit.scrollToErr();
			}	
		},
		//分享二维码给银行
		async shareToBankFn(){
			if (this.ywdy.hddy.hdczqllb.indexOf('抵押')!=-1){
				await document.activeElement.blur();
				let shareConfig = {
					config1:'坐落:',
					config2:this.modulesData.yd_f.zhlist[0].hlist[0].zl,
					config11:'业务编号:',
					config22:this.ywbh,
					config3:'请向银行展示或分享此二维码'
				}
				let sessionId = 'shareConfig_'+this.$bit.uuid();
				await this.$bit.session.setItem(sessionId,JSON.stringify(shareConfig));
				this.$bit.router.push('/share',{
					share:encodeURIComponent(`${window.location.href.replace(window.location.hash,`#/examine?ywbh=${this.ywbh}&ywxh=${this.ywxh}`)}`),
					shareType:sessionId
				})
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
	 .edit-div{
		 display: flex;
		 justify-content: flex-end;
		 align-items: center;
		 position: relative;
		 min-height: 35px;
		 .edit-btn{
			 position: fixed;
			 z-index: 5;
		 }
	 }
</style>

