<template>
	<v-container>
		<!-- 拆分前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-card v-if="obj" class="light-blue lighten-3 pa-3">
				<v-row>
					<v-col v-show="obj.zrzh" class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="层序号" v-model="obj.zrzh" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<!-- <bit-select label="幢坐落" v-model="obj.ch" :items="zh1" :readonly="is_success" item-text="zl" item-value="zxh"
						:rules="validateRules.NOEmpty"></bit-select> -->
						<bit-input label="幢坐落" v-model="zzl" auto-grow readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="自然起始层" v-model="obj.zrqsc" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="自然终止层" v-model="obj.zrzzc" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="名义层" v-model="obj.myc" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="层建筑面积" v-model="obj.cjzmj" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="层套内建筑面积" v-model="obj.ctnjzmj" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="层阳台面积" v-model="obj.cytmj" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="层共有建筑面积" v-model="obj.cgyjzmj" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="层分摊建筑面积" v-model="obj.cftjzmj" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="层半墙面积" v-model="obj.cbqmj" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="层高" v-model="obj.cg" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="水平投影面积" v-model="obj.sptymj" readonly></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6" lg="4">
						<bit-input label="说明" v-model="obj.sm" readonly></bit-input>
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
									<v-col v-show="item.zrzh" class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="层序号" v-model="item.zrzh" disabled></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<!-- <bit-select label="幢坐落" v-model="zzl" :items="zh1" readonly item-text="zl" item-value="zxh"
										:rules="validateRules.NOEmpty" ></bit-select> -->
										<bit-input label="幢坐落" v-model="zzl" auto-grow readonly></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="自然起始层" v-model="item.zrqsc" :rules="validateRules.floorRules" maxlength="20" :counter="20" 
										:readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="自然终止层" v-model="item.zrzzc" :rules="validateRules.floorRules" maxlength="20" :counter="20" 
										:readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="名义层" v-model="item.myc" :rules="validateRules.NOEmpty" maxlength="50" :counter="50" 
										:readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="层建筑面积" v-model="item.cjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
										:readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="层套内建筑面积" v-model="item.ctnjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
										:readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="层阳台面积" v-model="item.cytmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
										:readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="层共有建筑面积" v-model="item.cgyjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
										:readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="层分摊建筑面积" v-model="item.cftjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
										:readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="层半墙面积" v-model="item.cbqmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
										:readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="层高" v-model="item.cg" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
										:readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="水平投影面积" v-model="item.sptymj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
										:readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="说明" v-model="item.sm" :rules="validateRules.NOEmpty" maxlength="500" :counter="500" 
										auto-grow :readonly="is_success" :clearable="!is_success"></bit-input>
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
		floorRules,
		floatRules
	} from '../../../common/validate-rules';
	
	import {
		c1Split,
		getC1ByTj,
		zy_querybycjrzh
	} from '../../../apis/c1.js';
	
	export default {

		data: () => ({
			zzl:'',
			zh1: [],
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
				floorRules,
				floatRules
			},
			obj: null, //拆分前
			newItems: [], //拆分后集合
			valid: true, //form表单校验结果
			current_dscs:null,
			current_dxcs:null,
		}),
		computed: {
		},
		created() {
			// 通过接口获取
			let pData = {"query": {}}
			pData.query.zrzh = this.$route.query.zrzh
			pData.query.issfyx = "1"
			getC1ByTj(pData).then(resp => {
				//获取数据并校验数据
				console.log(pData)
				this.obj = resp[0];
				//默认将原幢信息复制两份到拆分后的幢
				let newC1 = JSON.parse(JSON.stringify(this.obj));
				newC1.zrzh = null;
				newC1.ywbh = null;
				this.newItems.push(newC1);
				let newC2 = JSON.parse(JSON.stringify(newC1));
				this.newItems.push(newC2);
			});
			zy_querybycjrzh("zh1").then(resp => {
				for(let i in resp){
					resp[i].zxh=resp[i].zxh+""
				}
				this.zh1 = resp;
				for(let i in this.zh1){
					if (this.obj.ch == this.zh1[i].zxh){
						this.zzl = this.zh1[i].zl;
						return null;
					}
				}
			}).catch((err) => {
				this.$message.error(err);
			});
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
					let newC1 = JSON.parse(JSON.stringify(this.obj));
					newC1.zrzh = null;
					newC1.ywbh = null;
					this.newItems.push(newC1);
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
					// for (let i=0;i<this.newItems.length;i++) {
					// 	if(this.newItems[i].jzmj != parseFloat(this.newItems[i].tnjzmj) + parseFloat(this.newItems[i].ftjzmj)){
					// 		this.$message.error('序号'+(i+1)+'的户建筑面积必须等于分摊建筑面积与套内建筑面积之和,请确认!')
					// 		return false
					// 	}
					// 	if(this.obj.hh == this.newItems[i].hh || this.obj.fh == this.newItems[i].fh){
					// 		this.$message.error('拆分后序号'+(i+1)+'的户户号或者室号/部位与拆分前的户相同,需变更!')
					// 		return false
					// 	}
					// }
					
					for (let i=0;i<this.newItems.length;i++){
						if(this.obj&&this.obj.ch){
						for(let i in this.zh1){
							let zh=this.zh1[i]
							if(this.obj.ch==zh.zxh){
								this.current_dscs=zh.dscs
								this.current_dxcs=zh.dxcs
								break
							}
							
						}
						let _zrqsc = parseInt(this.newItems[i].zrqsc)
						let _zrzzc = parseInt(this.newItems[i].zrzzc)
						if(_zrqsc>_zrzzc){
							this.$message.error('序号'+ (i+1) +'的层的自然起始层('+_zrqsc+')不能大于自然终止层('+_zrzzc+')，请确认!')
							return false
						}else if(_zrzzc>this.current_dscs){
							this.$message.error('序号'+ (i+1) +'的层的自然终止层('+_zrzzc+')不能大于当前幢的地上层数('+this.current_dscs+')，请确认!')
							return false
						}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > this.current_dxcs)){
							this.$message.error('序号'+ (i+1) +'的层的自然起始层('+_zrqsc+')不能在当前幢地下层数('+this.current_dxcs+')之下，请确认!')
							return false
						}
					}
					}
					c1Split(this.obj, this.newItems).then(resp => {
						if(resp && resp.c1 && resp.c1.length>0){
							this.newItems = resp.c1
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
