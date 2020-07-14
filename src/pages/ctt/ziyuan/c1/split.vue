<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<template v-if="ywbh_yw">
			<div class="bit-title">
				<bit-title title="业务基本信息"></bit-title>
			</div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
										<bit-input disabled label="业务编号" :value="ywbh_yw"></bit-input>
									</v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<template>
			<div class="bit-title">
				<bit-title title="层信息"></bit-title>
			</div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2" v-show="activeBtn == 0">
						<!-- 拆分前 -->
						<v-container class="pa-0 mb-12 pb-4">
							<v-row class="pa-0 ma-0">
								<!-- 楼栋信息 -->
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层序号" v-model="bussinfo.zrzh"  disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									 <bit-select label="幢坐落" v-model="bussinfo.ch" item-text="zl"
									  item-value="zxh" :items="zh1Items" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="自然起始层" v-model="bussinfo.zrqsc" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="自然终止层" v-model="bussinfo.zrzzc"  disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="名义层" v-model="bussinfo.myc" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层建筑面积" v-model="bussinfo.cjzmj" 
									maxlength="15" :counter="15" disabled  ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层套内建筑面积" v-model="bussinfo.ctnjzmj"
									maxlength="15" :counter="15" disabled ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层阳台面积" v-model="bussinfo.cytmj"
									maxlength="15" :counter="15" disabled ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层共有建筑面积" v-model="bussinfo.cgyjzmj"
									maxlength="15" :counter="15" disabled ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层分摊建筑面积" v-model="bussinfo.cftjzmj"
									maxlength="15" :counter="15" disabled ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层半墙面积" v-model="bussinfo.cbqmj"
									maxlength="5" :counter="5"  disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层高" v-model="bussinfo.cg"
									maxlength="20" :counter="20"  disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="水平投影面积" v-model="bussinfo.sptymj"
									maxlength="15" :counter="15"  disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="说明" v-model="bussinfo.sm" 
									maxlength="500" :counter="500" auto-grow disabled></bit-input>
								</v-col>
							</v-row>
						</v-container>
					</v-card>
						<!-- 拆分后 -->
						<v-form ref="form" v-model="valid">
							<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
								<v-expansion-panels v-model="panel">
									<v-expansion-panel v-for="(c1Item,i) in newItems" :key="i" active-class="">
										<v-expansion-panel-header>序号{{i+1}}
										<v-btn right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
										</v-expansion-panel-header>
										<v-expansion-panel-content>
												<v-row class="pa-0 ma-0">
													<!-- 楼栋信息 -->
													<v-col v-if="c1Item.zrzh" class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="层序号" v-model="c1Item.zrzh" disabled></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="幢坐落" v-model="c1Item.ch" :items="zh1Items" item-text="zl" item-value="zxh"
														:rules="validateRules.NOEmpty" disabled></bit-select>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="自然起始层" v-model="c1Item.zrqsc" :rules="validateRules.floorRules"
														maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="自然终止层" v-model="c1Item.zrzzc" :rules="validateRules.floorRules"
														maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="名义层" v-model="c1Item.myc" :rules="validateRules.floorRules"
														maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="层建筑面积" v-model="c1Item.cjzmj" :rules="validateRules.floatRules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="层套内建筑面积" v-model="c1Item.ctnjzmj" :rules="validateRules.floatRules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="层阳台面积" v-model="c1Item.cytmj" :rules="validateRules.floatRules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="层共有建筑面积" v-model="c1Item.cgyjzmj" :rules="validateRules.floatRules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="层分摊建筑面积" v-model="c1Item.cftjzmj" :rules="validateRules.floatRules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="层半墙面积" v-model="c1Item.cbqmj" :rules="validateRules.floatRules"
														maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="层高" v-model="c1Item.cg" :rules="validateRules.float2Rules"
														maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="水平投影面积" v-model="c1Item.sptymj" :rules="validateRules.floatRules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="说明" v-model="c1Item.sm" :rules="validateRules.NOEmpty" auto-grow
														maxlength="500" :counter="500" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
												</v-row>
										</v-expansion-panel-content>
									</v-expansion-panel>
								</v-expansion-panels>
								<v-btn v-show="is_show_btn" class="nav_btn_fab_b_2" color="blue darken-3" fab fixed dark right bottom @click="addNew()">
									添加
								</v-btn>
								<v-btn v-show="is_show_btn" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="splitSave()">
									拆分
								</v-btn>
								<!-- <v-btn v-show="is_show_bc" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="save()">
									保存
								</v-btn> -->
							</v-container>
						</v-form>
						<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
							<!-- <v-btn v-if="showcfq"  @click="resetFresh_0()"> -->
							<v-btn @click="resetFresh_0()">
								<span>拆分前</span>
								<v-icon>mdi-text-box</v-icon>
							</v-btn>

							<v-btn @click="resetFresh_1()">
								<span>拆分后</span>
								<v-icon>mdi-text-box-multiple</v-icon>
							</v-btn>
						</v-bottom-navigation>
				</div>
			</div>
		</template>
	</div>
</template>

<script>
	import {
		NOEmpty,
		floatRules,
		float2Rules,
		floorRules
	} from '@/common/validate-rules'
	import {zy_queryywdetail,zySplit} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			panel:0,
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			// showcfq:true,
			is_success: true,
			is_show_btn: false,
			is_show_cf: false,
			is_show_bc: false,
			
			bussinfo: {}, //拆分前
			newItems: [], //拆分后
			valid: true, //form表单校验结果
			zh1Items: [],
			ywbh_yw:null,
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
			//校验规则
			validateRules: {
				NOEmpty,
				floatRules,
				float2Rules,
				floorRules
			},
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//初始化幢数据
			this.$http.post("/businesszy/zh1/querybycjr", {"query":{"issfyx":"1"}})
			.then(res => {
				if(res && res.rows && res.rows.length>0){
					let itemList = res.rows
					for (let i in itemList){
						itemList[i].zxh+=''
					}
					this.zh1Items = itemList
				}
			})
			
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type){
				if(this.paramObj.type == 'zycf'){
					//vuex获取待拆分层信息
					if(this.paramObj.item.zrzh){
						this.bussinfo = this.paramObj.item
						//默认将原幢信息复制两份到拆分后的幢
						let newc1 = JSON.parse(JSON.stringify(this.bussinfo));
						newc1.ywbh = null;
						newc1.zrzh = null;
						this.newItems.push(newc1);
						let newc2 = JSON.parse(JSON.stringify(this.bussinfo));
						newc2.ywbh = null;
						newc2.zrzh = null;
						this.newItems.push(newc2);
					}else{
						this.$message.error("列表界面至拆分详情界面数据为空,请核实")
					}
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至拆分详情界面type参数为空,请核实")
			}
		},
		watch: {

		},
		methods: {
			resetFresh_0() {
				this.activeBtn = 0
			},
			resetFresh_1() {
				this.activeBtn = 1
			},
			//查询数据
			getZdAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
				}
				zy_queryywdetail('c1',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.rows && resp.rows.length>0){
						this.newItems = resp.rows
					}else{
						// this.$message.error("查询成功,但是返回幢数据为空")
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 8013){
						this.is_success = false
						this.is_show_btn=true
						this.is_show_bc=true
						this.is_show_cf = false
					}
				}else if(this.paramObj.type == 'zycf'){//新建first
					this.is_success = false
					this.is_show_btn=true
					this.is_show_bc=false
					this.is_show_cf = true
				}else{
					this.is_success = true
					this.is_show_btn=false
					this.is_show_bc=false
					this.is_show_cf = false
				}
				console.log('打印下这个参数:',this.bussinfo)
				// if(!this.bussinfo || !this.bussinfo.zrzh){
				// 	this.showcfq = false
				// 	this.activeBtn = 1
				// }
			},
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					if(this.paramObj.type == 'zycf'){
						let newc1 = JSON.parse(JSON.stringify(this.bussinfo));
						newc1.ywbh = null;
						newc1.zrzh = null;
						this.newItems.push(newc1);
					}else{
						let newc2 = JSON.parse(JSON.stringify(this.newItems[0]));
						newc2.ywbh = null;
						newc2.zrzh = null;
						this.newItems.push(newc2);
					}
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
			},
			checkIfhl(){
				for (let i=0;i<this.newItems.length;i++) {
					let obj = this.newItems[i]
					let _zrqsc = parseInt(obj.zrqsc)
					let _zrzzc = parseInt(obj.zrzzc)
					let current_dscs = 0
					let current_dxcs = 0
					for(let i in this.zh1Items){
						let zh=this.zh1Items[i]
						if(obj.ch==zh.zxh){
							current_dscs=zh.dscs
							current_dxcs=zh.dxcs
							break
						}
						
					}
					if(_zrqsc>_zrzzc){
						this.$message.error('序号'+(i+1)+'的层自然起始层('+_zrqsc+')不能大于自然终止层('+_zrzzc+')，请确认!')
						return false
					}else if(_zrzzc>current_dscs){
						this.$message.error('序号'+(i+1)+'的层自然终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
						return false
					}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
						this.$message.error('序号'+(i+1)+'的层自然起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
						return false
					}else{
						return true
					}
				}
			},
			/**
			 * 拆分
			 */
			splitSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.checkIfhl()){
						let pData = {
							ywxh: this.ywdl,
							ywbh:null,
							"c1s":[{
								"oldc1": [this.bussinfo],
								"c1": [this.newItems]
							}]
						}
						
						zySplit('c1', pData).then(resp => {
							console.log(resp)
							this.ywbh_yw=resp.ywbh
							this.newItems = resp.c1
							this.is_show_bc=true
							this.is_show_cf = false
							this.$message.success("操作成功");
						}).catch((err) => {
							this.$message.error(err);
						});
					}
				} else {
					this.$message.error("输入校验不合格!");
				}
			},
			// save(){
			// 	this.$refs.form.validate()
			// 	if (this.valid) {
			// 		if(this.checkIfhl()){
			// 			const postData = {
			// 			   ywxh: this.ywxh,
			// 			   ywbh: this.ywbh_yw,
			// 			   c1: this.newItems
			// 			}
			// 			zy_add('c1',postData).then(resp => {
			// 				console.log('保存返回值:',resp)
			// 				if(resp){
			// 					// this.ywbh_yw = resp.ywbh
			// 					if(resp.c1 && resp.c1.length>0){
			// 						this.newItems = resp.c1
			// 					}else{
			// 						// this.$message.error("操作成功,但是返回幢数据为空")
			// 					}
			// 				}else{
			// 					// this.$message.error("操作成功,但是返回数据为空")
			// 				}
			// 				this.$message.success("操作成功")
			// 			}).catch((err) => {
			// 			    this.$message.error(err)
			// 			})
			// 		}
			// 	} else {
			// 		this.$message.error("输入校验不合格!");
			// 	}
			// }
		},
	}
</script>
<style>
</style>
