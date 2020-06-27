<template>
    <div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation>
			
			<!-- 活动 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="活动"></bit-title></div>
				<v-card outlined>
					<v-card-text class="pa-2 pb-3">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input label="业务编号" value="202006240002"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input label="业务大类" value=""></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input label="业务小类" value=""></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input label="持证方式" value="单独持证"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input label="共有方式" value="单独所有"></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</div>
			
			<!-- 已登人 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="已登人"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="名称" value="恒大集团铜陵分公司"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="统一代码" value="513021198907262174"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="联系电话" value="13880605025"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="所占份额" value="100%"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 将登人 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="将登人"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="名称" value="静静"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="身份证" value="513021198907262184"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="联系电话" value="13880605025"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="所占份额" value=""></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 已登物 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="已登房屋"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="不动产单元号" value="1102015215255"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="坐落" value="义安区伯爵世家酒店1101"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="规划用途" :items="[{value:'住宅',text:'住宅'},{value:'商用',text:'商用'}]"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="建筑结构" :items="[{value:'钢筋混泥土',text:'钢筋混泥土'}]"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="建筑面积" value="110.55" suffix="㎡"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="套内面积" value="86.55" suffix="㎡"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 将登物 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="将登房屋"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="不动产单元号" value=""></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="坐落" value=""></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="规划用途1" :items="[{value:'住宅',text:'住宅'},{value:'商用',text:'商用'}]"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="建筑结构" :items="[{value:'钢筋混泥土',text:'钢筋混泥土'}]"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="建筑面积" value="" suffix="㎡"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="套内面积" value="" suffix="㎡"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 已登权利 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="已登权利(所有权)"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-date label="起始日期" value="1989-07-26"></bit-date>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-date label="结束日期" value="2021-06-21"></bit-date>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="成交价格" value="1145283.00" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="评估价格" value="1200000.00" suffix="元"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 将登权利 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="将登权利(所有权)"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-date label="起始日期" value=""></bit-date>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-date label="结束日期" value=""></bit-date>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="成交价格" value="" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="评估价格" value="" suffix="元"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 按钮 维护合同-->
			<template v-if="+applyCanNext!=1">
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
			<template v-if="+applyCanNext==1">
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
						<!-- <div class="apply-content" v-for="(up, index) in zjlbData" :key="index">
							<div class="zj-title"><span>{{up.wjmc}}:</span></div>
							<up-load :imgdata="up.uploadList" @add="addZjlbFn($event,up)" @del="delZjlbFn($event,index,up)"></up-load>
						</div> -->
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
								<bit-tip tip="请仔细核对以上填写的信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="shareFn">已确认,分享二维码</v-btn>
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
export default {
    components:{upLoad},
	data(){
	    return{
			grInfo: this.$store.getters['userInfo/get'],
			formRules,
			isLoad:true,
			applyCanNext:null,
			zjlbLoadSt:'',
			ywxh:'',
			ywbh:'2020062700011',
			hdjdydm:'',
			house:null,
			yideng:[],
			bussinfo:{sfxydk:'是'},
			skfOpts:[],
			zjjgOpts: [
				{ value: '中国农业银行铜陵分行营业部', text: '中国农业银行铜陵分行营业部' },
				{ value: '中国工商银行铜陵牡丹支行', text: '中国工商银行铜陵牡丹支行' },
				{ value: '中国银行铜陵市长新支行', text: '中国银行铜陵市长新支行' },
				{ value: '中国建设银行红星所', text: '中国建设银行红星所' },
				{ value: '中国建设银行铜陵分行开发区支行', text: '中国建设银行铜陵分行开发区支行' }
			],
			zjlbData:[]
	    }
	},
	async mounted() {
		this.ywxh = this.$route.query.ywxh;
		this.hdjdydm = this.$route.query.hdjdydm;
		await this.init();
	},
	async activated(){
		let applyCanNext = await this.$bit.session.getItem('applyCanNext');
		if(this.applyCanNext!==1&&+applyCanNext==1){
			this.applyCanNext = applyCanNext;
			await this.getZjlbFn();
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
			await this.$loading.show();
			await this.getApplyData();
			//this.getZjlbFn();
		},
		//获取房屋信息
		async getApplyData(){
			await this.$http.post('businesslpb/getHouseDetail',{hdjdydm:this.hdjdydm}).then(async res=>{
				this.house = res.h[0];
				this.yideng = res.gr;
				await this.skfOptsFn();
				this.isLoad = false;
				await this.$loading.hide();
			}).catch(err=>{this.isLoad = false;})
		},
		//收款方选项
		skfOptsFn() {
			this.yideng.forEach(val => {
				val.jtcy=[];
				let lsObj = {
					value: val.grqch,
					text: val.grqch
				};
				this.skfOpts.push(lsObj);
			});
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
			this.$bit.router.push(`/ctt/ht/qf?ywbh=${this.ywbh}`);
			return false
			//先保存数据拿到业务编号 在跳转
			await document.activeElement.blur();
			if(this.$refs.form.validate()){
				await this.$loading.show();
				//组装数据
				let postData = {};
				//业务序号
				postData['ywxh'] = this.ywxh;
				//业务编号
				if (this.ywbh) {
					postData['ywbh'] = this.ywbh;
				}
				//房屋信息
				postData['house'] = this.house;
				//已登
				postData['yideng'] = this.yideng;
				//交易信息
				postData['bussinfo'] = this.bussinfo;
				console.log('提交的数据:',postData)
				await this.$api.sellerSubmit(postData).then(async res => {
					this.ywbh = res;
					//跳往合同维护
					this.$bit.router.push(`/ctt/ht/qf?ywbh=${this.ywbh}`);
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
				//业务序号
				postData['ywxh'] = this.ywxh;
				//业务编号
				if (this.ywbh) {
					postData['ywbh'] = this.ywbh;
				}
				//房屋信息
				postData['house'] = this.house;
				//已登
				postData['yideng'] = this.yideng;
				//交易信息
				postData['bussinfo'] = this.bussinfo;
				console.log('提交的数据:',postData)
				this.$bit.router.push('/share',{share:encodeURIComponent(`http://192.168.125.25:8080/#/validatecode?ywbh=${this.ywbh}`)})
				await this.$api.sellerSubmit(postData).then(async res => {
					this.ywbh = res;
					await this.$api.ywConfirm({ ywbh: this.ywbh, sfty: true }).then(async res => {
						await this.$api.getQRCode({ ywbh: this.ywbh }).then(async res => {
							await this.$bit.session.setItem('lscode',res.code);
							await this.$loading.hide();
							await this.$message.success('分享成功!');
							await this.$bit.router.back();
						});
					}).catch(err=>{});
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
