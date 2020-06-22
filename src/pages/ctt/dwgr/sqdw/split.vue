<template>
	<v-container>
		<!-- 拆分前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-card v-if="dw" class="light-blue lighten-3 pa-3">
				<v-row>
					<!-- 单位信息 -->
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="父级单位名称" v-model="dw.fjdwqch" maxlength="50" :counter="50" :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="单位类别" v-model="dw.dwlb" hint="必填" persistent-hint item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
						 :items="$selectList.dwlb" :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="单位全称" v-model="dw.dwqch" hint="必填" persistent-hint :rules="validateRules.NOEmpty" maxlength="50"
						 :counter="50" :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="证件类别" v-model="dw.zjlb" hint="必填" persistent-hint item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
						 :items="$selectList.orgzjlb" :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="证件号码" v-model="dw.zjhm" hint="必填" persistent-hint :rules="validateRules.NOEmpty" :counter="50"
						 :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select v-model="dw.sshy" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业" :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="发证机关" v-model="dw.fzjg" maxlength="50" :counter="50" :readonly="!isEditing_1" :clearable="isEditing_1"
						 outlined dense></v-text-field>
					</v-col>
					<!-- 联系信息 -->
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field v-model="dw.lx[0].gddhhm" maxlength="15" :counter="15" label="固定电话" :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field v-model="dw.lx[0].yddhhm" maxlength="11" :counter="11" label="移动电话" :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field v-model="dw.lx[0].qqh" maxlength="20" :counter="20" label="QQ号" :readonly="!isEditing_1" :clearable="isEditing_1"
						 outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field v-model="dw.lx[0].wxh" maxlength="50" :counter="50" label="微信号" :readonly="!isEditing_1" :clearable="isEditing_1"
						 outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field v-model="dw.lx[0].yox" maxlength="50" :counter="50" label="邮箱" :readonly="!isEditing_1" :clearable="isEditing_1"
						 outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select v-model="dw.lx[0].s" item-text="dickey" item-value="dicvalue" :items="computed_s" label="省" :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select v-model="dw.lx[0].sh" item-text="dickey" item-value="dicvalue" :items="computed_sh(dw.lx[0].sh)" label="市" :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select v-model="dw.lx[0].qx" item-text="dickey" item-value="dicvalue" :items="computed_qx(dw.lx[0].s,dw.lx[0].sh)" label="区县" :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field v-model="dw.lx[0].jdb" maxlength="50" :counter="50" label="街道办" :readonly="!isEditing_1" :clearable="isEditing_1"
						 outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field v-model="dw.lx[0].xxdz" maxlength="100" :counter="100" label="详细地址" :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field v-model="dw.lx[0].yzbm" maxlength="6" :counter="6" label="邮政编码" :readonly="!isEditing_1" :clearable="isEditing_1"
						 outlined dense></v-text-field>
					</v-col>
				</v-row>
			</v-card>
		</v-container>
		<!-- 拆分后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-expansion-panels>
					<v-expansion-panel v-for="(dwItem,i) in newItems" :key="i" active-class="light-blue lighten-3">
						<v-expansion-panel-header>序号{{i+1}}
							<v-btn v-show="i > 1 && !is_success" absolute="" right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
						</v-expansion-panel-header>
						<v-expansion-panel-content>
							<v-card class="light-blue lighten-3">
								<v-row>
									<!-- 单位信息 -->
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="父级单位名称" v-model="dwItem.fjdwqch" maxlength="50" :counter="50" disabled="" :readonly="!isEditing_2"
										 :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="单位类别" v-model="dwItem.dwlb" hint="必填" persistent-hint item-text="dickey" item-value="dickey"
										 :rules="validateRules.NOEmpty" :items="$selectList.dwlb" :readonly="!isEditing_2" :clearable="isEditing_2"
										 outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="单位全称" v-model="dwItem.dwqch" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
										 maxlength="50" :counter="50" :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="证件类别" v-model="dwItem.zjlb" hint="必填" persistent-hint item-text="dickey" item-value="dickey"
										 :rules="validateRules.NOEmpty" :items="$selectList.orgzjlb" :readonly="!isEditing_2" :clearable="isEditing_2"
										 outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="证件号码" v-model="dwItem.zjhm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
										 :counter="50" :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select v-model="dwItem.sshy" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业"
										 :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="发证机关" v-model="dwItem.fzjg" maxlength="50" :counter="50" :readonly="!isEditing_2"
										 :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<!-- 联系信息 -->
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field v-model="dwItem.lx[0].gddhhm" maxlength="15" :counter="15" label="固定电话" :readonly="!isEditing_2"
										 :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field v-model="dwItem.lx[0].yddhhm" maxlength="11" :counter="11" label="移动电话" :readonly="!isEditing_2"
										 :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field v-model="dwItem.lx[0].qqh" maxlength="20" :counter="20" label="QQ号" :readonly="!isEditing_2"
										 :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field v-model="dwItem.lx[0].wxh" maxlength="50" :counter="50" label="微信号" :readonly="!isEditing_2"
										 :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field v-model="dwItem.lx[0].yox" maxlength="50" :counter="50" label="邮箱" :readonly="!isEditing_2"
										 :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select v-model="dwItem.lx[0].s" item-text="dickey" item-value="dicvalue" :items="computed_s" label="省" :readonly="!isEditing_2"
										 :clearable="isEditing_2" outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select v-model="dwItem.lx[0].sh" item-text="dickey" item-value="dicvalue" :items="computed_sh(dwItem.lx[0].s)" label="市"
										 :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select v-model="dwItem.lx[0].qx" item-text="dickey" item-value="dicvalue" :items="computed_qx(dwItem.lx[0].s,dwItem.lx[0].sh)" label="区县"
										 :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field v-model="dwItem.lx[0].jdb" maxlength="50" :counter="50" label="街道办" :readonly="!isEditing_2"
										 :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field v-model="dwItem.lx[0].xxdz" maxlength="100" :counter="100" label="详细地址" :readonly="!isEditing_2"
										 :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field v-model="dwItem.lx[0].yzbm" maxlength="6" :counter="6" label="邮政编码" :readonly="!isEditing_2"
										 :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>

								</v-row>
							</v-card>
						</v-expansion-panel-content>
					</v-expansion-panel>
				</v-expansion-panels>
				<v-btn v-show="!is_success" class="nav_btn_fab_b_2" color="blue darken-3" fab fixed dark right bottom @click="addNew()">
					添加
				</v-btn>
				<v-btn v-show="!is_success" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="splitSave()">
					保存
				</v-btn>
			</v-container>
		</v-form>
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>拆分前</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>

			<v-btn>
				<span>拆分后</span>
				<v-icon>mdi-text-box-multiple</v-icon>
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
		emailRule
	} from '../../../../common/validate-rules';
	import {
		dwgr_selectList,
		zy_query,
		sqdw_split,
	} from '../../../../apis/ctt-dwgr.js'
	export default {

		data: () => ({
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			isEditing_1: false, //拆分前区域
			isEditing_2: true, //拆分后区域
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
			//集中引进数据字典
			selectList: dwgr_selectList,
			dw: null, //拆分前单位
			newItems: [], //拆分后单位集合
			valid: true, //form表单校验结果
		}),
		created() {
			// 通过接口获取
			const postData = {
				dwxh: this.$route.query.dwxh
			};
			zy_query('dw', postData).then(resp => {
				console.log("created")
				//获取数据并校验数据
				this.dw = resp[0];
				this.dw.lx[0] = this.dw.lx[0] ? this.dw.lx[0] : {};
				//默认将原单位信息复制两份到拆分后的单位
				let newDw1 = JSON.parse(JSON.stringify(this.dw));
				newDw1.dwxh = null;
				this.newItems.push(newDw1);
				let newDw2 = JSON.parse(JSON.stringify(this.dw));
				newDw2.dwxh = null;
				this.newItems.push(newDw2);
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

		},
		methods: {
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newDw1 = JSON.parse(JSON.stringify(this.dw));
					newDw1.dwxh = null;
					this.newItems.push(newDw1);
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
			},
			/**
			 * 拆分
			 */
			splitSave() {
				console.log("发送数据", this.newItems);
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					sqdw_split(this.dw, this.newItems).then(resp => {
						this.is_success = true;
						this.$message.success(this.$CT.OPER_SUCCESS);
					});
				} else {
					this.$message.error(this.$CT.ERR_NOT_NULL);
				}
			}
		},
	}
</script>
<style>
</style>
