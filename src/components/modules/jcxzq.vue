<template>
	<!-- 将登权利 -->
	<div class="modules-div" v-if="show">
		<v-form ref="form_jcxzq" lazy-validation>
			<div class="bit-title">
				<bit-title :title="title">
					<template slot="btn" v-if="canEdit()&&(isStaff=='是')">
						<v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="addQlFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
					</template>
				</bit-title>
			</div>
			<!-- 限制权 -->
			<template v-if="ywdy.hddy.hdczqllb=='限制权'">
				<template v-if="data.jd_ql.xzq.length == 0">
					<div class="modules-content"></div>
				</template>
				<template v-if="data.jd_ql.xzq.length > 0">
					<div class="modules-content" v-for="(ql, index) in data.jd_ql.xzq" :key="'index_jd_ql_xzq' + index">
						<v-card outlined v-if="ql.js==='解除限制方'||ql.grlb==='解除限制方'">
							<div class="del-btn-div" v-if="canEdit()">
								<v-btn title="移除" class="del-btn" depressed text color="error" @click="delQlFn(ql)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
							</div>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select 
											:disabled="!canEdit(ql)&&+ql.sfyx!=1"
											:required="canEdit(ql)"  
											auto-grow 
											label="全称" 
											v-model="ql.zjhm" 
											@change="qlrChange($event, 'xzq', ql)"
											:items="xzqrOpts" 
											itemValue="zjhm" 
											itemText="grqch" 
											:rules="canEdit(ql)?formRules.NOEmpty:[]"
										></bit-select>
									</v-col>
									<template v-if="versionType.indexOf('邢台')!=-1">
										<template v-if="data.hd.ywxlxh=='18352'||data.hd.ywxlxh=='18366'">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input
													:disabled="!canEdit(ql)&&+ql.sfyx!=1"
													:required="canEdit(ql)"
													auto-grow 
													label="解除限制文号" 
													v-model="ql.jyywzmzshm" 
													:rules="canEdit(ql)?formRules.NOEmpty:[]"
												></bit-input>
											</v-col>
										</template>
										<template v-if="data.hd.ywxlxh=='18345'||data.hd.ywxlxh=='18359'">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input
													:disabled="!canEdit(ql)&&+ql.sfyx!=1"
													:required="canEdit(ql)"
													auto-grow 
													label="解除裁定文号" 
													v-model="ql.jyywzmzshm" 
													:rules="canEdit(ql)?formRules.NOEmpty:[]"
												></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input
													:disabled="!canEdit(ql)&&+ql.sfyx!=1"
													:required="canEdit(ql)"
													auto-grow 
													label="协助执行文号" 
													v-model="ql.djywzmzshm" 
													:rules="canEdit(ql)?formRules.NOEmpty:[]"
												></bit-input>
											</v-col>
										</template>
										
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-date 
												:disabled="!canEdit(ql)&&+ql.sfyx!=1"
												:required="canEdit(ql)"
												:today="false"
												auto-grow 
												date 
												label="解除限制日期" 
												placeholder="请选择日期" 
												v-model="ql.qlqsrq"
												:max="ql.qljsrq"
												:rules="canEdit(ql)?formRules.NOEmpty:[]"
											></bit-date>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-date 
												:disabled="!canEdit(ql)&&+ql.sfyx!=1"
												:required="canEdit(ql)&&data.hd.ywxlxh=='18345'"
												:today="false"
												auto-grow 
												date 
												label="权利结束日期" 
												placeholder="请选择日期" 
												v-model="ql.qljsrq" 
												:min="ql.qlqsrq"
												:rules="(canEdit(ql)&&data.hd.ywxlxh=='18345')?formRules.NOEmpty:[]"
											></bit-date>
										</v-col>
						
									</template>
									<template v-else>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-date 
												:disabled="!canEdit(ql)&&+ql.sfyx!=1"
												:today="canEdit(ql)"
												auto-grow 
												date 
												label="权利起始日期" 
												placeholder="请选择日期" 
												v-model="ql.qlqsrq" 
											></bit-date>
										</v-col>
									</template>
									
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
	name: 'jcxzq',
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
		},
		forceNoChange:{
			type: Boolean,
			default: false
		}
	},
	components: {},
	data() {
		return {
			show:false,
			formRules,
			versionType:window.baseConfig.versionType,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			xzqrOpts:[],
			editZdArr:[],
			isMiddleman:this.$bit.isMiddlemanFn(this.data,this.ywdy.hddy),
			isStaff:this.$bit.isStaffFn(this.data,this.ywdy.hddy),
			isAgent:this.$bit.isAgentFn(this.data,this.ywdy.hddy)
		};
	},
	created() {
		
	},
	watch: {
		data:{
			deep: true,
			handler(nVal, oVal){
				this.data = nVal;
			}
		},
		'data.jd_gr':{
			deep: true,
			handler(nVal, oVal){
				if(this.ywdy.hddy.hdczqllb=='限制权'){
					this.xzqrOptsFn();
					this.data.jd_ql.xzq.forEach(ql=>{
						let yx = false;
						this.data.jd_gr.forEach(gr=>{
							if((gr.grlb=='解除限制方'||gr.grlb=='限制方'||gr.js=='解除限制方'||gr.js=='限制方')&&gr.zjhm==ql.zjhm){
								yx = true;
							}
						});
						if(!yx){
							ql.sfyx = '0';
							this.data.jd_ql.xzq.splice(this.data.jd_ql.xzq.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_ql.xzq.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
						}
					});
				}
			}
		},
	},
	mounted() {
		this.xzqrOptsFn();
	},
	methods: {
		reset() {
			this.$refs.form_jcxzq.reset();
		},
		validate() {
			return this.$refs.form_jcxzq.validate();
		},
		forceUpdate(){
			this.$forceUpdate();
		},
		//返回xzqrOpts
		xzqrOptsFn(){
			if(this.ywdy.hddy.hdczqllb=='限制权'){
				this.xzqrOpts = this.data.jd_gr.filter(item => {
					if ((item.js == '解除限制方'||item.grlb == '解除限制方') && item.zjhm) {
						return item;
					}
				});
				this.show = true;
				console.log(this.xzqrOpts)
			}
		},
		//权利人更改
		qlrChange(e, type, ql) {
			if (type == 'xzq') {
				this.xzqrOpts.forEach(val => {
					if (val.zjhm == e) {
						ql.grqch = val.grqch;
						ql.zjhm = val.zjhm;
						ql.zjlb = val.zjlb;
						ql.lxdh = val.lxdh;
						ql.grxh = val.grxh ? val.grxh : '';
					}
				});
			}
		},
		//添加权利
		addQlFn(){
			this.data = this.$bit.addJDQLFn(this.data,this.ywdy.hddy,{},{grlb:'解除限制方',js:'解除限制方',qllb:'限制权'});
			this.$forceUpdate();
		},
		//删除权利
		async delQlFn(ql){
			await this.$loading.show();
			let qlLen = 0;
			if(this.ywdy.hddy.hdczqllb=='限制权'){
				if(this.data.jd_ql.xzq.length>1){
					ql.sfyx = '0';
					this.data.jd_ql.xzq.splice(this.data.jd_ql.xzq.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_ql.xzq.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
					await this.$loading.hide();
				}else{
					await this.$loading.hide();
					await this.$message.warning('至少有一条权利!');
				}
			}
		},
		
		canEdit(ql,zd){
			if(this.isStaff=='是'&&this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
				return true;
			}else{
				return false;
			}
		},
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
