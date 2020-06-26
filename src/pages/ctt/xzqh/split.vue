<template>
	<v-container>
		<!-- 拆分前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-card v-if="obj" class="light-blue lighten-3 pa-3">
				<v-row>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field outlined label="行政区划序号" v-model="obj.xzqhxh" readonly dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="省登记单元代码" v-model="obj.sh1djdydm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="省代码" v-model="obj.sh1dm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6"> 
						<v-text-field label="省名称" v-model="obj.sh1mc" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="省面积" v-model="obj.sh1mj" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="省图元序号" v-model="obj.sh1tyxh" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="省图元代码" v-model="obj.sh1tybm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="市登记单元代码" v-model="obj.sh2djdydm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="市代码" v-model="obj.sh2dm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="市名称" v-model="obj.sh2mc" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="市面积" v-model="obj.sh2mj" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="市图元序号" v-model="obj.sh2tyxh" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="市图元代码" v-model="obj.sh2tybm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="区县登记单元代码" v-model="obj.qxdjdydm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="区县代码" v-model="obj.qxdm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="区县名称" v-model="obj.qxmc" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="区县面积" v-model="obj.qxmj" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="区县图元序号" v-model="obj.qxtyxh" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="区县图元代码" v-model="obj.qxtybm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="乡镇/街道代码" v-model="obj.jdxzdm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="乡镇/街道名称" v-model="obj.jdxzmc" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="乡镇/街道面积" v-model="obj.jdxzmj" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="乡镇/街道图元序号" v-model="obj.jdxztyxh" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="乡镇/街道图元代码" v-model="obj.jdxztybm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="街坊/村代码" v-model="obj.jfcdm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="街坊/村名称" v-model="obj.jfcmc" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="街坊/村面积" v-model="obj.jfcmj" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="街坊/村图元序号" v-model="obj.jfctyxh" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="街坊/村图元代码" v-model="obj.jfctybm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="说明" v-model="obj.shm" auto-grow readonly outlined dense></v-textarea>
					</v-col>
				</v-row>
			</v-card>
		</v-container>
		<!-- 拆分后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-expansion-panels>
					<v-expansion-panel v-for="(item,i) in newItems" :key="i" active-class="light-blue lighten-3">
						<v-expansion-panel-header>序号{{i+1}}
							<v-btn v-show="i > 1 && !is_success" absolute="" right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
						</v-expansion-panel-header>
						<v-expansion-panel-content>
							<v-card class="light-blue lighten-3">
								<v-row>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field outlined label="行政区划序号" v-model="item.xzqhxh" readonly dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="省登记单元代码" v-model="item.sh1djdydm" type="number" maxlength="2" :counter="2"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="省代码" v-model="item.sh1dm" type="number" maxlength="6" :counter="6"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6"> 
										<v-autocomplete label="省名称" v-model="item.sh1mc" :items="computed_s" :readonly="is_success" :rules="validateRules.NOEmpty"
										@change="s(i)" item-text="dickey" item-value="dickey" hint="必填" persistent-hint outlined dense :clearable="!is_success"></v-autocomplete>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="省面积" v-model="item.sh1mj" type="number" maxlength="15" :counter="15"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="省图元序号" v-model="item.sh1tyxh" type="number" maxlength="20" :counter="20"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="省图元代码" v-model="item.sh1tybm" maxlength="100" :counter="100"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="市登记单元代码" v-model="item.sh2djdydm" type="number" maxlength="4" :counter="4"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="市代码" v-model="item.sh2dm" type="number" maxlength="6" :counter="6"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-autocomplete label="市名称" v-model="item.sh2mc" :items="computed_sh(i)" :readonly="is_success" :clearable="!is_success"
										@change="s(i)" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey" hint="必填" persistent-hint outlined dense></v-autocomplete>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="市面积" v-model="item.sh2mj" type="number" maxlength="15" :counter="15"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="市图元序号" v-model="item.sh2tyxh" type="number" maxlength="20" :counter="20"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="市图元代码" v-model="item.sh2tybm" maxlength="100" :counter="100"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="区县登记单元代码" v-model="item.qxdjdydm" type="number" maxlength="6" :counter="6"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="区县代码" v-model="item.qxdm" type="number" maxlength="6" :counter="6"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-autocomplete label="区县名称" v-model="item.qxmc" :items="computed_qx(i)" :readonly="is_success" :clearable="!is_success"
										@change="s(i)" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey" hint="必填" persistent-hint outlined dense></v-autocomplete>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="区县面积" v-model="item.qxmj" type="number" maxlength="15" :counter="15"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="区县图元序号" v-model="item.qxtyxh" type="number" maxlength="20" :counter="20"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="区县图元代码" v-model="item.qxtybm" maxlength="100" :counter="100"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="乡镇/街道代码" v-model="item.jdxzdm" type="number" maxlength="3" :counter="3"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="乡镇/街道名称" v-model="item.jdxzmc" maxlength="100" :counter="100" hint="必填" persistent-hint
										:rules="validateRules.NOEmpty" :readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="乡镇/街道面积" v-model="item.jdxzmj" type="number" maxlength="15" :counter="15"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="乡镇/街道图元序号" v-model="item.jdxztyxh" type="number" maxlength="20" :counter="20"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="乡镇/街道图元代码" v-model="item.jdxztybm" maxlength="100" :counter="100"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="街坊/村代码" v-model="item.jfcdm" type="number" maxlength="3" :counter="3"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="街坊/村名称" v-model="item.jfcmc" maxlength="100" :counter="100" hint="必填" persistent-hint
										:rules="validateRules.NOEmpty" :readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="街坊/村面积" v-model="item.jfcmj" type="number" maxlength="15" :counter="15"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="街坊/村图元序号" v-model="item.jfctyxh" type="number" maxlength="20" :counter="20"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="街坊/村图元代码" v-model="item.jfctybm" maxlength="100" :counter="100"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-textarea label="说明" v-model="item.shm" maxlength="500" :counter="500" auto-grow
										:clearable="!is_success" outlined :readonly="is_success" :rows="rows" dense></v-textarea> 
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
		mjRules,
		int3Rules,
		intRules,
		floorRules
	} from '../../../common/validate-rules';
	
	import {
		zy_querybycjr,
		zy_split,
	} from '../../../apis/ctt-xzqh.js';
	
	export default {

		data: () => ({
			sh1mc:null,
			sh2mc:null,
			qxmc:null,
			sh1mcItems: [],
			sh2mcItems: [],
			qxmcItems: [],
			rows: 1,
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
				validateCodeRules,
				mjRules,
				int3Rules,
				intRules,
				floorRules
			},
			obj: {}, //拆分前行政区划
			ssq: {},
			newItems: [], //拆分后单位集合
			valid: true, //form表单校验结果
		}),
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
				return function(i) {
					let in_s = this.getDicvalue(this.newItems[i].sh1mc)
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
				return function(i) {
					let in_s = null;
					let in_sh = null;
					if(this.newItems[i].sh1mc != this.newItems[i].sh2mc){
						for (let item of this.$selectList.sshqx) {
							if (this.newItems[i].sh1mc == item.dickey) {
								in_s = item.dicvalue
							}
							if (this.newItems[i].sh2mc == item.dickey) {
								in_sh = item.dicvalue
							}
						}
					} else {
						let count = 0;
						for (let item of this.$selectList.sshqx) {
							if (this.newItems[i].sh1mc == item.dickey) {
								in_s = item.dicvalue
							}
							if (this.newItems[i].sh2mc == item.dickey) {
								in_sh = item.dicvalue
							}
						}
					}
					// let in_s = this.getDicvalue(this.newItems[i].sh1mc)
					// let in_sh = this.getDicvalue(this.newItems[i].sh2mc)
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
			
			
			
			
			
			
			// //过滤得到省
			// computed_s(s) {
			// 	let newItems = [];
			// 	for (let item of this.$selectList.sshqx) {
			// 		if (item.dicvalue && item.dicvalue.indexOf("0000") > 0) {
			// 			newItems.push(item)
			// 		}
			// 	}
			// 	return newItems;
			// },
			// //过滤得到市
			// computed_sh(sss) {
			// 	let newItems = [];
			// 	if (sss) {
			// 		let s = (sss + "").substr(0, 2);
			// 		for (let item of this.$selectList.sshqx) {
			// 			if (item.dicvalue && item.dicvalue.substr(0, 2) == s && item.dicvalue.substr(2, 2) != "00" && item.dicvalue.substr(4, 2) == "00") {
			// 				newItems.push(item);
			// 			}
			// 		}
			// 	}
			// 	return newItems;
			// },
			// //过滤得到区县
			// computed_qx() {
			// 	let newItems = [];
			// 	if (this.lx.sh) {
			// 		let s = (this.lx.s + "").substr(0, 2);
			// 		let sh = (this.lx.sh + "").substr(0, 4);
			// 		for (let item of this.$selectList.sshqx) {
			// 			if (item.dicvalue && item.dicvalue.substr(0, 2) == s && item.dicvalue.substr(0, 4) == sh && item.dicvalue.substr(4, 2) != "00") {
			// 				newItems.push(item)
			// 			}
			// 		}
			// 	}
			// 	return newItems;
			// }
		},
		created() {
			//vuex获取行政区划信息
			this.obj=this.$store.state.CTTYw.zy.target
			
			//默认将原行政区划信息复制两份到拆分后的行政区划
			let newXzqh1 = JSON.parse(JSON.stringify(this.obj));
			newXzqh1.xzqhxh = null;
			this.newItems.push(newXzqh1);
			let newXzqh2 = JSON.parse(JSON.stringify(newXzqh1));
			this.newItems.push(newXzqh2);
			console.log(this.newItems)
			this.s()
		},
		watch: {
			

		},
		methods: {
			
			getDicvalue(dickey){
				for (let item of this.$selectList.sshqx) {
					if (dickey == item.dickey) {
						return item.dicvalue
					}
				}
			},
			
			s(i){
				// console.log(i)
				// console.log(this.getDicvalue(this.newItems[i].sh1mc))
				// console.log(this.getDicvalue(this.newItems[i].sh2mc))
				// console.log(this.getDicvalue(this.newItems[i].qxmc))
				// this.ssq.s = this.getDicvalue(this.newItems[i].sh1mc)
				// this.ssq.sh = this.getDicvalue(this.newItems[i].sh2mc)
				// this.ssq.qx = this.getDicvalue(this.newItems[i].qxmc)
			},
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newXzqh1 = JSON.parse(JSON.stringify(this.obj));
					newXzqh1.xzqhxh = null;
					this.newItems.push(newXzqh1);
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
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					zy_split("xzqh",this.obj, this.newItems).then(resp => {
						if(resp && resp.xzqh && resp.xzqh.length>0){
							this.newItems = resp.xzqh
						}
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
