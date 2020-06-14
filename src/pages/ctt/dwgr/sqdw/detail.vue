<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col class="py-0" cols="12" sm="6">
							<v-autocomplete label="父级单位名称" :disabled="!isEditing" v-model="obj.dw.fjdwxh" :prefix="state.dwxh" :items="state"
							 :loading="isLoading" :search-input.sync="search" no-data-text="未匹配到信息" item-text="show_text" item-value="dwxh"
							 clearable outlined dense flat cache-items></v-autocomplete>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="单位类别" :disabled="!isEditing" v-model="obj.dw.dwlb" hint="必填" persistent-hint item-text="name"
							 item-value="name" :rules="validateRules.NOEmpty" :items="selectList.dwlb" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="单位全称" :disabled="!isEditing" v-model="obj.dw.dwqch" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
							 maxlength="50" :counter="50" autofocus="" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="证件类别" :disabled="!isEditing" v-model="obj.dw.zjlb" hint="必填" persistent-hint item-text="name"
							 item-value="id" :rules="validateRules.NOEmpty" :items="selectList.orgzjlb" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="证件号码" :disabled="!isEditing" v-model="obj.dw.zjhm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
							 :counter="50" clearable outlined dense></v-text-field>
						</v-col>
						<v-col v-if="isEditing" class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="40%" color="blue darken-1" :disabled="is_success" dark @click="save()">变更</v-btn>
						</v-col>
					</v-row>
				</v-container>
			</v-form>
		</v-card>
		<v-btn v-if="!isEditing" class="fab2 " color="red darken-3" fab fixed dark right bottom @click="zhuxiao()">
			注销
		</v-btn>
		<v-btn v-if="isEditing" color="blue darken-3" fab fixed dark right bottom @click="isEditing = !isEditing">
			关闭
		</v-btn>
		<v-btn v-else color="blue darken-3" fab fixed dark right bottom @click="isEditing = !isEditing">
			变更
		</v-btn>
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
		emailRule
	} from '../../../../common/validate-rules';
	import {
		dwgr_selectList,
		sqdw_add
	} from '../../../../apis/ctt-dwgr.js'
	export default {

		data: () => ({
			//是否正在编辑
			isEditing: null,
			//是否变更成功
			is_success: false,
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				nameRules,
				mobileRules,
				pasRules,
				validateCodeRules
			},
			//自动补全
			state: [],
			isLoading: false,
			search: null,
			timer: "",
			//集中引进数据字典
			selectList: dwgr_selectList,
			//form表单校验结果
			valid: true,
			//form 输入项
			obj: {
				dw: {
					dwxh: null,
					fjdwxh: null,
					xzqhxh: null,
					dwlb: "出让方",
					dwqch: null,
					zjlb: "统一社会信用代码证",
					zjhm: null,
					sshy: "房地产",
					fzjg: null,
				},
				lx: {
					gddhhm: "",
					yddhhm: "",
					qqh: "",
					wxh: "",
					yox: "",
					gj: "中国",
					s: "",
					sh: "",
					qx: "",
					jdb: "",
					xxdz: "",
					yzbm: "",
				}
			},

		}),
		created() {
			// 通过接口获取
			const postData = {
				dwxh: this.$route.query.dwxh
			};
			// sqdw_getDetail(postData).then(resp => {
			// 	this.listObj = resp;
			// }).catch((err) => {
			// 	this.$message.error(err);
			// });			
		},

		methods: {


		},
	}
</script>
<style>
.fab2{
	bottom: calc(72px + 16px) !important;
}
	
	
</style>