<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<!-- 单位信息 -->
						<v-col class="py-0" cols="12" sm="6">
							<v-autocomplete label="父级单位名称" :disabled="!isEditing" v-model="dw.fjdwxh" :items="items" :loading="isLoading"
							 :search-input.sync="search" no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_value"
							 clearable outlined dense flat cache-items></v-autocomplete>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="单位类别" :disabled="!isEditing" v-model="dw.dwlb" hint="必填" persistent-hint item-text="dickey"
							 item-value="dickey" :rules="validateRules.NOEmpty" :items="$selectList.dwlb" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="单位全称" :disabled="!isEditing" v-model="dw.dwqch" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
							 maxlength="50" :counter="50" autofocus="" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="证件类别" :disabled="!isEditing" v-model="dw.zjlb" hint="必填" persistent-hint item-text="dickey"
							 item-value="dickey" :rules="validateRules.NOEmpty" :items="$selectList.orgzjlb" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="证件号码" :disabled="!isEditing" v-model="dw.zjhm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
							 :counter="50" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="dw.sshy" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业" clearable
							 outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="发证机关" :disabled="!isEditing" v-model="dw.fzjg" maxlength="50" :counter="50" clearable
							 outlined dense></v-text-field>
						</v-col>
						<!-- 联系信息 -->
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
							<v-select v-model="lx.s" item-text="dickey" item-value="dicvalue" :items="computed_s" label="省" clearable outlined
							 dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="lx.sh" item-text="dickey" item-value="dicvalue" :items="computed_sh" label="市" clearable outlined
							 dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="lx.qx" item-text="dickey" item-value="dicvalue" :items="computed_qu" label="区县" clearable outlined
							 dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="lx.jdb" maxlength="50" :counter="50" label="街道办" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="lx.xxdz" maxlength="100" :counter="100" label="详细地址" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="lx.yzbm" maxlength="6" :counter="6" label="邮政编码" clearable outlined dense></v-text-field>
						</v-col>
						<!-- 按钮区 -->
						<v-col v-if="isEditing" class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="30%" color="red darken-1" :disabled="is_success" dark @click="zhuxiao()">注销</v-btn>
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
		emailRule
	} from '../../../../common/validate-rules';
	import {
		dwgr_selectList,
		zy_query,
		sqdw_change,
		sqdw_cancel
	} from '../../../../apis/ctt-dwgr.js'
	export default {

		data: () => ({
			//是否正在编辑
			isEditing: true,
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
			items: [],
			isLoading: false,
			search: null,
			timer: "",
			//集中引进数据字典
			selectList: dwgr_selectList,
			//form表单校验结果
			valid: true,
			//form 输入项
			dw: {},
			lx: {}
		}),
		created() {
			// 通过接口获取
			const postData = {
				dwxh: this.$route.query.dwxh
			};
			zy_query('dw', postData).then(resp => {
				console.log("created")
				this.dw = resp[0];
				this.lx = this.dw.lx[0] ? this.dw.lx[0] : this.lx;
				//父级单位存在，则初始化自动补全信息
				if (this.dw.fjdwxh) {
					this.items = [{
						item_text: this.dw.fjdwqch,
						item_value: this.dw.fjdwxh
					}]
				}
			});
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
				let newItems = [];
				console.log("选择了省",this.lx.s);
				if (this.lx.s) {
					let s = (this.lx.s + "").substr(0, 2);
					for (let item of this.$selectList.sshqx) {
						if (item.dicvalue && item.dicvalue.substr(0, 2) == s && item.dicvalue.substr(2, 2) != "00" && item.dicvalue.substr(4, 2) == "00") {
							console.log("获得市",item);
							newItems.push(item);
						}
					}
				}
				return newItems;
			},
			//过滤得到区县
			computed_qx() {
				let newItems = [];
				console.log("计算computed_qx",this.lx.sh);
				if (this.lx.sh) {
					let s = (this.lx.s + "").substr(0, 2);
					let sh = (this.lx.sh + "").substr(0, 4);
					console.log(sh)
					for (let item of this.$selectList.sshqx) {
						if (item.dicvalue && item.dicvalue.substr(0, 2) == s && item.dicvalue.substr(0, 4) == sh && item.dicvalue.substr(4, 2) != "00") {
							newItems.push(item)
						}
					}
				}
				return newItems;
			}
		},
		watch: {
			//自动补全检测值
			search(val) {
				console.log("search触发", val, this.items);
				//当前变化值去掉空格有值
				if (val && val.trim()) {
					for (let i in this.items) {
						// console.log("选择了上次加载的某个数据项，则不进行加载");
						if (this.items[i].item_text == val) {
							return true;
						}
					}
					//触发动态加载数据
					this.selectUnit(val);
				}
			},
		},
		methods: {
			//动态补全获取父级单位信息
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
								//详情界面时，过滤掉结果集中包含自己的那一条
								if (this.dw.dwxh != res[i].dwxh) {
									//封装显示的下拉数据具体显示值
									res[i].item_text = res[i].dwqch + "（" + res[i].zjlb + "-" + res[i].zjhm + "）";
									res[i].item_value = res[i].dwxh;
									this.items.push(res[i]);
								}
							}
							this.loading = true;
						});
					clearTimeout(this.timer);
				}, 2000);
			},
			/**
			 * 变更
			 */
			change() {
				console.log("change");
				//校验
				this.$refs.form.validate();
				if (this.valid) {
					this.dw.lx = [this.lx];
					const postData = {
						dw: [this.dw]
					}
					sqdw_change(postData).then(resp => {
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
			zhuxiao() {
				console.log("zhuxiao");
				this.$confirm("确认注销?", [{
						text: "取消",
						onPress: () => {
							console.log("取消");
						}
					},
					{
						text: "确认",
						onPress: () => {
							console.log(this.dw)
							//调用注销接口
							sqdw_cancel({
								dwxh: this.dw.dwxh
							}).then(resp => {
								this.is_success = true;
								this.dw.issfyx = 0;
								this.$message.success(this.$CT.OPER_SUCCESS);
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
	.fab2 {
		bottom: calc(72px + 16px) !important;
	}
</style>
