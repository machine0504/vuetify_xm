<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 变更前 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(djzqItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-djzq :djzq="djzqItem"></bit-res-djzq>
				</v-card-text>
			</v-card>
		</template>
		<!-- 变更后 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更后"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(djzqItem,i) in newItems" :key="i">
					<v-card-text>
						<bit-res-djzq :djzq="djzqItem" :ywbh="yw_obj.ywbh" :ifEdit="is_show_btn"></bit-res-djzq>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col v-if="is_show_btn" class="d-flex justify-space-around" cols="12">
			<v-btn x-large color="primary" @click="change()">
				保存
			</v-btn>
		</v-col>
	</div>
</template>

<script>
	import {zy_queryywdetail,zyChange} from '@/apis/ctt-yw/zy.js'
	export default {
        name: 'djzqChange',
		data: () => ({
			is_show_btn: false,
			oldItems: [], //变更前
			newItems: [], //变更后
			valid: true, //form表单校验结果
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{}
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type == 'zybg'){
				//获取待变更地籍子区信息
				if(this.paramObj.item&&this.paramObj.item.djzqxh){
					let lsList = []
					lsList.push(this.paramObj.item)
					this.oldItems=this.fixdjzqtzm(lsList)
					//默认将原地籍子区信息复制到变更后的地籍子区
					let newObj  = JSON.parse(JSON.stringify(this.oldItems[0]))
					newObj.djzqxh = null
					newObj.ywbh = null
					newObj.jfcslt = null
					newObj.jfcyxt = null
					this.newItems.push(newObj)
				}else{
					this.$message.error("列表界面至变更详情界面数据为空,请核实")
				}
				this.checkIfEdit()
			}else{
				this.getdjzqAndYw()
			}
		},
		methods: {
			//查询数据
			getdjzqAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
					return false
				}
				zy_queryywdetail('djzq',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.djzqs && resp.djzqs.length>0){
						let djzqs = resp.djzqs[0]
						if(djzqs.olddjzq){
							this.oldItems=this.fixdjzqtzm(djzqs.olddjzq)
						}
						if(djzqs.djzq){
							this.newItems=this.fixdjzqtzm(djzqs.djzq)
						}
					}
					this.checkIfEdit()
				})
			},
			//处理后台返回的数据中的地籍子区特征码字段
			fixdjzqtzm(lsList){
				for (let i=0;i < lsList.length;i++){
					let tzm = lsList[i].djzqtzm
					if(tzm && tzm.length==2){
						lsList[i].djzqtzm1 = tzm.substring(0,1)
						lsList[i].djzqtzm = tzm.substring(1)
					}else{
						lsList[i].djzqtzm1 = ''
					}
				}
				return lsList
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					this.is_show_btn=true
				}else if(this.paramObj.type == 'zybg'){//变更
					this.is_show_btn=true
				}else{
					this.is_show_btn=false
				}
			},
			/**
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					let objList = []
					for(let i=0;i<this.newItems.length;i++){
						let obj = this.newItems[i]
						if(obj.djzqtzm1 && obj.djzqtzm){
							obj.djzqtzm = obj.djzqtzm1+obj.djzqtzm
						}
						objList.push(obj)
					}
					let pData = {
						ywxh: this.ywdl,
						ywbh: this.yw_obj.ywbh,
						"djzqs":[{
							"olddjzq": this.oldItems,
							"djzq": objList,
						}]
					}
					zyChange('djzq', pData).then(resp => {
						console.log(resp)
						// if(resp && resp.djzqs && resp.djzqs.length>0){
						// 	this.yw_obj = resp
						// 	let djzqs = resp.djzqs[0]
						// 	if(djzqs.djzq){
						// 		this.newItems=this.fixdjzqtzm(djzqs.djzq)
						// 	}
						// }
						this.$router.back();
						this.$message.success("操作成功");
					}).catch((err) => {
						for(let i=0;i<objList.length;i++){
							let tzm = objList[i].djzqtzm
							if(tzm && tzm.length>1){
								this.newItems[i].djzqtzm = tzm.substring(tzm.length - 1)
							}
						}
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
