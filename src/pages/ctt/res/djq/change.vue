<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 变更前 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(djqItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-djq :djq="djqItem"></bit-res-djq>
				</v-card-text>
			</v-card>
		</template>
		<!-- 变更后 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更后"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(djqItem,i) in newItems" :key="i">
					<v-card-text>
						<bit-res-djq :djq="djqItem" :ywbh="yw_obj.ywbh" :ifEdit="is_show_btn"></bit-res-djq>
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
				//获取待变更地籍区信息
				if(this.paramObj.item&&this.paramObj.item.djqxh){
					let lsList = []
					lsList.push(this.paramObj.item)
					this.oldItems=this.fixdjqtzm(lsList)
					//默认将原地籍区信息复制到变更后的地籍区
					let newObj  = JSON.parse(JSON.stringify(this.oldItems[0]))
					newObj.djqxh = null
					newObj.ywbh = null;
					newObj.djqslt = null
					newObj.djqyxt = null
					this.newItems.push(newObj)
				}else{
					this.$message.error("列表界面至变更详情界面数据为空,请核实")
				}
				this.checkIfEdit()
			}else{
				this.getdjqAndYw()
			}
		},
		methods: {
			//查询数据
			getdjqAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
					return false
				}
				zy_queryywdetail('djq',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.djqs && resp.djqs.length>0){
						let djqs = resp.djqs[0]
						if(djqs.olddjq){
							this.oldItems=this.fixdjqtzm(djqs.olddjq)
						}
						if(djqs.djq){
							this.newItems=this.fixdjqtzm(djqs.djq)
						}
					}
					this.checkIfEdit()
				})
			},
			//处理后台返回的数据中的地籍区特征码字段
			fixdjqtzm(lsList){
				for (let i=0;i < lsList.length;i++){
					let tzm = lsList[i].djqtzm
					if(tzm && tzm.length==2){
						lsList[i].djqtzm1 = tzm.substring(0,1)
						lsList[i].djqtzm = tzm.substring(1)
					}else{
						lsList[i].djqtzm1 = ''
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
						if(obj.djqtzm1 && obj.djqtzm){
							obj.djqtzm = obj.djqtzm1+obj.djqtzm
						}
						objList.push(obj)
					}
					let pData = {
						ywxh: this.ywdl,
						ywbh: this.yw_obj.ywbh,
						"djqs":[{
							"olddjq": this.oldItems,
							"djq": objList,
						}]
					}
					zyChange('djq', pData).then(resp => {
						console.log(resp)
						// if(resp && resp.djqs && resp.djqs.length>0){
						// 	this.yw_obj = resp
						// 	let djqs = resp.djqs[0]
						// 	if(djqs.djq){
						// 		this.newItems=this.fixdjqtzm(djqs.djq)
						// 	}
						// }
						this.$router.back();
						this.$message.success("操作成功");
					}).catch((err) => {
						for(let i=0;i<objList.length;i++){
							let tzm = objList[i].djqtzm
							if(tzm && tzm.length>1){
								this.newItems[i].djqtzm = tzm.substring(tzm.length - 1)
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
