<template>
	<v-row class="pa-0 ma-0">
		<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-show="isgoShow">
			<bit-select
				noDefault
				label="省"
				:disabled="!edit"
				v-model="sheng"
				@change="selectProvince"
				auto-grow
				:items="provinceData"
				item-text="dickey"
				item-value="dicvalue"
			></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
			<bit-select noDefault label="市" :disabled="!edit" v-model="shi" @change="selectCity" auto-grow :items="cityData" item-text="dickey" item-value="dicvalue"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" v-if='!isChongQing' cols="12" sm="12" md="6" lg="4">
			<bit-select noDefault label="区县"   :disabled="!edit" v-model="qx" @change="selectLxqx" auto-grow :items="areaData" item-text="dickey" item-value="dicvalue"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" v-else cols="12" sm="12" md="6" lg="4">
			<bit-select   label="区县"  :noDefault='true'  :rules="formRules.NOEmpty"  required :disabled="!edit" v-model="qx" @change="selectLxqx" auto-grow :items="areaData" item-text="dickey" item-value="dicvalue"></bit-select>
		</v-col>
	</v-row>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	components: {},
	data() {
		return {
			formRules,
			show: false,
			isgoShow:true,
			provinceData: JSON.parse(this.$bit.storage.getItem('allXZQH')),
			amapLocation: this.$bit.storage.getItem('amapLocation'),
			cityData: [],
			areaData: [],
			sheng: '',
			shi: '',
			qx: '',
			isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
			isBeihai: window.baseConfig.versionType.indexOf('北海') != -1,
		};
	},
	props: {
		area: {
			type: Object,
			default: () => {
				return {
					sheng: '',
					shi: '',
					qx: ''
				};
			}
		},
		edit: {
			type: Boolean,
			default: false
		},
		default: {
			type: Boolean,
			default: false
		}
	},
	watch:{
		'area':{
			deep: true,
			async handler(nVal, oVal){
				if (this.isChongQing) {
					this.sheng = '500000';
					this.shi = '500000';
				} else {
					this.sheng = nVal.sheng;
					this.shi = nVal.shi;
				}
				this.qx = nVal.qx;
			}
		}
	},
	created() {
		if(this.isChongQing || this.isBeihai){
			this.isgoShow = false
		}
		if (this.isChongQing) {
			this.sheng = '500000';
			this.shi = '500000';
		} else {
			this.sheng = this.area.sheng ? this.area.sheng + '' : '';
			this.shi = this.area.shi ? this.area.shi + '' : '';
		}
		this.cityData = this.provinceData[0].shiList;
		this.areaData = this.cityData[0].qxList;
		
		this.qx = this.area.qx ? this.area.qx + '' : '';
		if (this.edit && this.default) {
			if (!this.sheng) {
				// if (this.amapLocation) {
				// 	this.sheng = this.amapLocation.substring(0, 2) + '0000';
				// 	this.shi = this.amapLocation.substring(0, 4) + '00';
				// 	this.qx = this.amapLocation.substring(0, 6);
				// } else {
				// 	this.sheng = this.provinceData[0].dicvalue + '';
				// 	this.shi = this.provinceData[0].shiList[0].dicvalue + '';
				// 	this.qx = this.provinceData[0].shiList[0].qxList[0].dicvalue + '';
				// }
				this.sheng = this.provinceData[0].dicvalue + '';
				this.shi = this.provinceData[0].shiList[0].dicvalue + '';
				this.qx = this.provinceData[0].shiList[0].qxList[0].dicvalue + '';
			}
			this.selectProvince(this.sheng);
		}
		console.log(5523,this.sheng, this.shi, this.qx);
	},
	methods: {
		selectProvince(provinceValue) {
			for (var i = 0; i < this.provinceData.length; i++) {
				if (this.provinceData[i].dicvalue + '' == provinceValue + '') {
					this.cityData = [...this.provinceData[i].shiList];
				}
			}
			let hasSHI = false;
			this.cityData.forEach(val => {
				if (val.dicvalue + '' == this.shi + '') {
					hasSHI = true;
				}
			});
			if (!hasSHI) {
				this.shi = this.cityData[0].dicvalue + '';
				this.selectCity(this.shi);
			}
		},
		selectCity(cityVaule) {
			for (var i = 0; i < this.cityData.length; i++) {
				if (this.cityData[i].dicvalue + '' == cityVaule + '') {
					this.areaData = [...this.cityData[i].qxList];
				}
			}
			let hasQX = false;
			this.areaData.forEach(val => {
				if (val.dicvalue + '' == this.qx + '') {
					hasQX = true;
				}
			});
			
			console.log(JSON.stringify(this.areaData))
			if (!hasQX) {
				this.qx = this.areaData[0].dicvalue + '';
				this.selectLxqx(this.qx);
			}
		},
		selectLxqx(lxqxVaule) {
			this.qx = lxqxVaule;
			this.$emit('areaChange', {
				sheng: this.sheng,
				shi: this.shi,
				qx: this.qx
			});
		}
	}
};
</script>
