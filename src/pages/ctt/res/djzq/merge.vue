<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 合并前 -->
		<template>
			<div class="bit-title">
				<bit-title title="合并前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(djzqItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-djzq :djzq="djzqItem"></bit-res-djzq>
				</v-card-text>
			</v-card>
		</template>
		<!-- 合并后 -->
		<template>
			<div class="bit-title">
				<bit-title title="合并后"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5">
					<v-card-text>
						<bit-res-djzq :djzq="bussinfo" :ywbh="yw_obj.ywbh" :ifEdit="is_show_btn"></bit-res-djzq>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col v-if="is_show_btn" class="d-flex justify-space-around" cols="12">
			<v-btn x-large color="primary" @click="mergeSave()">
				保存
			</v-btn>
		</v-col>
	</div>
</template>

<script>
	import { zy_queryywdetail,zyMerge } from '@/apis/ctt-yw/zy.js'
	export default {
        name: 'djzqMerge',
		data: () => ({
			is_show_btn: false,
			bussinfo: {}, //合并后
			oldItems: [], //合并前
			valid: true, //form表单校验结果
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type == 'zyhb'){
				//vuex获取待合并地籍子区信息
				let lsList = this.$store.state.CTTYw.zy.origins
				this.oldItems=this.fixdjzqtzm(lsList)
				//默认将第一个待合并户信息复制到合并后的户
				this.bussinfo = JSON.parse(JSON.stringify(this.oldItems[0]))
				this.bussinfo.ywbh = null;
				this.bussinfo.djzqxh = null;
				this.bussinfo.djzqdjdydm = null;
				this.bussinfo.djzqdm = null;
				this.bussinfo.jfcslt = null
				this.bussinfo.jfcyxt = null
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
							let objList=this.fixdjzqtzm(djzqs.djzq)
							if(objList&&objList.length>0){
								this.bussinfo=objList[0]
							}
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7803){
						this.is_show_btn = true
					}
				}else if(this.paramObj.type == 'zyhb'){//新建first
					this.is_show_btn = true
				}else{
					this.is_show_btn = false
				}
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
			/**
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.bussinfo.djzqtzm1 && this.bussinfo.djzqtzm){
						this.bussinfo.djzqtzm = this.bussinfo.djzqtzm1+this.bussinfo.djzqtzm
					}
					let pData = {
						ywxh: this.ywdl,
						ywbh:this.yw_obj.ywbh,
						"djzqs":[{
							"olddjzq": this.oldItems,
							"djzq": [this.bussinfo]
						}]
					}
					zyMerge('djzq', pData).then(resp => {
						this.$router.back();
						this.$message.success("操作成功");
					}).catch((err) => {
						let tzm = this.bussinfo.djzqtzm
						if(tzm && tzm.length>1){
							this.bussinfo.djzqtzm = tzm.substring(tzm.length - 1)
						}
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		},
	}
</script>
<style>
</style>
