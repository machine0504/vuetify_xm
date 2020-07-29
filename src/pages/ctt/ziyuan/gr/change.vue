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
				<bit-title title="个人信息"></bit-title>
			</div>
			<v-container fluid v-if="activeBtn == 0" class="pa-0 mb-12 pb-4">
				<v-expansion-panels :disabled="ifExpan_q" v-model="panel">
					<v-expansion-panel v-for="(grItem,i) in oldItems" :key="i" active-class="">
						<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
						<v-expansion-panel-content>
							<bit-res-gr :gr="grItem" class_in="pa-0 px-2"></bit-res-gr>
						</v-expansion-panel-content>
					</v-expansion-panel>
				</v-expansion-panels>
			</v-container>
			<!-- 变更后 -->
			<v-form ref="form" v-model="valid">
				<v-container fluid v-if="activeBtn == 1" class="pa-0 mb-12 pb-4">
					<v-expansion-panels :disabled="ifExpan_h" v-model="panel">
						<v-expansion-panel v-for="(bussinfo,i) in newItems" :key="i" active-class="">
							<v-expansion-panel-header>序号{{i+1}}
							</v-expansion-panel-header>
							<v-expansion-panel-content>
								<bit-res-gr :gr="bussinfo" class_in="pa-0 px-2" :ifEdit="!is_success" :isAdd="isAdd"></bit-res-gr>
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
		nameRules,
		IDRules,
		fixedPhoneRules,
		intRules,
		mobileRules,
		emailRules,
		checkIdNumberValid
	} from '@/common/validate-rules'
	import {zy_queryywdetail,zyChange} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			isAdd:true,
			ifExpan_q:true,
			ifExpan_h:true,
			panel: 0,
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			is_success: true,
			is_show_btn: false,
			
			oldItems: [], //变更前
			newItems: [], //变更后
			valid: true, //form表单校验结果
			ywbh_yw:null,
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
			//校验规则
			validateRules: {
				NOEmpty,
				nameRules,
				IDRules,
				fixedPhoneRules,
				intRules,
				mobileRules,
				emailRules,
				checkIdNumberValid
			},
			items_q: [],
			//自动补全
			items: [],
			isLoading: false,
			search: null,
			timer: "",
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type){
				if(this.paramObj.type == 'zybg'){
					if(this.paramObj.item&&this.paramObj.item.grxh){
						let grList = []
						grList.push(this.paramObj.item)
						this.oldItems = this.fixLx(grList,'old')
						//默认将原个人信息复制到变更后的幢
						let newObj  = JSON.parse(JSON.stringify(this.paramObj.item))
						newObj.grxh = null
						let grListNew = []
						grListNew.push(newObj)
						this.newItems = this.fixLx(grListNew)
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
				zy_queryywdetail('gr',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.grs && resp.grs.length>0){
						let grs = resp.grs[0]
						if(grs.oldgr){
							this.oldItems=this.fixLx(grs.oldgr,'old')
						}
						if(grs.gr){
							this.newItems=this.fixLx(grs.gr)
						}
					}
					this.checkIfEdit()
					this.checkIfExpan()
				})
			},
			
			//处理后台返回的数据
			fixLx(lsList,type){
				for (let i=0;i < lsList.length;i++){
					let obj = lsList[i]
					if(obj.dwxh){
						let dw = {
							item_text: obj.dwqch,
							item_value: obj.dwxh
						}
						if(type&&type=='old'){
							this.items_q.push(dw)
						}else{
							this.items.push(dw)
						}
					}
					if (obj.hj) {
						obj.lxs = obj.hj.substr(0, 2) + "0000";
						//obj.lxshi = obj.hj;
					}
					if(!obj.lx || obj.lx.length<1){
						obj.lx=[{
							lxs: "",
							lxshi: "",
							lxqx: "",
						}]
					}
				}
				return lsList
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7713){
						this.isAdd = true
						this.is_success = false
						this.is_show_btn=true
					}
				}else if(this.paramObj.type == 'zybg'){//变更
				    this.isAdd = true
					this.is_success = false
					this.is_show_btn=true
				}else{
					this.isAdd = false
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
					for(let i=0; i<this.newItems.length; i++){
						//检验身份证
						if (this.newItems[i].zjlb == "居民身份证" && !checkIdNumberValid(this.newItems[i].zjhm)) {
							this.$message.error('变更后序号'+(i+1)+'的居民身份证号码不规范，请确认!');
							return false;
						}
						//this.newItems[i].hj=this.newItems[i].lxshi
						this.newItems[i].hj=this.newItems[i].lxs
						console.log('打印此对象',this.newItems[i])
						this.newItems[i].zjhm = this.newItems[i].zjhm.toUpperCase()
						
						//检验邮政编码长度
						console.log('联系lxlist',this.newItems[i].lx);
						for(let j=0;j<this.newItems[i].lx.length;j++){
							let lxlist=this.newItems[i].lx
							if(lxlist[j].yzbm.length<6){
								this.$message.error('变更后序号'+(i+1)+'的邮政编码必须为6位，请确认!')
								return false
							}
						}
					}
					let pData = {
						ywxh: this.ywdl,
						ywbh: this.ywbh_yw,
						"grs":[{
							"oldgr": this.oldItems,
							"gr": this.newItems,
						}]
					}
					zyChange('gr', pData).then(resp => {
						if(resp && resp.grs && resp.grs.length>0){
							this.ywbh_yw = resp.ywbh
						}
						this.$message.success("操作成功");
					}).catch((err) => {
						//this.$message.error(err);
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
