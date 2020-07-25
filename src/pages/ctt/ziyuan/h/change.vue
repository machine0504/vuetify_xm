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
				<bit-title title="户信息"></bit-title>
			</div>
			<v-container v-if="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
				<v-expansion-panels :disabled="ifExpan_q" v-model="panel">
					<v-expansion-panel v-for="(huItem,i) in oldItems" :key="i" active-class="">
						<v-expansion-panel-header v-if="oldItems.length > 1">
							<v-row dense>
								<v-col cols="12">{{'序号' + (i+1) + '：'}}</v-col>
								<span>{{huItem.zl}}</span>
							</v-row>
						</v-expansion-panel-header>
						<v-expansion-panel-content>
							<bit-res-h :h="huItem" class_in="pa-0 px-2" :zxhItems="zh1Items"></bit-res-h>
						</v-expansion-panel-content>
					</v-expansion-panel>
				</v-expansion-panels>
			</v-container>
			<!-- 变更后 -->
			<v-form ref="form" v-model="valid">
				<v-container v-if="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
					<v-expansion-panels :disabled="ifExpan_h" v-model="panel">
						<v-expansion-panel v-for="(huItem,i) in newItems" :key="i" active-class="">
							<v-expansion-panel-header v-if="newItems.length > 1">
								<v-row dense>
									<v-col cols="12">{{'序号' + (i+1) + '：'}}</v-col>
									<span>{{huItem.zl}}</span>
								</v-row>
							</v-expansion-panel-header>
							<v-expansion-panel-content>
									<bit-res-h :h="huItem" class_in="pa-0 px-2" :ifEdit="!is_success" :zxhItems="zh1Items"></bit-res-h>
							</v-expansion-panel-content>
						</v-expansion-panel>
					</v-expansion-panels>
					<v-card v-if="is_show_btn" class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-container>
								<v-row class="pa-0 ma-0">
									<v-col class="py-0 d-flex justify-space-around" cols="12">
										<v-btn width="40%" color="blue darken-1" dark @click="change()">变更</v-btn>
									</v-col>
								</v-row>
							</v-container>
						</v-card-text>
					</v-card>
				</v-container>
			</v-form>
			<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
				<v-btn @click="resetFresh_0()">
					<span>变更前</span>
					<v-icon>mdi-text-box</v-icon>
				</v-btn>

				<v-btn @click="resetFresh_1()">
					<span>变更后</span>
					<v-icon>mdi-text-box-multiple</v-icon>
				</v-btn>
			</v-bottom-navigation>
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
		int3Rules,
		intRules,
		floorRules
	} from '@/common/validate-rules'
	import {zy_queryywdetail,zyChange,zy_querybycjrdwmc_all} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			ifExpan_q:true,
			ifExpan_h:true,
			panel: 0,
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			is_success: true,
			is_show_btn: false,
			jzhwzht:'',
			oldItems: [], //变更前
			newItems: [], //变更后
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
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//初始化幢数据
			zy_querybycjrdwmc_all('zh1').then(res => {
				if(res && res.rows && res.rows.length>0){
					this.zh1Items = res.rows
				}
			})
			
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type){
				if(this.paramObj.type == 'zybg'){
					//vuex获取待变更层信息
					if(this.paramObj.item&&this.paramObj.item.hxh){
						this.oldItems.push(this.paramObj.item)
						//默认将原层信息复制到变更后的幢
						let newObj  = JSON.parse(JSON.stringify(this.paramObj.item))
						newObj.hxh = null
						this.newItems.push(newObj)
					}else{
						this.$message.error("列表界面至变更详情界面数据为空,请核实")
					}
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至变更详情界面type参数为空,请核实")
			}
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
					return false
				}
				zy_queryywdetail('h',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.hs && resp.hs.length>0){
						let hs = resp.hs[0]
						if(hs.oldh){
							this.oldItems=hs.oldh
						}
						if(hs.h){
							this.newItems=hs.h
						}
					}else{
						// this.$message.error("查询成功,但是返回幢数据为空")
					}
					this.checkIfEdit()
					this.checkIfExpan()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 8043){
						this.is_success = false
						this.is_show_btn=true
					}
				}else if(this.paramObj.type == 'zybg'){//变更
					this.is_success = false
					this.is_show_btn=true
				}else{
					this.is_success = true
					this.is_show_btn=false
				}
			},
			//判断是否可以点击panel下拉展开
			checkIfExpan(){
				if(this.oldItems.length>1){
					this.ifExpan_q = false
				}
				if(this.newItems.length>1){
					this.ifExpan_h = false
				}
			},
			/**
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					for (let i=0;i<this.newItems.length;i++) {
						let obj = this.newItems[i]
						if(parseFloat(obj.jzmj*1000)/1000 != Math.floor((parseFloat(obj.tnjzmj) + parseFloat(obj.ftjzmj))*1000)/1000){
							this.$message.error('建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
							return false
						}
						let _zrqsc = parseInt(obj.qsc)
						let _zrzzc = parseInt(obj.zhzhc)
						let current_dscs = 0
						let current_dxcs = 0
						for(let i in this.zh1Items){
							let zh=this.zh1Items[i]
							if(obj.zxh==zh.zxh){
								current_dscs=zh.dscs
								current_dxcs=zh.dxcs
								break
							}
						}
						
						if(_zrqsc>_zrzzc){
							this.$message.error('变更后序号'+(i+1)+'的户起始层('+_zrqsc+')不能大于终止层('+_zrzzc+')，请确认!')
							return false
						}else if(_zrzzc>current_dscs){
							this.$message.error('变更后序号'+(i+1)+'的户终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
							return false
						}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
							this.$message.error('变更后序号'+(i+1)+'的户起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
							return false
						}
					}
					
					let pData = {
						ywxh: this.ywdl,
						ywbh: this.ywbh_yw,
						"hs":[{
							"oldh": this.oldItems,
							"h": this.newItems,
						}]
					}
					zyChange('h', pData).then(resp => {
						if(resp && resp.hs && resp.hs.length>0){
							this.ywbh_yw = resp.ywbh
							// let hs = resp.hs[0]
							// if(hs.h){
							// 	this.newItems=hs.h
							// }
						}else{
							// this.$message.error("查询成功,但是返回幢数据为空")
						}
						this.checkIfExpan()
						this.$message.success("操作成功");
					}).catch((err) => {
						this.$message.error(err);
					});
					
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		}
	}
</script>
<style>
</style>
