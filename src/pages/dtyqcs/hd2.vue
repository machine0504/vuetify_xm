<template>
	<!-- 活动 -->
	<div class="modules-div">
		<v-form ref="form_hd2" lazy-validation>
			<div v-if="!notitle" class="bit-title">
				<bit-title :title="title"></bit-title>
			</div>
			<div class="modules-content">
				<v-card outlined>
					<v-card-text class="pa-1 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-for="(ziduan,index) in dtzd" :key="index">
								<bit-input 
									disabled 
									auto-grow 
									:label="ziduan.zdzwmc" 
									v-model="ziduan.value"
								></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</div>
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'hd2',
	props: {
		config: {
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
		dtzd:{
			type: Array,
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
			formRules,
			fkfsData:[],
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			// isMiddleman:this.$bit.isMiddlemanFn(this.data,this.ywdy.hddy),
			// isStaff:this.$bit.isStaffFn(this.data,this.ywdy.hddy),
			// isAgent:this.$bit.isAgentFn(this.data,this.ywdy.hddy)
		};
	},
	async created() {
		this.dtzd.forEach(zd=>{
			zd.value = this[zd.zdywmc]
		})
		console.log(this.dtzd)
		// if(this.ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1){
		// 	this.fkfsData = [{dickey:'分期付款'}];
		// }else{
		// 	this.fkfsData = JSON.parse(window.localStorage.getItem('tempSelectList')).fkfs;
		// }
	},
	watch: {},
	mounted() {},
	methods: {
		reset() {
			this.$refs.form_hd2.reset();
		},
		validate() {
			return this.$refs.form_hd2.validate();
		},
		// canEdit(){
		// 	if(this.data.hd.type=='revoke'){
		// 		return false;
		// 	}else if(this.ywdy.hddy.hdczqllb==='限制权'){
		// 		if(this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
		// 			return true;
		// 		}else{
		// 			return false;
		// 		}
		// 	}else if(this.ywdy.hddy.llywmc.indexOf('现房')!=-1&&this.data.hd.jfjfz&&this.data.hd.jfjfz=='是'){
		// 		if(this.confirm.dlr=='是'){
		// 			return false;
		// 		}else{
		// 			return false;
		// 		}	
		// 	}else if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1&&this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
		// 		return false;
		// 	}else if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1&&this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
		// 		if(this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'&&this.confirm.jd_hasty!='是'&&this.confirm.yd_hasty!='是'){
		// 			return true;
		// 		}else{
		// 			return false;
		// 		}
		// 	}else if(this.data.hd.wqzt=='已备案'||this.data.hd.wqzt=='已网签'){
		// 		if(this.isStaff=='是'&&this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
		// 			return true;
		// 		}else{
		// 			return false;
		// 		}
		// 	}else{
		// 		if(this.isMiddleman=='是'){
		// 			if(this.confirm.jd_hasty=='是'||this.confirm.yd_hasty=='是'){
		// 				return false;
		// 			}else{
		// 				return true;
		// 			}
		// 		}else if(this.isStaff=='是'){
		// 			if(this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.confirm.isFQR=='是'){
		// 				return true;
		// 			}else{
		// 				return false;
		// 			}
		// 		}else{
		// 			return this.$bit.canEditFn(this.data,this.confirm,this.ywdy);
		// 		}	
		// 	}	
		// },
		//注销原因是否可编辑
		// zxyxCanEdit(){
		// 	if(this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'&&this.confirm.jd_hasty!='是'&&this.confirm.yd_hasty!='是'){
		// 		return true;
		// 	}else{
		// 		return false;
		// 	}
		// },
		// //首付款校验
		// sfkRules(){
		// 	if(this.data.hd.wqzt=='已备案'||this.data.hd.wqzt=='已网签'||(this.ywdy.hddy.llywmc.indexOf('期房')!=-1&&this.ywdy.hddy.sjywmc.indexOf('注销')!=-1)){
		// 		return [];
		// 	}else{
		// 		return [...this.formRules.moneyRules,...this.formRules.aGEbn(this.data.yd_ql.syq[0].cjjg,0.2,'成交价格')];
		// 	}
		// },
		// //拟售单价校验
		// nsdjRules(){
		// 	if(this.data.hd.wqzt=='已备案'||this.data.hd.wqzt=='已网签'||(this.ywdy.hddy.llywmc.indexOf('期房')!=-1&&this.ywdy.hddy.sjywmc.indexOf('注销')!=-1)){
		// 		return [];
		// 	}else{
		// 		if(this.data.yd_f.zhlist[0].hlist[0].nsdj){
		// 			//console.log("==校验单价有",this.data.yd_f.zhlist[0].hlist[0].nsdj);
		// 			return [...this.formRules.moneyRules,...this.formRules.nsdjJYbn(this.data.yd_ql.syq[0].cjjg,
		// 			this.data.yd_f.zhlist[0].hlist[0].nsdj,
		// 			this.data.yd_f.zhlist[0].hlist[0].jzmj)];
		// 		}else{
		// 			//console.log("==校验单价无",this.data.yd_f.zhlist[0].hlist[0].nsdj);
		// 			return [...this.formRules.moneyRules];
		// 		}
		// 	}
		// },
		// //限制权 法院只能发起司法限制 住建资规发起行政限制
		// ywxlOptsFn(){
		// 	if(this.ywdy.hddy.hdczqllb=='限制权'){
		// 		if(this.grInfo.dwinfo.dwlb.indexOf('法院')!=-1){
		// 			return this.ywdy.ywxl.filter(val=> val.hdmc==='司法限制');
		// 		}else if(this.grInfo.dwinfo.dwlb.indexOf('住建')!=-1||this.grInfo.dwinfo.dwlb.indexOf('资规')!=-1){
		// 			return this.ywdy.ywxl.filter(val=> val.hdmc==='行政限制');
		// 		}
		// 	}else{
		// 		return this.ywdy.ywxl;
		// 	}
		// }
	}
};
</script>
<style lang="scss" scoped>
	.modules-content {
		margin-top: 4px;
		margin-bottom: 8px;
		position: relative;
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
