<template>
	<v-row>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="所属单位名称" v-model="gr.dwqch" disabled auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="个人类别" v-model="gr.grlb" disabled auto-grow></bit-input>
			<!-- <bit-select label="个人类别" v-model="gr.grlb" :items="$selectList.grlb" disabled item-text="dickey" item-value="dickey"></bit-select> -->
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="个人全称" v-model="gr.grqch" disabled auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="证件类别" v-model="gr.zjlb" disabled auto-grow></bit-input>
			<!-- <bit-select label="证件类别" v-model="gr.zjlb" :items="$selectList.personzjlb" disabled item-text="dickey" item-value="dickey"></bit-select> -->
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="证件号码" v-model="gr.zjhm" disabled auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="登录账号" v-model="gr.dlzh"  disabled auto-grow></bit-input>
		</v-col>

		<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="登录密码" v-model="gr.dlmm"  disabled></bit-input>
		</v-col> -->
		<!-- 银行信息 -->
	    <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="开户银行" v-model="gr.khyh" maxlength="20" :counter="20" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="银行卡账号" v-model="gr.yhzh" maxlength="20" :counter="20" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="公积金账号" v-model="gr.gjjzh" maxlength="20" :counter="20" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<!-- 银行信息 -->
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select required label="户籍" v-model="gr.lxs" :items="$ctt_computed_lxs(gr)" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue"
			:rules="validateRules.NOEmpty"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select label="民族" v-model="gr.mz" :items="$selectList.mz" :disabled="!ifEdit" item-text="dickey" item-value="dickey"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select label="所属行业" v-model="gr.sshy" :items="$selectList.sshy" :disabled="!ifEdit" item-text="dickey" item-value="dickey"></bit-select>
		</v-col>
		<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="国籍" v-model="gr.gj" maxlength="50" :counter="50" :disabled="!ifEdit" clearable></bit-input>
		</v-col> -->
		<!-- 不再显示 -->
		<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="发证机关" v-model="gr.fzjg" maxlength="50" :counter="50" :disabled="!ifEdit" clearable></bit-input>
		</v-col> -->
		<!-- 联系信息 -->
		<v-row v-for="(lxObj,j) in gr.lx" :key="j" class="pa-0 px-2">
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.gddhhm" :disabled="!ifEdit" maxlength="15" :counter="15" label="固定电话" 
				:rules="validateRules.fixedPhoneRules" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.yddhhm" :disabled="!ifEdit" maxlength="11" :counter="11" label="移动电话" 
				:rules="validateRules.mobileRules" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.qqh" :disabled="!ifEdit" maxlength="20" :counter="20" label="QQ号" 
				:rules="validateRules.intRules" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.wxh" :disabled="!ifEdit" maxlength="50" :counter="50" label="微信号" 
				:rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.yx" :disabled="!ifEdit" maxlength="50" :counter="50" label="邮箱" 
				:rules="validateRules.emailRules" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.yzbm" :disabled="!ifEdit" maxlength="6" :counter="6" label="邮政编码" 
				:rules="validateRules.postcodeRules" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxs" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxs(lxObj)" label="联系地址-省"
				 clearable :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxshi" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxshi(lxObj)" label="联系地址-市"
				 clearable :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxqx" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxqx(lxObj)" label="联系地址-区县"
				 clearable :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input  v-model="lxObj.lxgj" :rules="validateRules.NOEmpty"  label="国家"
				maxlength="50" :counter="50" :disabled="!ifEdit" clearable></bit-input>
			</v-col> -->
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.sq" :disabled="!ifEdit" maxlength="50" :counter="50" label="联系地址-社区（街坊）"  auto-grow
				:rules="validateRules.NOEmpty" clearable></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.lxjdb" :disabled="!ifEdit" maxlength="50" :counter="50" label="联系地址-街道办"  auto-grow
				:rules="validateRules.NOEmpty" clearable></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.lxxxdz" :disabled="!ifEdit" maxlength="100" :counter="100" label="联系地址-详细地址" 
				:rules="validateRules.NOEmpty" clearable  auto-grow></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input label="说明" v-model="gr.shm" maxlength="100" :counter="100" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
		</v-row>
	</v-row>
</template>
<script>
	import {
			NOEmpty,
			nameRules,
			IDRules,
			fixedPhoneRules,
			intRules,
			mobileRules,
			postcodeRules,
			emailRules,
			checkIdNumberValid
		} from '@/common/validate-rules';
	export default {
		props: {
			gr: {
				type: Object,
				default: () => ({})
			},
			//个人新建填写开发单位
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
					nameRules,
					IDRules,
					fixedPhoneRules,
					intRules,
					mobileRules,
					postcodeRules,
					emailRules,
					checkIdNumberValid
				},
			}
		},
		created() {
			console.log("公共户组件", this.gr)
		},
		methods: {
			autocompleteQuery(v){
			    return this.$http.post("/organization/query", {
			            dwqch: v
			        })
			},
		}
	}
</script>
<style lang="scss" scoped>
</style>
