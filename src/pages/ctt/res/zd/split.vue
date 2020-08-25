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
					<bit-res-zd :zd="bussinfo"></bit-res-zd>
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
				<v-card class="mb-5 blue lighten-5" v-for="(zdItem,i) in newItems" :key="i">
					<v-btn v-if="is_show_btn" class="del-btn" depressed text color="error" @click="delItem(i)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
					<v-card-text>
						<bit-res-zd :zd="zdItem" :ywbh="yw_obj.ywbh" :ifEdit="is_show_btn"></bit-res-zd>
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
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type == 'zycf'){
				//获取待拆分宗地信息
				if(this.paramObj.item.zdxh){
					let obj = this.paramObj.item
					let tzm = obj.zdtzm
					if(tzm&&tzm.length==2){
						obj.zdtzm1 = tzm.substring(0,1)
						obj.zdtzm = tzm.substring(1)
					}else{
						obj.zdtzm1 = ''
					}
					this.bussinfo = obj
					//默认将原幢信息复制两份到拆分后的幢
					let newzd1 = JSON.parse(JSON.stringify(this.bussinfo));
					newzd1.ywbh = null;
					newzd1.zdxh = null;
					newzd1.zddjdydm = null;
					newzd1.zddm = null;
					newzd1.zl = null;
					newzd1.zdslt = null
					newzd1.zdyxt = null
					this.newItems.push(newzd1);
					let newzd2 = JSON.parse(JSON.stringify(this.bussinfo));
					newzd2.ywbh = null;
					newzd2.zdxh = null;
					newzd2.zddjdydm = null;
					newzd2.zddm = null;
					newzd2.zl = null;
					newzd2.zdslt = null
					newzd2.zdyxt = null
					this.newItems.push(newzd2);
				}else{
					this.$message.error("列表界面至拆分详情界面数据为空,请核实")
				}
				this.checkIfEdit()
			}else{
				this.getZdAndYw()
			}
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
				zy_queryywdetail('zd',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.zds && resp.zds.length>0){
						let zds = resp.zds[0]
						if(zds.oldzd && zds.oldzd.length>0){
							let objList=this.fixZdtzm(zds.oldzd)
							if(objList&&objList.length>0){
								this.bussinfo=objList[0]
							}
						}
						if(zds.zd){
							this.newItems=this.fixZdtzm(zds.zd)
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7913){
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
					let newzd1 = JSON.parse(JSON.stringify(this.bussinfo));
					newzd1.ywbh = null;
					newzd1.zdxh = null;
					newzd1.zddjdydm = null;
					newzd1.zddm = null;
					newzd1.zl = null;
					newzd1.zdslt = null
					newzd1.zdyxt = null
					this.newItems.push(newzd1);
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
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
			 * 拆分
			 */
			splitSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.newItems.length < 2){
						this.$message.error("拆分后的宗地不应少于2个，请确认")
						return false
					}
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
						ywbh:this.yw_obj.ywbh,
						"zds":[{
							"oldzd": [this.bussinfo],
							"zd": objList
						}]
					}
					zySplit('zd', pData).then(resp => {
						this.yw_obj=resp
						this.newItems = this.fixZdtzm(resp.zds[0].zd)
						// this.$router.back();
						this.$message.success("操作成功");
					}).catch((err) => {
						for(let i=0;i<objList.length;i++){
							let tzm = objList[i].zdtzm
							if(tzm && tzm.length>1){
								this.newItems[i].zdtzm = tzm.substring(tzm.length - 1)
								console.log('宗地特征码2:',this.newItems[i].zdtzm)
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
