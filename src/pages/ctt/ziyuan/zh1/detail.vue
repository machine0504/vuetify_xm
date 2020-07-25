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
		<!-- 幢信息 -->
		<template>
			<div class="bit-title"><bit-title title="幢信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
						<v-form ref="form" v-model="valid">
								<v-expansion-panels :disabled="ifExpan" v-model="panel">
								<v-expansion-panel v-for="(zhItem,i) in bussinfoItems" :key="i" active-class="">
								<v-expansion-panel-header v-if="bussinfoItems.length > 1">
									<v-row dense>
										<v-col cols="12">{{'序号' + (i+1)}}</v-col>
										<span>{{zhItem.zl}}</span>
									</v-row>
								</v-expansion-panel-header>
								<v-expansion-panel-content>
									<bit-res-zh1 :zh1="zhItem" class_in="pa-0 px-2" :ifEdit="!is_success" :isAdd="isAdd" :zdxhItems="zdxhItems"></bit-res-zh1>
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
	zy_queryywdetail,
	zy_querybycjrdwmc_all
} from '@/apis/ctt-yw/zy.js'
import baseUrl from '@/common/baseurl.js';
	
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
			ywbh_yw:null,//业务编号,即保存五大功能,不是资源上的业务编号
			ywxh: null,//步骤序号
			paramObj: {},
			yw_obj:{},
			bussinfoItems: [],
			zdxhItems:[],
		}
	},
	created() {
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		this.ywxh = this.paramObj.ywxh
		//初始化宗地数据
		zy_querybycjrdwmc_all('zd').then(res => {
			console.log('初始化',res)
			if(res && res.rows && res.rows.length>0){
				this.zdxhItems = res.rows
			}
		})
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.zxh || this.paramObj.ywbh){
			this.getZdAndYw()
		}else{
			this.checkIfEdit()
		}
	},
	watch: {
	},
	methods: {
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.zxh){
				zy_query("zh1", { zxh: this.paramObj.zxh }).then(resp => {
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
				zy_queryywdetail('zh1',postData).then(resp => {
					console.log('页面初始化数据',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.zh1 && resp.zh1.length>0){
						this.bussinfoItems = resp.zh1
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
			if(this.paramObj.type && this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if(this.ywxh == 7923){
					this.is_success = false
					this.is_show_btn = true
				}else if(this.ywxh == 7933){
					this.isAdd = false
				}
			}else if(this.ywxh == 7933 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
				this.is_btn_zx=true
				this.isAdd = false
			}else if(this.ywxh == 7923 && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
				let obj = {}
				// if(this.$bit.storage && this.$bit.storage.getItem("_dwinfo") && JSON.parse(this.$bit.storage.getItem("_dwinfo")).dwqch){
				// 	obj.kfdwmc = JSON.parse(this.$bit.storage.getItem("_dwinfo")).dwqch
				// }
				this.bussinfoItems.push(obj)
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
				for (let i=0;i<this.bussinfoItems.length;i++) {
					let dsmj = parseInt(this.bussinfoItems[i].dsmj * 1000)
					let jzmj = parseInt(this.bussinfoItems[i].jzmj * 1000)
					let dxmj = parseInt(this.bussinfoItems[i].dxmj * 1000)
					let dscs = parseInt(this.bussinfoItems[i].dscs)
					let zcs = parseInt(this.bussinfoItems[i].zcs)
					let dxcs = parseInt(this.bussinfoItems[i].dxcs)
					if(dscs > zcs){
						this.$message.error('序号'+(i+1)+'的幢的地上层数大于总层数，不合理，请确认!')
						return false
					}else if(dxcs > zcs){
						this.$message.error('序号'+(i+1)+'的幢的地下层数大于总层数，不合理，请确认!')
						return false
					}else if(zcs != (dscs+dxcs)){
						this.$message.error('序号'+(i+1)+'的幢的总层数不等于地上层数加地下层数，不合理，请确认!')
						return false
					}
					if(dsmj > jzmj){
						this.$message.error('序号'+(i+1)+'的幢的地上面积大于建筑面积，不合理，请确认!')
						return false
					}else if(dxmj > jzmj){
						this.$message.error('序号'+(i+1)+'的幢的地下面积大于建筑面积，不合理，请确认!')
						return false
					}else if(jzmj != (dsmj+dxmj)){
						this.$message.error('序号'+(i+1)+'的幢的建筑面积不等于地上面积加地下面积，不合理，请确认!')
						return false
					}
				}
			   const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.ywbh_yw,
				   zh1: this.bussinfoItems
			   }
			   zy_add('zh1',postData).then(resp => {
				    console.log('保存返回值:',resp)
					if(resp){
						this.ywbh_yw = resp.ywbh
						if(resp.zh1 && resp.zh1.length>0){
							this.bussinfoItems=resp.zh1
							if(this.bussinfoItems.length>1){
								this.ifExpan = false
							}
						}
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
			   zh1: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('zh1',postData).then(resp => {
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
