<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col v-if="!_app_dwxh" class="py-0" cols="12" sm="6">
							<v-autocomplete label="所属单位名称" v-model="gr.dwxh" :items="items" :loading="isLoading" :search-input.sync="search"
							 no-data-text="未匹配到信息,请切换关键字" item-text="show_text" item-value="dwxh" auto-select-first clearable outlined dense
							 flat cache-items></v-autocomplete>
						</v-col>
						<v-col v-if="_app_dwxh" class="py-0" cols="12" sm="6">
							<v-text-field v-model="_app_dwqch" maxlength="50" :counter="50" label="所属单位名称" disabled="" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="个人类别" v-model="gr.grlb" hint="必填" persistent-hint item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
							 :items="$selectList.grlb" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="个人全称" v-model="gr.grqch" prefix="" suffix="" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
							 maxlength="50" :counter="50" autofocus auto-grow clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="证件类别" v-model="gr.zjlb" hint="必填" persistent-hint item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
							 :items="$selectList.personzjlb" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<!-- 居民身份证校验 -->
							<v-text-field v-if="gr.zjlb == '居民身份证'" label="证件号码" v-model="gr.zjhm" hint="必填" :validate-on-blur="toUper()"
							 persistent-hint :rules="validateRules.IDRules" maxlength="18" :counter="18" clearable outlined dense></v-text-field>
							<!-- 其他只有非空校验 -->
							<v-text-field v-else label="证件号码" v-model="gr.zjhm" hint="必填()" persistent-hint :rules="validateRules.NOEmpty"
							 maxlength="50" :counter="50" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0 d-flex justify-space-around flex-grow-0" cols="12" sm="6">
							<v-select v-model="gr.s" item-text="dickey" item-value="dicvalue" :items="computed_s" label="户籍-省"
							 outlined dense></v-select>
							<v-select v-model="gr.hj" item-text="dickey" item-value="dicvalue" :items="computed_sh(gr.s)" label="户籍-市"
							 outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="民族" v-model="gr.mz" item-text="dickey" item-value="dickey" :items="$selectList.mz" clearable
							 outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="gr.sshy" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业"
							 clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="gr.fzjg" maxlength="50" :counter="50" label="发证机关" clearable outlined dense></v-text-field>
						</v-col>
						<!-- 联系 -->
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="lx.gddhhm" maxlength="15" :counter="15" label="固定电话" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="lx.yddhhm" maxlength="11" :counter="11" label="移动电话" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="lx.qqh" maxlength="20" :counter="20" label="QQ号" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="lx.wxh" maxlength="50" :counter="50" label="微信号" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="lx.yox" maxlength="50" :counter="50" label="邮箱" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="邮政编码" v-model="lx.yzbm" maxlength="6" :counter="6" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="lx.s" item-text="dickey" item-value="dicvalue" :items="computed_s" label="联系地址-省" clearable
							 outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="lx.sh" item-text="dickey" item-value="dicvalue" :items="computed_sh(lx.s)" label="联系地址-市"
							 clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="lx.qx" item-text="dickey" item-value="dicvalue" :items="computed_qx(lx.s,lx.sh)" label="联系地址-区县"
							 clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="联系地址-街道办" v-model="lx.jdb" maxlength="50" :counter="50" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="联系地址-详细地址" v-model="lx.xxdz" hint="请输入小区+楼号+房号" maxlength="100" :counter="100" rows="1"
							 clearable outlined auto-grow dense></v-textarea>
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
		emailRule
	} from '../../../../common/validate-rules';
	import {
		dwgr_selectList,
		sqgr_add
	} from '../../../../apis/ctt-dwgr.js'
	export default {

		data: () => ({
			ywxh: null,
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
				grlb: null,
				grqch: null,
				zjlb: null,
				zjhm: "",
				hj: null,
				s: "",
				sh: "",
				sshy: null,
				fzjg: null,
				gj: "中国",
				mz: "汉族"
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
			this.gr.dwxh = this._app_dwxh;
			this.ywxh = this.$route.query.ywxh;
		},
		computed: {
			//过滤得到省
			computed_s() {
				let newItems = [];
				for (let item of this.$selectList.sshqx) {
					if (item.dicvalue && item.dicvalue.indexOf("0000") > 0) {
						newItems.push(item)
					}
				}
				return newItems;
			},
			//过滤得到市
			computed_sh() {
				return function(in_s) {
					let newItems = [];
					if (in_s) {
						let s = (in_s + "").substr(0, 2);
						for (let item of this.$selectList.sshqx) {
							if (item.dicvalue && item.dicvalue.substr(0, 2) == s && item.dicvalue.substr(2, 2) != "00" && item.dicvalue.substr(
									4, 2) == "00") {
								newItems.push(item);
							}
						}
					}
					return newItems;
				}

			},
			//过滤得到区县
			computed_qx() {
				return function(in_s, in_sh) {
					let newItems = [];
					if (in_sh) {
						let s = (in_s + "").substr(0, 2);
						let sh = (in_sh + "").substr(0, 4);
						for (let item of this.$selectList.sshqx) {
							if (item.dicvalue && item.dicvalue.substr(0, 2) == s && item.dicvalue.substr(0, 4) == sh && item.dicvalue.substr(
									4, 2) != "00") {
								newItems.push(item)
							}
						}
					}
					return newItems;
				}
			}
		},
		watch: {
			//自动补全检测值
			search(val) {
				// console.log("search触发",val,this.items);
				//当前变化值去掉空格有值
				if (val && val.trim()) {
					for (let i in this.items) {
						// console.log("选择了上次加载的某个数据项，则不进行加载");
						if (this.items[i].show_text == val) {
							return true;
						}
					}
					//触发动态加载数据
					this.selectUnit(val);
				}
			},
		},
		methods: {
			toUper() {
				if (this.gr.zjhm) {
					this.gr.zjhm = this.gr.zjhm.toUpperCase();
				}
			},
			selectUnit(v) {
				// console.log(v);
				if (this.timer) {
					clearTimeout(this.timer);
				}
				this.timer = setTimeout(() => {
					this.$http
						.post("/organization/query", {
							dwqch: v
						})
						.then(res => {
							// console.log(res);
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
					//数据处理封装
					this.gr.lx = [this.lx];
					// this.gr.hj = this.gr.s + this.gr.sh;
					const postData = {
						gr: [this.gr]
					}
					sqgr_add(postData, this.ywxh=="1120"?"1121":"xxxx").then(resp => {
						this.is_success = true;
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error(this.$CT.ERR_NOT_NULL);
				}
			},
		},
	}
</script>
