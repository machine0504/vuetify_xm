<template>
	<v-container v-if="gr">
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<!-- 单位信息 -->
						<v-col class="py-0" cols="12" sm="6">
							<v-autocomplete label="所属单位名称" v-model="gr.dwxh" :items="items" :loading="isLoading" :search-input.sync="search"
							 no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_value" disabled :clearable="isEditing"
							 outlined dense flat cache-items></v-autocomplete>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="个人类别" v-model="gr.grlb" hint="必填" persistent-hint item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
							 :items="$selectList.grlb" :readonly="!isEditing" :clearable="isEditing" outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="个人全称" v-model="gr.grqch" prefix="" suffix="" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
							 maxlength="50" :counter="50" :readonly="!isEditing" :clearable="isEditing" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="证件类别" v-model="gr.zjlb" hint="必填" persistent-hint item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
							 :items="$selectList.personzjlb" :readonly="!isEditing" :clearable="isEditing" outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<!-- 居民身份证校验 -->
							<v-text-field v-if="gr.zjlb == '居民身份证'" label="证件号码" v-model="gr.zjhm" hint="必填" :validate-on-blur="toUper()"
							 persistent-hint :rules="validateRules.IDRules" maxlength="18" :counter="18" :readonly="!isEditing" :clearable="isEditing"
							 outlined dense></v-text-field>
							<!-- 其他只有非空校验 -->
							<v-text-field v-else label="证件号码" v-model="gr.zjhm" hint="必填()" persistent-hint :rules="validateRules.NOEmpty"
							 maxlength="50" :counter="50" :readonly="!isEditing" :clearable="isEditing" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0 d-flex justify-space-around flex-grow-0" cols="12" sm="6">
							<v-select v-model="gr.s" item-text="dickey" item-value="dicvalue" :items="computed_s" label="户籍-省"
							 outlined dense></v-select>
							<v-select v-model="gr.hj" item-text="dickey" item-value="dicvalue" :items="computed_sh(gr.s)" label="户籍-市"
							 outlined dense></v-select>
							 
							<!-- <v-text-field label="户籍" v-model="gr.hj" maxlength="50" :counter="50"  :readonly="!isEditing" :clearable="isEditing" outlined dense></v-text-field> -->
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="民族" v-model="gr.mz" item-text="dickey" item-value="dickey" :items="$selectList.mz"  :readonly="!isEditing" :clearable="isEditing" outlined
							 dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="gr.sshy" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业"  :readonly="!isEditing" :clearable="isEditing"
							 outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="gr.fzjg" maxlength="50" :counter="50" label="发证机关" :readonly="!isEditing" :clearable="isEditing" outlined dense></v-text-field>
						</v-col>
						<!-- 联系信息 -->
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="gr.lx[0].gddhhm" maxlength="15" :counter="15" label="固定电话"  :readonly="!isEditing" :clearable="isEditing" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="gr.lx[0].yddhhm" maxlength="11" :counter="11" label="移动电话"  :readonly="!isEditing" :clearable="isEditing" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="gr.lx[0].qqh" maxlength="20" :counter="20" label="QQ号"  :readonly="!isEditing" :clearable="isEditing" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="gr.lx[0].wxh" maxlength="50" :counter="50" label="微信号"  :readonly="!isEditing" :clearable="isEditing" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field v-model="gr.lx[0].yox" maxlength="50" :counter="50" label="邮箱"  :readonly="!isEditing" :clearable="isEditing" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="邮政编码" v-model="gr.lx[0].yzbm" maxlength="6" :counter="6"  :readonly="!isEditing" :clearable="isEditing" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="gr.lx[0].s" item-text="dickey" item-value="dicvalue" :items="computed_s" label="联系地址-省"  :readonly="!isEditing" :clearable="isEditing"
							 outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="gr.lx[0].sh" item-text="dickey" item-value="dicvalue" :items="computed_sh(gr.lx[0].s)" label="联系地址-市"  :readonly="!isEditing" :clearable="isEditing"
							 outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select v-model="gr.lx[0].qx" item-text="dickey" item-value="dicvalue" :items="computed_qx(gr.lx[0].s,gr.lx[0].sh)" label="联系地址-区县"
							  :readonly="!isEditing" :clearable="isEditing" outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="联系地址-街道办" v-model="gr.lx[0].jdb" maxlength="50" :counter="50"  :readonly="!isEditing" :clearable="isEditing" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="联系地址-详细地址" v-model="gr.lx[0].xxdz" hint="请输入小区+楼号+房号" maxlength="100" :counter="100" rows="1"
							  :readonly="!isEditing" :clearable="isEditing" outlined auto-grow dense></v-textarea>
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
		sqgr_change,
		sqgr_cancel
	} from '../../../../apis/ctt-dwgr.js'
	export default {

		data: () => ({
			ywxh: null,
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
			gr: null,
		}),
		created() {
			this.ywxh = this.$route.query.ywxh;
			// 通过接口获取
			const postData = {
				grxh: this.$route.query.grxh
			};
			zy_query('gr', postData).then(resp => {
				this.gr = resp[0];
				this.gr.lx[0] = this.gr.lx[0]?this.gr.lx[0]:{};
				if(this.gr.hj){
					this.gr.s = this.gr.hj.substr(0,2)+"0000";
				}
				//所属单位存在，则初始化自动补全信息
				if (this.gr.dwxh) {
					this.items = [{
						item_text: this.gr.dwqch,
						item_value: this.gr.dwxh
					}]
				}
			}).catch((err) => {
				this.$message.error(err);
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
				return function(in_s) {
					console.log("过滤得到市",in_s);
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
								//封装显示的下拉数据具体显示值
								res[i].item_text = res[i].dwqch + "（" + res[i].zjlb + "-" + res[i].zjhm + "）";
								res[i].item_value = res[i].dwxh;
								this.items.push(res[i]);
							}
							this.loading = true;
						});
					clearTimeout(this.timer);
				}, 2000);
			},
			/**
			 * 证件号码自动转大写
			 */
			toUper() {
				if (this.gr.zjhm) {
					this.gr.zjhm = this.gr.zjhm.toUpperCase();
				}
			},
			/**
			 * 变更
			 */
			change() {
				console.log(this.$route.query);
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					const postData = {
						gr: [this.gr]
					}
					sqgr_change(postData,this.ywxh=="1120"?"1122":"xxxx").then(resp => {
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
							console.log(this.gr)
							//调用注销接口
							sqgr_cancel({
								grxh: this.gr.grxh
							},this.ywxh=="1120"?"1123":"xxxx").then(resp => {
								this.is_success = true;
								this.gr.issfyx = 0;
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
</style>
