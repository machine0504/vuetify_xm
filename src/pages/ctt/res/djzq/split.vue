<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 拆分前 -->
		<template>
			<div class="bit-title">
				<bit-title title="拆分前"></bit-title>
			</div>
			<v-card class="mb-6">
				<v-card-text>
					<bit-res-djzq :djzq="bussinfo"></bit-res-djzq>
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
				<v-card class="mb-5 blue lighten-5" v-for="(djzqItem,i) in newItems" :key="i">
					<v-btn v-if="is_show_btn" class="del-btn" depressed text color="error" @click="delItem(i)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
					<v-card-text>
						<bit-res-djzq :djzq="djzqItem" :ywbh="yw_obj.ywbh" :ifEdit="is_show_btn"></bit-res-djzq>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col v-if="is_show_btn" class="d-flex justify-space-around" cols="12">
			<v-btn x-large color="primary" @click="splitSave()">
				保存
			</v-btn>
		</v-col>
	</div>
</template>

<script>
	import {zy_queryywdetail,zySplit} from '@/apis/ctt-yw/zy.js'
	export default {
        name: 'djzqSplit',
		data: () => ({
			is_show_btn: false,
			bussinfo: {}, //拆分前
			newItems: [], //拆分后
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
			if(this.paramObj.type == 'zycf'){
				//获取待拆分地籍子区信息
				if(this.paramObj.item.djzqxh){
					let obj = this.paramObj.item
					let tzm = obj.djzqtzm
					if(tzm&&tzm.length==2){
						obj.djzqtzm1 = tzm.substring(0,1)
						obj.djzqtzm = tzm.substring(1)
					}else{
						obj.djzqtzm1 = ''
					}
					this.bussinfo = obj
					//默认将原幢信息复制两份到拆分后的幢
					let newdjzq1 = JSON.parse(JSON.stringify(this.bussinfo));
					newdjzq1.ywbh = null;
					newdjzq1.djzqxh = null;
					newdjzq1.djzqdjdydm = null;
					newdjzq1.djzqdm = null;
					newdjzq1.jfcslt = null
					newdjzq1.jfcyxt = null
					this.newItems.push(newdjzq1);
					let newdjzq2 = JSON.parse(JSON.stringify(this.bussinfo));
					newdjzq2.ywbh = null;
					newdjzq2.djzqxh = null;
					newdjzq2.djzqdjdydm = null;
					newdjzq2.djzqdm = null;
					newdjzq2.jfcslt = null
					newdjzq2.jfcyxt = null
					this.newItems.push(newdjzq2);
				}else{
					this.$message.error("列表界面至拆分详情界面数据为空,请核实")
				}
				this.checkIfEdit()
			}else{
				this.getdjzqAndYw()
			}
		},
		watch: {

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
						if(djzqs.olddjzq && djzqs.olddjzq.length>0){
							let objList=this.fixdjzqtzm(djzqs.olddjzq)
							if(objList&&objList.length>0){
								this.bussinfo=objList[0]
							}
						}
						if(djzqs.djzq){
							this.newItems=this.fixdjzqtzm(djzqs.djzq)
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7863){
						this.is_show_btn=true
					}
				}else if(this.paramObj.type == 'zycf'){//拆分first
					this.is_show_btn=true
				}else{
					this.is_show_btn=false
				}
			},
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newdjzq1 = JSON.parse(JSON.stringify(this.bussinfo));
					newdjzq1.ywbh = null;
					newdjzq1.djzqxh = null;
					newdjzq1.djzqdjdydm = null;
					newdjzq1.djzqdm = null;
					newdjzq1.jfcslt = null
					newdjzq1.jfcyxt = null
					this.newItems.push(newdjzq1);
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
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
			 * 拆分
			 */
			splitSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.newItems.length < 2){
						this.$message.error("拆分后的地籍子区不应少于2个，请确认")
						return false
					}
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
						ywbh:this.yw_obj.ywbh,
						"djzqs":[{
							"olddjzq": [this.bussinfo],
							"djzq": objList
						}]
					}
					zySplit('djzq', pData).then(resp => {
						// this.yw_obj=resp
						// this.newItems = this.fixdjzqtzm(resp.djzqs[0].djzq)
						this.$router.back();
						this.$message.success("操作成功");
					}).catch((err) => {
						for(let i=0;i<objList.length;i++){
							let tzm = objList[i].djzqtzm
							if(tzm && tzm.length>1){
								this.newItems[i].djzqtzm = tzm.substring(tzm.length - 1)
								console.log('地籍子区特征码2:',this.newItems[i].djzqtzm)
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
