<template>
	<!-- 人 -->
	<div class="modules-div">
		<div class="bit-title">
			<bit-title :title="title"></bit-title>
		</div>
		<template>
			<div class="modules-content" v-for="(kdxx, index) in kdxxData" :key="'index2_' + index">
				<v-card class="pt-6" outlined>
					<v-card-text class="pa-2 pb-3">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input required :rules="formRules.NOEmpty" auto-grow label="收件人姓名" v-model="kdxx.grqch"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input required :rules="formRules.NOEmpty" auto-grow label="收件人电话" v-model="kdxx.yddhhm"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input required :rules="formRules.NOEmpty" auto-grow label="所在省" v-model="kdxx.lxs"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input required :rules="formRules.NOEmpty" auto-grow label="所在市" v-model="kdxx.lxshi"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input required :rules="formRules.NOEmpty" auto-grow label="所在区县" v-model="kdxx.lxqx"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input required :rules="formRules.NOEmpty" auto-grow label="详细地址" v-model="kdxx.lxxxdz"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="收件人邮编" v-model="kdxx.yzbm"></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</div>
		</template>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'ems',
	props: {
		title: {
			type: String,
			default: ''
		},
		data: {
			type: Array,
			default: () => {
				return [];
			}
		},
	},
	components: {

	},
	data() {
		return {
            kdxxData:[],
            formRules,
		};
	},
	async created() {
		this.kdxxData = this.data;
        if(!this.kdxxData || this.kdxxData.length == 0){
            let kdxx = {};
            kdxx.grqch = '';
            kdxx.yzbm = '';
            kdxx.yddhhm = '';
            kdxx.lxs = '';
            kdxx.lxshi = '';
            kdxx.lxqx = '';
            kdxx.lxxxdz = '';
            this.kdxxData.push(kdxx);
        }
        console.log("kdxxData");
        console.log(this.kdxxData);
        console.log("data");
        console.log(this.data);
	},
	watch: {
		data(nVal, oVal) {
			this.kdxxData = nVal;
		}
	},
	methods: {

	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
}
.zj-title {
	padding: 0 10px;
	color: #999;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.del-btn {
	position: absolute;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
