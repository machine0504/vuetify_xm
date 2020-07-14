<template>
	<div class="page-detail pa-3">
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
		<!-- 层信息 -->
		<template>
			<div class="bit-title"><bit-title title="层信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
						<v-form ref="form" v-model="valid">
								<v-expansion-panels :disabled="ifExpan" v-model="panel">
								<v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="">
								<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
								<v-expansion-panel-content>
								<v-row class="pa-0 ma-0">
									<v-col v-if="bussinfo.zrzh" class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="层序号" v-model="bussinfo.zrzh" disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="幢坐落" v-model="bussinfo.ch" :items="zh1Items" :disabled="is_success" item-text="zl" item-value="zxh"
										:rules="validateRules.NOEmpty"></bit-select>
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
								</v-expansion-panel-content>
								</v-expansion-panel>
								</v-expansion-panels>
								<v-card v-if="showBtn" class="pt-2">
								<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-container>
								<v-row class="pa-0 ma-0">
									<v-col class="py-0 d-flex justify-space-around" cols="12">
										<v-btn width="40%" color="blue darken-1" v-show="is_show_btn" dark @click="save()">保存</v-btn>
										<v-btn width="40%" color="blue darken-1" v-show="is_btn_zx" dark @click="cancel()">注销</v-btn>
									</v-col>
								</v-row>
								</v-container>
								</v-card-text>
								</v-card>
						</v-form>
				</div>
			</div>
		</template>
	</div>
</template>
<script>
import {
	zy_add,
	zy_query,
	zyCancel,
	zy_query_ywbh,
	zy_queryywdetail
} from '@/apis/ctt-yw/zy.js'
import baseUrl from '@/common/baseurl.js';
import {
		NOEmpty,
		floatRules,
		float2Rules,
		intRules,
		floorRules
	} from '@/common/validate-rules';
	
export default {
	data() {
		return {
			ifExpan:true,
			panel: 0,
			//form表单校验结果
			valid: true,
			is_success: true,//默认不可编辑,不保存
			showBtn: false,
			is_show_btn: false,
			is_btn_zx: false,
			//校验规则
			validateRules: {
				NOEmpty,
				floatRules,
				float2Rules,
				intRules,
				floorRules
			},
			ywbh_yw:null,//业务编号,即保存五大功能,不是资源上的业务编号
			ywxh: null,//步骤序号
			paramObj: null,
			yw_obj:{},
			bussinfoItems: [],
			zh1Items:[]
		}
	},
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
				this.zh1Items = itemList
			}
		})
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.zrzh || this.paramObj.ywbh){
			this.getZdAndYw()
		}else{
			this.checkIfEdit()
		}
	},
	methods: {
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.zrzh){
				postData.zrzh = this.paramObj.zrzh
				postData.issfyx = "1"
				zy_query_ywbh('c1',postData).then(resp => {
					console.log('页面初始化数据',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.rows && resp.rows.length>0){
						this.bussinfoItems = resp.rows
						if(this.bussinfoItems.length>1){
							this.ifExpan = false
						}
					}else{
						// this.$message.error("查询成功,但是返回幢数据为空")
					}
					this.checkIfEdit()
				})
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
				zy_queryywdetail('c1',postData).then(resp => {
					console.log('页面初始化数据',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.c1 && resp.c1.length>0){
						this.bussinfoItems = resp.c1
						if(this.bussinfoItems.length>1){
							this.ifExpan = false
						}
					}else{
						// this.$message.error("查询成功,但是返回幢数据为空")
					}
					this.checkIfEdit()
				})
			}
		},
		//校验是否编辑
		checkIfEdit(){
			if(this.paramObj.type && this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if(this.ywxh == 7973 || this.ywxh == 7993 || this.ywxh == 8003 || this.ywxh == 8013){
					this.is_success = false
					this.is_show_btn=true
				}
			}else if(this.ywxh == 7983 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
				this.is_btn_zx=true
			}else if(this.ywxh == 7993 && this.paramObj.type && this.paramObj.type == 'zybg'){//变更first
				this.is_success = false
				this.is_show_btn = true
			}else if(this.ywxh == 7973 && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
				let obj = {}
				this.bussinfoItems.push(obj)
				this.is_success = false
				this.is_show_btn = true
			}else{
				this.is_success = true
				this.is_show_btn = false
				this.is_btn_zx = false
			}
			//有一个true,就展开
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
					}
					
					// let dsmj = parseFloat(this.bussinfoItems[i].dsmj)
					// let jzmj = parseFloat(this.bussinfoItems[i].jzmj)
					// let dxmj = parseFloat(this.bussinfoItems[i].dxmj)
					// let dscs = parseInt(this.bussinfoItems[i].dscs)
					// let zcs = parseInt(this.bussinfoItems[i].zcs)
					// let dxcs = parseInt(this.bussinfoItems[i].dxcs)
					// if(dscs > zcs){
					// 	this.$message.error('序号'+(i+1)+'的层的地上层数大于总层数，不合理，请确认!')
					// 	return false
					// }else if(dxcs > zcs){
					// 	this.$message.error('序号'+(i+1)+'的层的地下层数大于总层数，不合理，请确认!')
					// 	return false
					// }else if(zcs != (dscs+dxcs)){
					// 	this.$message.error('序号'+(i+1)+'的层的总层数不等于地上层数加地下层数，不合理，请确认!')
					// 	return false
					// }
					// if(dsmj > jzmj){
					// 	this.$message.error('序号'+(i+1)+'的层的地上面积大于建筑面积，不合理，请确认!')
					// 	return false
					// }else if(dxmj > jzmj){
					// 	this.$message.error('序号'+(i+1)+'的层的地下面积大于建筑面积，不合理，请确认!')
					// 	return false
					// }else if(jzmj != (dsmj+dxmj)){
					// 	this.$message.error('序号'+(i+1)+'的层的建筑面积不等于地上面积加地下面积，不合理，请确认!')
					// 	return false
					// }
				}
			   const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.ywbh_yw,
				   c1: this.bussinfoItems
			   }
			   zy_add('c1',postData).then(resp => {
				    console.log('保存返回值:',resp)
					if(resp){
						this.ywbh_yw = resp.ywbh
						if(resp.c1 && resp.c1.length>0){
							this.bussinfoItems=[]
							// let lsList = resp.c1
							// for (let i=0;i < lsList.length;i++){
							// 	let obj = lsList[i]
							// 	obj.zxh+=''
							// 	this.bussinfoItems.push(obj)
							// }
							this.bussinfoItems = resp.c1
							if(this.bussinfoItems.length>1){
								this.ifExpan = false
							}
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
			} else {
			    this.$message.error('输入校验不合格!')
			}
		},
		//注销
		cancel(){
			const postData = {
			   ywxh: this.ywxh,
			   ywbh: this.ywbh_yw,
			   c1: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('c1',postData).then(resp => {
				this.ywbh_yw = resp.ywbh
				this.is_btn_zx=false
				this.showBtn=false
				this.$message.success("操作成功")
			}).catch((err) => {
				this.$message.error(err)
			})
		},
	}
};
</script>
<style>
    
</style>
