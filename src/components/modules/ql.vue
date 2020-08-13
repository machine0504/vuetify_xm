<template>
		<!-- 权利 -->
    <div class="modules-div">
    	<div class="bit-title"><bit-title :title="title"></bit-title></div>
			<template v-if="grData.length==0"><div class="modules-content"></div></template>
    	<template v-if="grData.length>0">
				<div v-for="(gr,index) in grData" :key="index">
					<!-- 所有权 -->
					<div class="modules-content" v-if="gr.qllb=='所有权'&&config.qllb=='所有权'&&(gr.grlb=='出让方'||gr.grlb=='受让方')">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="权利类别" value="所有权"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="不动产单元号" v-model="qlData.syq.hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled v-if="qlConfig.syq_disabled.includes('gyqk')" auto-grow label="共有情况" v-model="qlData.syq.gyqk"></bit-input>
										<bit-select v-else auto-grow label="共有情况" v-model="qlData.syq.gyqk" :items="tempSelectList.gyqk" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="qlData.syq.gyqk=='按份共有'">
										<bit-input :disabled="qlConfig.syq_disabled.includes('qlfe')" auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled v-if="qlConfig.syq_disabled.includes('htsxrq')" auto-grow date label="合同生效日期" v-model="qlData.syq.htsxrq"></bit-input>
										<bit-date v-else auto-grow label="合同生效日期" v-model="qlData.syq.htsxrq" :max="qlData.syq.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled v-if="qlConfig.syq_disabled.includes('htzzrq')" auto-grow date label="合同终止日期" v-model="qlData.syq.htzzrq"></bit-input>
										<bit-date v-else auto-grow label="合同终止日期" v-model="qlData.syq.htzzrq" :min="qlData.syq.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled v-if="qlConfig.syq_disabled.includes('qlqsrq')" auto-grow date label="权利起始日期" v-model="qlData.syq.qlqsrq"></bit-input>
										<bit-date v-else auto-grow label="权利起始日期" v-model="qlData.syq.qlqsrq" :max="qlData.syq.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled v-if="qlConfig.syq_disabled.includes('qljsrq')" auto-grow date label="权利结束日期" v-model="qlData.syq.qljsrq"></bit-input>
										<bit-date v-else auto-grow label="权利结束日期" v-model="qlData.syq.qljsrq" :min="qlData.syq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input :disabled="qlConfig.syq_disabled.includes('pgjg')" auto-grow label="评估价格" v-model="qlData.syq.pgjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input :disabled="qlConfig.syq_disabled.includes('cjjg')" auto-grow label="成交价格" v-model="qlData.syq.cjjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input :disabled="qlConfig.syq_disabled.includes('wqqk')" auto-grow label="物权情况" v-model="qlData.syq.wqqk"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
					<!-- 抵押权 -->
					<div class="modules-content" v-if="gr.qllb=='抵押权'&&config.qllb=='抵押权'&&(gr.grlb=='抵押人'||gr.grlb=='抵押权人')">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="权利类别" value="抵押权"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="不动产单元号" v-model="qlData.dyq.hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select auto-grow label="共有情况" v-model="qlData.dyq.gyqk" :items="tempSelectList.gyqk" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="qlData.dyq.gyqk=='按份共有'">
										<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="合同生效日期" v-model="qlData.dyq.htsxrq" :max="qlData.dyq.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="合同终止日期" v-model="qlData.dyq.htzzrq" :min="qlData.dyq.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="权利起始日期" v-model="qlData.dyq.qlqsrq" :max="qlData.dyq.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="权利结束日期" v-model="qlData.dyq.qljsrq" :min="qlData.dyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="评估价格" v-model="qlData.dyq.pgjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="债权数额" v-model="qlData.dyq.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="担保范围" v-model="qlData.dyq.wqqk"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
					<!-- 用益权 -->
					<div class="modules-content" v-if="gr.qllb=='用益权'&&config.qllb=='用益权'&&(gr.grlb=='出租方'||gr.grlb=='承租方')">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="权利类别" value="用益权"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="不动产单元号" v-model="qlData.yyq.hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select auto-grow label="共有情况" v-model="qlData.yyq.gyqk" :items="tempSelectList.gyqk" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="qlData.yyq.gyqk=='按份共有'">
										<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="合同生效日期" v-model="qlData.yyq.htsxrq" :max="qlData.yyq.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="合同终止日期" v-model="qlData.yyq.htzzrq" :min="qlData.yyq.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="权利起始日期" v-model="qlData.yyq.qlqsrq" :max="qlData.yyq.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="权利结束日期" v-model="qlData.yyq.qljsrq" :min="qlData.yyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="评估价格" v-model="qlData.yyq.pgjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="出租价格" v-model="qlData.yyq.cjjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="物权情况" v-model="qlData.yyq.wqqk"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
					<!-- 限制权 -->
					<div class="modules-content" v-if="gr.qllb=='限制权'&&config.qllb=='限制权'&&(gr.grlb=='限制方'||gr.grlb=='被限制方')">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="权利类别" value="限制权"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="不动产单元号" v-model="qlData.xzq.hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select auto-grow label="共有情况" v-model="qlData.xzq.gyqk" :items="tempSelectList.gyqk" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="qlData.xzq.gyqk=='按份共有'">
										<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="合同生效日期" v-model="qlData.xzq.htsxrq" :max="qlData.xzq.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="合同终止日期" v-model="qlData.xzq.htzzrq" :min="qlData.xzq.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="权利起始日期" v-model="qlData.xzq.qlqsrq" :max="qlData.xzq.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow date label="权利结束日期" v-model="qlData.xzq.qljsrq" :min="qlData.xzq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="评估价格" v-model="qlData.xzq.pgjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="成交价格" v-model="qlData.xzq.cjjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="物权情况" v-model="qlData.xzq.wqqk"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
		</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name:'ql',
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
		}
	},
	data(){
		return{
			tempSelectList:JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			formRules,
			qlData:{
				syq:{},
				dyq:{},
				yyq:{},
				xzq:{}
			},
			grlbArr:["出让方","受让方","抵押人","抵押权人","出租方","承租方","被限制方","限制方"],
			qlConfig:{}
		}
	},
	async created() {
		await this.qlConfigFn();
		this.qlData = this.data;
	},
	watch:{
		data(nVal,oVal){
			this.qlData = nVal;
		},
		grData(nVal,oVal){
			console.log(this.grData.length)
			this.grData = nVal;
		}
	},
	methods:{
		//定义
		async qlConfigFn(){
			if(this.config.hdbgdnr&&this.config.type){
				if(this.config.type=='将登'){
					if(this.config.hdbgdnr.indexOf('转移')>0){
						this.qlConfig.syq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.dyq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.yyq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.xzq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
					}else if(this.config.hdbgdnr.indexOf('更名')>0){
						this.qlConfig.syq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.dyq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.yyq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.xzq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
					}else if(this.config.hdbgdnr.indexOf('更物')>0){
						this.qlConfig.syq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.dyq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.yyq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.xzq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
					}else if(this.config.hdbgdnr.indexOf('更内容')>0){
						this.qlConfig.syq_disabled = ['qllb','bdcdyh','grqch'];
						// this.qlConfig.syq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.dyq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.yyq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
						this.qlConfig.xzq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
					}
				}else if(this.config.type=='已登'){
					this.qlConfig.syq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
					this.qlConfig.dyq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
					this.qlConfig.yyq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
					this.qlConfig.xzq_disabled = ['qllb','bdcdyh','grqch','gyqk','qlfe','htsxrq','htzzrq','qlqsrq','qljsrq','pgjg','cjjg','wqqk'];
				}
			}else{
				console.error('配置出错!')
			}
		}
	}
}
</script>
<style lang="scss" scoped>
    .modules-content {
    	margin: 8px auto;
    }
    .zj-title {
    	padding: 0 10px;
    	color: #999;
    }
    .add-btn{
    	min-width: initial !important;
    	padding: 0 !important;
    }
    .del-btn{
    	position: absolute;
    	right: 5px;
    	top: 2px;
    	z-index: 1;
    	min-width: initial !important;
    	padding: 0 !important;
    }
</style>
