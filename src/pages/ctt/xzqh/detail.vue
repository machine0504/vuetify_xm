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
							<v-combobox label="省名称" v-model="sh1mc" :items="sh1mcItems" :readonly="is_success" @change="selectProvimce(sh1mc)"
							:rules="validateRules.NOEmpty" item-text="name" item-value="name" hint="必填" persistent-hint outlined dense :clearable="!is_success"></v-combobox>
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
							<v-combobox label="市名称" v-model="sh2mc" :items="sh2mcItems" :readonly="is_success" @change="selectcity(sh2mc)"
							:rules="validateRules.NOEmpty" item-text="name" item-value="name" hint="必填" persistent-hint outlined dense :clearable="!is_success"></v-combobox>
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
							<v-combobox label="区县名称" v-model="qxmc" :items="qxmcItems" :readonly="is_success" @change="selectQx()"
							:rules="validateRules.NOEmpty" item-text="name" item-value="name" hint="必填" persistent-hint outlined dense :clearable="!is_success"></v-combobox>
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
							<!-- <v-combobox label="乡镇/街道名称" v-model="obj.jdxzmc" :items="jdxzmcItems" :readonly="is_success" 
							hint="必填" persistent-hint outlined dense :clearable="!is_success"></v-combobox> -->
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
							<!-- <v-combobox label="街坊/村名称" v-model="obj.jfcmc" :items="jfcmcItems" :readonly="is_success" 
							hint="必填" persistent-hint outlined dense :clearable="!is_success"></v-combobox> -->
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
						<!-- 按钮区 -->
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
		intRules,
		floorRules
	} from '../../../common/validate-rules';
	
	import {
		zy_change,
		zy_cancel,
		zy_querybycjr,
		province,
		zy_query
	} from '../../../apis/ctt-xzqh.js'


	export default {

		data: () => ({
			sh1mc:null,
			sh2mc:null,
			qxmc:null,
			sh1mcItems: [],
			sh2mcItems: [],
			qxmcItems: [],
			rows: 1,
			//是否正在编辑
			isEditing: true,
			is_success: false,
			//form表单校验结果
			sh1mcChange:false,
			sh2mcChange:false,
			qxmcChange:false,
			valid: true,
			//form 输入项
			obj: {},
			zh1: [],
			qxf:'',
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				nameRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				mjRules,
				intRules,
				floorRules
			},
		}),
		created() {
			this.sh1mcItems = province
			// this.obj=this.$store.state.CTTYw.zy.target
			
			// 通过接口获取
			const postData = {
				"query": {
					xzqhxh: this.$route.query.xzqhxh
				}
				
			};
			zy_query('xzqh', postData).then(resp => {
				this.obj = resp[0];
				this.sh1mc = this.obj.sh1mc;
				this.sh2mc = this.obj.sh2mc;
				this.qxmc = this.obj.qxmc;
				for (let item of this.sh1mcItems) {
					if (this.obj.sh1mc == item.name) {
						this.sh2mcItems = item.children
					}
				}
				for (let item of this.sh2mcItems) {
					if (this.obj.sh2mc == item.name) {
						this.qxmcItems = item.children
					}
				}
			});
			
		},
		computed: {

		},

		methods: {
			selectQx(){
				this.qxmcChange = true;
				this.obj.jdxzmc = '';
				this.obj.jfcmc = ''
			},
			selectProvimce(name){
				this.sh1mcChange = true;
				this.sh2mcItems = [];
				this.qxmcItems = [];
				this.obj.sh2mc = '';
				this.sh2mc = '';
				this.qxmc = '';
				this.obj.qxmc = '';
				this.obj.jdxzmc = '';
				this.obj.jfcmc = ''
				for (let item of this.sh1mcItems) {
					if (name.name == item.name) {
						this.sh2mcItems = item.children
					}
				}
			},
			selectcity(name){
				this.sh2mcChange = true;
				this.qxmcItems = [];
				this.obj.qxmc = '';
				this.qxmc = '';
				this.obj.jdxzmc = '';
				this.obj.jfcmc = ''
				for (let item of this.sh2mcItems) {
					if (name.name == item.name) {
						this.qxmcItems = item.children
					}
				}
			},
			/**
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.sh1mcChange){
						this.obj.sh1mc = this.sh1mc.name,
						this.obj.sh2mc = this.sh2mc.name,
						this.obj.qxmc = this.qxmc.name
					}else if(!this.sh1mcChange && this.sh2mcChange){
						this.obj.sh1mc = this.sh1mc,
						this.obj.sh2mc = this.sh2mc.name,
						this.obj.qxmc = this.qxmc.name
					}else{
						this.obj.sh1mc = this.sh1mc,
						this.obj.sh2mc = this.sh2mc,
						this.obj.qxmc = this.qxmc.name
					}
					const postData = {
						ywxh: "1342",
						ywbh: null,
						xzqh: [this.obj],
					}
					zy_change("xzqh", postData).then(resp => {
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
								ywxh: "1343",
								ywbh: null,
								xzqh: [this.obj],
							}
							zy_cancel("xzqh", postData).then(resp => {
								this.is_success = true;
								this.$message.success(this.$CT.OPER_SUCCESS);
								this.$router.push('/ctt/xzqh/list');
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
</style>
