<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field outlined label="户序号" v-model="obj.hxh" readonly dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-autocomplete label="幢坐落" v-model="obj.zxh" :items="zh1" :readonly="is_success"  item-text="zl" item-value="zxh"
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense @change="getQxf(obj.zxh)"></v-autocomplete>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field outlined label="期现房" v-model="jzhwzht" readonly dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="户登记单元代码" v-model="obj.hdjdydm" readonly auto-grow outlined :rows="rows" dense></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="户编码" v-model="obj.fbm" readonly outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="户号" v-model="obj.hh" hint="必填" :readonly="is_success" maxlength="10" :counter="10"
							persistent-hint :rules="validateRules.intRules" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="起始层" v-model="obj.qsc" hint="必填" type="number" :readonly="is_success" maxlength="3" :counter="3"
							persistent-hint :rules="validateRules.floorRules" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="终止层" v-model="obj.zhzhc" type="number" maxlength="3" :counter="3"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="名义层" v-model="obj.mylc" maxlength="3" :counter="3"
							:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="单元" v-model="obj.dy" hint="必填" :readonly="is_success" maxlength="100" :counter="100"
							persistent-hint :rules="validateRules.NOEmpty"  :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="室号/部位" v-model="obj.fh" hint="必填" :readonly="is_success" maxlength="100" :counter="100"
							persistent-hint :rules="validateRules.NOEmpty"  :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="坐落" v-model="obj.zl" readonly auto-grow outlined :rows="rows" dense></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="建筑结构" v-model="obj.jzjg" item-text="dickey" item-value="dickey" :items="$selectList.jzjg"
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="规划用途" v-model="obj.ghyt" item-text="dickey" item-value="dickey" :items="$selectList.ghyt"
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="房屋类型" v-model="obj.fwlx" item-text="dickey" item-value="dickey" :items="$selectList.fwlx"
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="户型" v-model="obj.hx" item-text="dickey" item-value="dickey" :items="$selectList.hx"
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="户型结构" v-model="obj.hxjg" item-text="dickey" item-value="dickey" :items="$selectList.hxjg"
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="面积单位" v-model="obj.mjdw" item-text="dickey" item-value="dickey" :items="$selectList.mjdw"
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="建筑面积" v-model="obj.jzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
							:rules="validateRules.mjRules"  :clearable="!is_success" outlined :readonly="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="套内建筑面积" v-model="obj.tnjzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
							:rules="validateRules.mjRules"  :clearable="!is_success" outlined :readonly="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊建筑面积" v-model="obj.ftjzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
							:rules="validateRules.mjRules"  :clearable="!is_success" outlined :readonly="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地下部分建筑面积" v-model="obj.dxbfjzmj" type="number" maxlength="15" :counter="15"
							:clearable="!is_success" outlined :readonly="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="其他建筑面积" v-model="obj.qtjzmj" type="number" maxlength="15" :counter="15"
							:clearable="!is_success" outlined :readonly="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊系数" v-model="obj.ftxs" type="number" maxlength="15" :counter="15"
							:clearable="!is_success" outlined :readonly="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="共有土地面积" v-model="obj.gytdmj" type="number" maxlength="15" :counter="15"
							:clearable="!is_success" outlined :readonly="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊土地面积" v-model="obj.fttdmj" type="number" maxlength="15" :counter="15"
							:clearable="!is_success" outlined :readonly="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="独用土地面积" v-model="obj.dytdmj" type="number" maxlength="15" :counter="15"
							:clearable="!is_success" outlined :readonly="is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="说明" v-model="obj.shm" maxlength="60" :counter="60" auto-grow
							:clearable="!is_success" outlined :readonly="is_success" :rows="rows" dense></v-textarea> 
						</v-col>
						<!-- 按钮区 -->
						<v-col v-if="isEditing" class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="30%" color="red darken-1" :disabled="is_success" dark @click="cancel()">注销</v-btn>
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
		mjRules,
		intRules,
		floorRules
	} from '../../../common/validate-rules';
	
	import {
		zy_add,
		zy_query,
		zy_change,
		zy_cancel,
		zy_querybycjr,
	} from '../../../apis/ctt-hu.js'


	export default {

		data: () => ({
			rows: 1,
			//是否正在编辑
			isEditing: true,
			is_success: false,
			//form表单校验结果
			valid: true,
			//form 输入项
			obj: {},
			zh1: [],
			jzhwzht:'',
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				nameRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				mjRules,
				intRules,
				floorRules
			},
		}),
		created() {
			
			this.obj=this.$store.state.CTTYw.zy.target
			zy_querybycjr("zh1").then(resp => {
				this.zh1 = resp.rows;
				console.log(resp)
				for(let i in this.zh1){
					if (this.obj.zxh == this.zh1[i].zxh){
						this.jzhwzht = this.zh1[i].qxfmc
						return null;
					}
				}
			}).catch((err) => {
				this.$message.error(err);
			});
		},
		computed: {

		},

		methods: {
			getQxf(zxh){
				for(let i in this.zh1){
					if (zxh == this.zh1[i].zxh){
						this.jzhwzht = this.zh1[i].qxfmc
						return null;
					}
				}
			},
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
					zy_change("h", postData).then(resp => {
						this.obj.hxh = resp.h[0].hxh;
						this.obj.zxh = resp.h[0].zxh;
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
							zy_cancel("h", postData).then(resp => {
								this.is_success = true;
								this.$message.success(this.$CT.OPER_SUCCESS);
								this.$router.push('/ctt/hu/list');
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
