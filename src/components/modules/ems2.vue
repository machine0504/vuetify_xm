<template>
	<!-- 将登人 -->
	<div class="modules-div" v-if="!isLoad">
		<v-form ref="form_ems2" lazy-validation>
			<!-- 已登快递信息 -->
			<!-- <div v-for="(kdxx, index) in data.kdxx" :key="'index_kdxx_yd' + index">
				<template  v-if="confirm.ydQlrLen>0&&kdxx.lb == '已登快递信息'&&(isYD=='是'||isMiddleman=='是'||isStaff=='是'||isAgent=='是')">
					<div class="bit-title"><bit-title :title="`${configName.ydStr}快递信息`"></bit-title></div>
					<template>
						<div class="modules-content">
							<v-card outlined>
								<v-card-text class="pa-1 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
												auto-grow
												label="收件人姓名"
												:disabled="!canEdit()"
												v-model="kdxx.grqch"
											></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
												auto-grow
												label="收件人电话"
												:disabled="!canEdit()"
												v-model="kdxx.yddhhm"
											></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select
												:disabled="!canEdit()"
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
												noDefault
												label="所在省"
												:items="provinceData[index]"
												v-model="kdxx.lxs"
												item-text="name"
												item-value="name"
												@change="selectProvince(kdxx.lxs, index)"
											></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select
												:disabled="!canEdit()"
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
												noDefault
												label="所在市"
												:items="cityData[index]"
												v-model="kdxx.lxshi"
												item-text="name"
												item-value="name"
												@change="selectCity(kdxx.lxshi, index)"
											></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select v-if="areaData[index].length>1"
												:disabled="!canEdit()"
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
												noDefault
												label="所在区县"
												:items="areaData[index]"
												item-text=""
												item-value=""
												v-model="kdxx.lxqx"
											></bit-select>
											<bit-input v-else
												disabled
												:required="kdxx.needeRequired ? true : false"
												auto-grow
												label="所在区县"
												v-model="kdxx.lxqx"
											></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input
												:disabled="!canEdit()"
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
												auto-grow
												label="详细地址"
												v-model="kdxx.lxxxdz"
											></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input
												:disabled="!canEdit()"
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
				</template>
			</div> -->
			<!-- 将登快递信息 -->
			<div v-for="(kdxx, index) in data.kdxx" :key="'index_kdxx_jd' + index">
				<template  v-if="confirm.jdQlrLen>0&&kdxx.lb == '将登快递信息'">
					<div class="bit-title"><bit-title :title="`${configName.jdStr}快递信息`"></bit-title></div>
					<template>
						<div class="modules-content">
							<v-card outlined>
								<v-card-text class="pa-1 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.nullableAndMaxLength(20) : formRules.ok"
												auto-grow
												label="收件人姓名"
												:disabled="!canEdit()"
												v-model="kdxx.grqch"
											></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.nullableAndMaxLength(11) : formRules.ok"
												auto-grow
												label="收件人电话"
												:disabled="!canEdit()"
												v-model="kdxx.yddhhm"
											></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select
											  noDefault
												:disabled="!canEdit()"
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
												label="所在省"
												:items="provinceData[index]"
												v-model="kdxx.lxs"
												item-text="name"
												item-value="name"
												@change="selectProvince(kdxx.lxs, index)"
											></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select
												noDefault
												:disabled="!canEdit()"
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
												label="所在市"
												:items="cityData[index]"
												v-model="kdxx.lxshi"
												item-text="name"
												item-value="name"
												@change="selectCity(kdxx.lxshi, index)"
											></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select v-if="areaData[index].length>1"
												noDefault
												:disabled="!canEdit()"
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.NOEmpty : formRules.ok"
												label="所在区县"
												:items="areaData[index]"
												item-text=""
												item-value=""
												v-model="kdxx.lxqx"
											></bit-select>
											<bit-input v-else
												disabled
												:required="kdxx.needeRequired ? true : false"
												auto-grow
												label="所在区县"
												v-model="kdxx.lxqx"
											></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input
												:disabled="!canEdit()"
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? formRules.nullableAndMaxLength(200) : formRules.ok"
												auto-grow
												label="详细地址"
												v-model="kdxx.lxxxdz"
											></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input
												:disabled="!canEdit()"
												:required="kdxx.needeRequired ? true : false"
												:rules="kdxx.needeRequired ? [...formRules.NUMRules,...formRules.length(6)] : formRules.ok"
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
				</template>
			</div>
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import provinceList from '@/common/address';
export default {
	name: 'ems2',
	props: {
		config: {
			type: Object,
			default: () => {
				return {};
			}
		},
		configName:{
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
			versionType:window.baseConfig.versionType,
			isLoad:true,
			provinceData: [],
			cityData: [],
			areaData: [],
			isJD:'',
			isYD:'',
			isMiddleman:this.$bit.isMiddlemanFn(this.data,this.ywdy.hddy),
			isStaff:this.$bit.isStaffFn(this.data,this.ywdy.hddy),
			isAgent:this.$bit.isAgentFn(this.data,this.ywdy.hddy)
		};
	},
	created() {},
	watch: {
		'data.kdxx': {
			handler: function(nVal, oVal) {
				for (let i = 0; nVal.length > i; i++) {
					if (nVal[i].grqch || nVal[i].lxxxdz || nVal[i].yddhhm) {
						nVal[i].needeRequired = true; //如果有其中一个有值则都必填，否则是非必填
					}
					if (!nVal[i].grqch && !nVal[i].lxxxdz && !nVal[i].yddhhm) {
						nVal[i].needeRequired = false;
					}
				}
				this.data.kdxx = nVal;
			},
			deep: true
		}
	},
	mounted() {
		for (let i = 0; this.data.kdxx.length > i; i++) {
			this.provinceData[i] = provinceList.provinceList;
			this.cityData[i] = [];
			this.areaData[i] = [];
			for (let j = 0; this.provinceData[i].length > j; j++) {
				if (this.provinceData[i][j].name == this.data.kdxx[i].lxs) {
					this.cityData[i] = this.provinceData[i][j].cityList;
				}
			}
			for (let k = 0; this.cityData[i].length > k; k++) {
				if (this.cityData[i][k].name == this.data.kdxx[i].lxshi) {
					this.areaData[i] = this.cityData[i][k].areaList;
				}
			}
			if (this.data.kdxx[i].grqch || this.data.kdxx[i].lxxxdz || this.data.kdxx[i].yddhhm) {
				this.data.kdxx[i].needeRequired = true; //如果有其中一个有值则都必填，否则是非必填
			}
		}
		this.isJD = this.$bit.isJDFn(this.data,this.ywdy.hddy);
		this.isYD = this.$bit.isYDFn(this.data,this.ywdy.hddy);
		this.isLoad = false;
	},
	methods: {
		reset() {
			this.$refs.form_ems2.reset();
		},
		validate() {
			return this.$refs.form_ems2.validate();
		},
		selectProvince(provinceValue, index) {
			this.cityData[index] = [];
			this.data.kdxx[index].lxshi = null;
			this.areaData[index] = [];
			this.data.kdxx[index].lxqx = null;
			for (let i = 0; this.provinceData[index].length > i; i++) {
				if (this.provinceData[index][i].name == provinceValue) {
					this.cityData[index] = this.provinceData[index][i].cityList;
				}
			}
			this.data.kdxx[index].lxshi = this.cityData[index][0].name;
			this.selectCity(this.cityData[index][0].name,index)
		
		},
		selectCity(cityVaule, index) {
			this.areaData[index] = [];
			for (let i = 0; this.cityData[index].length > i; i++) {
				if (this.cityData[index][i].name == cityVaule) {
					this.areaData[index] = this.cityData[index][i].areaList;
				}
			}
			if (this.areaData[index].length>0) {
				if(this.areaData[index][0]){
					this.selectLxqx( this.areaData[index][0],index);
				}else{
					this.selectLxqx(cityVaule,index)
				}
			}
		},
		selectLxqx(lxqxVaule, index){
			this.data.kdxx[index].lxqx = lxqxVaule;
		},
		canEdit(){
			if(this.data.hd.cxjysfyba&&this.data.hd.cxjysfyba===true){
				return false;
			}else if(this.data.hd.type=='revoke'){
				return false;
			}else  if(this.ywdy.hddy.llywmc.indexOf('现房')!=-1&&this.data.hd.jfjfz&&this.data.hd.jfjfz=='是'){
				if(this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
					return true;
				}else{
					return false;
				}
			}else if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1&&this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
				return false;
			}if(this.data.hd.wqzt=='已备案'||this.data.hd.wqzt=='已网签'){
				if(this.isStaff=='是'&&this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
					return true;
				}else{
					return false;
				}
			}else{
				if(this.isMiddleman=='是'){
					if(this.confirm.jd_hasty=='是'||this.confirm.yd_hasty=='是'){
						return false;
					}else{
						return true;
					}
				}else if(this.isStaff=='是'){
					if(this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
						return true;
					}else{
						return false;
					}
				}else if(this.isYD=='是'&&this.isJD=='是'){
					return this.$bit.canEditYDFn(this.data,this.confirm)||this.$bit.canEditYDFn(this.data,this.confirm);
				}else if(this.isYD=='是'){
					return this.$bit.canEditYDFn(this.data,this.confirm);
				}else if(this.isJD=='是'){
					return this.$bit.canEditJDFn(this.data,this.confirm);
				}
			}	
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
</style>
