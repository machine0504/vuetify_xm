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
		<!-- 个人信息 -->
		<template>
			<div class="bit-title"><bit-title title="个人信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
						<v-form ref="form" v-model="valid">
								<v-expansion-panels :disabled="ifExpan" v-model="panel">
								<v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="">
								<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
								<v-expansion-panel-content>
									<bit-res-gr :gr="bussinfo" class_in="pa-0 px-2" :ifEdit="!is_success" :isAdd="isAdd" ></bit-res-gr>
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
	zyCancel,
	zy_query,
	zy_queryywdetail
} from '@/apis/ctt-yw/zy.js'
import baseUrl from '@/common/baseurl.js';
import {
		NOEmpty,
		nameRules,
		IDRules,
		fixedPhoneRules,
		intRules,
		mobileRules,
		emailRules,
		checkIdNumberValid
	} from '@/common/validate-rules';
	
export default {
	data() {
		return {
			isAdd:true,//是否新建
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
				nameRules,
				IDRules,
				fixedPhoneRules,
				intRules,
				mobileRules,
				emailRules
			},
			ywbh_yw:null,//业务编号,即保存五大功能,不是资源上的业务编号
			ywxh: null,//步骤序号
			paramObj: null,
			yw_obj:{},
			//自动补全
			items: [],
			isLoading: false,
			search: null,
			timer: "",
			bussinfoItems: [{
				lxs: "",
				lxshi: "",
				lx:[{
					lxs: "",
					lxshi: "",
					lxqx: "",
				}]
			}],
		}
	},
	created() {
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		this.ywxh = this.paramObj.ywxh
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.grxh || this.paramObj.ywbh){
			this.getZdAndYw()
		}else{
			this.checkIfEdit()
		}
	},
	methods: {
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.grxh){
				postData.grxh = this.paramObj.grxh
				postData.issfyx = "1"
				zy_query('gr',postData).then(resp => {
					this.fixLx(resp)
				})
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
				zy_queryywdetail('gr',postData).then(resp => {
					this.fixLx(resp)
				})
			}
		},
		//处理后台返回的数据
		fixLx(resp){
			this.bussinfoItems=[]
			let lsList = []
			if(this.paramObj.ywbh){
				this.ywbh_yw = this.paramObj.ywbh
				this.yw_obj = resp
				if(resp && resp.gr && resp.gr.length>0){
					lsList = resp.gr
				}
			}else{
				if(resp && resp.rows && resp.rows.length>0){
					lsList = resp.rows
				}
			}
			for (let i=0;i < lsList.length;i++){
				let obj = lsList[i]
				if(obj.dwxh){
					let dw = {
						item_text: obj.dwqch,
						item_value: obj.dwxh
					}
					this.items.push(dw)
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
				this.bussinfoItems.push(obj)
			}
			if(this.bussinfoItems.length>1){
				this.ifExpan = false
			}
			this.checkIfEdit()
		},
		//校验是否编辑
		checkIfEdit(){
			if(this.paramObj.type && this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if(this.ywxh == 7693){
					this.is_success = false
					this.is_show_btn=true
				}else if(this.ywxh == 7703){
					this.isAdd = false
				}
			}else if(this.ywxh == 7703 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
				this.is_btn_zx=true
				this.isAdd = false
			}else if(this.ywxh == 7693 && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
				this.is_success = false
				this.is_show_btn = true
			}else{
				this.isAdd = false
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
				for(let i=0; i<this.bussinfoItems.length; i++){
					//检验身份证
					if (this.bussinfoItems[i].zjlb == "居民身份证" && !checkIdNumberValid(this.bussinfoItems[i].zjhm)) {
						this.$message.error("居民身份证号码不规范，请确认!");
						return false;
					}
					//this.bussinfoItems[i].hj=this.bussinfoItems[i].lxshi
					this.bussinfoItems[i].hj=this.bussinfoItems[i].lxs
					console.log('打印此对象',this.bussinfoItems[i])
					this.bussinfoItems[i].zjhm = this.bussinfoItems[i].zjhm.toUpperCase()
					
					//检验邮政编码长度
					console.log('联系lxlist',this.bussinfoItems[i].lx);
					for(let j=0;j<this.bussinfoItems[i].lx.length;j++){
						let lxlist=this.bussinfoItems[i].lx
						if(lxlist[j].yzbm.length<6){
							this.$message.error('序号'+(i+1)+'的邮政编码必须为6位，请确认!')
							return false
						}
					}
				}
				
			   const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.ywbh_yw,
				   gr: this.bussinfoItems
			   }
			   zy_add('gr',postData).then(resp => {
				    console.log('保存返回值:',resp)
					if(resp){
						this.ywbh_yw = resp.ywbh
						if(resp.gr && resp.gr.length>0){
							if(resp.gr.length>1){
								this.ifExpan = false
							}
						}
					}
					this.$message.success("操作成功")
			   }).catch((err) => {
				   //this.$message.error(err)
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
			   gr: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('gr',postData).then(resp => {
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
