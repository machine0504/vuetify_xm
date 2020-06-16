<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field outlined label="业务编号" v-model="obj.ywbh"
							disabled dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field outlined label="户序号" v-model="obj.hxh"
							disabled dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="户登记单元代码" v-model="obj.hdjdydm" hint="必填" :disabled="!isEditing"
							 persistent-hint :rules="validateRules.NOEmpty" clearable outlined
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="房编码" v-model="obj.fbm" hint="必填" :disabled="!isEditing"
							 persistent-hint :rules="validateRules.NOEmpty" clearable outlined
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="起始层" v-model="obj.qsc" hint="必填" type="number" :disabled="!isEditing"
							 persistent-hint :rules="validateRules.NOEmpty" clearable outlined
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="终止层" v-model="obj.zhzhc" hint="必填" type="number" :disabled="!isEditing"
							 persistent-hint :rules="validateRules.NOEmpty"  clearable outlined
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="名义层" v-model="obj.mylc" hint="必填" type="number" :disabled="!isEditing"
							 persistent-hint :rules="validateRules.NOEmpty"  clearable outlined
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="单元" v-model="obj.dy"   hint="必填" type="" :disabled="!isEditing"
							 persistent-hint :rules="validateRules.NOEmpty"  clearable outlined
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="室号/部位" v-model="obj.fh"   hint="必填" type="" :disabled="!isEditing"
							 persistent-hint :rules="validateRules.NOEmpty"  clearable outlined
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="坐落" v-model="obj.zl"   hint="必填" type="" :disabled="!isEditing"
							 persistent-hint :rules="validateRules.NOEmpty"  clearable outlined
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="建筑结构" v-model="obj.jzjg" item-text="name" item-value="id" :items="selectList.jzjg" clearable
							 hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="!isEditing"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="规划用途" v-model="obj.ghyt" item-text="name" item-value="id" :items="selectList.ghyt" clearable
							 hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="!isEditing"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="房屋类型" v-model="obj.fwlx" item-text="name" item-value="id" :items="selectList.fwlx" clearable
							 hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="!isEditing"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="户型" v-model="obj.hx" item-text="name" item-value="id" :items="selectList.hx" clearable
							 hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="!isEditing"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							 <v-select label="户型结构" v-model="obj.hxjg" item-text="name" item-value="id" :items="selectList.hxjg" clearable
							  hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="!isEditing"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="面积单位" v-model="obj.mjdw" item-text="name" item-value="id" :items="selectList.mjdw" clearable
							 hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :disabled="!isEditing"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="建筑面积" v-model="obj.jzmj"   hint="必填" type="number"
							 persistent-hint :rules="validateRules.mjRules"  clearable outlined :disabled="!isEditing"
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="套内建筑面积" v-model="obj.tnjzmj"   hint="必填" type="number"
							 persistent-hint :rules="validateRules.mjRules"  clearable outlined :disabled="!isEditing"
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊建筑面积" v-model="obj.ftjzmj"   hint="必填" type="number"
							 persistent-hint :rules="validateRules.mjRules"  clearable outlined :disabled="!isEditing"
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地下部分建筑面积" v-model="obj.dxbfjzmj"   hint="必填" type="number"
							 persistent-hint :rules="validateRules.mjRules"  clearable outlined :disabled="!isEditing"
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="其他建筑面积" v-model="obj.qtjzmj"   hint="必填" type="number"
							 persistent-hint :rules="validateRules.mjRules"  clearable outlined :disabled="!isEditing"
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊系数" v-model="obj.ftxs"   hint="必填" type="number"
							 persistent-hint :rules="validateRules.mjRules"  clearable outlined :disabled="!isEditing"
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="共有土地面积" v-model="obj.gytdmj"   hint="必填" type="number"
							 persistent-hint :rules="validateRules.mjRules"  clearable outlined :disabled="!isEditing"
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊土地面积" v-model="obj.fttdmj"   hint="必填" type="number"
							 persistent-hint :rules="validateRules.mjRules"  clearable outlined :disabled="!isEditing"
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="独用土地面积" v-model="obj.dytdmj"   hint="必填" type="number"
							 persistent-hint :rules="validateRules.mjRules"  clearable outlined :disabled="!isEditing"
							 dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="说明" v-model="obj.shm"   hint="" type=""
							 persistent-hint maxlength="60" :counter="60"  clearable outlined :disabled="!isEditing"
							 dense></v-textarea>
						</v-col>
						<v-col v-if="isEditing" class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="40%" color="blue darken-1" :disabled="is_success" dark @click="change()">变更</v-btn>
						</v-col>
					</v-row>
				</v-container>
			</v-form>
		</v-card>
		<v-btn v-if="!isEditing" class="fab2 " color="red darken-3" fab fixed dark right bottom @click="cancel()">
			注销
		</v-btn>
		<v-btn v-if="isEditing" color="blue darken-3" fab fixed dark right bottom @click="isEditing = !isEditing">
			关闭
		</v-btn>
		<v-btn v-if="!isEditing" color="blue darken-3" fab fixed dark right bottom @click="isEditing = !isEditing">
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
		mjRules
	} from '../../../../common/validate-rules';
	
	import {
		hu_add,
		hu_query,
		hu_change,
		hu_cancel,
		hu_selectList
	} from '../../../../apis/ctt-hu.js'


	export default {

		data: () => ({
			//是否正在编辑
			isEditing: false,
			is_success: false,
			//form表单校验结果
			valid: true,
			//下拉框数据字典
			selectList: hu_selectList,
			//form 输入项
			obj: {},
			
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				nameRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				mjRules
			},
		}),
		created() {
			const postData = this.$route.params;
			console.log(postData);
			hu_query({
				  "query": {
				      "ywbh":postData.ywbh
				      }
			  }).then(resp => {
				this.obj = resp[0];
			}).catch((err) => {
				this.$message.error(err);
			});
		},
		computed: {

		},

		methods: {
			/**
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.validate()
				if(this.obj.jzmj != parseFloat(this.obj.tnjzmj) + parseFloat(this.obj.ftjzmj)){
					this.$message.error('建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
					return false
				}
				if (this.valid) {
					const postData = {
						ywxh: "1332",
						ywbh: null,
						h: [this.obj]
					}
					hu_change(postData).then(resp => {
						this.obj.ywbh = resp.h[0].ywbh;
						this.obj.zxh = resp.h[0].zxh;
						this.is_success = true;
						this.$message.success("操作成功");
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error("必填信息不能为空");
				}
			},
			/**
			 * 注销
			 */
			cancel() {
				this.$confirm("确认注销?", [{
						text: "取消",
						onPress: () => {
							console.log("取消");
						}
					},
					{
						text: "确认",
						onPress: () => {
							const postData = {
								ywxh: "1333",
								ywbh: null,
								h: [this.obj]
							}
							hu_cancel(postData).then(resp => {
								this.is_success = true;
								this.$message.success("注销成功");
								this.$router.push('/ctt/hulist');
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
