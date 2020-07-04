<template>
    <div class="page-validatecode pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation>
			
			<!-- 活动 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="活动"></bit-title></div>
				<v-card outlined>
					<v-card-text class="pa-2 pb-3">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="业务大类" value="预购商品房转移"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="业务小类" value="商品房买卖"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="成交价格" :value="applyData.yd_ql.syq.cjjg" suffix="元"></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</div>
			
			<!-- 已登物 -->
			<div class="apply-div" v-if="applyData.yd_f">
				<div class="bit-title"><bit-title title="已登房屋"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="单元代码" :value="applyData.yd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="坐落" :value="applyData.yd_f.zhlist[0].hlist[0].zl"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="规划用途" :value="applyData.yd_f.zhlist[0].hlist[0].ghyt"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="建筑结构" :value="applyData.yd_f.zhlist[0].hlist[0].jzjg1"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="建筑面积" :value="applyData.yd_f.zhlist[0].hlist[0].jzmj"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="套内面积" :value="applyData.yd_f.zhlist[0].hlist[0].tnjzmj"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 已登人 -->
			<div class="apply-div" v-if="applyData.yd_gr">
				<div class="bit-title"><bit-title title="已登人"></bit-title></div>
				<div class="apply-content" v-for="(yd,index) in applyData.yd_gr" :key="'index1_'+index">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="名称" :value="yd.grqch"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled :label="yd.zjlb" :value="yd.zjhm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="联系电话" :value="grInfo.lxdh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="所占份额" :value="yd.qlfe"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 已登权利 所有权-->
			<div class="apply-div" v-if="applyData.yd_ql.syq">
				<div class="bit-title"><bit-title title="已登权利(所有权)"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-date disabled label="起始日期" :value="applyData.yd_ql.syq.qlqsrq"></bit-date>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-date disabled label="结束日期" :value="applyData.yd_ql.syq.qljsrq"></bit-date>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			
			<!-- 将登人 -->
			<div class="apply-div" v-if="applyData.jd_gr.length>0">
				<div class="bit-title"><bit-title title="将登人(所有权)"></bit-title></div>
				<template  v-for="(jd,index) in applyData.jd_gr">
					<div class="apply-content" :key="index" v-if="jd.qllb!='抵押权'">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="名称" v-model="jd.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="身份证" v-model="jd.zjhm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="联系电话" v-model="jd.lxdh"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select disabled label="共有方式" v-model="jd.gyqk" :items="[{text:'单独所有',value:'单独所有'}]"></bit-select>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</template>
			</div>
			<!-- 将登人 -->
			<div class="apply-div" v-if="applyData.jd_gr.length>0">
				<div class="bit-title"><bit-title title="将登人(抵押权)"></bit-title></div>
				<template  v-for="(jd,index) in applyData.jd_gr">
					<div class="apply-content" :key="index" v-if="jd.qllb=='抵押权'">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="名称" v-model="jd.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled :label="jd.zjlb" v-model="jd.zjhm"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</template>
			</div>
			<!-- 将登权利 抵押权-->
			<div class="apply-div" v-if="applyData.jd_ql&&applyData.jd_ql.dyq">
				<div class="bit-title"><bit-title title="将登权利(抵押权)"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-date disabled label="起始日期" :value="applyData.jd_ql.dyq.qlqsrq"></bit-date>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-date disabled label="结束日期" :value="applyData.jd_ql.dyq.qljsrq"></bit-date>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="债权数额" :value="applyData.jd_ql.dyq.cjjg" suffix="元"></bit-input>
								</v-col>
								
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 维护合同 -->
			<div class="validatecode-div">
				<div class="bit-title">
					<bit-title title="合同">
						<template slot="btn">
							<v-btn depressed text color="primary" @click="goContractFn">
								<span style="line-height: 20px;">查看合同></span>
							</v-btn>
						</template>
					</bit-title>
					<bit-tip tip="温馨提示:请确认合同信息如实有效!"></bit-tip>
				</div>
			</div>
			<!-- 上传资料 拉取-->
			<div class="apply-div">
				<div class="bit-title">
					<bit-title title="附件资料"></bit-title>
				</div>
				<template v-if="zjlbLoadSt!='success'">
					<!-- 骨架加载 -->
					 <v-skeleton-loader class="bit-skeleton-title mx-0" type="heading" ></v-skeleton-loader>
					 <v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2" ></v-skeleton-loader>
					 <v-skeleton-loader class="bit-skeleton-title mx-0" type="heading" ></v-skeleton-loader>
					 <v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2" ></v-skeleton-loader>
				</template>
				<template v-if="zjlbLoadSt=='success'">
					<div class="apply-content" v-for="(up, index) in zjlbData" :key="index">
						<div class="zj-title"><span>{{up.wjmc}}({{up.lb}}上传):</span></div>
						<up-load :display="false" :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList"></up-load>
					</div>
				</template>	
			</div>
			
			<!-- 按钮 -->
			<div class="apply-div">
				<div class="btn-div">
					<v-row justify="center">
						<v-col cols="12" sm="8" md="4" lg="2"  v-if="applyData.hd&&applyData.hd.hdmc=='申请'&&+applyData.hd.cjrxh==+grInfo.grxh&&applyData.jd_gr.length>0">
							<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
							<v-btn class="mt-3" x-large block color="primary" @click="submitFn">提交有关管理部门审核</v-btn>
						</v-col>
						<v-col cols="12" sm="8" md="4" lg="2" v-if="applyData.hd&&applyData.hd.hdmc=='申请'&&+applyData.hd.cjrxh==+grInfo.grxh&&applyData.jd_gr.length==0">
							<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
							<v-btn class="mt-3" x-large block color="primary" @click="shareFn">分享二维码给购房人</v-btn>
						</v-col>
						<v-col cols="12" sm="8" md="4" lg="2" v-if="applyData.hd&&applyData.hd.hdmc=='抵押信息录入'&&applyData.jd_gr.length>0&&this.ywdy.hddy.hdczqllb.indexOf('抵押')!=-1">
							<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
							<v-btn class="mt-3" x-large block color="primary" @click="shareToBankFn">分享二维码给银行</v-btn>
						</v-col>
					</v-row>
				</div>
			</div>
			
			
		</v-form>
		
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/index';
import baseUrlProcess from '@/common/baseurl.js';
export default {
    components:{upLoad},
	data(){
	    return{
			grInfo: this.$store.getters['userInfo/get'],
			formRules,
			isLoad:true,
			zjlbLoadSt:'',
			ywbh:'',
			ywxh:'',
			applyData:{},
			zjlbData:[]
	    }
	},
	created(){
		if(!this.$bit.storage.getItem('isToken')){
			return false;
		}
	},
	async mounted() {
		if(this.$route.query.ywbh){
			this.ywbh = this.$route.query.ywbh;
			await this.init();
		}
	},
	async activated(){
		if(this.ywbh+''!=this.$route.query.ywbh+''){
			this.ywbh = this.$route.query.ywbh;
			await this.init();
		}
	},
	methods:{
		//初始化
		async init(){
			this.isLoad = true;
			await this.$loading.show();
			this.getBusinessDataFn();
			this.getZjlbFn();
		},
		//根据业务编号获取信息
		async getBusinessDataFn(){
			await this.$api.queryDetailData({ywbh:this.ywbh}).then(async res=>{
				this.ywbh=res.ywbh;
				this.ywxh=res.ywxh;
				this.applyData = {...res};
				await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
				}).catch(async err => {});
				this.isLoad = false;
				await this.$loading.hide();
			}).catch(err=>{})
		},
		//获取资料上传列表
		async getZjlbFn(){
			await this.$api.getZjList({ywbh:this.ywbh}).then(async res => {
				this.zjlbData = res.total;
				this.zjlbLoadSt = 'success';
			}).catch(err=>{});
		},
		//查看合同
		goContractFn(){
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(baseUrlProcess.baseUrlProcess + '/export/file/download?id=1005&ywbh='+this.ywbh)});
		},
		//分享二维码给购房人
		async shareFn(){
			await document.activeElement.blur();
			let shareConfig = {
				config1:'坐落:',
				config2:this.applyData.yd_f.zhlist[0].hlist[0].zl,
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
					config2:this.applyData.yd_f.zhlist[0].hlist[0].zl,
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
    .apply-content{
		margin: 8px auto;
	}
	.zj-title{
		padding: 0 10px;
		color: #999;
	}
</style>
