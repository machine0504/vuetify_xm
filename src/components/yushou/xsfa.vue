<template>
	<v-form ref="form_xsfa" lazy-validation>
		<!-- 业务 -->
		<div class="modules-div">
			<v-card flat>
				<div class="bit-title"><bit-title title="业务"></bit-title></div>
				<v-card outlined>
					<v-card-text class="pa-2 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号1" :value="ywbh"></bit-input></v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input></v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</v-card>
		</div>
		<!-- 项目 -->
		<div class="modules-div">
			<v-card flat>
				<div class="bit-title"><bit-title title="项目"></bit-title></div>
				<div>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<add-ress :edit="true"></add-ress>
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" clearable auto-grow></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</v-card>
		</div>
		<!-- 幢 -->
		<div class="modules-div">
			<!-- <div v-for="(xsjh, index) in zhlist" :key="'indexXsjg_' + index"> -->
			<div>
				<v-card flat>
					<div class="bit-title"><bit-title :title="`项目-幢-销售计划`"></bit-title></div>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled auto-grow clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled auto-grow clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘地点" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="取得预售许可后几天内（不大于10天）" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="选房方式" :items="$selectList.xffs" item-text="dickey" item-value="dickey"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="销售方式" :items="$selectList.xsfs" item-text="dickey" item-value="dickey"></bit-select>
								</v-col>
							</v-row>
						</v-card-text>
						
					</v-card>
				</v-card>
			</div>
		</div>
	</v-form>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import addRess from '@/components/address/index.vue';

export default {
	name: 'xsfa',
	props: {
		data: {
			type: Object,
			default: () => {
				return {};
			}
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
		}
	},
	components: {addRess},
	data() {
		return {
			formRules,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo'))
		};
	},
	watch: {},
	mounted() {},
	methods: {
		reset() {
			this.$refs.form_xsfa.reset();
		},
		validate() {
			return this.$refs.form_xsfa.validate();
		},
		canEdit() {
			return true;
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
.del-btn-div {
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
