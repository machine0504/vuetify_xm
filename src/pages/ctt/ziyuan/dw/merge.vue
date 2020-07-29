<template>
	<v-container fluid>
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
		<template >
			<div class="bit-title"><bit-title title="单位信息"></bit-title></div>
		<!-- 合并前 -->
		<v-container v-if="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
			<v-expansion-panels :disabled="ifExpan" v-model="panel">
				<v-expansion-panel v-for="(dwItem,i) in oldItems" :key="i" active-class="">
					<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
					<v-expansion-panel-content>
						<v-row>
							<bit-res-dw :dw="dwItem" class_in="pa-0 px-2"></bit-res-dw>
						</v-row>
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
		</v-container>
		<!-- 合并后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-if="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
				<v-card v-if="dw" class="pa-3">
					<v-row class="pa-0 ma-0">
						<bit-res-dw :dw="dw" class_in="pa-0 px-2" :ifEdit="!is_success"></bit-res-dw>	
					</v-row>
					<v-col class="pa-0 px-2 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="blue darken-1" v-show="is_btn_hb" dark @click="mergeSave()">合并</v-btn>
					</v-col>
				</v-card>
			</v-container>
		</v-form>
		<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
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
		IDRules,
		mobileRules,
		pasRules,
		validateCodeRules,
		fixedPhoneRules,
		intRules,
		emailRules,
        dateIsBefore,
        dateIsAfter,
	} from '@/common/validate-rules';
	import {
		zy_queryywdetail,zyMerge
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			ifExpan:true,
			panel: 0,
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			showhbq:true,
			//是否变更成功
			is_success: true,
			is_btn_hb: false,
			//bussinfo: null, //合并后
			dw: null, //合并后单位
			oldItems: [], //合并前
			valid: true, //form表单校验结果
			ywbh_yw:null,
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				fixedPhoneRules,
				intRules,
				emailRules,
                dateIsBefore,
                dateIsAfter,
			}
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl


			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type){
				if(this.paramObj.type == 'zyhb'){
					//vuex获取待合并信息
					this.oldItems = this.$store.state.CTTYw.base.array;
					console.log('获取待合并信息',this.oldItems)
					let lsList = this.oldItems
					for (let item of lsList) {
						if (!item.lx[0]) {
							// console.log("不存在联系");
							item.lx[0] = {};
						} else {
							// console.log("存在联系");
						}
					}
					//默认将第一个待合并信息复制到合并后的
					this.dw = JSON.parse(JSON.stringify(lsList[0]))
					this.dw.ywbh = null;
					this.dw.dwxh = null;
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至合并详情界面type参数为空,请核实")
			}

		},
		computed: {},
		watch: {},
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
				zy_queryywdetail('dw',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.dws && resp.dws.length>0){
						let dws = resp.dws[0]
						if(dws.olddw){
							for (let item of dws.olddw) {
								if (!item.lx[0]) {//不存在联系
									item.lx[0] = {};
								} else {
									// console.log("存在联系");
								}
							}
							this.oldItems=dws.olddw
						}
						if(dws.dw){
							if(!dws.dw[0].lx || dws.dw[0].lx.length<1){
								dws.dw[0].lx=[{}]
							}
							this.dw=dws.dw[0]
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7673){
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
					//检验邮政编码长度
					let lxlist = this.dw.lx
					console.log('联系lxlist',lxlist);
					for(let j=0;j<lxlist.length;j++){
						if(lxlist[j].yzbm.length<6){
							this.$message.error('邮政编码必须为6位，请确认!')
							return false
						}
					}

					let pData = {
						ywxh: this.ywdl,
						ywbh:this.ywbh_yw,
						"dws":[{
							"olddw": this.oldItems,
							"dw": [this.dw]
						}]
					}

					zyMerge('dw', pData).then(resp => {
						console.log(resp)
						this.ywbh_yw=resp.ywbh
						this.dw = resp.dws[0].dw[0]
						this.$message.success("合并成功");
					}).catch((err) => {
						//this.$message.error(err);
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			}

		},
	}
</script>
<style>
</style>
