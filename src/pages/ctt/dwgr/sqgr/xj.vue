<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col class="py-0" cols="12" sm="6">
							<v-autocomplete hint="请输入所属单位名称" v-model="gr.dwxh" :prefix="state.dwxh" :items="state" :loading="isLoading"
							 :search-input.sync="search" hide-no-data hide-selected item-text="dwqch" item-value="dwxh" placeholder="请输入所属单位名称"
							 outlined dense flat cache-items></v-autocomplete>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="个人类别" v-model="gr.grlb" hint="必填" persistent-hint item-text="name" item-value="name" :rules="validateRules.NOEmpty"
							 :items="selectList.grlb" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="个人全称" v-model="gr.grqch" prefix="" suffix="" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
							 maxlength="50" :counter="50" autofocus="" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="证件类别" v-model="gr.zjlb" hint="必填" persistent-hint item-text="name" item-value="id" :rules="validateRules.NOEmpty"
							 :items="selectList.grzjlb" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="证件号码" v-model="gr.zjhm" hint="必填" persistent-hint :rules="validateRules.NOEmpty" :counter="50"
							 clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="40%" color="blue darken-1" :disabled="is_success" dark @click="save()">新增</v-btn>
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
		emailRule
	} from '../../../../common/validate-rules';
	import {
		dwgr_selectList,
		sqgr_add
	} from '../../../../apis/ctt-dwgr.js'
	export default {

		data: () => ({
			//成功标记，控制按钮等不再可以点击
			is_success: false,
			//自动补全的功能区
			state: [],
			isLoading: false,
			search: null,
			timer: "",
			//集中引进数据字典
			selectList: dwgr_selectList,
			//form表单校验结果
			valid: true,
			//form 输入项
			gr: {
				dwxh: null,
				grlb: "法定代表人",
				grqch: null,
				zjlb: "居民身份证",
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
			},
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
			// 通过接口获取
		},
		computed: {

		},
		watch: {
			//自动补全检测值
			search(val) {
				val && val !== this.model && this.selectUnit(val);
			}
		},
		methods: {

			selectUnit(v) {
				console.log(v);
				if (this.timer) {
					clearTimeout(this.timer);
				}
				this.timer = setTimeout(() => {
					this.$http
						.post("/organization/query", {
							dwqch: v
						})
						.then(res => {
							console.log(res);
							this.state = [];
							for (let i in res) {
								// this.state.push(res[i].dwxh+"-"+res[i].dwqch);
								this.state.push(res[i]);
							}
							this.loading = true;
						});
					clearTimeout(this.timer);
				}, 2000);
			},
			save() {
				console.log("保存");
				//校验
				this.$refs.form.validate();
				if (this.valid) {
					const postData = {
						ywxh: "1111",
						lx: [this.lx],
						gr: [this.gr]
					}
					sqgr_add(postData).then(resp => {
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
