<template>
	<v-container>
		<!-- 合并前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-expansion-panels>
				<v-expansion-panel v-for="(item,i) in oldItems" :key="i" active-class="light-blue lighten-3">
					<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
					<v-expansion-panel-content>
						<v-card class="light-blue lighten-3">
							<v-row>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field outlined label="行政区划序号" v-model="item.xzqhxh" readonly dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="省登记单元代码" v-model="item.sh1djdydm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="省代码" v-model="item.sh1dm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6"> 
									<v-text-field label="省名称" v-model="item.sh1mc" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="省面积" v-model="obj.sh1mj" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="省图元序号" v-model="obj.sh1tyxh" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="省图元代码" v-model="obj.sh1tybm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="市登记单元代码" v-model="obj.sh2djdydm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="市代码" v-model="obj.sh2dm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="市名称" v-model="obj.sh2mc" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="市面积" v-model="obj.sh2mj" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="市图元序号" v-model="obj.sh2tyxh" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="市图元代码" v-model="obj.sh2tybm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="区县登记单元代码" v-model="obj.qxdjdydm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="区县代码" v-model="obj.qxdm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="区县名称" v-model="obj.qxmc" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="区县面积" v-model="obj.qxmj" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="区县图元序号" v-model="obj.qxtyxh" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="区县图元代码" v-model="obj.qxtybm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="乡镇/街道代码" v-model="obj.jdxzdm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="乡镇/街道名称" v-model="obj.jdxzmc" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="乡镇/街道面积" v-model="obj.jdxzmj" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="乡镇/街道图元序号" v-model="obj.jdxztyxh" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="乡镇/街道图元代码" v-model="obj.jdxztybm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="街坊/村代码" v-model="obj.jfcdm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="街坊/村名称" v-model="obj.jfcmc" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="街坊/村面积" v-model="obj.jfcmj" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="街坊/村图元序号" v-model="obj.jfctyxh" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="街坊/村图元代码" v-model="obj.jfctybm" readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-textarea label="说明" v-model="obj.shm" auto-grow readonly outlined dense></v-textarea>
								</v-col>
							</v-row>
						</v-card>
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
		</v-container>
		<!-- 合并后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-card v-if="obj" class="light-blue lighten-3 pa-3">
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
							@change="s()" item-text="dickey" item-value="dickey" hint="必填" persistent-hint outlined dense :clearable="!is_success"></v-autocomplete>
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
							@change="s()" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey" hint="必填" persistent-hint outlined dense></v-autocomplete>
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
							@change="s()" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey" hint="必填" persistent-hint outlined dense></v-autocomplete>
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
					</v-row>
					<v-col class="py-0 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="blue darken-1" dark v-show="!is_success" @click="mergeSave()">保存</v-btn>
					</v-col>
				</v-card>
			</v-container>
		</v-form>
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>合并前</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>

			<v-btn>
				<span>合并后</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
		</v-bottom-navigation>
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
		zy_query,
		zy_change,
		zy_cancel,
		zy_querybycjr,
		zy_split,
		zy_merge,
	} from '../../../apis/ctt-xzqh.js';
	
	export default {

		data: () => ({
			rows: 1,
			//底部导航
			activeBtn: 0,
			//是否合并成功
			is_success: false,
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
			obj: {},
			ssq: {},
			oldItems: [], //合并前集合
			valid: true, //form表单校验结果
		}),
		computed: {
		},
		created() {
			//vuex获取待合并信息
			this.oldItems=this.$store.state.CTTYw.zy.origins;
			
			//默认将第一个待合并信息复制到合并后的行政区划
			this.obj = JSON.parse(JSON.stringify(this.oldItems[0]));
			this.obj.xzqhxh = null;
			this.s()
		},
		watch: {

		},
		methods: {
			getDicvalue(dickey){
				if(this.obj.sh1mc != this.obj.sh2mc){
					for (let item of this.$selectList.sshqx) {
						if (dickey == item.dickey) {
							return item.dicvalue
						}
					}
				} else {
					let count = 0;
					for (let item of this.$selectList.sshqx) {
						if (dickey == item.dickey) {
							count++;
							if(count == 1){
								continue;
							}
							return item.dicvalue
						}
					}
				}
				
			},
			
			s(){
				this.ssq.s = this.getDicvalue(this.obj.sh1mc)
				this.ssq.sh = this.getDicvalue(this.obj.sh2mc)
				this.ssq.qx = this.getDicvalue(this.obj.qxmc)
			},
			/**
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					zy_merge("xzqh", this.oldItems, this.obj).then(resp => {
						this.obj = resp.xzqh[0]
						this.is_success = true;
						this.$message.success(this.$CT.OPER_SUCCESS);
					});
				} else {
					this.$message.error("必填信息不能为空");
				}
			}
		},
	}
</script>
<style>
</style>
