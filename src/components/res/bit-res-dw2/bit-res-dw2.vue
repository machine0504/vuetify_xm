<template>
	<v-row class="pa-0 ma-0">
		<!-- 单位信息 -->
		<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-autocomplete v-show="isAdd" label="父级单位名称" :disabled="!ifEdit" v-model="dw.fjdwxh" select :items="autocompleteQuery" :text="dw.fjdwqch"
							 item-text="dwqch" item-value="dwxh" clearable  auto-grow></bit-autocomplete>
			<bit-input v-show="!isAdd" label="父级单位名称" v-model="dw.fjdwqch" disabled auto-grow></bit-input>				 
		</v-col> -->
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="行政区划代码" :disabled="!ifEdit" v-model="dw.xzqhxh" 
			 maxlength="6" :counter="6" autofocus="" clearable auto-grow ></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="单位全称" :disabled="true" v-model="dw.dwqch"  maxlength="50" :counter="50"
			 autofocus="" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select label="单位类别" :disabled="true" v-model="dw.dwlb" item-text="dickey" item-value="dickey" 
			 :items="$selectList.dwlx" clearable></bit-select>
		</v-col>
		<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select label="证件类别" :disabled="true" v-model="dw.zjlb"   item-text="dickey"
			 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.orgzjlb" clearable></bit-select>
		</v-col> -->
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="证件类别" :disabled="true" v-model="dw.zjlb" maxlength="50" :counter="50" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="证件号码" :disabled="true" v-model="dw.zjhm" maxlength="50"  :counter="50"
			 clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="角色" :disabled="!ifEdit" v-model="dw.js" maxlength="50"
			 :counter="50" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select v-model="dw.sshy" :disabled="true" item-text="dickey" item-value="dickey" :items="$selectList.sshy"
			 label="所属行业" clearable></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="发证机关" :disabled="true" v-model="dw.fzjg" maxlength="50" :counter="50" clearable 
			 auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input v-model="dw.zzzjqc" maxlength="50" :counter="50" label="资质证件全称" :disabled="true" clearable 
			 auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input v-model="dw.zzzjhm" maxlength="50" :counter="50" label="资质证件号码" :disabled="true" clearable 
			 auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-date label="资质生效日期" placeholder="未获取到值" v-model="dw.zzsx1rq" 
			 :disabled="true"></bit-date>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-date label="资质失效日期" placeholder="未获取到值" v-model="dw.zzsx2rq" 
			 :disabled="true"></bit-date>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="说明" :disabled="true" v-model="dw.shm"  maxlength="100" :counter="100" autofocus="" clearable auto-grow ></bit-input>
		</v-col>
		<!-- 联系信息 -->
		<v-row v-for="(lxObj,j) in dw.lx" :key="j" class="pa-0 ma-0">
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.gddhhm" :disabled="!ifEdit" maxlength="15" :counter="15" label="固定电话" clearable :rules="validateRules.fixedPhoneRules"></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.yddhhm" :disabled="!ifEdit" maxlength="11" :counter="11" label="移动电话" clearable :rules="validateRules.mobileRules"  outlined dense></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.qqh" :disabled="!ifEdit" maxlength="20" :counter="20" label="QQ号" clearable :rules="validateRules.intRules"></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.wxh" :disabled="!ifEdit" maxlength="50" :counter="50" label="微信号" clearable :rules="validateRules.NOEmpty"></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.yx" :disabled="!ifEdit" maxlength="50" :counter="50" label="邮箱" clearable :rules="validateRules.emailRules"></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxs" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxs(lxObj)"
				 label="省" clearable :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxshi" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxshi(lxObj)"
				 label="市" clearable :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxqx" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxqx(lxObj)"
				 label="区县" clearable :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input v-model="lxObj.lxgj" :disabled="!ifEdit" maxlength="20" :counter="20" label="国家" clearable :rules="validateRules.NOEmpty"></bit-input>
			</v-col> -->
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.lxjdb" :disabled="!ifEdit" maxlength="50" :counter="50" label="街道办" clearable :rules="validateRules.NOEmpty"
				 auto-grow></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.sq" :disabled="!ifEdit" maxlength="50" :counter="50" label="社区（街坊）" clearable :rules="validateRules.NOEmpty" auto-grow></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.lxxxdz" :disabled="!ifEdit" maxlength="100" :counter="100" label="详细地址" clearable :rules="validateRules.NOEmpty"
				 auto-grow></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.yzbm" :disabled="!ifEdit" maxlength="6" :counter="6" label="邮政编码" clearable :rules="validateRules.postcodeRules"></bit-input>
			</v-col>
		</v-row>
	</v-row>
</template>
<script>
	import {
		NOEmpty,
		IDRules,
		mobileRules,
		postcodeRules,
		pasRules,
		validateCodeRules,
		fixedPhoneRules,
		intRules,
		emailRules,
		dateIsBefore,
		dateIsAfter,
	} from '@/common/validate-rules';
	export default {
		props: {
			dw: {
				type: Object,
				default: () => ({
					lx: [{
						lxs: "",
						lxqx: "",
						lxshi: ""
					}]
				})
			},
			//单位新建填写开发单位
			isAdd: {
				type: Boolean,
				default: false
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
				//校验规则
				validateRules: {
					NOEmpty,
					IDRules,
					mobileRules,
					postcodeRules,
					pasRules,
					validateCodeRules,
					fixedPhoneRules,
					intRules,
					emailRules,
					dateIsAfter,
					dateIsBefore,
				},
				ywxh: null,
			}
		},
		created() {
			console.log("公共单位2组件", this.dw);
			
		},
		watch:{
			dw(){
				if (!this.dw.lx || this.dw.lx.length == 0) {
					console.log("dw2组件的联系为空")
					this.dw.lx = [{
						lxs: "",
						lxqx: "",
						lxshi: ""
					}]
				}
			}
		},
		methods: {
			autocompleteQuery(v) {
				return this.$http.post("/organization/query", {
					dwqch: v
				})
			},
		}
	}
</script>
<style lang="scss" scoped>
</style>
