<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 变更前 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(zdItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-zd :zd="zdItem"></bit-res-zd>
				</v-card-text>
			</v-card>
		</template>
		<!-- 变更后 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更后"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(zdItem,i) in newItems" :key="i">
					<v-card-text>
						<bit-res-zd :ywbh="yw_obj.ywbh" :zd="zdItem" :ifEdit="is_show_btn"></bit-res-zd>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_show_btn" color="primary" @click="change()">保存</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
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
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type == 'zybg'){
				//获取待变更宗地信息
				if(this.paramObj.item&&this.paramObj.item.zdxh){
					let lsList = []
					lsList.push(this.paramObj.item)
					this.oldItems=this.fixZdtzm(lsList)
					//默认将原宗地信息复制到变更后的宗地
					let newObj  = JSON.parse(JSON.stringify(this.oldItems[0]))
					newObj.zdxh = null
					newObj.zl = null
					newObj.zdslt = null
					newObj.zdyxt = null
					this.newItems.push(newObj)
				}else{
					this.$message.error("列表界面至变更详情界面数据为空,请核实")
				}
				this.checkIfEdit()
			}else{
				this.getZdAndYw()
			}
		},
		methods: {
			//查询数据
			getZdAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
					return false
				}
				zy_queryywdetail('zd',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.zds && resp.zds.length>0){
						let zds = resp.zds[0]
						if(zds.oldzd){
							this.oldItems=this.fixZdtzm(zds.oldzd)
						}
						if(zds.zd){
							this.newItems=this.fixZdtzm(zds.zd)
						}
					}
					this.checkIfEdit()
				})
			},
			//处理后台返回的数据中的宗地特征码字段
			fixZdtzm(lsList){
				for (let i=0;i < lsList.length;i++){
					let tzm = lsList[i].zdtzm
					if(tzm && tzm.length==2){
						lsList[i].zdtzm1 = tzm.substring(0,1)
						lsList[i].zdtzm = tzm.substring(1)
					}else{
						lsList[i].zdtzm1 = ''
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
						if(obj.zdtzm1 && obj.zdtzm){
							obj.zdtzm = obj.zdtzm1+obj.zdtzm
						}
						objList.push(obj)
					}
					let pData = {
						ywxh: this.ywdl,
						ywbh: this.yw_obj.ywbh,
						"zds":[{
							"oldzd": this.oldItems,
							"zd": objList,
						}]
					}
					zyChange('zd', pData).then(resp => {
						console.log(resp)
						if(resp && resp.zds && resp.zds.length>0){
							this.yw_obj = resp
							let zds = resp.zds[0]
							if(zds.zd){
								this.newItems=this.fixZdtzm(zds.zd)
							}
						}
						// this.$router.back();
						this.$message.success("操作成功");
					}).catch((err) => {
						for(let i=0;i<objList.length;i++){
							let tzm = objList[i].zdtzm
							if(tzm && tzm.length>1){
								this.newItems[i].zdtzm = tzm.substring(tzm.length - 1)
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
