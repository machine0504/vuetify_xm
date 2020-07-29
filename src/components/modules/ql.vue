<template>
		<!-- 权利 -->
    <div class="modules-div">
    	<div class="bit-title"><bit-title :title="title"></bit-title></div>
    	<template v-if="grData.length>0">
				<div v-for="(gr,index) in grData" :key="index">
					<!-- 所有权 -->
					<div class="modules-content" v-if="gr.qllb=='所有权'||(!gr.qllb&&ywdy.hddy.hdczqllb.indexOf('所有权')!=-1)">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="权利类别" value="所有权"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="房屋代码"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="共有情况" v-model="data.gyqk"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="共有份额" v-model="gr.qlfe"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="合同生效日期" v-model="data.htsxrq" :max="data.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="合同终止日期" v-model="data.htzzrq" :min="data.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="权利起始日期" v-model="data.qlqsrq" :max="data.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="权利结束日期" v-model="data.qljsrq" :min="data.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="评估价格" v-model="data.pgjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="成交价格" v-model="data.cjjg" suffix="元"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
					<!-- 抵押权 -->
					<div class="modules-content" v-if="gr.qllb=='抵押权'||(!gr.qllb&&ywdy.hddy.hdczqllb=='抵押权')">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="权利类别" value="抵押权"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="房屋代码"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="共有情况" v-model="data.gyqk"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="共有份额" v-model="gr.qlfe"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="合同生效日期" v-model="data.htsxrq" :max="data.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="合同终止日期" v-model="data.htzzrq" :min="data.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="权利起始日期" v-model="data.qlqsrq" :max="data.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="权利结束日期" v-model="data.qljsrq" :min="data.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="评估价格" v-model="data.pgjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="成交价格" v-model="data.cjjg" suffix="元"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
					<!-- 用益权 -->
					<div class="modules-content" v-if="gr.qllb=='用益权'||(!gr.qllb&&ywdy.hddy.hdczqllb=='用益权')">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="权利类别" value="用益权"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="房屋代码"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="共有情况" v-model="data.gyqk"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="共有份额" v-model="gr.qlfe"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="合同生效日期" v-model="data.htsxrq" :max="data.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="合同终止日期" v-model="data.htzzrq" :min="data.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="权利起始日期" v-model="data.qlqsrq" :max="data.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="权利结束日期" v-model="data.qljsrq" :min="data.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="评估价格" v-model="data.pgjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="成交价格" v-model="data.cjjg" suffix="元"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
					<!-- 限制权 -->
					<div class="modules-content" v-if="gr.qllb=='限制权'||(!gr.qllb&&ywdy.hddy.hdczqllb=='限制权')">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="权利类别" value="限制权"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="房屋代码"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="共有情况" v-model="data.gyqk"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="共有份额" v-model="gr.qlfe"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="合同生效日期" v-model="data.htsxrq" :max="data.htzzrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="合同终止日期" v-model="data.htzzrq" :min="data.htsxrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="权利起始日期" v-model="data.qlqsrq" :max="data.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled auto-grow label="权利结束日期" v-model="data.qljsrq" :min="data.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="评估价格" v-model="data.pgjg" suffix="元"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="成交价格" v-model="data.cjjg" suffix="元"></bit-input>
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
		ywdy:{
			type:Object,
			default:()=>{
				return {
					hddy:{}
				}
			}
		},
		edit:{
			type:Boolean,
			default:false
		}
	},
	created() {
		console.log('初始化数据ywdy:',this.ywdy)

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
