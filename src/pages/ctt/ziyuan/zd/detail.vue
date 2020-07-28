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
		<!-- 宗地信息 -->
		<template>
			<div class="bit-title"><bit-title title="宗地信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-form ref="form" v-model="valid">
							<v-expansion-panels :disabled="ifExpan" v-model="panel">
							<v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="">
							<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
							<v-expansion-panel-content>
								<bit-res-zd :zd="bussinfo" class_in="pa-0 px-2" :ifEdit="!is_success" :isAdd="isAdd"></bit-res-zd>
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
export default {
	data() {
		return {
			isAdd:false,//是否新建
			ifExpan:true,
			panel: 0,
			//form表单校验结果
			valid: true,
			is_success: true,//默认不可编辑,不保存
			showBtn: false,
			is_show_btn: false,
			is_btn_zx: false,
			ywbh_yw:null,//业务编号,即保存五大功能,不是资源上的业务编号
			ywxh: null,//相当于原来的业务大类
			paramObj: null,
			yw_obj:{},
			bussinfoItems: []
		}
	},
	created() {
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		this.ywxh = this.paramObj.ywxh
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.zdxh || this.paramObj.ywbh){
			this.getZdAndYw()
		}else{
			this.checkIfEdit()
		}
	},
	methods: {
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.zdxh){
				zy_query("zd", {zdxh: this.paramObj.zdxh}).then(resp => {
					if(resp && resp.rows && resp.rows.length>0){
						this.fixZdtzm(resp.rows)
					}
					this.checkIfEdit()
				})
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
				zy_queryywdetail('zd',postData).then(resp => {
					console.log('页面初始化数据',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.zd && resp.zd.length>0){
						this.fixZdtzm(resp.zd)
					}
					this.checkIfEdit()
				})
			}
		},
		//处理后台返回的数据中的宗地特征码字段
		fixZdtzm(lsList){
			this.bussinfoItems=[]
			for (let i=0;i < lsList.length;i++){
				let obj = lsList[i]
				let tzm = obj.zdtzm
				if(tzm && tzm.length==2){
					obj.zdtzm1 = tzm.substring(0,1)
					obj.zdtzm = tzm.substring(1)
				}else{
					obj.zdtzm1 = ''
				}
				this.bussinfoItems.push(obj)
			}
			if(this.bussinfoItems.length>1){
				this.ifExpan = false
			}
		},
		//校验是否编辑
		checkIfEdit(){
			if(this.paramObj.type && this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if(this.ywxh == 7873){
					this.is_success = false
					this.is_show_btn=true
					this.isAdd = true
				}
			}else if(this.ywxh == 7883 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
				this.is_btn_zx=true
			}else if(this.ywxh == 7873 && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
				let obj = {}
				this.bussinfoItems.push(obj)
				this.is_success = false
				this.is_show_btn = true
				this.isAdd = true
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
				let objList = []
				for(let i=0;i<this.bussinfoItems.length;i++){
					let obj = this.bussinfoItems[i]
					if(obj.zdtzm1 && obj.zdtzm){
						obj.zdtzm = obj.zdtzm1+obj.zdtzm
					}
					objList.push(obj)
				}
			   const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.ywbh_yw,
				   zd: objList
			   }
			   zy_add('zd',postData).then(resp => {
				    console.log('保存返回值:',resp)
					if(resp){
						this.ywbh_yw = resp.ywbh
						if(resp.zd && resp.zd.length>0){
							this.bussinfoItems=[]
							let lsList = resp.zd
							for (let i=0;i < lsList.length;i++){
								let obj = lsList[i]
								let tzm = obj.zdtzm
								if(tzm && tzm.length==2){
									obj.zdtzm1 = tzm.substring(0,1)
									obj.zdtzm = tzm.substring(1)
								}else{
									obj.zdtzm1 = ''
								}
								this.bussinfoItems.push(obj)
								if(this.bussinfoItems.length>1){
									this.ifExpan = false
								}
							}
						}
					}
					this.$message.success("操作成功")
			   }).catch((err) => {
				    for(let i=0;i<objList.length;i++){
						let tzm = objList[i].zdtzm
						if(tzm && tzm.length>1){
							this.bussinfoItems[i].zdtzm = tzm.substring(tzm.length - 1)
						}
					}
					// this.$message.error(err);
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
			   zd: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('zd',postData).then(resp => {
				this.ywbh_yw = resp.ywbh
				this.is_btn_zx=false
				this.showBtn=false
				this.$message.success("操作成功")
			}).catch((err) => {
				// this.$message.error(err)
			})
		}
	}
};
</script>
<style>

</style>
