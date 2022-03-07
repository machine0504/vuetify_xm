<template>
	<v-row>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-autocomplete v-show="isAdd" label="所属单位名称" v-model="gr.dwxh" select :items="autocompleteQuery" :text="gr.dwqch"
			item-text="dwqch" item-value="dwxh" :disabled="!ifEdit"  auto-grow></bit-autocomplete>
			<bit-input v-show="!isAdd" label="所属单位名称" v-model="gr.dwqch" disabled auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select required label="个人类别" v-model="gr.grlb" :items="grlb" :disabled="!ifEdit" item-text="dickey" item-value="dickey"
			:rules="validateRules.NOEmpty"></bit-select>
		</v-col>
		<v-col  v-if='!isChongQing'  class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="个人全称" v-model="gr.grqch" :rules="validateRules.nameRules"
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col  v-if='isChongQing'  class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="个人姓名" v-model="gr.grqch" :rules="validateRules.nameRules"
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select required label="证件类别" v-model="gr.zjlb" :items="$selectList.personzjlb" :disabled="!ifEdit" item-text="dickey" item-value="dickey"
			:rules="validateRules.NOEmpty"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="证件号码" v-model="gr.zjhm" :rules="validateRules.NOEmpty"
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="登录账号" v-model="gr.dlzh" :rules="validateRules.NOEmpty"
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required v-if="pasShow" label="登录密码" v-model="gr.dlmm" :rules="validateRules.loginPassword" maxlength="16" :counter="16" :disabled="!ifEdit"
			 type="password" clearable append-icon="mdi-eye"
			 @click:append="pasShow = !pasShow" auto-grow></bit-input>
			<bit-input required v-if="!pasShow" label="登录密码" v-model="gr.dlmm" :rules="validateRules.loginPassword" maxlength="16" :counter="16" :disabled="!ifEdit"
			 type="text" clearable append-icon="mdi-eye-off"
			 @click:append="pasShow = !pasShow" auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0   px-2"  v-if='!isChongQing' cols="12" sm="6" lg="4">
			<bit-select required label="户籍" v-model="gr.lxs" :items="$ctt_computed_lxs(gr)" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue"
			:rules="validateRules.NOEmpty"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2"  v-if='!isChongQing' cols="12" sm="6" lg="4">
			<bit-select required label="民族" v-model="gr.mz" :items="$selectList.mz" :disabled="!ifEdit" item-text="dickey" item-value="dickey"
			:rules="validateRules.NOEmpty"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select required label="所属行业" v-model="gr.sshy" :items="$selectList.sshy" :disabled="!ifEdit" item-text="dickey" item-value="dickey"
			:rules="validateRules.NOEmpty"></bit-select>
		</v-col>
		<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="国籍" v-model="gr.gj" :rules="validateRules.NOEmpty" maxlength="50" :counter="50" :disabled="!ifEdit" clearable></bit-input>
		</v-col> -->
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="说明" v-model="gr.shm" maxlength="100" :counter="100" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<!-- 不再使用 -->
		<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="发证机关" v-model="gr.fzjg" :rules="validateRules.NOEmpty"
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable></bit-input>
		</v-col> -->
		<!-- 联系信息 -->
		<v-row v-for="(lxObj,j) in gr.lx" :key="j" class="pa-0 px-2">
			<v-col class="py-0"  cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.gddhhm" :disabled="!ifEdit" maxlength="15" :counter="15" label="固定电话" 
				:rules="validateRules.fixedPhoneRules" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.yddhhm" :disabled="!ifEdit" maxlength="11" :counter="11" label="移动电话" 
				:rules="validateRules.mobileRules" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" v-if='!isChongQing' cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.qqh" :disabled="!ifEdit" maxlength="20"  :counter="20" label="QQ号" 
				:rules="validateRules.intRules" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" v-if='!isChongQing' sm="6" lg="4">
				<bit-input required v-model="lxObj.wxh" :disabled="!ifEdit" maxlength="50" :counter="50" label="微信号" 
				:rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" v-if='!isChongQing' cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.yx" :disabled="!ifEdit" maxlength="50" :counter="50" label="邮箱" 
				:rules="validateRules.emailRules" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" v-if='!isChongQing' lg="4">
				<bit-input required v-model="lxObj.yzbm" :disabled="!ifEdit" maxlength="6" :counter="6" label="邮政编码" 
				:rules="validateRules.postcodeRules" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxs" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxs(lxObj)" label="联系地址-省"
				:rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxshi" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxshi(lxObj)" label="联系地址-市"
				:rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxqx" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxqx(lxObj)" label="联系地址-区县"
				:rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input  v-model="lxObj.lxgj" :rules="validateRules.NOEmpty"  label="国家"
				maxlength="50" :counter="50" :disabled="!ifEdit" clearable></bit-input>
			</v-col> -->
			<v-col class="py-0"  v-if='!isChongQing' cols="12" sm="6" lg="4">
				<bit-input  v-model="lxObj.lxjdb" :disabled="!ifEdit" maxlength="50" :counter="50" label="联系地址-街道办"  auto-grow
			 clearable></bit-input>
			</v-col>
			<v-col class="py-0"  v-if='!isChongQing' cols="12" sm="6" lg="4">
				<bit-input  v-model="lxObj.sq" :disabled="!ifEdit" maxlength="50" :counter="50" label="联系地址-社区（街坊）"  auto-grow
			 clearable></bit-input>
			</v-col>
			<v-col class="py-0"  v-if='!isChongQing' cols="12" sm="6" lg="4">
				<bit-input v-model="lxObj.lxxxdz" :disabled="!ifEdit" maxlength="100" :counter="100" label="联系地址-详细地址" 
				 clearable placeholder="请输入小区+楼号+房号" auto-grow></bit-input>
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
			loginPassword,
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
					loginPassword,
					emailRules,
					checkIdNumberValid
				},
				pasShow: true,
				isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
				grlb:[]
			}
		},
		created() {
			console.log("公共个人组件", this.gr)
			if(this.isChongQing){
                try{
					this.grlb =  JSON.parse(localStorage.getItem('tempSelectList')).grlb;
					this.grlb =  this.grlb.filter(item=>{
						return item.dickey == '法定代表人'
					})
				}catch(e){

				}
			}else{
				this.grlb =  JSON.parse(localStorage.getItem('tempSelectList')).grlb;
			}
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
