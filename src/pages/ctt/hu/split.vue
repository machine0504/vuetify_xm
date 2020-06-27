<template>
	<v-container>
		<!-- 拆分前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-card v-if="obj" class="light-blue lighten-3 pa-3">
				<v-row>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field outlined label="户序号" v-model="obj.hxh" readonly dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="幢坐落" v-model="zzl" readonly  auto-grow outlined :rows="rows" dense></v-textarea>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field outlined label="建筑物状态" v-model="jzhwzht" readonly dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="户登记单元代码" v-model="obj.hdjdydm" readonly  auto-grow outlined :rows="rows" dense></v-textarea>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="户编码" v-model="obj.fbm" readonly outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="户号" v-model="obj.hh" hint="必填" :readonly="!isEditing_1" :clearable="isEditing_1" maxlength="10" :counter="10"
						persistent-hint :rules="validateRules.intRules"  outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="起始层" v-model="obj.qsc" hint="必填" type="number" :readonly="!isEditing_1" :clearable="isEditing_1" maxlength="3" :counter="3"
						persistent-hint :rules="validateRules.floorRules"  outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="终止层" v-model="obj.zhzhc" type="number" maxlength="3" :counter="3"
						:readonly="!isEditing_1" :clearable="isEditing_1"  outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="名义层" v-model="obj.mylc" maxlength="3" :counter="3"
						:readonly="!isEditing_1" :clearable="isEditing_1"  outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="单元" v-model="obj.dy" hint="必填" :readonly="!isEditing_1" :clearable="isEditing_1" maxlength="100" :counter="100"
						persistent-hint :rules="validateRules.NOEmpty"   outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="室号/部位" v-model="obj.fh" hint="必填" :readonly="!isEditing_1" :clearable="isEditing_1" maxlength="100" :counter="100"
						persistent-hint :rules="validateRules.NOEmpty"   outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="坐落" v-model="obj.zl" readonly  auto-grow outlined :rows="rows" dense></v-textarea>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="建筑结构" v-model="obj.jzjg" item-text="dickey" item-value="dickey" :items="$selectList.jzjg"
						hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="!isEditing_1" :clearable="isEditing_1"></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="规划用途" v-model="obj.ghyt" item-text="dickey" item-value="dickey" :items="$selectList.ghyt"
						hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="!isEditing_1" :clearable="isEditing_1"></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="房屋类型" v-model="obj.fwlx" item-text="dickey" item-value="dickey" :items="$selectList.fwlx"
						hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="!isEditing_1" :clearable="isEditing_1"></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="户型" v-model="obj.hx" item-text="dickey" item-value="dickey" :items="$selectList.hx"
						hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="!isEditing_1" :clearable="isEditing_1"></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="户型结构" v-model="obj.hxjg" item-text="dickey" item-value="dickey" :items="$selectList.hxjg"
						hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="!isEditing_1" :clearable="isEditing_1"></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="面积单位" v-model="obj.mjdw" item-text="dickey" item-value="dickey" :items="$selectList.mjdw"
						hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="!isEditing_1" :clearable="isEditing_1"></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="建筑面积" v-model="obj.jzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
						:rules="validateRules.mjRules"   outlined :readonly="!isEditing_1" :clearable="isEditing_1" dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="套内建筑面积" v-model="obj.tnjzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
						:rules="validateRules.mjRules"   outlined :readonly="!isEditing_1" :clearable="isEditing_1" dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="分摊建筑面积" v-model="obj.ftjzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
						:rules="validateRules.mjRules"   outlined :readonly="!isEditing_1" :clearable="isEditing_1" dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="地下部分建筑面积" v-model="obj.dxbfjzmj" type="number" maxlength="15" :counter="15"
						 outlined :readonly="!isEditing_1" :clearable="isEditing_1" dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="其他建筑面积" v-model="obj.qtjzmj" type="number" maxlength="15" :counter="15"
						 outlined :readonly="!isEditing_1" :clearable="isEditing_1" dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="分摊系数" v-model="obj.ftxs" type="number" maxlength="15" :counter="15"
						 outlined :readonly="!isEditing_1" :clearable="isEditing_1" dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="共有土地面积" v-model="obj.gytdmj" type="number" maxlength="15" :counter="15"
						 outlined :readonly="!isEditing_1" :clearable="isEditing_1" dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="分摊土地面积" v-model="obj.fttdmj" type="number" maxlength="15" :counter="15"
						 outlined :readonly="!isEditing_1" :clearable="isEditing_1" dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="独用土地面积" v-model="obj.dytdmj" type="number" maxlength="15" :counter="15"
						 outlined :readonly="!isEditing_1" :clearable="isEditing_1" dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="说明" v-model="obj.shm" maxlength="60" :counter="60" auto-grow
						 outlined :readonly="!isEditing_1" :clearable="isEditing_1" :rows="rows" dense></v-textarea> 
					</v-col>
				</v-row>
			</v-card>
		</v-container>
		<!-- 拆分后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-expansion-panels>
					<v-expansion-panel v-for="(huItem,i) in newItems" :key="i" active-class="light-blue lighten-3">
						<v-expansion-panel-header>序号{{i+1}}
							<v-btn v-show="i > 1 && !is_success" absolute="" right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
						</v-expansion-panel-header>
						<v-expansion-panel-content>
							<v-card class="light-blue lighten-3">
								<v-row>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field outlined label="户序号" v-model="huItem.hxh" readonly dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-textarea label="幢坐落" v-model="zzl" readonly  auto-grow outlined :rows="rows" dense></v-textarea>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field outlined label="建筑物状态" v-model="jzhwzht" readonly dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-textarea label="户登记单元代码" v-model="huItem.hdjdydm" readonly auto-grow outlined :rows="rows" dense></v-textarea>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="户编码" v-model="huItem.fbm" readonly outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="户号" v-model="huItem.hh" hint="需变更" :readonly="is_success" :clearable="!is_success" maxlength="10" :counter="10"
										persistent-hint :rules="validateRules.intRules" :error="hherr" @change="hhchange()" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="起始层" v-model="huItem.qsc" hint="必填" type="number" :readonly="is_success" :clearable="!is_success" maxlength="3" :counter="3"
										persistent-hint :rules="validateRules.floorRules" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="终止层" v-model="huItem.zhzhc" type="number" maxlength="3" :counter="3"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="名义层" v-model="huItem.mylc" maxlength="3" :counter="3"
										:readonly="is_success" :clearable="!is_success" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="单元" v-model="huItem.dy" hint="必填" :readonly="is_success" :clearable="!is_success" maxlength="100" :counter="100"
										persistent-hint :rules="validateRules.NOEmpty" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="室号/部位" v-model="huItem.fh" hint="需变更" :readonly="is_success" :clearable="!is_success" maxlength="100" :counter="100"
										persistent-hint :rules="validateRules.NOEmpty" :error="fherr" @change="fhchange()" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-textarea label="坐落" v-model="huItem.zl" readonly auto-grow outlined :rows="rows" dense></v-textarea>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="建筑结构" v-model="huItem.jzjg" item-text="dickey" item-value="dickey" :items="$selectList.jzjg"
										hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="规划用途" v-model="huItem.ghyt" item-text="dickey" item-value="dickey" :items="$selectList.ghyt"
										hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="房屋类型" v-model="huItem.fwlx" item-text="dickey" item-value="dickey" :items="$selectList.fwlx"
										hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="户型" v-model="huItem.hx" item-text="dickey" item-value="dickey" :items="$selectList.hx"
										hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="户型结构" v-model="huItem.hxjg" item-text="dickey" item-value="dickey" :items="$selectList.hxjg"
										hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="面积单位" v-model="huItem.mjdw" item-text="dickey" item-value="dickey" :items="$selectList.mjdw"
										hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense :readonly="is_success"></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="建筑面积" v-model="huItem.jzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
										:rules="validateRules.mjRules" outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="套内建筑面积" v-model="huItem.tnjzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
										:rules="validateRules.mjRules" outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="分摊建筑面积" v-model="huItem.ftjzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
										:rules="validateRules.mjRules" outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="地下部分建筑面积" v-model="huItem.dxbfjzmj" type="number" maxlength="15" :counter="15"
										 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="其他建筑面积" v-model="huItem.qtjzmj" type="number" maxlength="15" :counter="15"
										 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="分摊系数" v-model="huItem.ftxs" type="number" maxlength="15" :counter="15"
										 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="共有土地面积" v-model="huItem.gytdmj" type="number" maxlength="15" :counter="15"
										 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="分摊土地面积" v-model="huItem.fttdmj" type="number" maxlength="15" :counter="15"
										 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="独用土地面积" v-model="huItem.dytdmj" type="number" maxlength="15" :counter="15"
										 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-textarea label="说明" v-model="huItem.shm" maxlength="60" :counter="60" auto-grow
										 outlined :readonly="is_success" :clearable="!is_success" :rows="rows" dense></v-textarea> 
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
		zy_add,
		zy_query,
		zy_change,
		zy_cancel,
		zy_querybycjr,
		zy_split,
	} from '../../../apis/ctt-hu.js';
	
	export default {

		data: () => ({
			hherr:true,
			fherr:true,
			zzl:'',
			jzhwzht:'',
			zh1: [],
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
			obj: null, //拆分前户
			newItems: [], //拆分后单位集合
			valid: true, //form表单校验结果
		}),
		computed: {
		},
		created() {
			zy_querybycjr("zh1").then(resp => {
				this.zh1 = resp.rows;
				for(let i in this.zh1){
					if (this.obj.zxh == this.zh1[i].zxh){
						this.jzhwzht = this.zh1[i].qxfmc;
						this.zzl = this.zh1[i].zl;
						return null;
					}
				}
			}).catch((err) => {
				this.$message.error(err);
			});
			
			//vuex获取户信息
			this.obj=this.$store.state.CTTYw.zy.target
			
			//默认将原户信息复制两份到拆分后的户
			let newHu1 = JSON.parse(JSON.stringify(this.obj));
			newHu1.ywbh = null;
			newHu1.hxh = null;
			newHu1.hdjdydm = null;
			newHu1.fbm = null;
			newHu1.zl = null;
			this.newItems.push(newHu1);
			let newHu2 = JSON.parse(JSON.stringify(newHu1));
			this.newItems.push(newHu2);
		},
		watch: {

		},
		methods: {
			hhchange(){
				this.hherr = false;
			},
			fhchange(){
				this.fherr = false;
			},
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newHu1 = JSON.parse(JSON.stringify(this.obj));
					newHu1.ywbh = null;
					newHu1.hxh = null;
					newHu1.hdjdydm = null;
					newHu1.fbm = null;
					newHu1.zl = null;
					this.newItems.push(newHu1);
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
					for (let i=0;i<this.newItems.length;i++) {
						if(this.newItems[i].jzmj != parseFloat(this.newItems[i].tnjzmj) + parseFloat(this.newItems[i].ftjzmj)){
							this.$message.error('序号'+(i+1)+'的户建筑面积必须等于分摊建筑面积与套内建筑面积之和,请确认!')
							return false
						}
						if(this.obj.hh == this.newItems[i].hh || this.obj.fh == this.newItems[i].fh){
							this.$message.error('拆分后序号'+(i+1)+'的户户号或者室号/部位与拆分前的户相同,需变更!')
							return false
						}
					}
					zy_split("h",this.obj, this.newItems).then(resp => {
						if(resp && resp.h && resp.h.length>0){
							this.newItems = resp.h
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
