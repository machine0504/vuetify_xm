<template>
	<!-- 将登权利 -->
	<div class="modules-div">
		<v-form ref="form_jd_ql2" lazy-validation>
			<div class="bit-title">
				<bit-title :title="title">
					<template slot="btn">
						<v-btn title="添加" class="add-btn px-0 " depressed text color="primary"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
					</template>
				</bit-title>
			</div>
			<!-- 所有权 -->
			<template>
				<template v-if="data.jd_ql.syq.length == 0">
					<div class="modules-content"></div>
				</template>
				<template v-if="data.jd_ql.syq.length > 0">
					<div class="modules-content" v-for="(ql, index) in data.jd_ql.syq" :key="'index_jd_ql_syq' + index">
						<v-card outlined>
							<div class="del-btn-div">
								<v-btn title="移除" class="del-btn" depressed text color="error" ><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
							</div>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select
												required
												auto-grow
												label="全称"
												v-model="ql.zjhm"
												:items="syqrOpts"
												itemValue="zjhm"
												itemText="grqch"
											></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select
												required
												auto-grow
												label="共有情况"
												v-model="ql.gyqk"
												:items="tempSelectList.gyqk"
												itemValue="dicvalue"
												itemText="dickey"
											></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ql.gyqk == '按份共有'">
											<bit-input
												required
												auto-grow 
												label="共有份额" 
												v-model="ql.gyfe"
												suffix="%"
											></bit-input>
										</v-col>
										<template v-if="ywdy.hddy.llywmc.indexOf('存量房') != -1">
											<bit-input 
												disabled 
												auto-grow 
												label="将登所有权证号" 
												v-model="ql.djywzmzshm"
											></bit-input>
										</template>
										<template v-if="ywdy.hddy.llywmc.indexOf('现房') != -1 || ywdy.hddy.llywmc.indexOf('期房') != -1">
											<bit-input 
												disabled 
												auto-grow 
												label="将登所有权证号" 
												v-model="ql.jyywzmzshm"
											></bit-input>
										</template>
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
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<template v-if="+data.hd.ywxlxh==18297">
											<bit-input
												disabled 
												uppercase 
												auto-grow 
												label="实付金额" 
												v-model="ql.cjjg" 
												suffix="元"
											></bit-input>
										</template>
										<template v-else>
											<bit-input
												disabled 
												uppercase 
												auto-grow 
												label="成交价格" 
												v-model="ql.cjjg" 
												suffix="元"
											></bit-input>
										</template>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</template>
			</template>
			
			<!-- 抵押权 -->
			<template>
				<template v-if="data.jd_ql.dyq.length == 0">
					<div class="modules-content"></div>
				</template>
				<template v-if="data.jd_ql.dyq.length > 0">
					<div class="modules-content" v-for="(ql, index) in data.jd_ql.dyq" :key="'index_jd_ql_dyq' + index">
						<v-card outlined>
							<div class="del-btn-div">
								<v-btn title="移除" class="del-btn" depressed text color="error" ><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
							</div>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											required 
											auto-grow 
											label="权利类型" 
											v-model="ql.qllx"
										></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</template>
			</template>
			
			<!-- 用益权 -->
			<template>
				<template v-if="data.jd_ql.yyq.length == 0">
					<div class="modules-content"></div>
				</template>
				<template v-if="data.jd_ql.yyq.length > 0">
					<div class="modules-content" v-for="(ql, index) in data.jd_ql.yyq" :key="'index_jd_ql_yyq' + index">
						<v-card outlined>
							<div class="del-btn-div">
								<v-btn title="移除" class="del-btn" depressed text color="error" ><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
							</div>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											required 
											auto-grow 
											label="权利类型" 
											v-model="ql.qllx"
										></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</template>
			</template>
			
			<!-- 限制权 -->
			<template>
				<template v-if="data.jd_ql.xzq.length == 0">
					<div class="modules-content"></div>
				</template>
				<template v-if="data.jd_ql.xzq.length > 0">
					<div class="modules-content" v-for="(ql, index) in data.jd_ql.xzq" :key="'index_jd_ql_xzq' + index">
						<v-card outlined>
							<div class="del-btn-div">
								<v-btn title="移除" class="del-btn" depressed text color="error" ><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
							</div>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											required 
											auto-grow 
											label="权利类型" 
											v-model="ql.qllx"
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
	name: 'jd_ql2',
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
		};
	},
	created() {},
	watch: {
		data:{
			deep: true,
			handler(nVal, oVal){
				console.log(1,nVal)
			}
		}
	},
	mounted() {
		this.syqrOptsFn();
		this.dyqrOptsFn();
		this.yyqrOptsFn();
		this.xzqrOptsFn();
	},
	methods: {
		reset() {
			this.$refs.form_jd_ql2.reset();
		},
		validate() {
			return this.$refs.form_jd_ql2.validate();
		},
		//返回syqrOpts
		syqrOptsFn(){
			if(this.ywdy.hddy.hdczqllb=='所有权'){
				this.syqrOpts = this.data.jd_gr.filter(item => {
					if (item.qllb == '所有权' && item.grlb == '受让方' && item.zjhm) {
						return item;
					}
				});
			}
		},
		//返回dyqrOpts
		dyqrOptsFn(){
			if(this.ywdy.hddy.hdczqllb=='抵押权'){
				this.dyqrOpts = this.data.jd_gr.filter(item => {
					if (item.qllb == '抵押权' && item.grlb == '抵押权人' && item.zjhm) {
						return item;
					}
				});
			}
		},
		//返回yyqrOpts
		yyqrOptsFn(){
			if(this.ywdy.hddy.hdczqllb=='用益权'){
				this.yyqrOpts = this.data.jd_gr.filter(item => {
					if (item.qllb == '用益权' && item.grlb == '承租方' && item.zjhm) {
						return item;
					}
				});
			}
		},
		//返回xzqrOpts
		xzqrOptsFn(){
			if(this.ywdy.hddy.hdczqllb=='限制权'){
				this.xzqrOpts = this.data.jd_gr.filter(item => {
					if (item.qllb == '限制权' && item.grlb == '限制方' && item.zjhm) {
						return item;
					}
				});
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
