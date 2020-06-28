<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col v-show="obj.zrzh" class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层序号" v-model="obj.zrzh" disabled></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select label="幢坐落" v-model="obj.ch" :items="zh1" :readonly="is_success" item-text="zl" item-value="zxh"
							:rules="validateRules.NOEmpty"></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="自然起始层" v-model="obj.zrqsc" :rules="validateRules.floorRules" maxlength="20" :counter="20" 
							:readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="自然终止层" v-model="obj.zrzzc" :rules="validateRules.floorRules" maxlength="20" :counter="20" 
							:readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="名义层" v-model="obj.myc" :rules="validateRules.NOEmpty" maxlength="50" :counter="50" 
							:readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层建筑面积" v-model="obj.cjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层套内建筑面积" v-model="obj.ctnjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层阳台面积" v-model="obj.cytmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层共有建筑面积" v-model="obj.cgyjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层分摊建筑面积" v-model="obj.cftjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层半墙面积" v-model="obj.cbqmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层高" v-model="obj.cg" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="水平投影面积" v-model="obj.sptymj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="说明" v-model="obj.sm" :rules="validateRules.NOEmpty" maxlength="500" :counter="500" 
							auto-grow :readonly="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col v-if="isEditing" class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="30%" color="red darken-1" :disabled="is_success" dark @click="cancel()">注销</v-btn>
							<v-btn width="30%" color="blue darken-1" :disabled="is_success" dark @click="change()">变更</v-btn>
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
		floorRules,
		floatRules
	} from '../../../common/validate-rules';
	
	import {
		zy_add,
		quickCreateHu,
		c1Save,
		getC1ByCjr,
		zy_querybycjrzh,
		c1Cancel,
		getC1ByTj
	} from '../../../apis/c1.js'


	export default {

		data: () => ({
			isEditing: true,
			is_success: false,
			//form表单校验结果
			valid: true,
			//form 输入项
			obj: {},
			zh1: [],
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
				floorRules,
				floatRules
			},
		}),
		created() {
			
				   
			zy_querybycjrzh("zh1").then(resp => {
				this.zh1 = resp;
			}).catch((err) => {
				this.$message.error(err);
			});
			
			// 通过接口获取
			let pData = {"query": {}}
			pData.query.zrzh = this.$route.query.zrzh
			pData.query.issfyx = "1"
			getC1ByTj(pData).then(resp => {
				//获取数据并校验数据
				console.log(pData)
				this.obj = resp[0];
			});
			
		},
		computed: {
			
		},

		methods: {
			/**
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					const postData = {
						ywxh: "",
						ywbh: null,
						c1: [this.obj]
					}
					c1Save(postData).then(resp => {
						this.obj.zrzh = resp.c1[0].zrzh;
						this.is_success = true;
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error(this.$CT.ERR_NOT_NULL);
				}
			},
			/**
			 * 注销
			 */
			cancel() {
				this.$confirm("确认注销?", [{
						text: "取消",
						onPress: () => {
							console.log("取消");
						}
					},
					{
						text: "确认",
						onPress: () => {
							const postData = {
								ywxh: "",
								ywbh: null,
								c1: [this.obj]
							}
							c1Cancel(postData).then(resp => {
								this.is_success = true;
								this.$message.success(this.$CT.OPER_SUCCESS);
							}).catch((err) => {
								this.$message.error(err);
							});
						}
					}
				]);
			}
		},
	}
</script>

<style>
	.fab2 {
			bottom: calc(12px + 12px) !important;
		}
</style>
