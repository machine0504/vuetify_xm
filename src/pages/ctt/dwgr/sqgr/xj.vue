<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col class="py-0" cols="12" sm="6">
							<v-autocomplete label="所属单位名称" v-model="gr.dwxh" :items="items" :loading="isLoading" :search-input.sync="search"
							 no-data-text="未匹配到信息" item-text="show_text" item-value="dwxh" auto-select-first clearable outlined dense flat
							 cache-items></v-autocomplete>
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
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				nameRules,
				mobileRules,
				pasRules,
				validateCodeRules
			},
			//成功标记，控制按钮等不再可以点击
			is_success: false,
			//自动补全的功能区
			items: [],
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

		}),
		created() {
			// 通过接口获取
		},
		computed: {

		},
		watch: {
			//自动补全检测值
			search(val) {
				//当前变化值与双向绑定的值，不一致而且查询到结果
				val && val !== this.gr.dwxh && this.selectUnit(val);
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
							this.items = [];
							for (let i in res) {
								//封装显示的下拉数据具体显示值
								res[i].show_text = res[i].dwqch + "（" + res[i].zjlb + "-" + res[i].zjhm + "）";
								this.items.push(res[i]);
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
