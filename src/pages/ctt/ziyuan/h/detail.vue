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
							<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
							<v-expansion-panel-content>
									<v-row>
										<v-col v-if="bussinfo.hxh" class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="户序号" v-model="bussinfo.hxh" disabled></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select label="幢坐落" v-model="bussinfo.zxh" :items="zh1" :disabled="ywbh_yw!=null || is_success" item-text="zl" item-value="zxh"
											:rules="validateRules.NOEmpty" @change="getQxf(bussinfo.zxh)"></bit-select>
										</v-col>
										<v-col v-if="bussinfo.qxfmc" class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="建筑物状态" v-model="bussinfo.qxfmc" disabled></bit-input>
										</v-col>
										<v-col v-if="bussinfo.hdjdydm" class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="户登记单元代码" v-model="bussinfo.hdjdydm" auto-grow disabled></bit-input>
										</v-col>
										<v-col v-if="bussinfo.fbm" class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="户编码" v-model="bussinfo.fbm" auto-grow disabled></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="户号" v-model="bussinfo.hh" :rules="validateRules.intRules" 
											maxlength="6" :counter="6" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="起始层" v-model="bussinfo.qsc" :rules="validateRules.floorRules" 
											maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="终止层" v-model="bussinfo.zhzhc" :rules="validateRules.floorRules"
											maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="名义层" v-model="bussinfo.mylc" :rules="validateRules.floorRules"
											maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="单元" v-model="bussinfo.dy" :rules="validateRules.NOEmpty"
											maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="室号/部位" v-model="bussinfo.fh" :rules="validateRules.NOEmpty"
											maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col v-if="bussinfo.zl" class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="坐落" v-model="bussinfo.zl" auto-grow disabled></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select label="建筑结构" v-model="bussinfo.jzjg" :items="$selectList.jzjg" :disabled="is_success" 
											item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select label="规划用途" v-model="bussinfo.ghyt" :items="$selectList.ghyt" :disabled="is_success"
											item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select label="房屋类型" v-model="bussinfo.fwlx" :items="$selectList.fwlx" :disabled="is_success"
											item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select label="户型" v-model="bussinfo.hx" :items="$selectList.hx" :disabled="is_success"
											item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select label="户型结构" v-model="bussinfo.hxjg" :items="$selectList.hxjg" :disabled="is_success"
											item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select label="面积单位" v-model="bussinfo.mjdw" :items="$selectList.mjdw" :disabled="is_success"
											item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="建筑面积" v-model="bussinfo.jzmj" :rules="validateRules.mjRules"
											maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="套内建筑面积" v-model="bussinfo.tnjzmj" :rules="validateRules.mjRules"
											maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="分摊建筑面积" v-model="bussinfo.ftjzmj" :rules="validateRules.mjRules"
											maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="地下部分建筑面积" v-model="bussinfo.dxbfjzmj" :rules="validateRules.mjRules"
											maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="其他建筑面积" v-model="bussinfo.qtjzmj" :rules="validateRules.mjRules"
											maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="分摊系数" v-model="bussinfo.ftxs" :rules="validateRules.mjRules"
											maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="共有土地面积" v-model="bussinfo.gytdmj" :rules="validateRules.mjRules"
											maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="分摊土地面积" v-model="bussinfo.fttdmj" :rules="validateRules.mjRules"
											maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="独用土地面积" v-model="bussinfo.dytdmj" :rules="validateRules.mjRules"
											maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="说明" v-model="bussinfo.shm" :rules="validateRules.NOEmpty" auto-grow
											maxlength="500" :counter="500" :disabled="is_success" :clearable="!is_success"></bit-input>
										</v-col>
										<!-- <v-col class="py-0 d-flex justify-space-around" cols="12">
											<v-btn width="40%" color="blue darken-1" v-if="is_show_btn" dark @click="save()">保存</v-btn>
											<v-btn width="40%" color="blue darken-1" v-if="is_btn_zx" dark @click="cancel()">注销</v-btn>
										</v-col>
										<v-col class="py-0 d-flex justify-space-around" cols="12">
										</v-col> -->
									</v-row>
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
						  <v-row justify="center" v-if="ywbh_yw && is_quickCreate && this.bussinfoItems.length == 1">
						    <v-dialog v-model="dialog" max-width="600px">
						      <template v-slot:activator="{ on, attrs }">
						        <v-btn color="blue darken-3" dark v-bind="attrs" v-on="on" class="nav_btn_fab_b_1" fab fixed right bottom>批量</v-btn>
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
				</div>
			</div>
		</template>
	</div>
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
	} from '@/common/validate-rules';
	
	import {
		zy_add,
		zy_query,
		zyCancel,
		zy_query_ywbh,
		quickCreateHu,
		zy_queryywdetail
	} from '@/apis/ctt-yw/zy.js'


	export default {

		data: () => ({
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
			//form 输入项
			zxh:'',
			// bussinfo: {},
			bussinfoItems:[],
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
			ywbh_yw:null,//业务编号,即保存五大功能,不是资源上的业务编号
			ywxh: null,//相当于原来的业务大类
			paramObj: null,
			yw_obj:{},
			qxfItems: [
				{
					dickey:'期房',
					dicvalue:2,
				},
				{
					dickey:'现房',
					dicvalue:3,
				}
			],
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			//初始化幢数据
			this.$http.post("/businesszy/zh1/querybycjr", {"query":{"issfyx":"1"}})
			.then(res => {
				if(res && res.rows && res.rows.length>0){
					let itemList = res.rows
					for (let i in itemList){
						itemList[i].zxh+=''
					}
					this.zh1 = itemList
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
			getQxf(zxh){
				for(let i = 0; i < this.zh1.length; i++){
					if (zxh == this.zh1[i].zxh){
						this.bussinfoItems[0].qxfmc = this.zh1[i].qxfmc
						break;
					}
				}
			},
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
						this.is_quickCreate = false
						this.dialog = false
						this.alert = false
						let lsList = resp
						for (let i=0;i < lsList.length;i++){
							let obj = lsList[i]
							obj.zxh+=''
							this.bussinfoItems.push(obj)
							if(this.bussinfoItems.length>1){
								this.ifExpan = false
							}
						}
						// this.getQxf(this.bussinfoItems[0].zxh)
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
					postData.hxh = this.paramObj.hxh
					postData.issfyx = "1"
					zy_query_ywbh('h',postData).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							let lsList = resp.rows
							// this.getQxf(lsList[0].zxh)
							for (let i=0;i < lsList.length;i++){
								let obj = lsList[i]
								obj.zxh+=''
								this.bussinfoItems.push(obj)
								if(this.bussinfoItems.length>1){
									this.ifExpan = false
								}
							}
							// this.getQxf(this.bussinfoItems[0].zxh)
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
							
							let lsList = resp.h
							for (let i=0;i < lsList.length;i++){
								let obj = lsList[i]
								obj.zxh+=''
								this.bussinfoItems.push(obj)
								if(this.bussinfoItems.length>1){
									this.ifExpan = false
								}
							}
						}
						this.checkIfEdit()
					})
				}
			},
			//校验是否编辑
			checkIfEdit(){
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
								this.bussinfoItems = []
								let lsList = resp.h
								for (let i=0;i < lsList.length;i++){
									let obj = lsList[i]
									obj.zxh+=''
									this.bussinfoItems.push(obj)
									if(this.bussinfoItems.length>1){
										this.ifExpan = false
									}
								}
								
								
								this.$message.success(this.$CT.OPER_SUCCESS);
							}else{
								// this.$message.error("操作成功,但是返回户数据为空")
							}
						}else{
							// this.$message.error("操作成功,但是返回数据为空")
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
