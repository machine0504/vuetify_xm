<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 合并前 -->
		<template>
			<div class="bit-title">
				<bit-title title="合并前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(zdItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-zd :zd="zdItem"></bit-res-zd>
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
						<bit-res-zd :zd="bussinfo" :ywbh="yw_obj.ywbh" :ifEdit="is_show_btn"></bit-res-zd>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_show_btn" color="primary" @click="mergeSave()">保存</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>
	</div>
</template>

<script>
	import { zy_queryywdetail,zyMerge } from '@/apis/ctt-yw/zy.js'
	export default {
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
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type == 'zyhb'){
				//vuex获取待合并宗地信息
				let lsList = this.$store.state.CTTYw.zy.origins
				this.oldItems=this.fixZdtzm(lsList)
				//默认将第一个待合并户信息复制到合并后的户
				this.bussinfo = JSON.parse(JSON.stringify(this.oldItems[0]))
				this.bussinfo.ywbh = null;
				this.bussinfo.zdxh = null;
				this.bussinfo.zddjdydm = null;
				this.bussinfo.zddm = null;
				this.bussinfo.zl = null;
				this.bussinfo.zdslt = null
				this.bussinfo.zdyxt = null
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
							let objList=this.fixZdtzm(zds.zd)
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
					if(this.ywxh == 7903){
						this.is_show_btn = true
					}
				}else if(this.paramObj.type == 'zyhb'){//新建first
					this.is_show_btn = true
				}else{
					this.is_show_btn = false
				}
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
			/**
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.bussinfo.zdtzm1 && this.bussinfo.zdtzm){
						this.bussinfo.zdtzm = this.bussinfo.zdtzm1+this.bussinfo.zdtzm
					}
					let pData = {
						ywxh: this.ywdl,
						ywbh:this.yw_obj.ywbh,
						"zds":[{
							"oldzd": this.oldItems,
							"zd": [this.bussinfo]
						}]
					}
					zyMerge('zd', pData).then(resp => {
						// this.$router.back();
						this.yw_obj=resp
						if(resp.zds[0].zd){
							let objList=this.fixZdtzm(resp.zds[0].zd)
							if(objList&&objList.length>0){
								this.bussinfo=objList[0]
							}
						}
						this.$message.success("操作成功");
					}).catch((err) => {
						let tzm = this.bussinfo.zdtzm
						if(tzm && tzm.length>1){
							this.bussinfo.zdtzm = tzm.substring(tzm.length - 1)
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
