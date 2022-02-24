<template>
	<!-- 资金托管 -->
	<div class="modules-div" v-if="show">
		<v-form ref="form_zjjg" lazy-validation>
			<div class="bit-title">
				<bit-title v-if="!notitle" :title="title"></bit-title>
				<span class="tip-span" style="color:#B71C1C">主动放弃资金托管,产生的资金纠纷,需要自行承担。为了您的资金安全,请进行资金托管。</span>
			</div>
			<v-btn v-if="zjjgxz" style="float: right;position: relative;left: 0%;" @click="printHt" fixed fab bottom right dark class="btn_fab_r_3" color="green">
				预览
			</v-btn>
			<div style="margin-left:13px;color:#ff5252;font-weight:bold">是否自愿接受资金托管</div>
			<v-radio-group v-model="firstval" @change="selectType(firstval)" :disabled="!canEdit()" dense style="margin-left:26px">
				<v-radio :value="item.value" v-for="(item,i) in zyzjjg" :key="i" color="red">
					<template v-slot:label>
						<div><strong class="error--text">{{item.text}}</strong></div>
					</template>
				</v-radio>
			</v-radio-group>
			<template v-if="zjjgxz">
				<div class="modules-content">
					<v-card outlined>
						<v-card-text class="pa-1 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											:disabled="!canEdit()"
											:required="required"
											label="托管银行" 
											v-model="data.zjjg.jgxx.dwxh"
											:items="jgyhData"
											itemText="dwqch"
											itemValue="dwxh"
											:rules="required?formRules.NOEmpty:[]"
											noDefault
											@change="yhChange"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<template v-if="isStaff==='是'&&$bitconfig.showWY()">
											<bit-input-2
												:disabled="!canEdit()"
												:required="required"
												auto-grow 
												uppercase
												label="托管金额" 
												suffix="万元"
												v-model="data.zjjg.jgxx.cjjg"
												:rules="formRules.NOEmpty"
												@blur="jgpd"
											></bit-input-2>
										</template>
										<template v-else>
											<bit-input
												:disabled="!canEdit()"
												:required="required"
												auto-grow 
												uppercase
												label="托管金额" 
												suffix="元"
												v-model="data.zjjg.jgxx.cjjg"
												:rules="formRules.NOEmpty"
												@blur="jgpd"
											></bit-input>
										</template>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="true"
											:required="required"
											label="托管子账号户名" 
											v-model="data.zjjg.jgzhmc"
											auto-grow
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="true"
											:required="required"
											label="托管子账号" 
											v-model="data.zjjg.jgzzh"
											auto-grow
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="true"
											:required="required"
											label="托管子账号余额" 
											v-model="data.zjjg.zzhye"
											auto-grow 
											uppercase
											suffix="元"
										></bit-input>
									</v-col>
								</template>
								<template v-if="yd_gr_data.length>0&&confirm.isYD=='是'||confirm.isStaff=='是'||confirm.isJJr=='是'||gzry">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											:disabled="!canEdit()"
											:required="required"
											:label="configName.ydStr+'开户名称'" 
											v-model="data.zjjg.ydzhxx.grqch"
											:items="yd_gr_data"
											itemText="grqch"
											itemValue="grqch"
											:rules="required?formRules.NOEmpty:[]"
											noDefault
											@change="ydChange"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="!canEdit()"
											:required="required"
											auto-grow 
											:label="configName.ydStr+'开户银行'"  
											v-model="data.zjjg.ydzhxx.khyh"
											:rules="required?formRules.NOEmpty:[]"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!canEdit()"
											:required="required"
											auto-grow 
											:label="configName.ydStr+'银行账号'"  
											v-model="data.zjjg.ydzhxx.yhzh"
											:rules="required?formRules.NOEmpty:[]"
										></bit-input>
									</v-col>
								</template>
								<template v-if="jd_gr_data.length>0&&confirm.isJD=='是'||confirm.isStaff=='是'||confirm.isJJr=='是'||gzry">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											:disabled="!(canEditJD()||canEdit())"
											:required="required"
											:label="configName.jdStr+'开户名称'"
											v-model="data.zjjg.jdzhxx.grqch"
											:items="jd_gr_data"
											itemText="grqch"
											itemValue="grqch"
											:rules="required?formRules.NOEmpty:[]"
											noDefault
											@change="jdChange"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!(canEditJD()||canEdit())"
											:required="required"
											auto-grow 
											:label="configName.jdStr+'开户银行'"
											v-model="data.zjjg.jdzhxx.khyh"
											:rules="required?formRules.NOEmpty:[]"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!(canEditJD()||canEdit())"
											:required="required"
											auto-grow 
											:label="configName.jdStr+'银行账号'"
											v-model="data.zjjg.jdzhxx.yhzh"
											:rules="required?formRules.NOEmpty:[]"
										></bit-input>
									</v-col>
								</template>	
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</template>
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'zjjg',
	props: {
		config: {
			type: Object,
			default: () => {
				return {};
			}
		},
		configName:{
			type: Object,
			default: () => {
				return {};
			}
		},
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
		confirm: {
			type: Object,
			default: () => {
				return {};
			}
		},
		title: {
			type: String,
			default: ''
		},
		ywbh: {
			type: [String, Number],
			default: ''
		},
		ywdy: {
			type: Object,
			default: () => {
				return {};
			}
		},
		notitle: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		}
	},
	components: {},
	data() {
		return {
			//北海资金托管默认要选择方式
			zjjgxz:true,
			//
			show:false,
			formRules,
			nameExit,
			jgyhData:[],
			yd_gr_data:[],
			jd_gr_data:[],
			required:false,
			isMiddleman:this.$bit.isMiddlemanFn(this.data,this.ywdy.hddy),
			isStaff:this.$bit.isStaffFn(this.data,this.ywdy.hddy),
			isAgent:this.$bit.isAgentFn(this.data,this.ywdy.hddy),
			// 9.26
			zyzjjg:[{ text: '自愿接受资金托管', value: '自愿接受资金托管' }, { text: '自愿放弃资金托管', value: '自愿放弃资金托管' }],
			firstval:'',
			//工作人员可以查看 买卖双方信息
			gzry:false
		};
	},
	async created() {
		console.log(5455111,this.confirm)
		this.firstval=this.zyzjjg[0].value
		let dqdwlb=JSON.parse(localStorage.getItem('_userinfo')).dqdwlb
		if(dqdwlb.indexOf('住建')!=-1||dqdwlb.indexOf('资规')!=-1){
			this.gzry=true
		}
		if(this.data.zjjg.jgxx.cjjg){//判断用户是否已经填了监管信息 如若填了 则不展示下拉框选项 9.26 李祥 北海需求
			this.firstval='自愿接受资金托管'
		}else{
			if(!this.canEdit()){
				this.zjjgxz=false
				this.firstval='自愿放弃资金托管'
			}
		}
		await this.getDwListByDwlb();
		//await this.yhDataFn();
		await this.ydDataFn();
		await this.jdDataFn();
		console.log('资金托管可编辑:',this.canEdit(),this.canEditYD(),this.canEditJD())
	},
	watch: {},
	mounted() {},
	methods: {
		//radio选择值
		selectType(e){
			if(e=='自愿接受资金托管'){
				this.zjjgxz=true
			}else if(e=='自愿放弃资金托管'){
				this.zjjgxz=false
			}
		},
		//9.26 zjjg选择
		jgpd(){
			if(this.data.zjjg.jgxx.cjjg>this.data.yd_ql.syq[0].cjjg){
				this.$confirm('托管金额不能大于成交价格!',[
					{
						text:'知道了',
						onPress:()=>{
							this.data.zjjg.jgxx.cjjg=''
						}
					}
				])
			}
		},
		// zjjgChange(e){
		// 	if(e=='自愿接受资金托管'){
		// 		this.zjjgxz=true
		// 	}else{
		// 		this.zjjgxz=false
		// 	}
		// },
		//11.25增加资金监管协议预览
		printHt(){
			let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=17&id=52120&ywbh=${this.ywbh}`
			const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl)
			console.log(allUrl)
			this.$router.push(allUrl) 
		},
		//获取资金托管银行
		async getDwListByDwlb(){
			await this.$loading.show();
			await this.$api.getDwListByDwlb({dwlb:'监管银行'}).then(async res=>{
				this.jgyhData = [{dwqch:'请选择托管银行',khyh:'请选择托管银行',dwxh:''},...res];
				this.show = true;
				await this.$loading.hide();
			})
		},
		reset() {
			this.$refs.form_zjjg.reset();
		},
		validate() {
			return this.$refs.form_zjjg.validate();
		},
		async yhDataFn(){
			if(JSON.parse(window.localStorage.getItem('tempSelectList'))){
				this.jgyhData = JSON.parse(window.localStorage.getItem('tempSelectList')).clfzjjg;
			}
		},
		async ydDataFn(){
			this.yd_gr_data =  this.data.yd_gr.filter(val=>{
				if(val.qllb==this.ywdy.hddy.hdczqllb&&((val.qllb=='所有权'&&val.grlb=='出让方')||(val.qllb=='抵押权'&&val.grlb=='抵押人'))){
					return val;
				}
			})
		},
		async jdDataFn(){
			this.jd_gr_data =  this.data.jd_gr.filter(val=>{
				if(val.qllb==this.ywdy.hddy.hdczqllb&&((val.qllb=='所有权'&&val.grlb=='受让方')||(val.qllb=='抵押权'&&val.grlb=='抵押权人'))){
					return val;
				}
			})
		},
		yhChange(e){
			console.log(e)
			if(e){
				this.jgyhData.forEach(val=>{
					if(val.dwxh==e){
						this.required = true;
						this.data.zjjg.jgxx.dwxh=val.dwxh;
						this.data.zjjg.jgxx.dwqch=val.dwqch;
					}
				})
			}else{
				this.required = false;
				this.data.zjjg.jgxx = {};
				this.data.zjjg.ydzhxx = {};
				this.data.zjjg.jdzhxx = {};
			}
		},
		ydChange(e){
			if(e){
				this.yd_gr_data.forEach(val=>{
					if(val.grqch==e){
						this.data.zjjg.ydzhxx.grqch=val.grqch;
						this.data.zjjg.ydzhxx.zjhm=val.zjhm;
						this.data.zjjg.ydzhxx.zjlb=val.zjlb;
						this.data.zjjg.ydzhxx.grxh=val.grxh;
					}
				})
			}else{
				this.data.zjjg.ydzhxx.grqch='';
				this.data.zjjg.ydzhxx.zjhm='';
				this.data.zjjg.ydzhxx.zjlb='';
			}
		},
		jdChange(e){
			if(e){
				this.jd_gr_data.forEach(val=>{
					if(val.grqch==e){
						this.data.zjjg.jdzhxx.grqch=val.grqch;
						this.data.zjjg.jdzhxx.zjhm=val.zjhm;
						this.data.zjjg.jdzhxx.zjlb=val.zjlb;
						this.data.zjjg.jdzhxx.grxh=val.grxh;
					}
				})
			}else{
				this.data.zjjg.jdzhxx.grqch='';
				this.data.zjjg.jdzhxx.zjhm='';
				this.data.zjjg.jdzhxx.zjlb='';
				this.data.zjjg.jdzhxx.grxh='';
			}
		},
		canEdit(){
			if(this.isMiddleman=='是'&&(this.confirm.jd_hasty=='是'||this.confirm.yd_hasty=='是')){
				return false;
			}else{
				return this.$bit.canEditFn(this.data,this.confirm,this.ywdy);
			}	
		},
		canEditJD(){
			if(this.isMiddleman=='是'&&(this.confirm.jd_hasty=='是'||this.confirm.yd_hasty=='是')){
				return false;
			}else if(this.isStaff=='是'&&this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
				return true;
			}else{
				return this.$bit.canEditJDFn(this.data,this.confirm);
			}	
		},
		canEditYD() {
			if(this.isMiddleman=='是'&&(this.confirm.jd_hasty=='是'||this.confirm.yd_hasty=='是')){
				return false;
			}else if( this.isStaff == "是"&&this.ywdy.hddy.hdwzh == "首活动"&&this.data.hd.hdwzh == "首活动"&&this.$bit.isFQRFn(this.data, this.ywdy.hddy) == "是") {
		    return true;
		  } else {
		    return this.$bit.canEditYDFn(this.data, this.confirm);
		  }
		}
	}
};
</script>
<style lang="scss" scoped>
	.modules-content {
		margin-top: 4px;
		margin-bottom: 8px;
		position: relative;
	}
	.tip-span{
		padding: 0 8px;
		font-size: 16px;
		display: inline-block;
		text-indent: 5px;
		color: #F0AD4E;
		line-height: 20px;
	}
	.add-btn {
		min-width: initial !important;
		padding: 0 !important;
		margin-right: 4px;
	}
	.del-btn-div{
		width: 100%;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		margin-bottom: -16px;
	}
	.del-btn {
		position: relative;
		right: 9px;
		top: 2px;
		z-index: 1;
		min-width: initial !important;
		padding: 0 !important;
	}
</style>
