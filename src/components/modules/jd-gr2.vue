<template>
	<!-- 将登人 -->
	<div class="modules-div">
		<v-form ref="form_jd_gr2" lazy-validation>
			<div class="bit-title" v-if="!notitle">
				<bit-title :title="title">
					<template slot="btn" v-if="canEdit()">
						<v-btn title="添加" class="add-btn px-0 " depressed text color="primary"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
					</template>
				</bit-title>
			</div>
			<template v-if="data.jd_gr.length == 0">
				<div class="modules-content"></div>
			</template>
			<template v-if="data.jd_gr.length > 0">
				<div class="modules-content" v-for="(gr, index) in data.jd_gr" :key="'index_jd_gr' + index">
					<v-card outlined v-if="gr.qllb == ywdy.hddy.hdczqllb">
						<div class="del-btn-div"  v-if="!notitle&&canEdit()">
							<v-btn title="移除" class="del-btn" depressed text color="error" ><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
						</div>
						<v-card-text class="pa-1 pb-3 pt-1">
							<span class="tip-span" v-if="versionType.indexOf('盐城')==-1&&ywdy.hddy.hdczqllb=='所有权'">根据税务部门要求,需如实填写家庭房屋套次信息,否则将承担相应法律责任。</span>
							<v-row class="pa-0 ma-0">
								<!-- 权利人 -->
								<template v-if="gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy.hddy.hdczqllb!='抵押权'">
										<bit-select 
											disabled
											required 
											auto-grow 
											label="角色" 
											v-model="gr.grlb" 
											:items="grlbOpts" 
											itemValue="dicKey" 
											itemText="dicValue"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											required 
											auto-grow 
											label="全称" 
											v-model="gr.grqch"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											required 
											auto-grow 
											label="证件名称" 
											v-model="gr.zjlb"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											required 
											auto-grow 
											label="证件号码" 
											v-model="gr.zjhm"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											required 
											auto-grow 
											label="电话号码" 
											v-model="gr.lxdh"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!canEdit()&&+gr.sfyx!=1"
											auto-grow 
											label="微信号" 
											v-model="gr.wxno"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!canEdit()&&+gr.sfyx!=1"
											auto-grow 
											label="联系地址" 
											v-model="gr.dz"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy.hddy.hdczqllb!='抵押权'">
										<bit-select
											:disabled="!canEdit()&&+gr.sfyx!=1"
											auto-grow 
											label="是否持证" 
											v-model="gr.sfcz" 
											:items="[{dicKey:'是',dicValue:'是'},{dicKey:'否',dicValue:'否'}]" 
											itemValue="dicKey" 
											itemText="dicValue"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('盐城')==-1&&ywdy.hddy.hdczqllb=='所有权'">
										<bit-radio
											:disabled="!canEdit()&&+gr.sfyx!=1"
											:required="canEdit()||+gr.sfyx==1"
											auto-grow 
											label="房屋套次" 
											v-model="gr.jtzfts" 
											:items="[{dicKey:'1',dicValue:'一套'},{dicKey:'2',dicValue:'二套'},{dicKey:'3',dicValue:'三套及以上'}]" 
											itemValue="dicKey" 
											itemText="dicValue"
										></bit-radio>
									</v-col>
								</template>
								<!-- 经办人 -->
								<template v-if="gr.grlb.indexOf('代理')!=-1">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy.hddy.hdczqllb!='抵押权'">
										<bit-select 
											:disabled="!canEdit()&&+gr.sfyx!=1"
											required 
											auto-grow 
											label="角色" 
											v-model="gr.grlb" 
											:items="dllbOpts" 
											itemValue="dicKey" 
											itemText="dicValue"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											required 
											auto-grow 
											label="代理人全称" 
											v-model="gr.grqch"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled 
											required 
											auto-grow 
											label="电话号码" 
											v-model="gr.lxdh"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!canEdit()&&+gr.sfyx!=1"
											auto-grow 
											label="微信号" 
											v-model="gr.wxno"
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
export default {
	name: 'jd_gr2',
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
			grlbOpts:[],
			dllbOpts:[]
		};
	},
	async created() {
		await this.getGrlbDicFn(this.ywdy.hddy);
	},
	watch: {},
	mounted() {},
	methods: {
		reset() {
			this.$refs.form_jd_gr2.reset();
		},
		validate() {
			return this.$refs.form_jd_gr2.validate();
		},
		//获取getGrlbDic
		async getGrlbDicFn(data) {
			await this.$loading.show();
			data.qllb=data.hdczqllb;
			data.sfyd = '将登';
			await this.$api.getGrlbDic(data).then(async res => {
				this.grlbOpts = res.filter((val)=>{return val.dicValue.indexOf('代理')==-1});
				this.dllbOpts = res.filter((val)=>{return val.dicValue.indexOf('代理')!=-1});
				await this.$loading.hide();
			});
		},
		canEdit(){
			return this.$bit.canEditJDFn(this.data,this.confirm);
		},
		//扫码时可编辑
		validatecodeCanEdit(){
			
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
		text-indent: 10px;
		color: #F0AD4E;
		line-height: 18px;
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
