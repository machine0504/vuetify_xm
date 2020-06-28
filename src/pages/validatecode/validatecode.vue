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
								<bit-input disabled auto-grow label="业务大类" value="商品现房：网签资管备案|收款|登记新建"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="业务小类" value="商品现房：网签资管备案|收款|登记新建"></bit-input>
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
			
			<!-- 已登权利 -->
			<div class="apply-div" v-if="applyData.yd_ql">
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
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="成交价格" :value="applyData.yd_ql.syq.pgjg"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="评估价格" :value="applyData.yd_ql.syq.cjjg"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 将登人 -->
			<div class="apply-div" v-if="applyData.yd_gr">
				<div class="bit-title"><bit-title title="将登人"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="名称" v-model="applyData.jd_gr[0].grqch" :value="grInfo.grqch"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="身份证" v-model="applyData.jd_gr[0].zjhm" :value="grInfo.zjhm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="联系电话" v-model="applyData.jd_gr[0].lxdh" :value="grInfo.lxdh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="所占份额" v-model="applyData.jd_gr[0].qlfe"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 已登权利 -->
			<div class="apply-div" v-if="applyData.yd_ql">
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
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="成交价格" :value="applyData.yd_ql.syq.pgjg"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="评估价格" :value="applyData.yd_ql.syq.cjjg"></bit-input>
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
							<v-btn depressed text color="primary">
								<span style="line-height: 20px;">填写合同></span>
							</v-btn>
						</template>
					</bit-title>
					<bit-tip tip="温馨提示:请点击填写合同,并如实填写相关信息!"></bit-tip>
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
						<div class="zj-title"><span>{{up.wjmc}}:</span></div>
						<up-load :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList"></up-load>
					</div>
				</template>	
			</div>
			
			<!-- 按钮 -->
			<div class="apply-div">
				<div class="btn-div">
					<v-row justify="center">
						<v-col cols="12" sm="8" md="4" lg="2">
							<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
							<v-btn class="mt-3" x-large block color="primary" @click="saveFn">已确认,保存</v-btn>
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
export default {
    components:{upLoad},
	data(){
	    return{
			grInfo: this.$store.getters['userInfo/get'],
			formRules,
			isLoad:false,
			validatecodeCanNext:null,
			zjlbLoadSt:'',
			code:'',
			ywbh:'',
			applyData:{
				hd:null,
				yd_gr:null,
				jd_gr:null,
				yd_h:null,
				jd_h:null,
				yd_ql:null,
				jd_ql:null
			},
			zjlbData:[]
	    }
	},
	async mounted() {
		if(this.$route.query.code){
			this.code = this.$route.query.code;
			await this.init();
		}
	},
	async beforeRouteLeave(to,from,next){
		if(to.path=='/ctt/ht/qf'){
			await this.$bit.session.setItem('validatecodeCanNext','1');
		}
		next();
	},
	methods:{
		//初始化
		async init(){
			await this.$loading.show();
			await this.getBusinessDataFn();
			this.getZjlbFn();
		},
		//根据code获取信息
		async getBusinessDataFn(){
			await this.$http.get(`/v2/business/queryDetailData?ywbh=${this.code}`).then(async res=>{
				this.ywbh=res.ywbh;
				this.applyData = res;
				this.isLoad = false;
				console.log(this.grInfo)
				await this.$loading.hide();
			})
		},
		//获取资料上传列表
		async getZjlbFn(){
			await this.$loading.show();
			await this.$api.getZjList({ywbh:'2020062700011'}).then(async res => {
				this.zjlbData = res.buyer;
				this.zjlbLoadSt = 'success';
				await this.$loading.hide();
			}).catch(err=>{});
		},
		//保存
		async saveFn(){
			await document.activeElement.blur();
			if(+this.validatecodeCanNext==1){
				if(this.$refs.form.validate()){
					console.log('提交的数据:',this.applyData)
				}else{
					await this.$bit.scrollToErr();
				}
			}else{
				await this.$message.warning('请点击填写合同,并如实填写相关信息!');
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
