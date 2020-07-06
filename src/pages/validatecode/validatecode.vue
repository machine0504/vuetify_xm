<template>
    <div class="page-validatecode pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			
			<!-- 活动 -->
			<template v-if="modulesData && modulesData.hd &&ywdy">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="活动"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="业务大类" :value="ywdy.ywdy.hdmc"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="业务细类" :items="ywdy.ywxl" item-text="hdmc" item-value="hdmc"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="成交价格" :value="modulesData.hd.cjjg"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登房 -->
			<template v-if="modulesData && modulesData.yd_f">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登房"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="登记代码" :value="modulesData.yd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="坐落" :value="modulesData.yd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="规划用途" :value="modulesData.yd_f.zhlist[0].hlist[0].ghyt"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="建筑结构" :value="modulesData.yd_f.zhlist[0].hlist[0].jzjg1"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="建筑面积" suffix="㎡" :value="modulesData.yd_f.zhlist[0].hlist[0].jzmj"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="套内面积" suffix="㎡" :value="modulesData.yd_f.zhlist[0].hlist[0].tnjzmj"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登人 -->
			<template v-if="modulesData && modulesData.yd_gr">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登人"></bit-title></div>
					<div class="modules-content" v-for="(yd, index) in modulesData.yd_gr" :key="'index1_' + index">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="名称" :value="yd.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="yd.zjlb" :value="yd.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="联系电话" :value="yd.lxdh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="所占份额" :value="yd.qlfe"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登权利（抵押权） -->
			<template v-if="modulesData && modulesData.yd_ql && modulesData.yd_ql.dyq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（抵押权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" :value="modulesData.yd_ql.dyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" :value="modulesData.yd_ql.dyq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登权利（所有权） -->
			<template v-if="modulesData && modulesData.yd_ql && modulesData.yd_ql.syq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（所有权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" :value="modulesData.yd_ql.syq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" :value="modulesData.yd_ql.syq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登权利（限制权） -->
			<template v-if="modulesData && modulesData.yd_ql && modulesData.yd_ql.xzq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（限制权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" :value="modulesData.yd_ql.xzq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" :value="modulesData.yd_ql.xzq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登权利（用益权） -->
			<template v-if="modulesData && modulesData.yd_ql && modulesData.yd_ql.yyq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（用益权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" :value="modulesData.yd_ql.yyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" :value="modulesData.yd_ql.yyq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 合同 -->
			<template>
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
			<template v-if="modulesData && modulesData.jd_f">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登房"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="登记代码" :value="modulesData.jd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="坐落" :value="modulesData.jd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="规划用途" :value="modulesData.jd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="建筑结构" :value="modulesData.jd_f.zhlist[0].hlist[0].jzjg1"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="建筑面积" suffix="㎡" :value="modulesData.jd_f.zhlist[0].hlist[0].jzmj"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="套内面积" suffix="㎡" :value="modulesData.jd_f.zhlist[0].hlist[0].tnjzmj"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登人 -->
			<template v-if="modulesData && modulesData.jd_gr">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登人"></bit-title></div>
					<div class="modules-content" v-for="(jd, index) in modulesData.jd_gr" :key="'index2_' + index">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="名称" :value="jd.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="jd.zjlb" :value="jd.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="联系电话" :value="grInfo.lxdh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="共有情况" v-model="jd.gyqk" :items="gyqkOpts" @change="gyqkChangeFn"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="jd.gyqk=='按份共有'"><bit-input label="所占份额" v-model="jd.qlfe" :rules="formRules.qlfeRules"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（抵押权） -->
			<template v-if="modulesData && modulesData.jd_ql && modulesData.jd_ql.dyq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（抵押权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" :value="modulesData.jd_ql.dyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" :value="modulesData.jd_ql.dyq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（所有权） -->
			<template v-if="modulesData && modulesData.jd_ql && modulesData.jd_ql.syq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（所有权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" :value="modulesData.jd_ql.syq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" :value="modulesData.jd_ql.syq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（限制权） -->
			<template v-if="modulesData && modulesData.jd_ql && modulesData.jd_ql.xzq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（限制权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" :value="modulesData.jd_ql.xzq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" :value="modulesData.jd_ql.xzq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（用益权） -->
			<template v-if="modulesData && modulesData.jd_ql && modulesData.jd_ql.yyq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（用益权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" :value="modulesData.jd_ql.yyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" :value="modulesData.jd_ql.yyq.qljsrq"></bit-date>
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
						<bit-title title="附件资料"></bit-title>
					</div>
					<div class="modules-content" v-for="(up, index) in zjlbData" :key="index">
						<div class="zj-title"><span>{{up.wjmc}}:</span></div>
						<up-load :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList"></up-load>
					</div>
				</div>
			</template>
			
			<!-- 按钮 -->
			<template>
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="4" lg="2">
								<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="saveFn">已确认,保存</v-btn>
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
			ywdy: null,
			hdjdydm: '',
			ywxh: '',
			ywbh: '',
			modulesData: {},
			hd:{},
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
				if(grInfo.zjhm!=this.grInfo.zjhm||this.ywbh+''!=this.$route.query.ywbh+''||this.ywxh+''!=this.$route.query.ywxh+'' ){
					this.grInfo = grInfo;
					this.ywbh = this.$route.query.ywbh;
					this.ywxh = this.$route.query.ywxh;
					this.hd = {};
					this.modulesData = {};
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
			this.getYwdyFn();
			await this.getDetailDataFn();
		},
		//根据ywbh获取详情
		async getDetailDataFn(){
			await this.$loading.show();
			await this.$api.queryDetailData({ywbh:this.ywbh}).then(async res1=>{
				this.ywxh = res1.ywxh;
				this.ywbh = res1.ywbh;
				this.modulesData = { ...res1 };
				//添加当前登录人为已登
				this.setGrToJdFn();
				//获取资料
				await this.$api.getZjList({ywbh:this.ywbh}).then(async res => {
					this.zjlbData = res.buyer;
					this.isLoad = false;
					this.isErr = false;
					console.log('数据:',this.modulesData)
					await this.$loading.hide();
				}).catch(async err=>{});
			}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//设置当前登录人为将登
		setGrToJdFn(){
			let isExist = false;
				let yyQlfe = 0;
				this.modulesData.jd_gr.forEach(val=>{
					yyQlfe = yyQlfe +(val.qlfe?(+val.qlfe):0);
					if(val.zjhm&&val.zjhm==this.grInfo.zjhm){
						isExist = true;
					}
				});
				if(!isExist){
					this.modulesData.jd_gr.push({
						grqch:this.grInfo.grqch,
						zjlb:'居民身份证',
						zjhm:this.grInfo.zjhm,
						lxdh:this.grInfo.lxdh,
						qlfe:100 - yyQlfe
					})
				}
				//共有情况 gyqkOpts
				if(this.modulesData.jd_gr.length==1){
					this.gyqkOpts = [{text:'单独所有',value:'单独所有'}]
				}else{
					this.gyqkOpts = [{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}]
				}
		},
		//共有情况change
		gyqkChangeFn(e){
			this.modulesData.jd_gr.forEach(val=>{
				val.gyqk = e;
				val.qlfe = val.qlfe+'';
			})
		},
		//根据ywxh 获取定义
		getYwdyFn(){
			this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(res=>{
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
		//保存业务
		async saveFn(){
			await document.activeElement.blur();
			if(this.$refs.form.validate()){
				await this.$loading.show();
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				this.modulesData.hd = this.hd;
				await this.$api.saveData(this.modulesData).then(async res=>{
					this.ywbh = res;
					await this.$loading.hide();
					this.$message.success('保存成功');
					this.$bit.router.back();
				}).catch(async err=>{})
			}else{
				await this.$bit.scrollToErr();
			}
			
		},
		
		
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

