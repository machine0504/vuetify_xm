<template>
	<div class="page-detail ">
		<v-form ref="form_spfjgxy" lazy-validation>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="资金监管协议"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="资金监管金额" v-model="htnr.zjjgje.ycsjz" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col> -->
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="资金监管账户名称" v-model="htnr.zjjgzhmc.ycsjz" :rules="formRules.NOEmpty"></bit-input>
									</v-col> -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="保证子账户名称" v-model="htnr.bzzzhmc.ycsjz" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="保证子账户账号" v-model="htnr.bzzzhzh.ycsjz" :rules="formRules.NOEmpty"></bit-input>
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
				versionType: window.baseConfig.versionType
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
				this.$refs.form_spfjgxy.reset();
			},
			validate() {
				return this.$refs.form_spfjgxy.validate();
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
