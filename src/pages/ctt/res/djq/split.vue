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
					<bit-res-djq :djq="bussinfo"></bit-res-djq>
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
				<v-card class="mb-5 blue lighten-5" v-for="(djqItem,i) in newItems" :key="i">
					<v-btn v-if="is_show_btn" class="del-btn" depressed text color="error" @click="delItem(i)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
					<v-card-text>
						<bit-res-djq :djq="djqItem" :ywbh="yw_obj.ywbh" :ifEdit="is_show_btn"></bit-res-djq>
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
				//获取待拆分地籍区信息
				if(this.paramObj.item.djqxh){
					let obj = this.paramObj.item
					let tzm = obj.djqtzm
					if(tzm&&tzm.length==2){
						obj.djqtzm1 = tzm.substring(0,1)
						obj.djqtzm = tzm.substring(1)
					}else{
						obj.djqtzm1 = ''
					}
					this.bussinfo = obj
					//默认将原幢信息复制两份到拆分后的幢
					let newdjq1 = JSON.parse(JSON.stringify(this.bussinfo));
					newdjq1.ywbh = null;
					newdjq1.djqxh = null;
					newdjq1.djqdjdydm = null;
					newdjq1.djqdm = null;
					newdjq1.djqslt = null;
					newdjq1.djqyxt = null;
					this.newItems.push(newdjq1);
					let newdjq2 = JSON.parse(JSON.stringify(this.bussinfo));
					newdjq2.ywbh = null;
					newdjq2.djqxh = null;
					newdjq2.djqdjdydm = null;
					newdjq2.djqdm = null;
					newdjq2.djqslt = null;
					newdjq2.djqyxt = null;
					this.newItems.push(newdjq2);
				}else{
					this.$message.error("列表界面至拆分详情界面数据为空,请核实")
				}
				this.checkIfEdit()
			}else{
				this.getdjqAndYw()
			}
		},
		watch: {

		},
		methods: {
			//查询数据
			getdjqAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
				}
				zy_queryywdetail('djq',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.djqs && resp.djqs.length>0){
						let djqs = resp.djqs[0]
						if(djqs.olddjq && djqs.olddjq.length>0){
							let objList=this.fixdjqtzm(djqs.olddjq)
							if(objList&&objList.length>0){
								this.bussinfo=objList[0]
							}
						}
						if(djqs.djq){
							this.newItems=this.fixdjqtzm(djqs.djq)
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7813){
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
					let newdjq1 = JSON.parse(JSON.stringify(this.bussinfo));
					newdjq1.ywbh = null;
					newdjq1.djqxh = null;
					newdjq1.djqdjdydm = null;
					newdjq1.djqdm = null;
					newdjq1.djqslt = null;
					newdjq1.djqyxt = null;
					this.newItems.push(newdjq1);
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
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
			/**
			 * 拆分
			 */
			splitSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.newItems.length < 2){
						this.$message.error("拆分后的地籍区不应少于2个，请确认")
						return false
					}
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
						ywbh:this.yw_obj.ywbh,
						"djqs":[{
							"olddjq": [this.bussinfo],
							"djq": objList
						}]
					}
					zySplit('djq', pData).then(resp => {
						// this.yw_obj=resp
						// this.newItems = this.fixdjqtzm(resp.djqs[0].djq)
						this.$router.back();
						this.$message.success("操作成功");
					}).catch((err) => {
						for(let i=0;i<objList.length;i++){
							let tzm = objList[i].djqtzm
							if(tzm && tzm.length>1){
								this.newItems[i].djqtzm = tzm.substring(tzm.length - 1)
								console.log('地籍区特征码2:',this.newItems[i].djqtzm)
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
