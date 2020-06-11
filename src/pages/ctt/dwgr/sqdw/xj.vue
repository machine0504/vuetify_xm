<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col cols="12" sm="6">
							<v-select v-model="obj.FJDWXH" item-text="name" item-value="id" :rules="validateRules.NOEmpty" :items="select_FJDWXH"
							 label="父级单位" outlined dense></v-select>
						</v-col>
						<v-col cols="12" sm="6">
							<v-select v-model="obj.DWLB" item-text="name" item-value="id" :rules="validateRules.NOEmpty" :items="select_xx"
							 label="单位类别" outlined dense></v-select>
						</v-col>
						<v-col cols="12" sm="6">
							<v-text-field v-model="obj.DWQCH" :rules="validateRules.NOEmpty" :counter="50" label="单位全称" outlined dense></v-text-field>
						</v-col>
						<v-col cols="12" sm="6">
							<v-select v-model="obj.ZJLB" item-text="name" item-value="id" :rules="validateRules.NOEmpty" :items="select_xx"
							 label="证件类别" outlined dense></v-select>
						</v-col>
						<v-col cols="12" sm="6">
							<v-text-field v-model="obj.ZJHM" :rules="validateRules.NOEmpty" :counter="50" label="证件号码" outlined dense></v-text-field>
						</v-col>
						<v-col cols="12" sm="6">
							<v-select v-model="obj.SSHY" item-text="name" item-value="id" :rules="validateRules.NOEmpty" :items="select_xx"
							 label="所属行业" outlined dense></v-select>
						</v-col>
						<v-col cols="12" sm="6">
							<v-text-field v-model="obj.FZJG" :rules="validateRules.NOEmpty" :counter="50" label="发证机关" outlined dense></v-text-field>
						</v-col>
						<v-col cols="12" sm="6">
							<v-btn width="100%" color="blue darken-1" dark @click="save()">保存</v-btn>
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
		validateCodeRules
	} from '../../../../common/validate-rules';

	export default {

		data: () => ({
			//form表单校验结果
			valid: true,
			//form 输入项
			obj: {
				FJDWXH: 1,
				DWLB: "1",
				DWQCH: "铜陵XX单位",
				ZJLB: 1,
				ZJHM: "001",
				SSHY: 1,
				FZJG: "",
				//下拉框
				select_FJDWXH: []
			},
			select_xx: [{
				id: 1,
				name: "选项1"
			}, {
				id: 2,
				name: "选项2"
			}],
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				nameRules,
				mobileRules,
				pasRules,
				validateCodeRules
			},
		}),
		created() {
			//通过接口获取
			this.select_FJDWXH = [{
				id: 1,
				name: "单位1"
			}, {
				id: 2,
				name: "单位2"
			}]
		},
		methods: {
			async save() {
				console.log(this.$route.query);
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					this.$http.post("/businesszy/dw/save", this.obj).then(function(
						res) {
						console.log("response", res);
					});
				}
			},
		},
	}
</script>
