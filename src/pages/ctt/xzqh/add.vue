<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field outlined label="行政区划序号" v-model="obj.xzqhxh" readonly dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="省登记单元代码" v-model="obj.sh1djdydm" type="number" maxlength="2" :counter="2"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="省代码" v-model="obj.sh1dm" type="number" maxlength="6" :counter="6"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6"> 
							<v-autocomplete label="省名称" v-model="obj.sh1mc" :items="$ctt_computed_s(this.ssq)" :readonly="is_success" :rules="validateRules.NOEmpty"
							@change="s()" item-text="dickey" item-value="dicvalue" hint="必填" persistent-hint outlined dense :clearable="!is_success"></v-autocomplete>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="省面积" v-model="obj.sh1mj" type="number" maxlength="15" :counter="15"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="省图元序号" v-model="obj.sh1tyxh" type="number" maxlength="20" :counter="20"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="省图元代码" v-model="obj.sh1tybm" maxlength="100" :counter="100"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="市登记单元代码" v-model="obj.sh2djdydm" type="number" maxlength="4" :counter="4"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="市代码" v-model="obj.sh2dm" type="number" maxlength="6" :counter="6"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-autocomplete label="市名称" v-model="obj.sh2mc" :items="$ctt_computed_sh(this.ssq)" :readonly="is_success" :clearable="!is_success"
							@change="s()" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dicvalue" hint="必填" persistent-hint outlined dense></v-autocomplete>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="市面积" v-model="obj.sh2mj" type="number" maxlength="15" :counter="15"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="市图元序号" v-model="obj.sh2tyxh" type="number" maxlength="20" :counter="20"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="市图元代码" v-model="obj.sh2tybm" maxlength="100" :counter="100"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="区县登记单元代码" v-model="obj.qxdjdydm" type="number" maxlength="6" :counter="6"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="区县代码" v-model="obj.qxdm" type="number" maxlength="6" :counter="6"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-autocomplete label="区县名称" v-model="obj.qxmc" :items="$ctt_computed_qx(this.ssq)" :readonly="is_success" :clearable="!is_success"
							@change="s()" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dicvalue" hint="必填" persistent-hint outlined dense></v-autocomplete>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="区县面积" v-model="obj.qxmj" type="number" maxlength="15" :counter="15"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="区县图元序号" v-model="obj.qxtyxh" type="number" maxlength="20" :counter="20"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="区县图元代码" v-model="obj.qxtybm" maxlength="100" :counter="100"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="乡镇/街道代码" v-model="obj.jdxzdm" type="number" maxlength="3" :counter="3"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="乡镇/街道名称" v-model="obj.jdxzmc" maxlength="100" :counter="100" hint="必填" persistent-hint
							:rules="validateRules.NOEmpty" :readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="乡镇/街道面积" v-model="obj.jdxzmj" type="number" maxlength="15" :counter="15"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="乡镇/街道图元序号" v-model="obj.jdxztyxh" type="number" maxlength="20" :counter="20"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="乡镇/街道图元代码" v-model="obj.jdxztybm" maxlength="100" :counter="100"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="街坊/村代码" v-model="obj.jfcdm" type="number" maxlength="3" :counter="3"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="街坊/村名称" v-model="obj.jfcmc" maxlength="100" :counter="100" hint="必填" persistent-hint
							:rules="validateRules.NOEmpty" :readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="街坊/村面积" v-model="obj.jfcmj" type="number" maxlength="15" :counter="15"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="街坊/村图元序号" v-model="obj.jfctyxh" type="number" maxlength="20" :counter="20"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="街坊/村图元代码" v-model="obj.jfctybm" maxlength="100" :counter="100"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="说明" v-model="obj.shm" maxlength="500" :counter="500" auto-grow
							:clearable="!is_success" outlined :readonly="is_success" :rows="rows" dense></v-textarea> 
						</v-col>
						<v-col class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="40%" color="blue darken-1" dark v-show="!is_success" @click="save()">保存</v-btn>
						</v-col>
					</v-row>	
				</v-container>		
			</v-form>			
		</v-card>				
	</v-container>
</template>

<script>
	import {
		NOEmpty,
		IDRules,
		nameRules,
		mobileRules,
		pasRules,
		validateCodeRules,
		mjRules,
		int3Rules,
		intRules,
		floorRules
	} from '../../../common/validate-rules';
	
	import {
		zy_add,
	} from '../../../apis/ctt-xzqh.js'


	export default {

		data: () => ({
			rows: 1,
			is_success: false,
			//form表单校验结果
			valid: true,
			//form 输入项
			obj: {},
			ssq: {
				},
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				nameRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				mjRules,
				int3Rules,
				intRules,
				floorRules
			},
		}),
		created() {
		},
		computed: {
		},

		methods: {
			s(){
				// this.ssq.s = this.getDicvalue(this.obj.sh1mc)
				// this.ssq.sh = this.getDicvalue(this.obj.sh2mc)
				// this.ssq.qx = this.getDicvalue(this.obj.qxmc)
				this.ssq.s = this.obj.sh1mc
				this.ssq.sh = this.obj.sh2mc
				this.ssq.qx = this.obj.qxmc
			},
			save() {
				// 校验
				this.$refs.form.validate()
				
				if (this.valid) {
					this.obj.sh1mc = this.getDickey(this.obj.sh1mc)
					this.obj.sh2mc = this.getDickey(this.obj.sh2mc)
					this.obj.qxmc = this.getDickey(this.obj.qxmc)
					const postData = {
						ywxh: "1341",
						ywbh: null,
						xzqh: [this.obj],
						
					}
					zy_add("xzqh", postData).then(resp => {
						this.obj.xzqhxh = resp.xzqh[0].xzqhxh,
						this.is_success = true;
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error(this.$CT.ERR_NOT_NULL);
				}
			},
			
			// getDicvalue(dickey){
			// 	for (let item of this.$selectList.sshqx) {
			// 		if (dickey == item.dickey) {
			// 			return item.dicvalue
			// 		}
			// 	}
			// },
			
			getDickey(dicvalue){
				for (let item of this.$selectList.sshqx) {
					if (dicvalue == item.dicvalue) {
						return item.dickey
					}
				}
			},
		},
		
	}
</script>

<style>
</style>
