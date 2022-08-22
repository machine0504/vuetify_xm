<template>
	<!-- 已登权利 -->
	<div class="modules-div">
		<v-form ref="form_yd_ql2" lazy-validation>
			<div class="bit-title">
				<bit-title :title="title" v-if="!notitle"></bit-title>
			</div>
			<!-- 所有权 -->
			<template v-if="ywdy.hddy.hdczqllb=='所有权'">
				<template v-if="data.yd_ql.syq.length == 0">
					<div class="modules-content"></div>
				</template>
				<template v-if="data.yd_ql.syq.length > 0">
					<div class="modules-content" v-for="(ql, index) in data.yd_ql.syq" :key="'index_yd_ql_syq' + index">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											disabled
											auto-grow 
											label="全称" 
											v-model="ql.grqch"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											disabled
											auto-grow
											noDefault
											label="共有情况"
											v-model="ql.gyqk"
											:items="tempSelectList.gyqk"
											itemValue="dicvalue"
											itemText="dickey"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ql.gyqk == '按份共有'">
										<bit-input
											disabled
											auto-grow 
											label="共有份额" 
											v-model="ql.gyfe"
											suffix="%"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											disabled 
											auto-grow 
											label="已登所有权证号" 
											v-model="ql.djywzmzshm"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											disabled 
											auto-grow 
											label="权利类型" 
											v-model="ql.qllx"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											disabled 
											auto-grow 
											label="权利性质" 
											v-model="ql.qlxz"
										></bit-input>
									</v-col>
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="土地使用起始日期" 
											v-model="ql.qlqsrq"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="土地使用结束日期" 
											v-model="ql.qljsrq"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount>1">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="坐落" 
											v-model="ql.zl"
										></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</template>
			</template>
			
			<!-- 抵押权 -->
			<!-- 首次抵押时，不显示此分组；二次抵押时，显示分组名称为：老抵押权。存量房抵押登记申请表v20201128-1 -->
			<template v-if="ywdy.hddy.hdczqllb=='抵押权'">
				<template v-if="data.yd_ql.dyq.length == 0">
					<div class="modules-content"></div>
				</template>
				<template v-if="data.yd_ql.dyq.length > 0">
					<div class="modules-content" v-for="(ql, index) in data.yd_ql.dyq" :key="'index_yd_ql_dyq' + index">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="债务履行起始日期" 
											v-model="ql.qlqsrq"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="债务履行终止日期" 
											v-model="ql.qljsrq"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<template v-if="isStaff==='是'&&$bitconfig.showWY()">
											<bit-input-2
												disabled 
												uppercase
												auto-grow 
												date 
												label="抵押物价值" 
												suffix="万元"
												v-model="ql.pgjg"
											></bit-input-2>
										</template>
										<template v-else>
											<bit-input
												disabled 
												uppercase
												auto-grow 
												date 
												label="抵押物价值" 
												suffix="元"
												v-model="ql.pgjg"
											></bit-input>
										</template>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<template v-if="isStaff==='是'&&$bitconfig.showWY()">
											<bit-input-2
												disabled 
												uppercase
												auto-grow 
												date 
												label="被担保债权数额"
												suffix="万元"
												v-model="ql.cjjg"
											></bit-input-2>
										</template>
										<template v-else>
											<bit-input
												disabled 
												uppercase
												auto-grow 
												date 
												label="被担保债权数额"
												suffix="元"
												v-model="ql.cjjg"
											></bit-input>
										</template>
										
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="合同号"
											v-model="ql.ssywbh"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="担保范围"
											v-model="ql.wqqk"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount>1">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="坐落" 
											v-model="ql.zl"
										></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</template>
			</template>
			
			<!-- 用益权 -->
			<template v-if="ywdy.hddy.hdczqllb=='用益权'">
				<template v-if="data.yd_ql.yyq.length == 0">
					<div class="modules-content"></div>
				</template>
				<template v-if="data.yd_ql.yyq.length > 0">
					<div class="modules-content" v-for="(ql, index) in data.yd_ql.yyq" :key="'index_yd_ql_yyq' + index">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											disabled 
											auto-grow 
											label="原权证号" 
											v-model="ql.djywzmzshm"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											disabled 
											auto-grow 
											label="全称" 
											v-model="ql.grqch"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="权利起始日期" 
											v-model="ql.qlqsrq"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="权利终止日期" 
											v-model="ql.qljsrq"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<template v-if="isStaff==='是'&&$bitconfig.showWY()">
											<bit-input-2
												disabled 
												uppercase
												auto-grow 
												date 
												label="出租价格" 
												suffix="万元"
												v-model="ql.cjjg"
											></bit-input-2>
										</template>
										<template v-else>
											<bit-input
												disabled 
												uppercase
												auto-grow 
												date 
												label="出租价格" 
												suffix="元"
												v-model="ql.cjjg"
											></bit-input>
										</template>
										
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount>1">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="坐落" 
											v-model="ql.zl"
										></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</template>
			</template>
			
			<!-- 限制权 -->
			<template v-if="ywdy.hddy.hdczqllb=='限制权'">
				<template v-if="data.yd_ql.xzq.length == 0">
					<div class="modules-content"></div>
				</template>
				<template v-if="data.yd_ql.xzq.length > 0">
					<div class="modules-content" v-for="(ql, index) in data.yd_ql.xzq" :key="'index_yd_ql_xzq' + index">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											disabled 
											auto-grow 
											label="原权证号" 
											v-model="ql.djywzmzshm"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											disabled 
											auto-grow 
											label="全称" 
											v-model="ql.grqch"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="权利起始日期" 
											v-model="ql.qlqsrq"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="权利终止日期" 
											v-model="ql.qljsrq"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="物权情况" 
											v-model="ql.wqqk"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount>1">
										<bit-input 
											disabled 
											auto-grow 
											date 
											label="坐落" 
											v-model="ql.zl"
										></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</template>
			</template>
			
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'yd_ql2',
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
			versionType:window.baseConfig.versionType,
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			syqrOpts:[],
			dyqrOpts:[],
			yyqrOpts:[],
			xzqrOpts:[],
			isMiddleman:this.$bit.isMiddlemanFn(this.data,this.ywdy.hddy),
			isStaff:this.$bit.isStaffFn(this.data,this.ywdy.hddy),
			isAgent:this.$bit.isAgentFn(this.data,this.ywdy.hddy)
		};
	},
	created() {},
	watch: {},
	mounted() {
		this.syqrOptsFn();
		this.dyqrOptsFn();
		this.yyqrOptsFn();
		this.xzqrOptsFn();
	},
	methods: {
		reset() {
			this.$refs.form_yd_ql2.reset();
		},
		validate() {
			return this.$refs.form_yd_ql2.validate();
		},
		//返回syqrOpts
		syqrOptsFn(){
			if(this.ywdy.hddy.hdczqllb=='所有权'){
				this.syqrOpts = this.data.yd_gr.filter(item => {
					if (item.qllb == '所有权' && item.grlb == '出让方') {
						return item;
					}
				});
			}
		},
		//返回dyqrOpts
		dyqrOptsFn(){
			if(this.ywdy.hddy.hdczqllb=='抵押权'){
				this.dyqrOpts = this.data.yd_gr.filter(item => {
					if (item.qllb == '抵押权' && item.grlb == '抵押人') {
						return item;
					}
				});
			}
		},
		//返回yyqrOpts
		yyqrOptsFn(){
			if(this.ywdy.hddy.hdczqllb=='用益权'){
				this.yyqrOpts = this.data.yd_gr.filter(item => {
					if (item.qllb == '用益权' && item.grlb == '出租方') {
						return item;
					}
				});
			}
		},
		//返回xzqrOpts
		xzqrOptsFn(){
			if(this.ywdy.hddy.hdczqllb=='限制权'){
				this.xzqrOpts = this.data.yd_gr.filter(item => {
					if (item.qllb == '限制权' && item.grlb == '被限制方') {
						return item;
					}
				});
			}
		},
		canEdit(){
			if(this.data.hd.cxjysfyba&&this.data.hd.cxjysfyba===true){
				return false;
			}else if(this.data.hd.type=='revoke'){
				return false;
			}else if(this.ywdy.hddy.llywmc.indexOf('现房')!=-1&&this.data.hd.jfjfz&&this.data.hd.jfjfz=='是'){
				return false;
			}else if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
				return false;
			}else if(this.data.hd.wqzt=='已备案'||this.data.hd.wqzt=='已网签'){
				if(this.isStaff=='是'&&this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
					return true;
				}else{
					return false;
				}
			}else{
				if(this.isMiddleman=='是'){
					if(this.confirm.jd_hasty=='是'||this.confirm.yd_hasty=='是'){
						return false;
					}else{
						return true;
					}
				}else if(this.isStaff=='是'){
					if(this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
						return true;
					}else{
						return false;
					}
				}else{
					return this.$bit.canEditYDFn(this.data,this.confirm);
				}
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
