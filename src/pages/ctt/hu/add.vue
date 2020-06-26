<template>
	<v-container>
		<template>
		  <div>
		    <v-alert v-model="alert" dismissible close-icon="mdi-delete" color="cyan" border="left" elevation="2" colored-border dense icon="mdi-message-text">
		      保存后可 <strong>批量生成</strong> !
		    </v-alert>
		  </div>
		</template>
		<!-- <template>
		  <div class="text-center ma-2">
		    <v-snackbar top absolute centered color="info" v-model="snackbar">{{ text }}
				<template v-slot:action="{ attrs }">
		        <v-btn color="pink" text v-bind="attrs" @click="snackbar = false"> Close </v-btn>
		      </template>
		    </v-snackbar>
		  </div>
		</template> -->
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field outlined label="户序号" v-model="obj.hxh" readonly dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-autocomplete label="幢坐落" v-model="obj.zxh" :items="zh1" :readonly="is_success" item-text="zl" item-value="zxh"
							hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense @change="getQxf(obj.zxh)"></v-autocomplete>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field outlined label="期现房" v-model="qxf" readonly dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="户登记单元代码" v-model="obj.hdjdydm" readonly auto-grow outlined :rows="rows" dense></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="户编码" v-model="obj.fbm" readonly outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="户号" v-model="obj.hh" hint="必填" type="number" :readonly="is_success" maxlength="10" :counter="10"
							persistent-hint :rules="validateRules.intRules" :clearable="!is_success" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="起始层" v-model="obj.qsc" hint="必填" type="number" :readonly="is_success"
							maxlength="3" :counter="3" persistent-hint :rules="validateRules.floorRules" :clearable="!is_success" outlined dense></v-text-field>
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
						<v-col class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="40%" color="blue darken-1" dark v-show="!is_success" @click="save()">保存</v-btn>
						</v-col>
					</v-row>
				</v-container>
			</v-form>
			<template>
			  <v-row justify="center" v-show="is_success">
			    <v-dialog v-model="dialog" max-width="600px">
			      <template v-slot:activator="{ on, attrs }">
			        <v-btn color="primary" dark v-bind="attrs" v-on="on" class="fab2" >批量生成户</v-btn>
			      </template>
			      <v-card>
					  <v-form ref="form" v-model="valid">
			        <v-card-title>
			          <span class="headline">批量生成户</span>
			        </v-card-title>
			        <v-card-text>
			          <v-container>
			            <v-row>
			              <v-col cols="6">
			                <v-text-field label="起始层-开始" hint="必填" persistent-hint type="number"
							:rules="validateRules.floorRules" v-model="plobj.qsc_begin"></v-text-field>
			              </v-col>
			              <v-col cols="6">
			                <v-text-field label="起始层-结束" hint="必填" persistent-hint type="number"
							:rules="validateRules.floorRules" v-model="plobj.qsc_end"></v-text-field>
			              </v-col>
			              <v-col cols="6">
			                <v-text-field label="户号-开始" hint="必填" persistent-hint type="number"
							:rules="validateRules.int3Rules" v-model="plobj.hh_begin"></v-text-field>
			              </v-col>
			              <v-col cols="6">
			                <v-text-field label="户号-结束" hint="必填" persistent-hint type="number"
							:rules="validateRules.int3Rules" v-model="plobj.hh_end"></v-text-field>
			              </v-col>
			              <v-col cols="6">
			                <v-select :items="['0', '-']" label="房号连接符" hint="必填" persistent-hint 
							:rules="validateRules.NOEmpty" v-model="plobj.fhljf"></v-select>
			              </v-col>
			            </v-row>
			          </v-container>
			        </v-card-text>
			        <v-card-actions>
						<v-col class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="40%" color="blue darken-1" dark @click="quickCreate()">批量生成</v-btn>
						</v-col>
			        </v-card-actions>
					</v-form>
			      </v-card>
			    </v-dialog>
			  </v-row>
			</template>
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
		int3Rules,
		intRules,
		floorRules
	} from '../../../common/validate-rules';
	
	import {
		zy_add,
		zy_querybycjrzh,
		quickCreateHu,
	} from '../../../apis/ctt-hu.js'


	export default {

		data: () => ({
			alert: true,
			snackbar: true,
			text: '保存后可批量生成',
			rows: 1,
			is_success: false,
			//form表单校验结果
			valid: true,
			//form 输入项
			obj: {
				mjdw:"平方米",
			},
			zh1: [],
			qxf:'',
			dialog: false,
			plobj: {},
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
		}),
		created() {
			
				   
			zy_querybycjrzh("zh1").then(resp => {
				this.zh1 = resp;
			}).catch((err) => {
				this.$message.error(err);
			});
			
		},
		computed: {
			
		},

		methods: {
			quickCreate(){
				this.$refs.form.validate()
				if (this.valid) {
					if(this.plobj.qsc_begin>this.plobj.qsc_end){
						this.$message.error('起始层-开始不能大于起始层-结束,请确认!')
						return false
					}
					if(this.plobj.hh_begin>this.plobj.hh_end){
						this.$message.error('户号-开始不能大于户号-结束,请确认!')
						return false
					}
					const postData = {
						ywxh: "1331",
						ywbh: null,
						hxh: this.obj.hxh,
						qsc_begin: this.plobj.qsc_begin,
						qsc_end: this.plobj.qsc_end,
						hh_begin: this.plobj.hh_begin,
						hh_end: this.plobj.hh_end,
						fhljf: this.plobj.fhljf
					}
					console.log(postData)
					quickCreateHu(postData).then(resp => {
						this.dialog = false
						console.log(resp)
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error(this.$CT.ERR_NOT_NULL);
				}
				
			},
			getQxf(zxh){
				for(let i in this.zh1){
					if (zxh == this.zh1[i].zxh){
						this.qxf = this.zh1[i].qxf==1?'期房':'现房'
					}
				}
			},
			save() {
				//校验
				this.$refs.form.validate()
				if(this.obj.jzmj != parseFloat(this.obj.tnjzmj) + parseFloat(this.obj.ftjzmj)){
					this.$message.error('建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
					return false
				}
				if (this.valid) {
					const postData = {
						ywxh: "1331",
						ywbh: null,
						h: [this.obj]
					}
					zy_add("h", postData).then(resp => {
						this.obj.hxh = resp.h[0].hxh;
						this.obj.fbm = resp.h[0].fbm;
						this.obj.hdjdydm = resp.h[0].hdjdydm;
						this.obj.zl = resp.h[0].zl;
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

<style>
	.fab2 {
			bottom: calc(12px + 12px) !important;
		}
</style>
