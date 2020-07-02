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
				<div class="bit-title"><bit-title title="将登人"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="名称" v-model="applyData.jd_gr[0].grqch"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="身份证" v-model="applyData.jd_gr[0].zjhm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="联系电话" v-model="applyData.jd_gr[0].lxdh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select disabled label="共有方式" v-model="applyData.jd_gr[0].gyqk" :items="[{text:'单独所有',value:'单独所有'}]"></bit-select>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 查看合同 -->
			<div class="validatecode-div">
				<div class="bit-title">
					<bit-title title="合同">
						<template slot="btn">
							<v-btn depressed text color="primary" @click="goNextFn">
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
			
			<!-- 将登权利 抵押权-->
			<div class="apply-div" v-if="+ywxh==13123&&grInfo.dwinfo.dwlb=='银行'">
				<div class="bit-title"><bit-title title="将登权利(抵押权)"></bit-title></div>
				<div class="apply-content">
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
									<bit-input label="债权数额" v-model="jd_ql.dyq.cjje" suffix="元" :rules="formRules.moneyRules"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 意见内容 -->
			<div class="apply-div" v-if="+ywxh==13123&&grInfo.dwinfo.dwlb=='银行'">
				<div class="bit-title"><bit-title title="意见内容"></bit-title></div>
				<div class="apply-content">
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
									<bit-input class="mb-1" auto-grow :error="yijian.error" rows="4" v-model="yijian.val" placeholder="请输入意见内容!"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 按钮 -->
			<div class="apply-div" v-if="+ywxh==13123&&grInfo.dwinfo.dwlb=='银行'">
				<div class="btn-div">
					<v-row justify="center">
						<v-col cols="12" sm="8" md="5" lg="3"  >
							<div class="my-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
								<v-btn x-large color="error" width="46%" @click="ysDisagreeFn">返回</v-btn>
								<v-btn x-large color="primary" width="46%" @click="ysAgreeFn">提交</v-btn>
							</div>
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
		console.log(this.grInfo)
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
		goNextFn(){
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(baseUrlProcess.baseUrlProcess + '/export/file/download?id=1005&ywbh='+this.ywbh)});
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
				this.applyData.jd_ql.dyq = this.jd_ql.dyq
				this.applyData.jd_gr.push({
					qllb:'抵押权',
					grlb:'企业',
					grqch:this.grInfo.dwinfo.dwqch,
					zjlb:this.grInfo.dwinfo.zjlb,
					zjhm:this.grInfo.dwinfo.zjhm,
				})
				if(+this.ywxh==13123&&this.grInfo.dwinfo.dwlb=='银行'){
					// console.log(this.applyData)
					await this.$api.saveData(this.applyData).then(async res=>{
						await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:(this.yijian.val!='')?this.yijian.val:'同意'}).then(async res => {
							await this.$loading.hide();
							this.$message.success('提交成功!');
							this.$bit.router.replace('/index');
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
    .apply-content{
		margin: 8px auto;
	}
	.zj-title{
		padding: 0 10px;
		color: #999;
	}
	.l0{
		letter-spacing: 0 !important;
	}
</style>
