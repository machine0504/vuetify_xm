<template>
	<div class="page-detail pa-3">
	<!-- 业务基本信息 -->
	<bit-hd :data="yw_obj"></bit-hd>
	<template>
		<div class="bit-title">
			<bit-title title="拆分前"></bit-title>
		</div>
		<v-card class="mb-6">
			<v-card-text>
				<bit-res-dw :dw="dw" class_in="pa-0 px-2"></bit-res-dw>
			</v-card-text>
		</v-card>
	</template>
	<!-- 拆分后 -->
	<template>
		<div class="bit-title">
			<bit-title title="拆分后">
				<template v-if="is_show_btn" slot="btn">
					<v-btn class="add-btn" depressed text color="primary" @click="addNew">
						<v-icon size="36">mdi-plus-circle</v-icon>
					</v-btn>
				</template>
			</bit-title>
		</div>
		<v-form ref="form" v-model="valid">
			<v-card class="mb-5 blue lighten-5" v-for="(dwItem,i) in newItems" :key="i">
				<v-btn v-if="is_show_btn" class="del-btn" depressed text color="error" @click="delItem(i)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
				<v-card-text>
					<bit-res-dw :dw="dwItem" class_in="pa-0 px-2" :ifEdit="is_show_btn"></bit-res-dw>	
				</v-card-text>
			</v-card>
		</v-form>
	</template>
	<!-- 按钮区 -->
	<v-col class="d-flex justify-space-around" cols="12">
		<v-btn v-if="is_show_btn" color="primary" @click="splitSave()">保存</v-btn>
		<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
	</v-col>
	</div>
</template>

<script>

	import {
		zy_query,
		zy_queryywdetail,
		zySplit
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			is_show_btn: false,
			dw: {
				lx:[{
					lxs: "",
					lxshi: "",
					lxqx: "",
				}]
			}, //拆分前
			newItems: [], //拆分后
			valid: true, //form表单校验结果
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: {},
			yw_obj:{},
		}),
		created() {
			this.$getTop()
			this.paramObj = this.$bit.router.get(this);
			console.log(this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl

			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.item && this.paramObj.item.dwxh){
				let postData = {
					dwxh: this.paramObj.item.dwxh
				}
				zy_query('dw', postData).then(resp => {
					//获取数据并校验数据
					if(resp && resp.rows && resp.rows.length>0){
						
						this.yw_obj = resp
						this.dw = resp.rows[0];
						this.dw.lx[0] = this.dw.lx[0] ? this.dw.lx[0] : {};
						//默认将原单位信息复制两份到拆分后的单位
						let newDw1 = JSON.parse(JSON.stringify(this.dw));
						newDw1.dwxh = null;
						this.newItems.push(newDw1);
						let newDw2 = JSON.parse(JSON.stringify(this.dw));
						newDw2.dwxh = null;
						this.newItems.push(newDw2);
					}
				})
				this.checkIfEdit()
			}else{
				this.getZdAndYw()
			}

		},
		computed: {
		},
		watch: {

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
				zy_queryywdetail('dw',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.dws && resp.dws.length>0){
						let dws = resp.dws[0]
						if(dws.olddw && dws.olddw.length>0){
							this.dw=dws.olddw[0]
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
				if(this.ywxh == 7683){
					this.is_show_btn = true
				}
			},
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newDw1 = JSON.parse(JSON.stringify(this.dw));
					newDw1.dwxh = null;
					this.newItems.push(newDw1);
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
			},
			/**
			 * 拆分
			 */
			splitSave() {
				console.log("发送数据", this.newItems);
				//校验
				this.$refs.form.resetValidation()
				setTimeout(() => {
					this.$refs.form.validate()
					if (this.valid) {
						if(this.newItems.length < 2){
							this.$message.error("拆分后的单位不应少于2个，请确认")
							return false
						}
						let pData = {
							ywxh: this.ywdl,
							ywbh:this.yw_obj.ywbh,
							"dws":[{
								"olddw": [this.dw],
								"dw": this.newItems
							}]
						}

						zySplit('dw', pData).then(resp => {
							console.log(resp)
							this.yw_obj=resp
							this.newItems = resp.dws[0].dw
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
		},
	}
</script>
<style>
	.add-btn{
		min-width: initial !important;
		padding: 0 !important;
	}
	.del-btn{
		position: absolute;
		right: 5px;
		top: 2px;
		z-index: 1;
		min-width: initial !important;
		padding: 0 !important;
	}
</style>
