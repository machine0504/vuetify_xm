<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<template>
			<div class="bit-title">
				<bit-title title="变更前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(dwItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-dw :dw="dwItem" class_in="pa-0 px-2"></bit-res-dw>
				</v-card-text>
			</v-card>
		</template>
		<template>
			<div class="bit-title">
				<bit-title title="变更后"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(dwItem,i) in newItems" :key="i">
					<v-card-text>
						<bit-res-dw :dw="dwItem" class_in="pa-0 px-2" :ifEdit="is_show_btn"></bit-res-dw>	
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_show_btn"  color="primary" @click="change()">
				保存
			</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>
	</div>
</template>

<script>
	import {zy_queryywdetail,zyChange,zy_query} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			is_show_btn: false,
			oldItems: [],//变更前
			newItems: [], //变更后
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
			if(this.paramObj.item && this.paramObj.item.dwxh){
				console.log('待变更详细item',this.paramObj.item)
				let postData = {}
				postData.dwxh = this.paramObj.item.dwxh
				zy_query('dw',postData).then(resp => {
					console.log('待变更详细请求后台返回的参数',resp)
					if(resp && resp.rows && resp.rows.length>0){
						this.yw_obj = resp
						this.oldItems = resp.rows
						this.newItems = resp.rows
					}
				})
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
				zy_queryywdetail('dw',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.dws && resp.dws.length>0){
						let dws = resp.dws[0]
						if(dws.olddw){
							this.oldItems=dws.olddw
						}
						if(dws.dw){
							this.newItems=dws.dw
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.ywxh == 7663){
					this.is_show_btn = true
				}
			},
			/**
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.resetValidation()
				setTimeout(() => {
					this.$refs.form.validate()
					console.log('变更数据:',this.newItems)
					/* this.newItems[0].dwxh=null; */
					if (this.valid) {
						let pData = {
							ywxh: this.ywdl,
							ywbh: this.yw_obj.ywbh,
							"dws":[{
								"olddw": this.oldItems,
								"dw": this.newItems,
							}]
						}
						zyChange('dw', pData).then(resp => {
							console.log('变更成功返回数据：',resp)
							this.yw_obj = resp
							this.$router.back();
							this.$message.success("操作成功");
						}).catch((err) => {
							//this.$message.error(err);
						});

					} else {
						this.$message.error("输入校验不合格!");
					}
				},200)	
			}
		}
	}
</script>
<style>
</style>
