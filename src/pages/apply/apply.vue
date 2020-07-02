<template>
    <div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			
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
								<bit-input label="成交价格" v-model="hd.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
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
									<bit-input disabled auto-grow label="登记代码" :value="applyData.yd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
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
									<bit-input disabled label="建筑面积" suffix="㎡" :value="applyData.yd_f.zhlist[0].hlist[0].jzmj"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="套内面积" suffix="㎡" :value="applyData.yd_f.zhlist[0].hlist[0].tnjzmj"></bit-input>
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
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 按钮 维护合同-->
			<template v-if="+applyCanNext!=1||this.ywbh==''">
				<div class="apply-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="4" lg="2">
								<bit-tip tip="请仔细核对以上填写的信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="goNextFn">下一步</v-btn>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>
			
			<!-- 从维护合同后返回 -->
			<template v-if="+applyCanNext==1&&this.ywbh!=''">
				<!-- 维护合同 -->
				<div class="apply-div">
					<div class="bit-title">
						<bit-title title="合同">
							<template slot="btn">
								<v-btn depressed text color="primary" @click="goNextFn">
									<span style="line-height: 20px;">修改合同></span>
								</v-btn>
							</template>
						</bit-title>
						<bit-tip tip="温馨提示:若要修改合同内容,请点击修改合同"></bit-tip>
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
								<v-btn class="mt-3" x-large block color="primary" @click="shareFn">已确认,分享二维码给购房人</v-btn>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>
			
			
		</v-form>
		<template v-if="isErr">
			<bit-empty tip="未获取到数据">
				<template v-slot:btn>
					<v-btn depressed small color="primary" @click="init">
						<v-icon size="18">mdi-refresh</v-icon>
						<span style="line-height: 20px;">刷新</span>
					</v-btn>
				</template>
			</bit-empty>
		</template>
		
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
			isLoad:true,
			isErr:false,
			applyCanNext:null,
			zjlbLoadSt:'',
			ywxh:'',
			ywbh:'',
			hdjdydm:'',
			applyData:{},
			hd:{},
			zjlbData:[]
	    }
	},
	async mounted() {
		this.ywxh = this.$route.query.ywxh;
		this.hdjdydm = this.$route.query.hdjdydm;
		await this.init();
	},
	async activated(){
		if(this.hdjdydm+''!= this.$route.query.hdjdydm+''||this.ywxh+'' != this.$route.query.ywxh+''){
			this.ywxh = this.$route.query.ywxh;
			this.hdjdydm = this.$route.query.hdjdydm;
			this.init();
		}else{
			let applyCanNext = await this.$bit.session.getItem('applyCanNext');
			console.log(applyCanNext)
			if(applyCanNext&&+applyCanNext==1){
				this.applyCanNext = applyCanNext;
				await this.getZjlbFn();
				console.log(this.ywbh)
			}
		}
		
	},
	async beforeRouteLeave(to,from,next){
		if(to.path=='/ctt/ht/qf'){
			await this.$bit.session.setItem('applyCanNext','1');
		}else{
			await this.$bit.session.removeItem('applyCanNext');
		}
		next();
	},
	methods:{
		//初始化
		async init(){
			this.isLoad = true;
			await this.$loading.show();
			await this.getApplyData();
			await this.$http.get('/ywdy/getYwdy',{params:{ywmcxh:this.ywxh}}).then(async res=>{
				console.log(77777,res)
			})
		},
		//获取房屋信息
		async getApplyData(){
			await this.$api.getHouseDetail({hdjdydm:this.hdjdydm}).then(async res=>{
				this.applyData = {...res};
				this.isLoad = false;
				this.isErr = false;
				await this.$loading.hide();
			}).catch(err=>{this.isLoad = false;this.isErr = true;})
		},
		//获取资料上传列表
		async getZjlbFn(){
			await this.$loading.show();
			await this.$api.getZjList({ywbh:this.ywbh}).then(async res => {
				this.zjlbData = res.seller;
				console.log(this.zjlbData)
				//循环拉取证件
				//....
				this.zjlbLoadSt = 'success';
				await this.$loading.hide();
			}).catch(err=>{});
		},
		//下一步 维护合同
		async goNextFn(){
			//先保存数据拿到业务编号 在跳转
			await document.activeElement.blur();
			if(this.$refs.form.validate()){
				await this.$loading.show();
				//组装数据
				this.applyData.ywxh = this.ywxh;
				this.applyData.ywbh = this.ywbh;
				this.applyData.hd = this.hd;
				console.log('提交的数据:',this.applyData)
				await this.$api.saveData(this.applyData).then(async res => {
					this.ywbh = res;
					//跳往合同维护
					this.$bit.router.push(`/ctt/ht/qf?ywbh=${this.ywbh}&zhbm=999`);
				}).catch(err=>{});
			}else{
				await this.$bit.scrollToErr();
			}
		},
		//确认同意
		async confirmFn() {
			await this.$loading.show();
			await this.$api.ywConfirm({ ywbh: this.ywbh, sfty: true }).then(async res => {
				await this.$loading.hide();
				await this.$message.success('分享成功!请等待其他权利人确认!');
				this.tipNeed = false;
				await this.$bit.router.back();
			});
		},
		//分享二维码
		async shareFn(){
			//先保存数据拿到业务编号 在跳转
			await document.activeElement.blur();
			if(this.$refs.form.validate()){
				await this.$loading.show();
				//组装数据
				let postData = {};
				this.applyData.ywxh = this.ywxh;
				this.applyData.ywbh = this.ywbh;
				console.log('提交的数据:',this.applyData)
				await this.$api.saveData(this.applyData).then(async res => {
					this.ywbh = res;
					//跳往合同维护
					this.$bit.router.replace('/share',{share:encodeURIComponent(`${window.location.href.replace(window.location.hash,`#/validatecode?ywbh=${this.ywbh}&ywxh=${this.ywxh}`)}`),ywbh:this.ywbh})
				}).catch(err=>{});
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
</style>
