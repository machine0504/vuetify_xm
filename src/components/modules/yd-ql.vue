<template>    
		<div class="modules-div">
			<v-card flat>
			<div class="bit-title" v-if="title&&!notitle"><bit-title :title="title"></bit-title></div>
			<div class="modules-content" v-if="qlData.syq.length==0&&qlData.dyq.length==0&&qlData.yyq.length==0&&qlData.xzq.length==0"></div>
			<div class="modules-content" v-else>
				<div outlined>
					<v-card-text class="pa-2 pb-3">
						<div class="modules-div" style="margin-top:-10px;">
							<!-- 所有权 -->
							<template v-if="qlData.syq.length>0&&config.hdczqllb.indexOf('所有权')!=-1">
								<v-card flat>
								<div class="bit-title"><bit-title type="b" title="所有权"></bit-title></div>
								<div class="modules-content" v-for="(ql,index) in qlData.syq" :key="'index1_'+index">
									<div outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<!-- hdczqllb：所有权 -->
												<template v-if="config.hdczqllb.indexOf('所有权')!=-1">
													<!-- 更人 -->
													<template v-if="config.hdbgdnr.indexOf('转移')!=-1">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<template v-if="config.llywmc.indexOf('存量房')!=-1">
																<bit-input disabled auto-grow label="已登所有权证号" v-model="ql.djywzmzshm"></bit-input>
															</template>
															<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
																<bit-input disabled auto-grow label="已登所有权证号" v-model="ql.jyywzmzshm"></bit-input>
															</template>
														</v-col>
													</template>
													<!-- 其他 -->
													<template v-else>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<template v-if="config.llywmc.indexOf('存量房')!=-1">
																<bit-input disabled auto-grow label="原权证号" v-model="ql.djywzmzshm"></bit-input>
															</template>
															<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
																<bit-input disabled auto-grow label="原权证号" v-model="ql.jyywzmzshm"></bit-input>
															</template>
														</v-col>
													</template>
												</template>
												<!-- hdczqllb：限制权 -->
												<template v-if="config.hdczqllb=='限制权'">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<template v-if="config.llywmc.indexOf('存量房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.djywzmzshm"></bit-input>
														</template>
														<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.jyywzmzshm"></bit-input>
														</template>
													</v-col>
												</template>
												
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利类型" v-model="ql.qllx"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利性质" v-model="ql.qlxz"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="共有情况" v-model="ql.gyqk"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ql.gyqk=='按份共有'">
													<bit-input disabled auto-grow label="共有份额" v-model="ql.gyfe"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="土地使用起始日期" v-model="ql.qlqsrq"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="土地使用结束日期" v-model="ql.qljsrq"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</div>
								</div>
								</v-card>
							</template>
							<!-- 抵押权 -->
							<template v-if="qlData.dyq.length>0&&config.hdczqllb=='抵押权'">
								<v-card flat>
								<div class="bit-title"><bit-title type="b" title="抵押权"></bit-title></div>
								<div class="modules-content" v-for="(ql,index) in qlData.dyq" :key="'index2_'+index">
									<div outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<!-- hdczqllb：所有权 -->
												<template v-if="config.hdczqllb.indexOf('所有权')!=-1">
													<!-- 更人 -->
													<template v-if="config.hdbgdnr.indexOf('转移')!=-1">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<template v-if="config.llywmc.indexOf('存量房')!=-1">
																<bit-input disabled auto-grow label="已登抵押权号" v-model="ql.djywzmzshm"></bit-input>
															</template>
															<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
																<bit-input disabled auto-grow label="已登抵押权号" v-model="ql.jyywzmzshm"></bit-input>
															</template>
														</v-col>
													</template>
													<!-- 其他 -->
													<template v-else>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<template v-if="config.llywmc.indexOf('存量房')!=-1">
																<bit-input disabled auto-grow label="原权证号" v-model="ql.djywzmzshm"></bit-input>
															</template>
															<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
																<bit-input disabled auto-grow label="原权证号" v-model="ql.jyywzmzshm"></bit-input>
															</template>
														</v-col>
													</template>
												</template>
												<!-- hdczqllb：抵押权 -->
												<template v-else>
													<!-- 其他 -->
													<template >
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<template v-if="config.llywmc.indexOf('存量房')!=-1">
																<bit-input disabled auto-grow label="原权证号" v-model="ql.djywzmzshm"></bit-input>
															</template>
															<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
																<bit-input disabled auto-grow label="原权证号" v-model="ql.jyywzmzshm"></bit-input>
															</template>
														</v-col>
													</template>
												</template>
												
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利类型" v-model="ql.qllx"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利性质" v-model="ql.qlxz"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="合同生效日期" v-model="ql.htsxrq"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="权利起始日期" v-model="ql.qlqsrq"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="权利结束日期" v-model="ql.qljsrq"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled uppercase auto-grow label="债权数额" v-model="ql.cjjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled uppercase auto-grow label="评估价格" v-model="ql.pgjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="物权情况" v-model="ql.wqqk"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</div>
								</div>
								</v-card>
							</template>
							<!-- 用益权 -->
							<template v-if="qlData.yyq.length>0&&config.hdczqllb=='用益权'">
								<v-card flat>
								<div class="bit-title"><bit-title type="b" title="用益权"></bit-title></div>
								<div class="modules-content" v-for="(ql,index) in qlData.yyq" :key="'index3_'+index">
									<div outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<!-- hdczqllb：所有权 -->
												<template v-if="config.hdczqllb.indexOf('所有权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<template v-if="config.llywmc.indexOf('存量房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.djywzmzshm"></bit-input>
														</template>
														<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.jyywzmzshm"></bit-input>
														</template>
													</v-col>
												</template>
												<!-- hdczqllb：用益权 -->
												<template v-if="config.hdczqllb.indexOf('用益权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<template v-if="config.llywmc.indexOf('存量房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.djywzmzshm"></bit-input>
														</template>
														<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.jyywzmzshm"></bit-input>
														</template>
													</v-col>
												</template>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="合同生效日期" v-model="ql.htsxrq"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="权利起始日期" v-model="ql.qlqsrq"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="权利结束日期" v-model="ql.qljsrq"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled uppercase auto-grow label="出租价格" v-model="ql.cjjg" suffix="元"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</div>
								</div>
								</v-card>
							</template>
							<!-- 限制权 -->
							<template v-if="qlData.xzq.length>0&&config.hdczqllb=='限制权'">
								<v-card flat>
								<div class="bit-title"><bit-title  type="b" title="限制权"></bit-title></div>
								<div class="modules-content" v-for="(ql,index) in qlData.xzq" :key="'index4_'+index">
									<div outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<!-- hdczqllb：所有权 -->
												<template v-if="config.hdczqllb.indexOf('所有权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<template v-if="config.llywmc.indexOf('存量房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.djywzmzshm"></bit-input>
														</template>
														<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.jyywzmzshm"></bit-input>
														</template>
													</v-col>
												</template>
												<!-- hdczqllb：抵押权 -->
												<template v-if="config.hdczqllb=='抵押权'">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<template v-if="config.llywmc.indexOf('存量房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.djywzmzshm"></bit-input>
														</template>
														<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.jyywzmzshm"></bit-input>
														</template>
													</v-col>
												</template>
												<!-- hdczqllb：用益权 -->
												<template v-if="config.hdczqllb.indexOf('用益权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<template v-if="config.llywmc.indexOf('存量房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.djywzmzshm"></bit-input>
														</template>
														<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.jyywzmzshm"></bit-input>
														</template>
													</v-col>
												</template>
												<!-- hdczqllb：限制权 -->
												<template v-if="config.hdczqllb.indexOf('限制权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<template v-if="config.llywmc.indexOf('存量房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.djywzmzshm"></bit-input>
														</template>
														<template v-if="config.llywmc.indexOf('现房')!=-1||config.llywmc.indexOf('期房')!=-1">
															<bit-input disabled auto-grow label="原权证号" v-model="ql.jyywzmzshm"></bit-input>
														</template>
													</v-col>
												</template>
												
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="权利起始日期" v-model="ql.qlqsrq"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="权利结束日期" v-model="ql.qljsrq"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="物权情况" v-model="ql.wqqk"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</div>
								</div>
								</v-card>
							</template>
						</div>
					</v-card-text>
				</div>
			</div>
			</v-card>
		</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name:'yd-ql',
  props:{
		config:{
			type:Object,
			default:()=>{
				return {}
			}
		},
		data:{
			type:Object,
			default:()=>{
				return {
					syq:{},
					dyq:{},
					yyq:{},
					xzq:{}
				}
			}
		},
		title:{
			type:String,
			default:''
		},
		grData:{
			type:Array,
			default:()=>{
				return []
			}
		},
		notitle:{
			type:Boolean,
			default:false
		}
	},
	data(){
		return{
			tempSelectList:JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			formRules,
			qlData:{}
		}
	},
	async created() {
		this.qlData = this.data;
	},
	watch:{
		data(nVal,oVal){
			this.qlData = nVal;
		},
		grData(nVal,oVal){
			this.grData = nVal;
		}
	},
	methods:{
	}
}
</script>
<style lang="scss" scoped>
    .modules-content {
    	margin: 8px auto;
			position: relative;
    }
    .zj-title {
    	padding: 0 10px;
    	color: #999;
    }
    .add-btn{
    	min-width: initial !important;
    	padding: 0 !important;
			margin-right: 4px;
    }
    .del-btn{
    	position: absolute;
    	right: 9px;
    	top: 2px;
    	z-index: 1;
    	min-width: initial !important;
    	padding: 0 !important;
    }
</style>
