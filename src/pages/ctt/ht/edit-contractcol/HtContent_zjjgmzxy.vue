<template>
	<div class="page-detail ">
		<v-form ref="form_zjjgmzxy" lazy-validation>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="自愿放弃监管服务声明"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row v-if="versionType.indexOf('连云港')!=-1" class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="合同付款方式" v-model="htnr.htfkfs.ycsjz" :items="htfkfs_sel"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="资金监管金额" v-model="htnr.zjjgje.ycsjz" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="放弃资金监管原因" v-model="htnr.fqzjjgyy.ycsjz" :items="fqzjjgyy_sel"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="双方约定事项" v-model="htnr.sfydsx.ycsjz"></bit-input>
									</v-col>
								</v-row>
								<v-row v-if="versionType.indexOf('邢台')!=-1" class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow required label="放弃资金监管原因" v-model="htnr.fqzjjgyy.ycsjz"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="约定说明" v-model="htnr.sfydsx.ycsjz"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>	
			</template>
		</v-form>
	</div>
</template>
<script>
	import {
		formRules
	} from '@/common/validate-rules.js';
	export default {
		props: {
			value: Object,
			paramData: Object
		},
		data() {
			return {
				formRules,
				versionType: window.baseConfig.versionType,
				htfkfs_sel:['首付款', '一次性付款'],
				fqzjjgyy_sel: ['系亲属关系', '房款已付清', '系拍卖所得']
			};
		},
		computed: {
			htnr: {
				get() {
					return this.value
				},
				set(val) {
					this.$emit('input', val)
				}
			},
		},

		mounted() {
			this.htnr = { ...this.htnr}
		},
		created() {
			if(this.paramData){
				this.htnr.ywdy.ycsjz = this.paramData.houseArr[0].sfdy == "否" ? "无" : "有"
			}
		},
		methods: {
			reset() {
				this.$refs.form_zjjgmzxy.reset();
			},
			validate() {
				return this.$refs.form_zjjgmzxy.validate();
			},
			ywdyChange() {
				if (this.htnr.ywdy.ycsjz != "" && this.htnr.ywdy.ycsjz != "无") {
					this.htnr.zxdysx.ycsjz = null
				}
			}
		}
	};
</script>
<style lang="scss" scoped>
	.modules-content {
		margin: 8px auto;
		position: relative;
	}
</style>
