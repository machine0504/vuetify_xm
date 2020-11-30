<template>
	<!-- 快递信息 -->
	<div class="modules-div">
		<div class="bit-title" v-if="title"><bit-title :title="title"></bit-title></div>
		<template>
			<div class="modules-content" v-for="(kdxx, index) in kdxxData" :key="'index2_' + index">
				<v-card class="pt-6" outlined v-if="(isYd == '是' && kdxx.lb == '已登快递信息') || (isJd == '是' && kdxx.lb == '将登快递信息')">
					<v-card-text class="pa-2 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input
									:required="kdxx.needeRequired ? true : false"
									:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
									auto-grow
									label="收件人姓名"
									:disabled="!editAble"
									v-model="kdxx.grqch"
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input
									:required="kdxx.needeRequired ? true : false"
									:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
									auto-grow
									label="收件人电话"
									:disabled="!editAble"
									v-model="kdxx.yddhhm"
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-select
									:disabled="!editAble"
									:required="kdxx.needeRequired ? true : false"
									:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
									label="所在省"
									:items="provinceData"
									v-model="kdxx.lxs"
									item-text="name"
									item-value="name"
									@change="selectProvince(kdxx.lxs, index)"
								></bit-select>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-select
									:disabled="!editAble"
									:required="kdxx.needeRequired ? true : false"
									:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
									label="所在市"
									:items="cityData"
									v-model="kdxx.lxshi"
									item-text="name"
									item-value="name"
									@change="selectCity(kdxx.lxshi, index)"
								></bit-select>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-select
									:disabled="!editAble"
									:required="kdxx.needeRequired ? true : false"
									:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
									label="所在区县"
									:items="areaData"
									v-model="kdxx.lxqx"
								></bit-select>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input
									:disabled="!editAble"
									:required="kdxx.needeRequired ? true : false"
									:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
									auto-grow
									label="详细地址"
									v-model="kdxx.lxxxdz"
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input
									:disabled="!editAble"
									:required="kdxx.needeRequired ? true : false"
									:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
									auto-grow
									label="收件人邮编"
									v-model="kdxx.yzbm"
								></bit-input>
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
import provinceList from '@/common/address';
export default {
	name: 'ems',
	props: {
		title: {
			type: String,
			default: ''
		},
		editAble: {
			type: Boolean,
			default: true
		},
		data: {
			type: Array,
			default: () => {
				return [];
			}
		},
		isYd: {
			type: String,
			default: ''
		},
		isJd: {
			type: String,
			default: ''
		}
	},
	components: {},
	data() {
		return {
			panel: [], //展开项
			kdxxData: [],
			formRules,
			//ems------
			provinceData: [],
			cityData: [],
			areaData: [],
			//ems-------
			isload:true
		};
	},
	async created() {
		this.kdxxData = this.data;
		for (let i = 0; this.kdxxData.length > i; i++) {
			if (this.kdxxData[i].grqch || this.kdxxData[i].lxxxdz || this.kdxxData[i].yddhhm) {
				this.kdxxData[i].needeRequired = true; //如果有其中一个有值则都必填，否则是非必填
				this.panel = [0]; //如果是必填则默认展开
			}
		}
		this.provinceData = provinceList.provinceList;
		this.cityData = this.provinceData[0].cityList;
		this.areaData = this.cityData[0].areaList;
		console.log(this.kdxxData,this.provinceData.length,this.cityData.length,this.areaData.length)
		if(this.kdxxData.length==0||!this.kdxxData[0].lxs){
			this.selectProvince(this.provinceData[0].name,0)
		}
	},
	mounted() {
		
	},
	watch: {
		data(nVal, oVal) {
			this.kdxxData = nVal;
		},
		// kdxxData(nVal, oVal){
		// 	console.log("kdxxData---");
		// 	console.log(nVal);
		// },
		kdxxData: {
			handler: function(nVal, oVal) {
				for (let i = 0; nVal.length > i; i++) {
					if (nVal[i].grqch || nVal[i].lxxxdz || nVal[i].yddhhm) {
						nVal[i].needeRequired = true; //如果有其中一个有值则都必填，否则是非必填
					}
					if (!nVal[i].grqch && !nVal[i].lxxxdz && !nVal[i].yddhhm) {
						nVal[i].needeRequired = false;
					}
				}
				this.kdxxData = nVal;
			},
			deep: true
		}
	},
	methods: {
		//ems-----------
		selectProvince(provinceValue, index) {
			this.cityData = [];
			this.kdxxData[index].lxshi = null;
			this.areaData = [];
			this.kdxxData[index].lxqx = null;
			for (let i = 0; this.provinceData.length > i; i++) {
				if (this.provinceData[i].name == provinceValue) {
					this.cityData = this.provinceData[i].cityList;
				}
			}
			this.kdxxData[index].lxshi = this.cityData[0].name;
			this.selectCity(this.cityData[0].name,index)
		
		},
		selectCity(cityVaule, index) {
			this.areaData = [];
			for (let i = 0; this.cityData.length > i; i++) {
				if (this.cityData[i].name == cityVaule) {
					this.areaData = this.cityData[i].areaList;
				}
			}
			if (this.areaData.length>0) {
				if(this.areaData[0]){
					this.kdxxData[index].lxqx = this.areaData[0];
				}else{
					this.kdxxData[index].lxqx = cityVaule;
				}
			}
		}
		//ems-----------
	}
};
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
