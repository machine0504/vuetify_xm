<template>
	<!-- 人 -->
	<div class="modules-div">
		<div class="bit-title">
			<bit-title :title="title"></bit-title>
		</div>
		<template>
			<v-expansion-panels focusable v-model="panel" multiple :readonly="needeRequired">
				<v-expansion-panel v-for="(item, i) in 1" :key="i">
					<v-expansion-panel-header>收件信息</v-expansion-panel-header>
					<v-expansion-panel-content class="expan">
						<div class="modules-content" v-for="(kdxx, index) in kdxxData" :key="'index2_' + index">
							<v-card class="pt-6" outlined>
								<v-card-text class="pa-2 pb-3">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input :required="needeRequired ? true:false" :rules="needeRequired ? formRules.NOEmpty:formRules.ok" auto-grow label="收件人姓名" :disabled="!editAble" v-model="kdxx.grqch"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input :required="needeRequired ? true:false" :rules="needeRequired ? formRules.NOEmpty:formRules.ok" auto-grow label="收件人电话" :disabled="!editAble" v-model="kdxx.yddhhm"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select :disabled="!editAble" :required="needeRequired ? true:false" :rules="needeRequired ? formRules.NOEmpty:formRules.ok" label="所在省" :items="provinceData" v-model="kdxx.lxs" item-text="name" item-value="name" @change="selectProvince(kdxx.lxs,index)"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select :disabled="!editAble" :required="needeRequired ? true:false" :rules="needeRequired ? formRules.NOEmpty:formRules.ok" label="所在市" :items="cityData" v-model="kdxx.lxshi" item-text="name" item-value="name" @change="selectCity(kdxx.lxshi,index)"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select :disabled="!editAble" :required="needeRequired ? true:false" :rules="needeRequired ? formRules.NOEmpty:formRules.ok" label="所在区县" :items="areaData" v-model="kdxx.lxqx"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input :disabled="!editAble" :required="needeRequired ? true:false" :rules="needeRequired ? formRules.NOEmpty:formRules.ok" auto-grow label="详细地址" v-model="kdxx.lxxxdz"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input :disabled="!editAble" :required="needeRequired ? true:false" :rules="needeRequired ? formRules.NOEmpty:formRules.ok" auto-grow label="收件人邮编" v-model="kdxx.yzbm"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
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
	},
	components: {

	},
	data() {
		return {
			panel: [],//展开项
            kdxxData:[],
            formRules,
			//ems------
			provinceData:[],
			cityData:[],
            areaData:[],
            needeRequired:false,
		  	//ems-------
		};
	},
	async created() {
        this.kdxxData = this.data;
        for(let i = 0; this.kdxxData.length > i; i++){
            if(this.kdxxData[i].grqch || this.kdxxData[i].lxxxdz || this.kdxxData[i].yddhhm){
				this.needeRequired = true;//如果有其中一个有值则都必填，否则是非必填
				this.panel = [0];//如果是必填则默认展开
            }
        }
        //ems----
        this.initeAddress();
        //ems----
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
				console.log("kdxxData---1");
				console.log(nVal);
				this.needeRequired = false;
				for(let i = 0; nVal.length > i; i++){
					if(nVal[i].grqch || nVal[i].lxxxdz || nVal[i].yddhhm){
						this.needeRequired = true;//如果有其中一个有值则都必填，否则是非必填
					}
				}
			},
			deep: true
		}

	},
	methods: {
		//ems-----------
		selectProvince(provinceValue,index){
			this.cityData = [];
            this.kdxxData[index].lxshi = null;
			this.areaData = [];
            this.kdxxData[index].lxqx = null;
			for(let i = 0; this.provinceData.length > i; i++){
			if(this.provinceData[i].name == provinceValue){
				this.cityData = this.provinceData[i].cityList;
			}
			}
			this.kdxxData[index].lxshi = this.cityData[0].name;
		},
		selectCity(cityVaule,index){
			this.areaData = [];
			for(let i = 0; this.cityData.length > i; i++){
			if(this.cityData[i].name == cityVaule){
				this.areaData = this.cityData[i].areaList;
			}
			}
			if(!this.areaData[0]){
			this.areaData[0] = cityVaule;
			}
			this.kdxxData[index].lxqx = this.areaData[0];
		},
		initeAddress(){
			this.provinceData = provinceList.provinceList;
			this.cityData = this.provinceData[0].cityList;
			this.areaData = this.cityData[0].areaList;

		},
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
