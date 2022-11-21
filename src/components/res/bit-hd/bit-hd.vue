<template>
	<!-- 活动 -->
	<div v-if="hdData" class="modules-div">
		<div class="bit-title">
			<bit-title title="业务信息"></bit-title>
		</div>
		<div class="modules-content">
			<v-card outlined>
				<v-card-text>
					<v-row>
						<v-col :class="class_in" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" hint="保存后自动回显" v-model="hdData.ywbh" disabled></bit-input>
						</v-col>
						<v-col v-if="versionType.indexOf('汉中') != -1 && hdData.ywdl &&( hdData.ywdl == '18069'|| hdData.ywdl == '6518')" :class="class_in" cols="12" sm="6" lg="4">
							<bit-select required noDefault label="上报组织" :disabled="!ifEdit" v-model="hdData.xzqhdm" auto-grow :items="$selectList.sbzz" item-text="dickey" item-value="dicvalue" :rules="formRules.NOEmpty"></bit-select>
						</v-col>
						
						<!-- <v-col :class="class_in" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" hint="保存后自动回显" v-model="hdData.llywmc" disabled></bit-input>
						</v-col>
						<v-col :class="class_in" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="步骤名称" hint="保存后自动回显" v-model="hdData.bzmc" disabled></bit-input>
						</v-col> -->
						<!-- <v-col :class="class_in" cols="12" sm="12" md="6" lg="4">
    						<bit-input auto-grow label="实际业务名称" v-model="hdData.sjywmc" disabled></bit-input>
    					</v-col>
    					<v-col :class="class_in" cols="12" sm="12" md="6" lg="4">
    						<bit-input auto-grow label="活动名称" v-model="hdData.hdmc" disabled></bit-input>
    					</v-col>
    					<v-col :class="class_in" cols="12" sm="12" md="6" lg="4">
    						<bit-input auto-grow label="活动执行人名称" v-model="hdData.cjrmc" disabled></bit-input>
    					</v-col>
    					<v-col :class="class_in" cols="12" sm="12" md="6" lg="4">
    						<bit-input auto-grow label="活动提交时间" v-model="hdData.cjsj" disabled></bit-input>
    					</v-col> -->
						<!-- <v-col :class="class_in" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="状态名称" v-model="hdData.ztmc" disabled></bit-input>
						</v-col> -->
						
					</v-row>
				</v-card-text>
			</v-card>
		</div>
	</div>
</template>
<script>
	import {
		formRules
	} from '@/common/validate-rules.js';
	export default {
		name: 'hd',
		props: {
			data: {
				type: Object,
				default: () => {
					return {}
				}
			},
			title: {
				type: String,
				default: ''
			},
			ywdy: {
				type: Object,
				default: () => {
					return {}
				}
			},
			ywbh: {
				type: [String, Number],
				default: ''
			},
			ifEdit: {
				type: Boolean,
				default: false
			},
			class_in: {
				type: String,
				default: "py-0"
			}
		},
		data() {
			return {
				formRules,
				hdData: {},
				versionType: window.baseConfig.versionType
			}
		},
		created() {
			this.hdData = this.data;
		},
		watch: {
			data(nVal, oVal) {
				this.hdData = nVal;
			}
		},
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

	.add-btn {
		min-width: initial !important;
		padding: 0 !important;
	}

	.del-btn {
		position: absolute;
		right: 5px;
		top: 2px;
		z-index: 1;
		min-width: initial !important;
		padding: 0 !important;
	}
</style>
