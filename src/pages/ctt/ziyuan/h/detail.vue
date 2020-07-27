<template>
	<div class="page-detail pa-3">
		<template>
		  <div>
		    <v-alert v-model="alert" dismissible close-icon="mdi-delete" color="cyan" border="left" elevation="2" colored-border dense icon="mdi-message-text">
		      保存后可 <strong>批量生成</strong> !
		    </v-alert>
		  </div>
		</template>
		<!-- 业务基本信息 -->
		<template v-if="ywbh_yw">
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="6">
										<bit-input disabled label="业务编号" :value="ywbh_yw"></bit-input>
									</v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 户信息 -->
		<template>
			<div class="bit-title"><bit-title title="户信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
						<v-form ref="form" v-model="valid">
							<v-expansion-panels :disabled="ifExpan" v-model="panel">
							<v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="">
							<v-expansion-panel-header v-if="bussinfoItems.length > 1">
								<v-row dense>
									<v-col cols="12">{{'序号' + (i+1)}}</v-col>
									<span>{{bussinfo.zl}}</span>
								</v-row>
							</v-expansion-panel-header>
								<v-expansion-panel-content>
									<bit-res-h :h="bussinfo" class_in="pa-0 px-2" :ifEdit="!is_success" :isFristSave="isFristSave" :zxhItems="zh1"></bit-res-h>
								</v-expansion-panel-content>
								</v-expansion-panel>
								</v-expansion-panels>
								<v-card v-if="showBtn" class="pt-2">
								<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-container>
								<v-row class="pa-0 ma-0">
									<v-col class="py-0 d-flex justify-space-around" cols="12">
										<v-btn width="40%" color="blue darken-1" v-if="is_show_btn" dark @click="save()">保存</v-btn>
										<v-btn width="40%" color="blue darken-1" v-if="is_btn_zx" dark @click="cancel()">注销</v-btn>
									</v-col>
								</v-row>
								</v-container>
								</v-card-text>
								</v-card>
						</v-form>
						<template>
						  <v-row justify="center" v-if="ywbh_yw && is_quickCreate">
						    <v-dialog v-model="dialog" max-width="600px">
						      <template v-slot:activator="{ on, attrs }">
						        <v-btn color="blue darken-3" dark v-bind="attrs" v-on="on" class="nav_btn_fab_b_1" fab fixed right bottom>批量</v-btn>
						      </template>
						      <v-card>
								  <v-form ref="form_piliang" v-model="valid_piliang">
						        <v-card-title>
						          <span class="headline">批量生成户</span>
						        </v-card-title>
						        <v-card-text>
						          <v-container>
						            <v-row>
						              <v-col cols="6">
						                <v-text-field label="起始层-开始" hint="必填" persistent-hint type="number"
										:rules="validateRules.floorRules" v-model="plobj.qsc_begin" clearable></v-text-field>
						              </v-col>
						              <v-col cols="6">
						                <v-text-field label="起始层-结束" hint="必填" persistent-hint type="number"
										:rules="validateRules.floorRules" v-model="plobj.qsc_end" clearable></v-text-field>
						              </v-col>
						              <v-col cols="6">
						                <v-text-field label="户号-开始" hint="必填" persistent-hint type="number"
										:rules="validateRules.int3Rules" v-model="plobj.hh_begin" clearable></v-text-field>
						              </v-col>
						              <v-col cols="6">
						                <v-text-field label="户号-结束" hint="必填" persistent-hint type="number"
										:rules="validateRules.int3Rules" v-model="plobj.hh_end" clearable></v-text-field>
						              </v-col>
						              <v-col cols="6">
						                <v-select :items="['0', '-']" label="房号连接符" hint="必填" persistent-hint 
										:rules="validateRules.NOEmpty" v-model="plobj.fhljf" clearable></v-select>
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
				</div>
			</div>
		</template>
	</div>
</template>

<script>
	import {
		NOEmpty,
		int3Rules,
		mjRules,
		intRules,
		floorRules
	} from '@/common/validate-rules';
	
	import {
		zy_add,
		zy_query,
		zyCancel,
		quickCreateHu,
		zy_queryywdetail,
		zy_querybycjrdwmc_all
	} from '@/apis/ctt-yw/zy.js'


	export default {

		data: () => ({
			//首次保存
			isFristSave:false,
			plobj: {},
			dialog: false,
			alert:false,
			ifExpan:true,
			is_quickCreate:false,
			panel: 0,
			is_success: true,//默认不可编辑,不保存
			showBtn: false,
			is_show_btn: false,
			is_btn_zx: false,
			//form表单校验结果
			valid: true,
			valid_piliang: true,
			//form 输入项
			zxh:'',
			// bussinfo: {},
			bussinfoItems:[],
			zh1: [],
			jzhwzht:'',
			//校验规则
			validateRules: {
				NOEmpty,
				int3Rules,
				mjRules,
				intRules,
				floorRules
			},
			ywbh_yw:null,//业务编号,即保存五大功能,不是资源上的业务编号
			ywxh: null,//相当于原来的业务大类
			paramObj: null,
			yw_obj:{},
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			//初始化幢数据
			zy_querybycjrdwmc_all('zh1').then(res => {
				if(res && res.rows && res.rows.length>0){
					this.zh1 = res.rows
				}
			})
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.hxh || this.paramObj.ywbh){
				this.getHAndYw()
			}else{
				this.checkIfEdit()
			}
			
		},
		computed: {

		},

		methods: {
			quickCreate(){
				this.$refs.form_piliang.validate()
				if (this.valid_piliang) {
					let _zrqsc = parseInt(this.plobj.qsc_begin)
					let _zrzzc = parseInt(this.plobj.qsc_end)
					let current_dscs = 0
					let current_dxcs = 0
					for(let i in this.zh1){
						let zh=this.zh1[i]
						if(this.bussinfoItems[0].zxh==zh.zxh){
							current_dscs=zh.dscs
							current_dxcs=zh.dxcs
							break
						}
					}
					if(_zrqsc > _zrzzc){
						this.$message.error('起始层-开始不能大于起始层-结束,请确认!')
						return false
					}
					if(parseInt(this.plobj.hh_begin) > parseInt(this.plobj.hh_end)){
						this.$message.error('户号-开始不能大于户号-结束,请确认!')
						return false
					}
					if(_zrzzc > current_dscs){
						this.$message.error('批量生成的户终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
						return false
					}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
						this.$message.error('批量生成的户起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
						return false
					}
					const postData = {
						ywxh: this.ywxh,
						ywbh: this.ywbh_yw,
						hxh: this.bussinfoItems[0].hxh,
						qsc_begin: this.plobj.qsc_begin,
						qsc_end: this.plobj.qsc_end,
						hh_begin: this.plobj.hh_begin,
						hh_end: this.plobj.hh_end,
						fhljf: this.plobj.fhljf
					}
					quickCreateHu(postData).then(resp => {
						
						let lsList = resp
						for (let i=0;i < lsList.length;i++){
							let obj = lsList[i]
							this.bussinfoItems.push(obj)
						}
						
						this.dialog = false
						this.alert = false
						if(this.bussinfoItems.length>1){
							this.ifExpan = false
						}
						
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error(this.$CT.ERR_NOT_NULL);
				}
				
			},
			//查询数据
			getHAndYw(){
				let postData = {}
				if(this.paramObj.hxh){
					zy_query("h", {hxh: this.paramObj.hxh}).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							this.bussinfoItems = resp.rows
							if(this.bussinfoItems.length>1){
								this.ifExpan = false
							}
						}
						this.checkIfEdit()
					})
				}else if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
					zy_queryywdetail('h',postData).then(resp => {
						console.log('页面初始化数据',resp)
						//获取数据并校验数据
						this.yw_obj = resp
						if(this.paramObj.ywbh){
							this.ywbh_yw = this.paramObj.ywbh
						}
						if(resp && resp.h && resp.h.length>0){
							this.bussinfoItems = resp.h
							if(this.bussinfoItems.length>1){
								this.ifExpan = false
							}
						}
						this.checkIfEdit()
					})
				}
			},
			//校验是否编辑
			checkIfEdit(){
				console.log("校验是否编辑")
				if(this.paramObj.type && this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 8023 || this.ywxh == 8043 || this.ywxh == 8053 || this.ywxh == 8063){
						this.is_success = false
						this.is_show_btn=true
						this.alert = false
					}
					if(this.ywxh == 8023){
						this.is_quickCreate = true
					}
				}else if(this.ywxh == 8033 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
					this.is_btn_zx=true
					this.is_quickCreate = false
				}else if(this.ywxh == 8043 && this.paramObj.type && this.paramObj.type == 'zybg'){//变更first
					this.is_success = false
					this.is_show_btn = true
					this.is_quickCreate = false
				}else if(this.ywxh == 8023 && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
					let obj = {}
					this.bussinfoItems.push(obj)
					this.is_success = false
					this.is_show_btn = true
					this.alert = true
					this.is_quickCreate = true
					this.isFristSave = true
				}else{
					this.is_success = true
					this.is_show_btn = false
					this.is_btn_zx = false
				}
				if(this.is_show_btn || this.is_btn_zx){
					this.showBtn=true
				}
			},
			//保存
			save() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					
					for (let i=0;i<this.bussinfoItems.length;i++) {
						let obj = this.bussinfoItems[i]
						if(parseFloat(obj.jzmj*1000)/1000 != Math.floor((parseFloat(obj.tnjzmj) + parseFloat(obj.ftjzmj))*1000)/1000){
							this.$message.error('序号'+(i+1)+'的户建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
							return false
						}
						let _zrqsc = parseInt(obj.qsc)
						let _zrzzc = parseInt(obj.zhzhc)
						let current_dscs = 0
						let current_dxcs = 0
						for(let i in this.zh1){
							let zh=this.zh1[i]
							if(obj.zxh==zh.zxh){
								current_dscs=zh.dscs
								current_dxcs=zh.dxcs
								break
							}
						}
						if(_zrqsc>_zrzzc){
							this.$message.error('序号'+(i+1)+'的户起始层('+_zrqsc+')不能大于终止层('+_zrzzc+')，请确认!')
							return false
						}else if(_zrzzc>current_dscs){
							this.$message.error('序号'+(i+1)+'的户终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
							return false
						}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
							this.$message.error('序号'+(i+1)+'的户起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
							return false
						}
					}
				   const postData = {
					   ywxh: this.ywxh,
					   ywbh: this.ywbh_yw,
					   h: this.bussinfoItems
				   }
				   zy_add('h',postData).then(resp => {
					    console.log('保存返回值:',resp)
						if(resp){
							this.ywbh_yw = resp.ywbh
							if(resp.h && resp.h.length>0){
								this.bussinfoItems = resp.h
								if(this.bussinfoItems.length>1){
									this.ifExpan = false
								}
								this.isFristSave = false
								this.$message.success(this.$CT.OPER_SUCCESS);
							}
						}
				   }).catch((err) => {
					   this.$message.error(err)
				   })
				} else {
				    this.$message.error('输入校验不合格!')
				}
			},
			//注销
			cancel(){
				const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.ywbh_yw,
				   h: this.bussinfoItems
				}
				zyCancel('h',postData).then(resp => {
					this.ywbh_yw = resp.ywbh
					this.$message.success("操作成功")
				}).catch((err) => {
					this.$message.error(err)
				})
				this.is_btn_zx = false
			},
		}
	}
</script>
<style>
	.fab2 {
		bottom: calc(72px + 16px) !important;
	}
</style>
