<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 地籍子区信息 -->
		<template>
			<div class="bit-title"><bit-title title="地籍子区信息"></bit-title></div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(djzqItem,i) in bussinfoItems" :key="i">
					<v-card-text>
						<bit-res-djzq :djzq="djzqItem" :ywbh="yw_obj.ywbh" :ifEdit="isAdd" :isAdd="isAdd"></bit-res-djzq>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col v-if="is_show_btn" class="d-flex justify-space-around" cols="12">
			<v-btn v-if="ywxh==7823" x-large color="primary" @click="save()">
				保存
			</v-btn>
			<v-btn v-if="ywxh==7833" x-large color="primary" @click="cancel()">
				注销
			</v-btn>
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
    name: 'djzqDetail',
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
        console.log('进入详细页面')
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		this.ywxh = this.paramObj.ywxh
		this.setTitle()
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.djzqxh || this.paramObj.ywbh){
			this.getdjzqAndYw()
		}else{
			this.checkIfEdit()
		}
	},
	methods: {
		//设置标题
		setTitle(){
			if(this.paramObj.type && this.paramObj.type == 'zyxx'){
				this.$setAppBar("地籍子区详情")
			}else if(this.ywxh == 7873||this.ywxh == 7878){
				this.$setAppBar("地籍子区新建详情")
			}else if(this.ywxh == 7883||this.ywxh == 7888){
				this.$setAppBar("地籍子区注销详情")
			}
		},
		//查询数据
		getdjzqAndYw(){
			let postData = {}
			if(this.paramObj.djzqxh){
				if(this.paramObj.type==='zyfk'){
					postData.zyxh = this.paramObj.djzqxh
					zy_queryFkxx("djzq",this.ywxh,postData).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							this.fixdjzqtzm(resp.rows)
						}
						this.checkIfEdit()
					})
				}else{
					zy_query("djzq", {djzqxh: this.paramObj.djzqxh}).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							this.fixdjzqtzm(resp.rows)
						}
						this.checkIfEdit()
					})
				}
				
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
				zy_queryywdetail('djzq',postData).then(resp => {
					console.log('页面初始化数据',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.djzq && resp.djzq.length>0){
						this.fixdjzqtzm(resp.djzq)
					}
					this.checkIfEdit()
				})
			}
		},
		//处理后台返回的数据中的地籍子区特征码字段
		fixdjzqtzm(lsList){
			this.bussinfoItems=[]
			for (let i=0;i < lsList.length;i++){
				let obj = lsList[i]
				let tzm = obj.djzqtzm
				if(tzm && tzm.length==2){
					obj.djzqtzm1 = tzm.substring(0,1)
					obj.djzqtzm = tzm.substring(1)
				}else{
					obj.djzqtzm1 = ''
				}
				this.bussinfoItems.push(obj)
			}
		},
		//校验是否编辑
		checkIfEdit(){
			Vue.prototype.if_entered_detail = true;
			if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if(this.ywxh == 7823){
					this.is_show_btn=true
					this.isAdd = true
				}
			}else if(this.ywxh == 7833 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
				this.is_show_btn=true
			}else if(this.ywxh == 7823 && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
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
					if(obj.djzqtzm1 && obj.djzqtzm){
						obj.djzqtzm = obj.djzqtzm1+obj.djzqtzm
					}
					objList.push(obj)
				}
			   const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.yw_obj.ywbh,
				   djzq: objList
			   }
			   zy_add('djzq',postData).then(resp => {
					this.$router.back();
					this.$message.success("操作成功")
			   }).catch((err) => {
				    for(let i=0;i<objList.length;i++){
						let tzm = objList[i].djzqtzm
						if(tzm && tzm.length>1){
							this.bussinfoItems[i].djzqtzm = tzm.substring(tzm.length - 1)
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
			   djzq: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('djzq',postData).then(resp => {
				this.$router.back();
				this.$message.success("操作成功")
			})
		}
	}
};
</script>
<style>

</style>
