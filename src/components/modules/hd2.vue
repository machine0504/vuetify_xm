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
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="业务编号" 
									v-model="ywbh"
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="业务大类名称" 
									:value="nameExit(ywdy.ywdy.hdmc)"
								></bit-input>
							</v-col>
							<!-- 业务细类不可选 -->
							<template v-if="ywdy.hddy.llywmc.indexOf('期房')==-1">
								<!-- 业务细类不可选 -->
								<template v-if="data.hd.ywxlxhAbled==false">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											disabled
											label="业务细类名称"
											v-model="data.hd.ywxlxh"
											:items="ywdy.ywxl"
											itemText="hdmc"
											itemValue="ywdyxh"
										></bit-select>
									</v-col>
								</template>
								<template v-else>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											:disabled="!canEdit()"
											label="业务细类名称"
											v-model="data.hd.ywxlxh"
											:items="ywdy.ywxl"
											itemText="hdmc"
											itemValue="ywdyxh"
										></bit-select>
									</v-col>
								</template>
							</template>
							<!-- 拆迁安置 -->
							<template v-if="+data.hd.ywxlxh == 18297">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input
										:disabled="!canEdit()"
										required
										uppercase
										auto-grow
										label="实付金额"
										v-model="data.yd_ql.syq[0].cjjg"
										suffix="元"
										:rules="formRules.moneyRules"
									></bit-input>
								</v-col>
							</template>
							<template v-else>
								<!-- 所有权转移 -->
								<template v-if="ywdy.hddy.hdczqllb.indexOf('所有权') != -1 && ywdy.hddy.hdbgdnr.indexOf('转移') != -1">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="!canEdit()"
											required
											uppercase
											auto-grow
											label="成交价格"
											v-model="data.yd_ql.syq[0].cjjg"
											suffix="元"
											:rules="formRules.moneyRules"
										></bit-input>
									</v-col>
								</template>
								<!-- 抵押权转移 -->
								<template v-else-if="ywdy.hddy.hdczqllb.indexOf('抵押权') != -1 && ywdy.hddy.hdbgdnr.indexOf('转移') != -1">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											disabled
											auto-grow 
											date 
											label="申请日期" 
											v-model="data.hd.cjsj"
										></bit-input>
									</v-col>
								</template>
								<!-- 用益权转移 -->
								<template v-else-if="ywdy.hddy.hdczqllb.indexOf('用益权') != -1 && ywdy.hddy.hdbgdnr.indexOf('转移') != -1">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="!canEdit()"
											required
											uppercase
											auto-grow
											label="出租价格"
											v-model="data.yd_ql.syq[0].cjjg"
											suffix="元"
											:rules="formRules.moneyRules"
										></bit-input>
									</v-col>
								</template>
								<!-- 限制权转移 -->
								<template v-else-if="ywdy.hddy.hdczqllb.indexOf('限制权') != -1 && ywdy.hddy.hdbgdnr.indexOf('转移') != -1">
									
								</template>
							</template>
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
			nameExit
		};
	},
	created() {},
	watch: {},
	mounted() {},
	methods: {
		reset() {
			this.$refs.form_hd2.reset();
		},
		validate() {
			return this.$refs.form_hd2.validate();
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
