<template>
		<!-- 权利 -->
    <div class="modules-div">
    	<div class="bit-title"><bit-title :title="title"></bit-title></div>
			<template v-if="grData.length==0"><div class="modules-content"></div></template>
    	<template v-if="grData.length>0">
				<div v-for="(gr,index) in grData" :key="index">
					<!-- 抵押权 -->
					<div class="modules-content" v-if="gr.qllb=='抵押权'&&(gr.grlb=='抵押人'||gr.grlb=='抵押权人')">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="权利类别" value="抵押权"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="不动产单元号" v-model="qlData.dyq.hdjdydm"></bit-input>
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
										<bit-date auto-grow label="合同生效日期" v-model="qlData.dyq.htsxrq" :max="qlData.dyq.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow label="合同终止日期" v-model="qlData.dyq.htzzrq" :min="qlData.dyq.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow label="权利起始日期" v-model="qlData.dyq.qlqsrq" :max="qlData.dyq.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow label="权利结束日期" v-model="qlData.dyq.qljsrq" :min="qlData.dyq.qlqsrq"></bit-date>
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
					<!-- 所有权 -->
					<div class="modules-content" v-if="gr.qllb=='所有权'&&(gr.grlb=='出让方'||gr.grlb=='受让方')">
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
										<bit-select auto-grow label="共有情况" v-model="qlData.syq.gyqk" :items="tempSelectList.gyqk" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="qlData.syq.gyqk=='按份共有'">
										<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow label="合同生效日期" v-model="qlData.syq.htsxrq" :max="qlData.syq.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow label="合同终止日期" v-model="qlData.syq.htzzrq" :min="qlData.syq.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="权利起始日期" v-model="qlData.syq.qlqsrq" :max="qlData.syq.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="权利结束日期" v-model="qlData.syq.qljsrq" :min="qlData.syq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="评估价格" v-model="qlData.syq.pgjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="成交价格" v-model="qlData.syq.cjjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="物权情况" v-model="qlData.syq.wqqk"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
					<!-- 用益权 -->
					<div class="modules-content" v-if="gr.qllb=='用益权'&&(gr.grlb=='出租方'||gr.grlb=='承租方')">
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
										<bit-date auto-grow label="合同生效日期" v-model="qlData.yyq.htsxrq" :max="qlData.yyq.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow label="合同终止日期" v-model="qlData.yyq.htzzrq" :min="qlData.yyq.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow label="权利起始日期" v-model="qlData.yyq.qlqsrq" :max="qlData.yyq.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow label="权利结束日期" v-model="qlData.yyq.qljsrq" :min="qlData.yyq.qlqsrq"></bit-date>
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
					<div class="modules-content" v-if="gr.qllb=='限制权'&&(gr.grlb=='限制方'||gr.grlb=='被限制方')">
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
										<bit-date auto-grow label="合同生效日期" v-model="qlData.xzq.htsxrq" :max="qlData.xzq.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow label="合同终止日期" v-model="qlData.xzq.htzzrq" :min="qlData.xzq.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow label="权利起始日期" v-model="qlData.xzq.qlqsrq" :max="qlData.xzq.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date auto-grow label="权利结束日期" v-model="qlData.xzq.qljsrq" :min="qlData.xzq.qlqsrq"></bit-date>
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
		showData:{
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
		grData:{
			type:Array,
			default:()=>{
				return []
			}
		},
		edit:{
			type:Boolean,
			default:false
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
			gyqkOpts:[{text:'单独所有',value:'单独所有'},{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}],
			grlbArr:["出让方","受让方","抵押人","抵押权人","出租方","承租方","被限制方","限制方"]
		}
	},
	created() {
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
