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
		<!-- 合并前 -->
		<template >
			<div class="bit-title"><bit-title title="户信息"></bit-title></div>
		<v-container v-if="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
			<v-expansion-panels v-model="panel">
				<v-expansion-panel v-for="(huItem,i) in oldItems" :key="i" active-class="">
					<v-expansion-panel-header v-if="oldItems.length > 1">
						<v-row dense>
							<v-col cols="12">{{'序号' + (i+1) + '：'}}</v-col>
							<span>{{huItem.zl}}</span>
						</v-row>
					</v-expansion-panel-header>
					<v-expansion-panel-content>
							<v-row>
								<bit-res-h :h="huItem" class_in="pa-0 px-2" :zxhItems="zh1"></bit-res-h>
							</v-row>
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
		</v-container>
		<!-- 合并后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-if="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
				<v-card v-if="obj" class="pa-3">
					<v-row class="pa-0 ma-0">
						<bit-res-h :h="obj" class_in="pa-0 px-2" :ifEdit="!is_success" :zxhItems="zh1"></bit-res-h>
					</v-row>
					<v-col class="py-0 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="blue darken-1" dark v-if="is_btn_hb" @click="mergeSave()">合并</v-btn>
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
		</template>
	</div>
</template>

<script>
	import { zyMerge,zy_queryywdetail,zy_querybycjrdwmc_all } from '@/apis/ctt-yw/zy.js'
	
	export default {

		data: () => ({
			panel:0,
			zh1: [],
			ywbh_yw:null,
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			is_btn_hb: false,
			//是否编辑
			is_success: false,
			obj: {}, //合并后户
			oldItems: [], //合并前户集合
			valid: true, //form表单校验结果
		}),
		computed: {
		},
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			
			
			if(this.paramObj.type){
				if("zyhb" == this.paramObj.type){
					//vuex获取待合并户信息
					this.oldItems = this.$store.state.CTTYw.zy.origins;
					//默认将第一个待合并户信息复制到合并后的户
					this.obj = JSON.parse(JSON.stringify(this.oldItems[0]));
					this.obj.ywbh = null;
					this.obj.hxh = null;
					this.obj.hdjdydm = null;
					this.obj.fbm = null;
					this.obj.zl = null;
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至合并详情界面type参数为空,请核实")
			}
			
			//初始化幢数据
			zy_querybycjrdwmc_all('zh1').then(resp => {
				this.zh1 = resp.rows;
			}).catch((err) => {
				this.$message.error(err);
			});
			
		},
		watch: {

		},
		methods: {
			//查询数据
			getZdAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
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
							this.obj=hs.h[0]
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 8053){
						this.is_success = false
						this.is_btn_hb = true
					}
				}else if(this.paramObj.type == 'zyhb'){//新建first
					this.is_success = false
					this.is_btn_hb = true
				}else{
					this.is_success = true
					this.is_btn_hb = false
				}
				if(this.oldItems.length>1){
					this.ifExpan = false
				}
			},
			/**
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(parseFloat(this.obj.jzmj*1000)/1000 != Math.floor((parseFloat(this.obj.tnjzmj) + parseFloat(this.obj.ftjzmj))*1000)/1000){
						this.$message.error('建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
						return false
					}
					
					let _zrqsc = parseInt(this.obj.qsc)
					let _zrzzc = parseInt(this.obj.zhzhc)
					let current_dscs = 0
					let current_dxcs = 0
					for(let i in this.zh1){
						let zh=this.zh1[i]
						if(this.obj.zxh==zh.zxh){
							current_dscs=zh.dscs
							current_dxcs=zh.dxcs
							break
						}
					}
					if(_zrqsc>_zrzzc){
						this.$message.error('户起始层('+_zrqsc+')不能大于终止层('+_zrzzc+')，请确认!')
						return false
					}else if(_zrzzc>current_dscs){
						this.$message.error('户终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
						return false
					}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
						this.$message.error('户起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
						return false
					}
					
					let postData = {
						ywxh: this.ywdl,
						ywbh:this.ywbh_yw,
						"hs":[{
							"oldh": this.oldItems,
							"h": [this.obj]
						}]
					}
					zyMerge("h", postData).then(resp => {
						this.ywbh_yw=resp.ywbh
						this.obj = resp.hs[0].h[0]
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			},
		},
	}
</script>
<style>
</style>
