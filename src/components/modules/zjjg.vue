<template>
	<!-- 资金监管 -->
	<div class="modules-div">
		<v-form ref="form_zjjg" lazy-validation>
			<div class="bit-title">
				<bit-title v-if="!notitle" :title="title"></bit-title>
				<span class="tip-span">主动放弃资金监管，产生的资金纠纷，需要自行承担。</span>
			</div>
			<template v-for="(zjjg,index) in data.zjr">
				<div class="modules-content" v-if="zjjg.zjrlb=='保证企业'" :key="index">
					<v-card outlined>
						<v-card-text class="pa-1 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											required
											label="监管银行" 
											v-model="zjjg.jgyh"
											:items="jgyhData"
											itemText="dicvalue"
											itemValue="dickey"
											:rules="formRules.NOEmpty"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											required
											auto-grow 
											uppercase
											label="监管金额" 
											suffix="元"
											v-model="zjjg.jgje"
											:rules="formRules.NOEmpty"
										></bit-input>
									</v-col>
								</template>
								<template v-if="yd_gr_data.length>0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											required
											:label="configName.ydStr+'开户名称'" 
											v-model="zjjg.yd_khmc"
											:items="yd_gr_data"
											itemText="grqch"
											itemValue="grqch"
											:rules="formRules.NOEmpty"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											required
											auto-grow 
											:label="configName.ydStr+'开户银行'" 
											v-model="zjjg.yd_khyh"
											:rules="formRules.NOEmpty"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											required
											auto-grow 
											:label="configName.ydStr+'银行账号'" 
											v-model="zjjg.yd_yhzh"
											:rules="formRules.NOEmpty"
										></bit-input>
									</v-col>
								</template>
								<template v-if="jd_gr_data.length>0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											required
											:label="configName.jdStr+'开户名称'" 
											v-model="zjjg.jd_khmc"
											:items="jd_gr_data"
											itemText="grqch"
											itemValue="grqch"
											:rules="formRules.NOEmpty"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											required
											auto-grow 
											:label="configName.jdStr+'开户银行'" 
											v-model="zjjg.jd_khyh"
											:rules="formRules.NOEmpty"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											required
											auto-grow 
											:label="configName.jdStr+'银行账号'" 
											v-model="zjjg.jd_yhzh"
											:rules="formRules.NOEmpty"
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
			formRules,
			nameExit,
			jgyhData:[],
			yd_gr_data:[],
			jd_gr_data:[]
		};
	},
	async created() {
		await this.yhDataFn();
		await this.ydDataFn();
		await this.jdDataFn();
	},
	watch: {},
	mounted() {},
	methods: {
		reset() {
			this.$refs.form_zjjg.reset();
		},
		validate() {
			return this.$refs.form_zjjg.validate();
		},
		async yhDataFn(){
			this.jgyhData = [
				{
					dickey:'测试银行1',
					dicvalue:'测试银行1'
				},
				{
					dickey:'测试银行2',
					dicvalue:'测试银行2'
				},
				{
					dickey:'测试银行3',
					dicvalue:'测试银行3'
				},
				{
					dickey:'测试银行4',
					dicvalue:'测试银行4'
				}
			]
		},
		async ydDataFn(){
			this.yd_gr_data =  this.data.yd_gr.filter(val=>{
				if(val.qllb==this.ywdy.hddy.hdczqllb&&val.grlb=='出让方'){
					return val;
				}
			})
		},
		async jdDataFn(){
			this.jd_gr_data =  this.data.jd_gr.filter(val=>{
				if(val.qllb==this.ywdy.hddy.hdczqllb&&val.grlb=='受让方'){
					return val;
				}
			})
		},
		canEdit(){
			
			return this.$bit.canEditFn(this.data,this.confirm,this.ywdy);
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
