<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field outlined label="户序号" v-model="obj.hxh" disabled dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-autocomplete label="幢序号" v-model="obj.zxh" :items="zh1" :disabled="is_success" item-text="zl" item-value="zxh"
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense @change="getQxf(obj.zxh)"></v-autocomplete>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field outlined label="期现房" v-model="qxf" disabled dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="户登记单元代码" v-model="obj.hdjdydm" disabled outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="户编码" v-model="obj.fbm" disabled outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="户号" v-model="obj.hh" hint="必填" :disabled="is_success"
							persistent-hint :rules="validateRules.NOEmpty" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="起始层" v-model="obj.qsc" hint="必填" type="number" :disabled="is_success"
							persistent-hint :rules="validateRules.NOEmpty" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="终止层" v-model="obj.zhzhc" type="number" 
							:disabled="is_success" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="名义层" v-model="obj.mylc" 
							:disabled="is_success" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="单元" v-model="obj.dy" hint="必填" :disabled="is_success"
							persistent-hint :rules="validateRules.NOEmpty"  clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="室号/部位" v-model="obj.fh" hint="必填" :disabled="is_success"
							persistent-hint :rules="validateRules.NOEmpty"  clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field outlined label="坐落" v-model="obj.zl" disabled dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="建筑结构" v-model="obj.jzjg" item-text="name" item-value="id" :items="selectList.jzjg" clearable
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="规划用途" v-model="obj.ghyt" item-text="name" item-value="id" :items="selectList.ghyt" clearable
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="房屋类型" v-model="obj.fwlx" item-text="name" item-value="id" :items="selectList.fwlx" clearable
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="户型" v-model="obj.hx" item-text="name" item-value="id" :items="selectList.hx" clearable
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="户型结构" v-model="obj.hxjg" item-text="name" item-value="id" :items="selectList.hxjg" clearable
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="面积单位" v-model="obj.mjdw" item-text="name" item-value="id" :items="selectList.mjdw" clearable
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="建筑面积" v-model="obj.jzmj"   hint="必填" type="number" persistent-hint
							:rules="validateRules.mjRules"  clearable outlined :disabled="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="套内建筑面积" v-model="obj.tnjzmj"   hint="必填" type="number" persistent-hint
							:rules="validateRules.mjRules"  clearable outlined :disabled="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊建筑面积" v-model="obj.ftjzmj"   hint="必填" type="number" persistent-hint
							:rules="validateRules.mjRules"  clearable outlined :disabled="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地下部分建筑面积" v-model="obj.dxbfjzmj" type="number"
							clearable outlined :disabled="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="其他建筑面积" v-model="obj.qtjzmj" type="number"
							clearable outlined :disabled="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊系数" v-model="obj.ftxs" type="number"
							clearable outlined :disabled="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="共有土地面积" v-model="obj.gytdmj" type="number"
							clearable outlined :disabled="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊土地面积" v-model="obj.fttdmj" type="number"
							clearable outlined :disabled="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="独用土地面积" v-model="obj.dytdmj" type="number"
							clearable outlined :disabled="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="说明" v-model="obj.shm" maxlength="60" :counter="60"  
							clearable outlined :disabled="is_success" dense></v-textarea>
						</v-col>
						<v-col class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="40%" color="blue darken-1" :disabled="is_success" dark @click="save()">保存</v-btn>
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
		emailRule,
		mjRules
	} from '../../../../common/validate-rules';
	
	import {
		zy_add,
		zy_querybycjr,
		selectList
	} from '../../../../apis/ctt-hu.js'


	export default {

		data: () => ({
			is_success: false,
			//form表单校验结果
			valid: true,
			//下拉框数据字典
			selectList: selectList,
			//form 输入项
			obj: {
				mjdw:"平方米",
			},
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
				mjRules
			},
		}),
		created() {
			
				   
			zy_querybycjr("zh1").then(resp => {
				this.zh1 = resp;
			}).catch((err) => {
				this.$message.error(err);
			});
			
		},
		computed: {
			
		},

		methods: {
			getQxf(zxh){
				for(let i in this.zh1){
					if (zxh == this.zh1[i].zxh){
						this.qxf = this.zh1[i].qxf==1?'期房':'现房'
					}
				}
			},
			save() {
				//校验
				this.$refs.form.validate()
				if(this.obj.jzmj != parseFloat(this.obj.tnjzmj) + parseFloat(this.obj.ftjzmj)){
					this.$message.error('建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
					return false
				}
				if (this.valid) {
					const postData = {
						ywxh: "1331",
						ywbh: null,
						h: [this.obj]
					}
					zy_add("h", postData).then(resp => {
						this.obj.hxh = resp.h[0].hxh;
						this.obj.fbm = resp.h[0].fbm;
						this.obj.hdjdydm = resp.h[0].hdjdydm;
						this.obj.zl = resp.h[0].zl;
						this.is_success = true;
						this.$message.success("操作成功");
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error("必填信息不能为空");
				}
			},
		},
	}
</script>
