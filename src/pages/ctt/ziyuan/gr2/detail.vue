<template>
	<div class="page-detail pa-3">
		
		<template>
			<!-- <div class="bit-title"><bit-title title="个人信息"></bit-title></div> -->
			<div class="seller-content">
				<div class="seller-div mb-3">
						<v-form ref="form" v-model="valid">
								<v-expansion-panels :disabled="ifExpan" v-model="panel">
								<v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="">
								<v-expansion-panel-content>
									<bit-res-gr2 :gr="bussinfo" class_in="pa-0 px-2" :ifEdit="!is_success" :isAdd="isAdd" ></bit-res-gr2>
								</v-expansion-panel-content>
								</v-expansion-panel>
								</v-expansion-panels>
								<v-card v-if="showBtn" class="pt-2">
								<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-container>
								<v-row class="pa-0 ma-0">
									<v-col class="py-0 d-flex justify-space-around" cols="12">
										<v-btn width="40%" color="blue darken-1" v-show="is_show_btn" dark @click="change()">变更</v-btn>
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
	zyChange,
	zy_add,
	zyCancel,
	zy_query,
	zy_queryywdetail
} from '@/apis/ctt-yw/zy.js'
import baseUrl from '@/common/baseurl.js';
import { checkIdNumberValid } from '@/common/validate-rules';
	
export default {
	data() {
		return {
			isAdd:true,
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
				checkIdNumberValid
			},
			ywbh_yw:null,//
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
		this.ywdl = this.$route.query.ywdl
		console.log('业务大类',this.ywdl)
		console.log('个人序号',JSON.parse(this.$bit.storage.getItem('_userinfo')).grxh)
		let grxh = JSON.parse(this.$bit.storage.getItem('_userinfo')).grxh
		let postData = {}
		if(grxh){
			postData.grxh = grxh
			postData.issfyx = "1"
			zy_query('gr',postData).then(resp => {
				this.fixLx(resp)
			})
		}
	},
	methods: {

		//处理后台返回的数据
		fixLx(resp){
			this.bussinfoItems=[]
			let lsList = []
			if(resp && resp.rows && resp.rows.length>0){
				lsList = resp.rows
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
				}else{
					obj.lxs=" "
				}
				console.log('联系',obj.lx)
				if(!obj.lx || obj.lx.length<1){
					obj.lx=[{
						lxs: " ",
						lxshi: " ",
						lxqx: " ",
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
			console.log('打印此对象',this.bussinfoItems.length)
			if(this.ywdl==6553 && this.bussinfoItems.length>0){//变更
				this.isAdd = true
				this.is_success = false
				this.is_show_btn=true
			}else if(this.ywdl==6548 && this.bussinfoItems.length>0){//注销first
				this.is_btn_zx=true
				this.isAdd = false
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

		/**
		 * 变更
		 */
		change() {
			//校验
			this.$refs.form.validate()
			if (this.valid) {
				for(let i=0; i<this.bussinfoItems.length; i++){
					this.bussinfoItems[i].hj=this.bussinfoItems[i].lxs
					console.log('打印此对象',this.bussinfoItems[i])
					this.bussinfoItems[i].zjhm = this.bussinfoItems[i].zjhm.toUpperCase()						
				}
				this.$http.post("businesszy/gr/changeGr", {"gr":this.bussinfoItems})
				.then(res => {
					console.log('返回参数',res)
					this.$message.success("操作成功");
				}).catch((err) => {
					//this.$message.error(err);
				});
				
			} else {
				this.$message.error("输入校验不合格!");
			}
		},
		//退出登录
		logout() {
			//清除后台token
			let tempSelectList = this.$bit.storage.getItem("tempSelectList");
			this.$http.get("/sys/login/logout").then((res) => {
			  localStorage.clear();
			  sessionStorage.clear();
			  if (tempSelectList) {
				this.$bit.storage.setItem("tempSelectList", tempSelectList);
			  }
			  this.$router.push("/login");
			});    
		},
		//注销
		cancel(){
			console.log("zhuxiao");
			this.$confirm("如果注销成功，即跳转至登录页面，确认注销吗?", [{
					text: "取消",
					onPress: () => {
						console.log("取消");
					}
				},
				{
					text: "确认",
					onPress: () => {
						//调用注销接口
						let grxh = JSON.parse(this.$bit.storage.getItem('_userinfo')).grxh
						this.$http.post("businesszy/gr/cancelGr", {"grxh":grxh})
						.then(res => {
							this.is_btn_zx=false
							this.showBtn=false
							this.logout()
							//this.$message.success("操作成功")
						}).catch((err) => {
							//this.$message.error(err);
						});
					}
				}
			]);
			
		},
	}
};
</script>
<style>
    
</style>
