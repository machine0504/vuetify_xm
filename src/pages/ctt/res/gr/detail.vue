<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<div v-if="!paramObj.grxh">
			<bit-hd :data="yw_obj"></bit-hd>
		</div>
		<!-- 个人信息 -->
		<template>
			<div class="bit-title"><bit-title title="个人信息"></bit-title></div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(bussinfo,i) in bussinfoItems" :key="i">
					<v-card-text>
						<bit-res-gr :gr="bussinfo" class_in="pa-0 px-2" :ifEdit="isAdd" :isAdd="isAdd" ></bit-res-gr>
					</v-card-text>
					<div >
						<template v-if="zjlbData && zjlbData.length>0" >
							<up-load :ywbh="yw_obj.ywbh" :zjlbData="zjlbData"></up-load>
						</template>
					</div>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_show_btn && ywxh==7693" color="primary" @click="save()">
				保存
			</v-btn>
			<v-btn v-if="ywxh==7693 && yw_obj.ywbh" color="primary" @click="shenpi('submit')">
				提交
			</v-btn>
			<v-btn v-if="is_show_btn && ywxh==7703" color="primary" @click="cancel()">
				注销
			</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>
		<div v-if="dialog.flag">
			<bit-res-txyj :click_item="click_item" @doFresh="doFresh" :dialog="dialog" :handle="handle"></bit-res-txyj>
		</div>
	</div>
</template>
<script>
import Vue from 'vue';
import {
	zy_add,
	zyCancel,
	zy_query,
	zy_queryywdetail,
	zy_queryFkxx
} from '@/apis/ctt-yw/zy.js';
import { checkIdNumberValid } from '@/common/validate-rules';
import upLoad from '@/components/uploads/zjdata';
	
export default {
	components: {upLoad},
	data() {
		return {
			isAdd:false,//是否新建
			//form表单校验结果
			valid: true,
			is_show_btn: false,
			//校验规则
			validateRules: {
				checkIdNumberValid
			},
			zjlbData: [],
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
			click_item:{},
			dialog:{
				flag:false
			},
			handle:""
		}
	},
	created() {
		this.$getTop()
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		this.ywxh = this.paramObj.ywxh
		if(this.ywxh == 7693||this.ywxh == 7698){
			this.$setAppBar("个人新建详情")
		}else if(this.ywxh == 7703||this.ywxh == 7708){
			this.$setAppBar("个人注销详情")
		}
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.grxh || this.paramObj.ywbh){
			this.getZdAndYw()
			console.log('获取证件资料0===========',this.paramObj.ywbh);
			this.getZjlbFn(this.paramObj.ywbh)
		}else{
			this.checkIfEdit()
		}
	},
	methods: {
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.grxh){
				if(this.paramObj.type==='zyfk'){
					postData.zyxh = this.paramObj.grxh
					zy_queryFkxx("gr",this.ywxh,postData).then(resp => {
						this.fixLx(resp)
					})
				}else{
					postData.grxh = this.paramObj.grxh
					postData.issfyx = "1"
					zy_query('gr',postData).then(resp => {
						this.fixLx(resp)
					})
				}
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
				zy_queryywdetail('gr',postData).then(resp => {
					this.fixLx(resp)
				})
			}
		},
		getZjlbFn(ywbh) {
			console.log('获取证件资料1===========',ywbh);
			this.$loading.show();
			this.$api.getZjList({ 'ywbh': ywbh }).then(async res => {
				console.log('获取证件资料2===========',ywbh);
					this.zjlbData = res.total;
					this.$loading.hide();
				}).catch(async err => {
					this.$loading.hide();
				});
		},
		//处理后台返回的数据
		fixLx(resp){
			this.bussinfoItems=[]
			let lsList = []
			if(this.paramObj.ywbh){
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
			this.checkIfEdit()
		},
		//校验是否编辑
		checkIfEdit(){
			Vue.prototype.if_entered_detail = true;
			if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if(this.ywxh == 7693){
					this.is_show_btn=true
					this.isAdd = true
				}
			}else if(this.ywxh == 7703 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
				this.is_show_btn=true
			}else if(this.ywxh == 7693 && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
				this.is_show_btn = true
				this.isAdd = true
			}else{
				this.is_show_btn = false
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
					this.bussinfoItems[i].hj=this.bussinfoItems[i].lxs
					console.log('打印此对象',this.bussinfoItems[i])
					this.bussinfoItems[i].zjhm = this.bussinfoItems[i].zjhm.toUpperCase()
				}
				
			   const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.yw_obj.ywbh,
				   gr: this.bussinfoItems
			   }
			   zy_add('gr',postData).then(resp => {
				   if(resp){
				       this.yw_obj = resp
					   this.getZjlbFn(this.yw_obj.ywbh)
				   }
				   this.$message.success("操作成功")
			   })
			} else {
			    this.$message.error('输入校验不合格!')
			}
		},
		/**
		 * 20220307重庆需求,保存后提交并增加附件校验
		 */
		async shenpi(handle) {
			//验证附件是否上传完毕
			let fujianBoolean =await this.validatefile();
			if(!fujianBoolean){
				this.$message.error('请先上传附件')
				return false;
			}else{
				this.click_item.ywxh = this.ywxh;
				this.click_item.ywbh = this.yw_obj.ywbh;
				this.click_item.handle = handle;
				this.dialog.flag = true;
			}
		},
		async validatefile(){
			return new Promise((resolve,reject)=>{
				let  fujianvalidate = true
					 this.zjlbData.forEach(item=>{
						if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其他资料（非必传资料）'){
							fujianvalidate = false
						}
					})
				resolve(fujianvalidate)
			})
		},
		doFresh(flag){
			if(flag){
				//this.$router.back();
				this.$bit.router.replace('/index');
			}
		},
		//注销
		cancel(){
			const postData = {
			   ywxh: this.ywxh,
			   ywbh: this.yw_obj.ywbh,
			   gr: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('gr',postData).then(resp => {
				this.$router.back();
				this.$message.success("操作成功")
			})
		},
	}
};
</script>
<style>
    
</style>
