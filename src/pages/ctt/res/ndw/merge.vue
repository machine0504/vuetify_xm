<template>
	<v-container fluid>
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 合并前 -->
		<template>
			<div class="bit-title">
				<bit-title title="合并前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(dwItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-dw :dw="dwItem" class_in="pa-0 px-2"></bit-res-dw>
				</v-card-text>
			</v-card>
		</template>
		<!-- 合并后 -->
		<template>
			<div class="bit-title">
				<bit-title title="合并后"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<!-- <v-card class="mb-5 blue lighten-5" v-for="(zhItem,i) in newItems" :key="i"> -->
				<v-card class="mb-5 blue lighten-5">
					<v-card-text>
						<bit-res-dw :dw="dw" class_in="pa-0 px-2" :ifEdit="is_btn_hb"></bit-res-dw>	
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_btn_hb" color="primary" @click="mergeSave()">保存</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>
	</v-container>
</template>

<script>

	import {
		zy_queryywdetail,zyMerge
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			is_btn_hb: false,
			dw: {}, //合并后单位
			oldItems: [], //合并前
			valid: true, //form表单校验结果
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: {},
			yw_obj:{},
		}),
		created() {
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl


			//资源列表过来的  或者业务列表的详细过来
			if(!this.paramObj.ywbh){
				//获取待合并信息
				this.oldItems = this.$store.state.CTTYw.base.array;
				console.log('获取待合并信息',this.oldItems)
				let lsList = this.oldItems
				for (let item of lsList) {
					if (!item.lx[0]) {
						item.lx[0] = {};
					} else {
					}
				}
				//默认将第一个待合并信息复制到合并后的
				this.dw = JSON.parse(JSON.stringify(lsList[0]))
				this.dw.ywbh = null;
				this.dw.dwxh = null;
				this.checkIfEdit()
			}else{
				this.getZdAndYw()
			}

		},
		computed: {},
		watch: {},
		methods: {
			//查询数据
			getZdAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
				}
				zy_queryywdetail('dw',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.dws && resp.dws.length>0){
						let dws = resp.dws[0]
						if(dws.olddw){
							for (let item of dws.olddw) {
								if (!item.lx[0]) {//不存在联系
									item.lx[0] = {};
								} else {
									// console.log("存在联系");
								}
							}
							this.oldItems=dws.olddw
						}
						if(dws.dw){
							if(!dws.dw[0].lx || dws.dw[0].lx.length<1){
								dws.dw[0].lx=[{}]
							}
							this.dw=dws.dw[0]
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if (this.ywxh == 7673) {
					this.is_btn_hb = true;
				}
			},
			/**
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.resetValidation()
				setTimeout(() => {
					this.$refs.form.validate()
					if (this.valid) {
						let pData = {
							ywxh: this.ywdl,
							ywbh:this.yw_obj.ywbh,
							"dws":[{
								"olddw": this.oldItems,
								"dw": [this.dw]
							}]
						}

						zyMerge('dw', pData).then(resp => {
							console.log(resp)
							this.yw_obj=resp
							this.dw = resp.dws[0].dw[0]
							this.$router.back();
							this.$message.success("合并成功");
						}).catch((err) => {
							//this.$message.error(err);
						});
					} else {
						this.$message.error("输入校验不合格!");
					}
				},200)	
			}

		},
	}
</script>
<style>
</style>
