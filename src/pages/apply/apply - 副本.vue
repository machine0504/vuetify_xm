<template>
    <div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation>
			
			<!-- 房屋信息 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="房屋信息"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text>
							<span style="font-size: 16px;word-break: break-all;">坐落: {{house.zl}}; 面积: {{house.jzmj}}㎡</span>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 已登人 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="已登"></bit-title></div>
				<div class="apply-content" v-for="(yd,index) in yideng" :key="index">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="已登人" :value="yd.grqch"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="证件号码" :value="yd.zjhm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="联系电话" v-model="yd.lxdh"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 将登 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="业务信息"></bit-title></div>
				<div class="apply-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<!-- 已登方 -->
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="成交金额" v-model="bussinfo.cjjg" suffix="元"  :rules="formRules.moneyRules"></bit-input>
								</v-col>
								<!-- 贷款 -->
								<template v-if="bussinfo.sfxydk == '是'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="首付款金额" v-model="bussinfo.ht_dk_sfk" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date label="首付款时间" v-model="bussinfo.ht_zjjg_scsksj"></bit-date>
									</v-col>
								</template>
								<!-- 不贷款 -->
								<template v-if="bussinfo.sfxydk == '否'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="付款时间" v-model="bussinfo.ht_zjjg_scsksj" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
								</template>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="收款方姓名" v-model="bussinfo.sk_skr" :items="skfOpts"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="收款方银行卡号" v-model="bussinfo.sk_skryhzh" :rules="formRules.bankRules"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="收款方银行开户行" auto-grow v-model="bussinfo.sk_skrkhh" :rules="formRules.NOEmpty"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="资金监管金额" v-model="bussinfo.ht_zjjg_jgje" suffix="元" :rules="formRules.moneyRules"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="资金监管银行名称" v-model="bussinfo.ht_zjjg_khyh" :items="zjjgOpts"></bit-select>
								</v-col>
								
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 上传资料 拉取-->
			<template v-if="zjlbLoadSt!='success'">
				<div class="apply-div">
					<div class="bit-title">
						<bit-title title="上传资料"></bit-title>
						<bit-tip tip="因资料数据需从证件库拉取,请耐心等待!"></bit-tip>
					</div>
					<!-- 骨架加载 -->
					 <v-skeleton-loader class="bit-skeleton-title mx-0" type="heading" ></v-skeleton-loader>
					 <v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2" ></v-skeleton-loader>
					 <v-skeleton-loader class="bit-skeleton-title mx-0" type="heading" ></v-skeleton-loader>
					 <v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2" ></v-skeleton-loader>
				</div>
			</template>
			<!-- 上传资料 拉取-->
			<template v-if="zjlbLoadSt=='success'">
				<div class="apply-div" v-for="(up, index) in zjlbData" :key="index">
					<div class="bit-title"><bit-title :title="up.wjmc"></bit-title></div>
					<div class="apply-content">
						<up-load :imgdata="up.uploadList" @add="addZjlbFn($event,up)" @del="delZjlbFn($event,index,up)"></up-load>
					</div>
				</div>
			</template>
			
			<!-- 按钮 -->
			<div class="apply-div">
				<div class="btn-div">
					<v-row justify="center">
						<v-col cols="12" sm="8" md="4" lg="2">
							<bit-tip tip="请仔细核对以上填写的信息真实有效" center nowrap></bit-tip>
							<v-btn class="mt-3" x-large block color="primary" @click="saveFn">已确认,分享二维码</v-btn>
						</v-col>
					</v-row>
				</div>
			</div>
			
		</v-form>
		
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/test';
export default {
    components:{upLoad},
	data(){
	    return{
			grInfo: this.$store.getters['userInfo/get'],
			formRules,
			isLoad:true,
			zjlbLoadSt:'',
			ywxh:'',
			ywbh:'',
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
	methods:{
		//初始化
		async init(){
			await this.$loading.show();
			await this.getApplyData();
			this.getZjlbFn();
		},
		//获取房屋信息
		async getApplyData(){
			await this.$http.post('businesslpb/getHouseDetail',{hdjdydm:this.hdjdydm}).then(async res=>{
				this.house = res.h[0];
				this.yideng = res.gr;
				await this.skfOptsFn();
				this.isLoad = false;
				await this.$loading.hide();
			})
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
		getZjlbFn(){
			this.$http.get(`/file/getUploadListByYwxh?ywxh=${this.ywxh}`,{bitload:false}).then(res=>{
				if(res.length>1){
					res.forEach(val=>{
						val.uploadList = [];
						if(val.shm=='卖方'){
							this.zjlbData.push(val)
						}
					})
				}else{
					this.zjlbData = res;
				}
				console.log(this.zjlbData)
				//循环拉取证件
				//....
				this.zjlbLoadSt = 'success';
			})
		},
		//上传资料
		addZjlbFn(e,item){
			console.log('add:',item)
			// "/file/upload" zjxh, ywbh,zjmc: this.wjmc,imgdata: dataURL.split(",")[1]
			//最后保存数据的时候在提交
			item.uploadList.push({
				zjlj:'data:image/jpg;base64,'+e
			})
		},
		//删除资料
		delZjlbFn(e,index,item){
			console.log('del:',e,index,item)
			///file/delete?id=${item}
			if(!e.id){
				item.uploadList.splice(index,1);
			}
		},
		//保存上传业务
		async saveFn(){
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
					//确认同意
					await this.$api.ywConfirm({ ywbh: this.ywbh, sfty: true }).then(async res => {
						//分享二维码
						await this.shareFn();
					}).catch(err=>{});
				}).catch(err=>{});
			}else{
				await this.$bit.scrollToErr();
			}
		},
		//确认同意
		async confirmFn() {
			// await this.$loading.show();
			// await this.$api.ywConfirm({ ywbh: this.ywbh, sfty: true }).then(async res => {
			// 	await this.$loading.hide();
			// 	await this.$message.success('分享成功!请等待其他权利人确认!');
			// 	this.tipNeed = false;
			// 	await this.$bit.router.back();
			// });
		},
		//分享二维码
		async shareFn(){
			await this.$api.getQRCode({ ywbh: this.ywbh }).then(async res => {
				await this.$loading.hide();
				await this.$message.success('分享成功!');
				await this.$bit.session.setItem('lscode',res.code);
				//await this.$bit.router.back();
			});
		}
	}
	
}
</script>
<style lang="scss" scoped>
    .apply-content{
		margin: 8px auto;
	}
</style>
