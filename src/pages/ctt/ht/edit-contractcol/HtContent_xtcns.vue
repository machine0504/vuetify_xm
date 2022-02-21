<template>
	<div class="page-detail ">
		<v-form ref="form_xtcns" lazy-validation>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="承诺说明"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="商品房合同作废说明" v-model="htnr.fwzfsm.ycsjz" :items="zfsm"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="房屋是否办理初始登记" v-model="htnr.sfcsdj.ycsjz" :items="csdjsm"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="房屋银行贷款情况说明" v-model="htnr.fwyhdk.ycsjz" :items="dkqk"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="备注" v-model="htnr.qtsm.ycsjz"></bit-input>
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
				zfsm: ['一式2份', '一式3份', '一式4份','一式5份'],
				csdjsm: ['已办理', '未办理'],
				dkqk: ['已结清','未办理']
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
				this.$refs.form_ycclf.reset();
			},
			validate() {
				return this.$refs.form_ycclf.validate();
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
