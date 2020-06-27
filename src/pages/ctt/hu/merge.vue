<template>
	<v-container>
		<!-- 合并前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-expansion-panels>
				<v-expansion-panel v-for="(huItem,i) in oldItems" :key="i" active-class="light-blue lighten-3">
					<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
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
									<v-text-field label="户号" v-model="huItem.hh" hint="必填" readonly maxlength="10" :counter="10"
									persistent-hint :rules="validateRules.intRules" outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="起始层" v-model="huItem.qsc" hint="必填" type="number" readonly maxlength="3" :counter="3"
									persistent-hint :rules="validateRules.floorRules" outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="终止层" v-model="huItem.zhzhc" type="number" maxlength="3" :counter="3"
									readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="名义层" v-model="huItem.mylc" maxlength="3" :counter="3"
									readonly outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="单元" v-model="huItem.dy" hint="必填" readonly maxlength="100" :counter="100"
									persistent-hint :rules="validateRules.NOEmpty" outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="室号/部位" v-model="huItem.fh" hint="必填" readonly maxlength="100" :counter="100"
									persistent-hint :rules="validateRules.NOEmpty" outlined dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-textarea label="坐落" v-model="huItem.zl" readonly auto-grow outlined :rows="rows" dense></v-textarea>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-select label="建筑结构" v-model="huItem.jzjg" item-text="dickey" item-value="dickey" :items="$selectList.jzjg" 
									hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense readonly></v-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-select label="规划用途" v-model="huItem.ghyt" item-text="dickey" item-value="dickey" :items="$selectList.ghyt"
									hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense readonly></v-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-select label="房屋类型" v-model="huItem.fwlx" item-text="dickey" item-value="dickey" :items="$selectList.fwlx"
									hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense readonly></v-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-select label="户型" v-model="huItem.hx" item-text="dickey" item-value="dickey" :items="$selectList.hx"
									hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense readonly></v-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-select label="户型结构" v-model="huItem.hxjg" item-text="dickey" item-value="dickey" :items="$selectList.hxjg"
									hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense readonly></v-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-select label="面积单位" v-model="huItem.mjdw" item-text="dickey" item-value="dickey" :items="$selectList.mjdw"
									hint="必填" persistent-hint :rules="validateRules.NOEmpty" outlined dense readonly></v-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="建筑面积" v-model="huItem.jzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
									:rules="validateRules.mjRules" outlined readonly dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="套内建筑面积" v-model="huItem.tnjzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
									:rules="validateRules.mjRules" outlined readonly dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="分摊建筑面积" v-model="huItem.ftjzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
									:rules="validateRules.mjRules" outlined readonly dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="地下部分建筑面积" v-model="huItem.dxbfjzmj" type="number" maxlength="15" :counter="15"
									 outlined readonly dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="其他建筑面积" v-model="huItem.qtjzmj" type="number" maxlength="15" :counter="15"
									 outlined readonly dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="分摊系数" v-model="huItem.ftxs" type="number" maxlength="15" :counter="15"
									 outlined readonly dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="共有土地面积" v-model="huItem.gytdmj" type="number" maxlength="15" :counter="15"
									 outlined readonly dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="分摊土地面积" v-model="huItem.fttdmj" type="number" maxlength="15" :counter="15"
									 outlined readonly dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="独用土地面积" v-model="huItem.dytdmj" type="number" maxlength="15" :counter="15"
									 outlined readonly dense></v-text-field>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<v-textarea label="说明" v-model="huItem.shm" maxlength="60" :counter="60" auto-grow
									 outlined readonly :rows="rows" dense></v-textarea> 
								</v-col>
							</v-row>
						</v-card>
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
		</v-container>
		<!-- 合并后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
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
							<v-text-field label="户号" v-model="obj.hh" hint="需变更" :readonly="is_success" :clearable="!is_success" maxlength="10" :counter="10"
							persistent-hint :rules="validateRules.intRules" :error="hherr" outlined dense @change="hhchange()"></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="起始层" v-model="obj.qsc" hint="必填" type="number" :readonly="is_success" :clearable="!is_success" maxlength="3" :counter="3"
							persistent-hint :rules="validateRules.floorRules"  outlined dense></v-text-field>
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
							<v-text-field label="单元" v-model="obj.dy" hint="必填" :readonly="is_success" :clearable="!is_success" maxlength="100" :counter="100"
							persistent-hint :rules="validateRules.NOEmpty"   outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="室号/部位" v-model="obj.fh" hint="需变更" :readonly="is_success" :clearable="!is_success" maxlength="100" :counter="100"
							persistent-hint :rules="validateRules.NOEmpty" :error="fherr" @change="fhchange()" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="坐落" v-model="obj.zl" readonly  auto-grow outlined :rows="rows" dense></v-textarea>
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
							:rules="validateRules.mjRules"   outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="套内建筑面积" v-model="obj.tnjzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
							:rules="validateRules.mjRules"   outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊建筑面积" v-model="obj.ftjzmj"   hint="必填" type="number" persistent-hint maxlength="15" :counter="15"
							:rules="validateRules.mjRules"   outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地下部分建筑面积" v-model="obj.dxbfjzmj" type="number" maxlength="15" :counter="15"
							 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="其他建筑面积" v-model="obj.qtjzmj" type="number" maxlength="15" :counter="15"
							 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊系数" v-model="obj.ftxs" type="number" maxlength="15" :counter="15"
							 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="共有土地面积" v-model="obj.gytdmj" type="number" maxlength="15" :counter="15"
							 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊土地面积" v-model="obj.fttdmj" type="number" maxlength="15" :counter="15"
							 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="独用土地面积" v-model="obj.dytdmj" type="number" maxlength="15" :counter="15"
							 outlined :readonly="is_success" :clearable="!is_success" dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="说明" v-model="obj.shm" maxlength="60" :counter="60" auto-grow
							 outlined :readonly="is_success" :clearable="!is_success" :rows="rows" dense></v-textarea> 
						</v-col>
					</v-row>
					<v-col class="py-0 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="blue darken-1" dark v-show="!is_success" @click="mergeSave()">保存</v-btn>
					</v-col>
				</v-card>
			</v-container>
		</v-form>
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>合并前</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>

			<v-btn>
				<span>合并后</span>
				<v-icon>mdi-text-box</v-icon>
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
		zy_merge,
	} from '../../../apis/ctt-hu.js';
	
	export default {

		data: () => ({
			hherr:true,
			fherr:true,
			jzhwzht:'',
			zzl:'',
			zh1: [],
			rows: 1,
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			isEditing_1: true, //拆分前区域
			isEditing_2: false, //拆分后区域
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
			obj: null, //合并后户
			oldItems: [], //合并前户集合
			valid: true, //form表单校验结果
		}),
		computed: {
		},
		created() {
			//vuex获取待合并户信息
			this.oldItems=this.$store.state.CTTYw.zy.origins;
			zy_querybycjr("zh1").then(resp => {
				this.zh1 = resp.rows;
				
				for(let i in this.zh1){
					if (this.oldItems[0].zxh == this.zh1[i].zxh){
						this.jzhwzht = this.zh1[i].qxfmc
						this.zzl = this.zh1[i].zl;
						return null;
					}
				}
			}).catch((err) => {
				this.$message.error(err);
			});
			
			//默认将第一个待合并户信息复制到合并后的户
			this.obj = JSON.parse(JSON.stringify(this.oldItems[0]));
			this.obj.ywbh = null;
			this.obj.hxh = null;
			this.obj.hdjdydm = null;
			this.obj.fbm = null;
			this.obj.zl = null;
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
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.obj.jzmj != parseFloat(this.obj.tnjzmj) + parseFloat(this.obj.ftjzmj)){
						this.$message.error('建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
						return false
					}
					
					
					for (let i=0;i<this.oldItems.length;i++) {
						if(this.obj.hh == this.oldItems[i].hh || this.obj.fh == this.oldItems[i].fh){
							this.$message.error('合并后户信息户号或室号/部位与待合并户序号' + (i+1) +'相同,需变更!')
							return false
						}
					}
					zy_merge("h", this.oldItems, this.obj).then(resp => {
						this.obj = resp.h[0]
						this.is_success = true;
						this.$message.success(this.$CT.OPER_SUCCESS);
					});
				} else {
					this.$message.error("必填信息不能为空或为变更需变更信息");
				}
			}
		},
	}
</script>
<style>
</style>
