<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col class="py-0" cols="12" sm="6">
							<!-- <v-select v-model="obj.dw.fjdwxh" item-text="name" item-value="id" :rules="validateRules.NOEmpty" :items="select_FJDWXH"
							 label="父级单位" outlined dense></v-select> -->
							<v-autocomplete hint="请输入父级单位名称" v-model="fjdwxh" :prefix="state.dwxh" :items="state" :loading="isLoading"
							 :search-input.sync="search" hide-no-data hide-selected item-text="dwqch" item-value="dwxh" placeholder="请输入父级单位"
							 outlined dense flat cache-items></v-autocomplete>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="单位类别" v-model="obj.dw.dwlb" hint="必填" persistent-hint item-text="name" item-value="name" :rules="validateRules.NOEmpty"
							 :items="select_dwlb" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="单位全称" v-model="obj.dw.dwqch" :validate-on-blur="valid_dwqch()" prefix="" suffix="" hint="必填"
							 persistent-hint :rules="validateRules.NOEmpty" maxlength="50" :counter="50" autofocus="" clearable outlined
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="证件类别" v-model="obj.dw.zjlb" hint="必填" persistent-hint item-text="name" item-value="id" :rules="validateRules.NOEmpty"
							 :items="select_orgzjlb" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="证件号码" v-model="obj.dw.zjhm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
							 :counter="50" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="obj.dw.sshy" item-text="name" item-value="id" :items="select_sshy" label="所属行业" clearable
							 outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="obj.dw.fzjg" maxlength="50" :counter="50" label="发证机关" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="obj.lx.gddhhm" maxlength="15" :counter="15" label="固定电话" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="obj.lx.yddhhm" maxlength="11" :counter="11" label="移动电话" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="obj.lx.yox" maxlength="50" :counter="50" label="邮箱" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="obj.lx.s" item-text="name" item-value="id" :items="select_s" label="省" clearable outlined
							 dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="obj.lx.sh" item-text="name" item-value="id" :items="select_sh" label="市" clearable outlined
							 dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="obj.lx.qx" item-text="name" item-value="id" :items="select_qx" label="区县" clearable outlined
							 dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="obj.lx.jdb" maxlength="50" :counter="50" label="街道办" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="obj.lx.xxdz" maxlength="100" :counter="100" label="详细地址" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="obj.lx.yzbm" maxlength="6" :counter="6" label="邮政编码" clearable outlined dense></v-text-field>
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

	export default {

		data: () => ({
			is_success: false,
			fjdwxh: null,
			state: [],
			isLoading: false,
			search: null,
			timer: "",
			select_s: [{
				fid: null,
				id: 1,
				name: "北京市"
			}, {
				fid: null,
				id: 2,
				name: "天津市"
			}],
			select_sh: [{
					fid: 1,
					id: 11,
					name: "东城区"
				}, {
					fid: 1,
					id: 12,
					name: "新城区"
				},
				{
					fid: 2,
					id: 21,
					name: "和平区"
				}, {
					fid: 2,
					id: 22,
					name: "新港区"
				}
			],
			select_qx: [{
					fid: 1,
					id: 11,
					name: "东城区"
				}, {
					fid: 1,
					id: 12,
					name: "西城区"
				},
				{
					fid: 2,
					id: 21,
					name: "和平区"
				}, {
					fid: 2,
					id: 22,
					name: "新港区"
				}
			],
			//form表单校验结果
			valid: true,
			select_dwlb: [{
				id: "出让方",
				name: "出让方"
			}, {
				id: "受让方",
				name: "受让方"
			}, {
				id: "抵押方",
				name: "抵押方"
			}, {
				id: "抵押权方",
				name: "抵押权方"
			}, {
				id: "出租方",
				name: "出租方"
			}, {
				id: "承租方",
				name: "承租方"
			}, {
				id: "被限制方",
				name: "被限制方"
			}, {
				id: "限制方",
				name: "限制方"
			}],
			select_sshy: [{
				id: "房地产",
				name: "房地产"
			}, {
				id: "交邮",
				name: "交邮"
			}, {
				id: "金融",
				name: "金融"
			}, {
				id: "服务",
				name: "服务"
			}],
			select_xx: [{
				id: 1,
				name: "选项1"
			}, {
				id: 2,
				name: "选项2"
			}],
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
			//下拉框
			select_orgzjlb: [{
				id: "统一社会信用代码证",
				name: "统一社会信用代码证"
			}, {
				id: "营业执照",
				name: "营业执照"
			}, {
				id: "组织机构代码",
				name: "组织机构代码"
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
			// 通过接口获取
			// this.$http.post("/businesszy/getAllGridData?_code=2017090103", null).then(resp => {
			// 	console.log(this._selectList);
			// }).catch((err) => {});
		},
		computed: {

		},

		watch: {
			search(val) {
				val && val !== this.model && this.selectUnit(val);
			}
		},
		methods: {
			valid_dwqch() {
				console.log("获取焦点，动态输入时，实时验证单位名称");
			},

			valid_s() {

			},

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
				console.log(this.$route.query);
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					const postData = {
						ywxh: "1111",
						lx: [this.obj.lx],
						dw: [this.obj.dw]
					}
					this.obj.dw.fjdwxh = this.fjdwxh;
					console.log("父单位序号", this.obj.dw.fjdwxh)
					console.log("打印data", this.obj.dw, this.obj.lx);
					this.$http.post("/businesszy/dw/save", postData).then(resp => {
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
