<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<div v-if="!paramObj.zdxh">
			<bit-hd :data="yw_obj"></bit-hd>
		</div>
		<!-- 宗地信息 -->
		<template>
			<div class="bit-title"><bit-title title="宗地信息"></bit-title></div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(zdItem,i) in bussinfoItems" :key="i">
					<v-card-text>
						<bit-res-zd :zd="zdItem" :ywbh="yw_obj.ywbh" :ifEdit="isAdd" :isAdd="isAdd"></bit-res-zd>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_show_btn && ywxh==7873" color="primary" @click="save()">
				保存
			</v-btn>
			<v-btn v-if="is_show_btn && ywxh==7883" color="primary" @click="cancel()">
				注销
			</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>
	</div>
</template>
<script>
	import Vue from 'vue'
import {
	zy_add,
	zyCancel,
	zy_query,
	zy_queryywdetail,
	zy_queryFkxx
} from '@/apis/ctt-yw/zy.js'
export default {
	data() {
		return {
			isAdd:false,//是否新建
			//form表单校验结果
			valid: true,
			is_show_btn: false,
			ywxh: null,
			paramObj: null,
			yw_obj:{},
			bussinfoItems: []
		}
	},
	created() {
		this.$getTop()
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		this.ywxh = this.paramObj.ywxh
		this.setTitle()
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.zdxh || this.paramObj.ywbh){
			this.getZdAndYw()
		}else{
			this.checkIfEdit()
		}
	},
	methods: {
		//设置标题
		setTitle(){
			if(this.paramObj.type && this.paramObj.type == 'zyxx'){
				this.$setAppBar("宗地详情")
			}else if(this.ywxh == 7873||this.ywxh == 7878){
				this.$setAppBar("宗地新建详情")
			}else if(this.ywxh == 7883||this.ywxh == 7888){
				this.$setAppBar("宗地注销详情")
			}
		},
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.zdxh){
				if(this.paramObj.type==='zyfk'){
					postData.zyxh = this.paramObj.zdxh
					zy_queryFkxx("zd",this.ywxh,postData).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							this.fixZdtzm(resp.rows)
						}
						this.checkIfEdit()
					})
				}else{
					zy_query("zd", {zdxh: this.paramObj.zdxh}).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							this.fixZdtzm(resp.rows)
						}
						this.checkIfEdit()
					})
				}
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
				zy_queryywdetail('zd',postData).then(resp => {
					console.log('页面初始化数据',resp)
					//获取数据并校验数据
					this.yw_obj = resp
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
		},
		//校验是否编辑
		checkIfEdit(){
			Vue.prototype.if_entered_detail = true;
			if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if(this.ywxh == 7873){
					this.is_show_btn=true
					this.isAdd = true
				}
			}else if(this.ywxh == 7883 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
				this.is_show_btn=true
			}else if(this.ywxh == 7873 && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
				let obj = {}
				this.bussinfoItems.push(obj)
				this.is_show_btn = true
				this.isAdd = true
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
				   ywbh: this.yw_obj.ywbh,
				   zd: objList
			   }
			   zy_add('zd',postData).then(resp => {
					// this.$router.back();
					this.yw_obj = resp
					if(resp && resp.zd && resp.zd.length>0){
						this.fixZdtzm(resp.zd)
					}
					this.$message.success("操作成功")
			   }).catch((err) => {
				    for(let i=0;i<objList.length;i++){
						let tzm = objList[i].zdtzm
						if(tzm && tzm.length>1){
							this.bussinfoItems[i].zdtzm = tzm.substring(tzm.length - 1)
						}
					}
			   })
			} else {
			    this.$message.error('输入校验不合格!')
			}
		},
		//注销
		cancel(){
			const postData = {
			   ywxh: this.ywxh,
			   ywbh: this.yw_obj.ywbh,
			   zd: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('zd',postData).then(resp => {
				this.$router.back();
				this.$message.success("操作成功")
			})
		}
	}
};
</script>
<style>

</style>
