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
		floorRules,
		floatRules
	} from '../../../common/validate-rules';
	
	import {
		zy_add,
		quickCreateHu,
		c1Save,
		getC1ByCjr,
		zy_querybycjrzh
	} from '../../../apis/c1.js'


	export default {

		data: () => ({
			is_success: false,
			//form表单校验结果
			valid: true,
			//form 输入项
			obj: {},
			zh1: [],
			current_dscs:null,
			current_dxcs:null,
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
				for(let i in resp){
					resp[i].zxh=resp[i].zxh+""
				}
				this.zh1 = resp;
			}).catch((err) => {
				this.$message.error(err);
			});
		},
		computed: {
			
		},

		methods: {
			save() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					//校验层是否合理
					if(this.obj&&this.obj.ch){
						for(let i in this.zh1){
							let zh=this.zh1[i]
							if(this.obj.ch==zh.zxh){
								this.current_dscs=zh.dscs
								this.current_dxcs=zh.dxcs
								break
							}
							
						}
						let _zrqsc = parseInt(this.obj.zrqsc)
						let _zrzzc = parseInt(this.obj.zrzzc)
						if(_zrqsc>_zrzzc){
							this.$message.error('层的自然起始层('+_zrqsc+')不能大于自然终止层('+_zrzzc+')，请确认!')
							return false
						}else if(_zrzzc>this.current_dscs){
							this.$message.error('层的自然终止层('+_zrzzc+')不能大于当前幢的地上层数('+this.current_dscs+')，请确认!')
							return false
						}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > this.current_dxcs)){
							this.$message.error('层的自然起始层('+_zrqsc+')不能在当前幢地下层数('+this.current_dxcs+')之下，请确认!')
							return false
						}
					}
					const postData = {
						ywxh: "1371",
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
					this.$message.error('输入校验不合格!')
				}
			},
		},
	}
</script>

<style>
	.fab2 {
			bottom: calc(12px + 12px) !important;
		}
</style>
