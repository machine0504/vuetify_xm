<template>
	<!-- 业务基本信息 -->
	<v-container>
		<template v-if="ywbh_yw">
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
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
		<template >
			<div class="bit-title"><bit-title title="层信息"></bit-title></div>
		<!-- 合并前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-expansion-panels>
				<v-expansion-panel v-for="(c1Item,i) in oldItems" :key="i" active-class="">
					<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
					<v-expansion-panel-content>
						<!-- <v-card class=""> -->
							<v-row>
								<!-- 层信息 -->
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层序号" v-model="c1Item.zrzh"  disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									 <bit-select label="幢坐落" v-model="c1Item.ch" item-text="zl"
									  item-value="zxh" :items="zh1Items" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="自然起始层" v-model="c1Item.zrqsc" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="自然终止层" v-model="c1Item.zrzzc"  disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="名义层" v-model="c1Item.myc" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层建筑面积" v-model="c1Item.cjzmj" 
									maxlength="15" :counter="15" disabled  ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层套内建筑面积" v-model="c1Item.ctnjzmj"
									maxlength="15" :counter="15" disabled ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层阳台面积" v-model="c1Item.cytmj"
									maxlength="15" :counter="15" disabled ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层共有建筑面积" v-model="c1Item.cgyjzmj"
									maxlength="15" :counter="15" disabled ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层分摊建筑面积" v-model="c1Item.cftjzmj"
									maxlength="15" :counter="15" disabled ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层半墙面积" v-model="c1Item.cbqmj"
									maxlength="5" :counter="5"  disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层高" v-model="c1Item.cg"
									maxlength="20" :counter="20"  disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="水平投影面积" v-model="c1Item.sptymj"
									maxlength="15" :counter="15"  disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="说明" v-model="c1Item.sm" 
									maxlength="500" :counter="500" auto-grow disabled></bit-input>
								</v-col>
							</v-row>
						<!-- </v-card> -->
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
		</v-container>
		<!-- 合并后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-card v-if="bussinfo" class=" pa-3">
					<v-row>
						<!-- 层信息 -->
						<v-col v-if="bussinfo.zrzh" class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="层序号" v-model="bussinfo.zrzh" disabled></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<!-- <bit-select label="幢坐落" v-model="bussinfo.ch" :items="zh1Items" :disabled="is_success" item-text="zl" item-value="zxh"
							:rules="validateRules.NOEmpty"></bit-select> -->
							<bit-select label="幢坐落" v-model="bussinfo.ch" :items="zh1Items" item-text="zl" item-value="zxh"
							:rules="validateRules.NOEmpty" disabled></bit-select>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="自然起始层" v-model="bussinfo.zrqsc" :rules="validateRules.floorRules"
							maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="自然终止层" v-model="bussinfo.zrzzc" :rules="validateRules.floorRules"
							maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="名义层" v-model="bussinfo.myc" :rules="validateRules.floorRules"
							maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="层建筑面积" v-model="bussinfo.cjzmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="层套内建筑面积" v-model="bussinfo.ctnjzmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="层阳台面积" v-model="bussinfo.cytmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="层共有建筑面积" v-model="bussinfo.cgyjzmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="层分摊建筑面积" v-model="bussinfo.cftjzmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="层半墙面积" v-model="bussinfo.cbqmj" :rules="validateRules.floatRules"
							maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="层高" v-model="bussinfo.cg" :rules="validateRules.float2Rules"
							maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="水平投影面积" v-model="bussinfo.sptymj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="说明" v-model="bussinfo.sm" :rules="validateRules.NOEmpty" auto-grow
							maxlength="500" :counter="500" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
					</v-row>
					<v-col class="py-0 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="blue darken-1" v-show="is_btn_hb" dark @click="mergeSave()">合并</v-btn>
						<!-- <v-btn width="40%" color="blue darken-1" v-show="is_show_btn" dark @click="save()">保存</v-btn> -->
					</v-col>
				</v-card>
			</v-container>
		</v-form>
		<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
			<!-- <v-btn v-if="showhbq" @click="resetFresh_0()"> -->
			<v-btn @click="resetFresh_0()">
				<span>合并前</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>

			<v-btn @click="resetFresh_1()">
				<span>合并后</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
		</v-bottom-navigation>
		</template>
	</v-container>
	
</template>

<script>
	import {
			NOEmpty,
			floatRules,
			float2Rules,
			floorRules
		} from '@/common/validate-rules';
	import { zy_add,zy_query_ywbh,zy_queryywdetail,zyMerge } from '@/apis/ctt-yw/zy.js'
	
	export default {
		data: () => ({
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			showhbq:true,
			is_success: true,
			is_show_btn: false,
			is_btn_hb: false,
			bussinfo: null, //合并后
			oldItems: [], //合并前
			valid: true, //form表单校验结果
			zh1Items:[],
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
			}
		}),
		computed: {
		},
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
				if(this.paramObj.type == 'zyhb'){
					//vuex获取待合并层信息
					this.oldItems = this.$store.state.CTTYw.zy.origins
					let lsList = this.oldItems
					//默认将第一个待合并户信息复制到合并后的户
					this.bussinfo = JSON.parse(JSON.stringify(lsList[0]))
					this.bussinfo.ywbh = null;
					this.bussinfo.zrzh = null;
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至合并详情界面type参数为空,请核实")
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
						this.bussinfo = resp.rows[0]
					}else{
						// this.$message.error("查询成功,但是返回幢数据为空")
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 8003){
						this.is_success = false
						this.is_show_btn=true
						this.is_btn_hb = false
					}
				}else if(this.paramObj.type == 'zyhb'){//新建first
					this.is_success = false
					this.is_btn_hb = true
					this.is_show_btn = false
				}else{
					this.is_success = true
					this.is_show_btn = false
					this.is_btn_hb = false
				}
				/* if(this.oldItems && this.oldItems<1){
					this.showhbq = false
					this.activeBtn = 1
				} */
			},
			checkIfhl(){
				let obj = this.bussinfo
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
					this.$message.error('合并层后的自然起始层('+_zrqsc+')不能大于自然终止层('+_zrzzc+')，请确认!')
					return false
				}else if(_zrzzc>current_dscs){
					this.$message.error('合并层后的自然终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
					return false
				}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
					this.$message.error('合并层后的自然起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
					return false
				}else{
					return true
				}
			},
			//保存
			/* save() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.checkIfhl()){
					   const postData = {
						   ywxh: this.ywxh,
						   ywbh: this.ywbh_yw,
						   c1: [this.bussinfo]
					   }
					   zy_add('c1',postData).then(resp => {
							console.log('保存返回值:',resp)
							if(resp){
								// this.ywbh_yw = resp.ywbh
								if(resp.c1 && resp.c1.length>0){
									this.bussinfo = resp.c1[0]
								}else{
									// this.$message.error("操作成功,但是返回幢数据为空")
								}
							}else{
								// this.$message.error("操作成功,但是返回数据为空")
							}
							this.$message.success("操作成功")
					   }).catch((err) => {
						   this.$message.error(err)
					   })
					}
				} else {
				    this.$message.error('输入校验不合格!')
				}
			}, */
			
			/**
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					this.checkIfhl()
					if(this.checkIfhl()){
						let pData = {
							ywxh: this.ywdl,
							ywbh:null,
							"c1s":[{
								"oldc1": this.oldItems,
								"c1": [this.bussinfo]
							}]
						}
						
						zyMerge('c1', pData).then(resp => {
							console.log(resp)
							this.ywbh_yw=resp.ywbh
							this.bussinfo = resp.c1[0]
							// this.is_success = true
							//this.is_show_btn = true
							this.is_btn_hb = false
							this.$message.success("合并成功");
						}).catch((err) => {
							this.$message.error(err);
						});
					}
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		},
	}
</script>
<style>
</style>
