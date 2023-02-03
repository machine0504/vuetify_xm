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
				<!-- <div >
					<div v-if='zjlbData.length>0' style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
					<template v-if="zjlbData && zjlbData.length>0" >
						<up-load :ywbh="dwItem.ywbh" :uploadAble='false' :zjlbData="zjlbData" :refreshOrupload='false'></up-load>
					</template>
				</div> -->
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
					<div >
						<div v-if='zjlbData.length>0' style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
						<template v-if="zjlbData && zjlbData.length>0" >
							<up-load :ywbh="yw_obj.ywbh" :uploadAble="uploadEdit" :zjlbData="zjlbData" :refreshOrupload='false'></up-load>
						</template>
					</div>
				</v-card>
			</v-form>
		</template>
		<xuanfukuang :showbox='fujianshowbox' @cancelShowfujian='fujianshowbox=false'  :imgArr='zjlbData'></xuanfukuang>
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
	import Vue from 'vue';
	import upLoad from '@/components/uploads/zjdata';
	import xuanfukuang from '@/components/XuanFuKuang/index.vue';
	import {zy_queryywdetail,zyChange,zy_query} from '@/apis/ctt-yw/zy.js'
	export default {
		components: {upLoad,xuanfukuang},
		data: () => ({
			is_show_btn: false,
			oldItems: [],//变更前
			newItems: [], //变更后
			valid: true, //form表单校验结果
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
			//上传图片是否可编辑
			uploadEdit:true,
			fujianshowbox:false,
			versionType: window.baseConfig.versionType,
			zjlbData: [],
			filelist:[]
		}),
		created() {
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl

			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.item){
				//获取待变更资源信息
				if(this.paramObj.item.dwxh){
					this.oldItems.push(this.paramObj.item)
					//默认将原层信息复制到变更后的幢
					let newObj  = JSON.parse(JSON.stringify(this.paramObj.item))
					newObj.dwxh = null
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
					this.getZjlbFn(this.paramObj.ywbh)
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.ywxh == 7663){
					this.is_show_btn = true
					this.uploadEdit=true
				}
			},
			async getZjlbFn(ywbh) {
				await this.$loading.show();
				await this.$api.getZjList({ 'ywbh': ywbh }).then(async res => {
						if(this.versionType.indexOf('重庆') != -1){
							this.zjlbData = res.total;
							this.filelist = JSON.parse(JSON.stringify(res.total))
							this.fileSort()
							this.dwChangeFile( this.bussinfoItems[0].dwlb)
						}else{
							this.zjlbData = res.total.filter(item=>{
								return item.wjmc!='电子签名'
							})
						}
						this.$loading.hide();
						this.$forceUpdate();
					}).catch(async err => {
						this.$loading.hide();
					});
			},
			fileSort(){
				let qitafile = {}
				this.zjlbData.forEach(file=>{
					if(file.wjmc=='其他资料（非必传资料）'){
						qitafile = JSON.parse(JSON.stringify(file)) 
					}
				})
				this.zjlbData =this.zjlbData.filter(file=>{
					return file.wjmc!='其他资料（非必传资料）'
				})
				if(qitafile.wjmc=='其他资料（非必传资料）'){
					this.zjlbData.push(qitafile)
				}
			},
			//根据单位类别来改变附件数组
			dwChangeFile(e){
				if(this.filelist.length<=0&&this.zjlbData.length<=0){
					return false
				}
				if(e=='开发企业'){
					let obj = {}
					let addfile = true
			        this.zjlbData.forEach(item=>{
						if(item.wjmc=='《房地产开发资质等级证书》'){
			                addfile = false
						}
					})
					if(addfile){
						this.filelist.forEach(item=>{
							if(item.wjmc=='《房地产开发资质等级证书》'){
								obj = JSON.parse(JSON.stringify(item))
							}
						})
						if(obj.wjmc){
			                this.zjlbData.unshift(obj)
						}
						
					}
					this.zjlbData = this.zjlbData.filter(item=>{
						return item.wjmc!='经纪机构备案证明'
					})
					this.$forceUpdate();
				}
			    else if(e=='经纪企业'){
					let obj = {}
					let addfile = true
			        this.zjlbData.forEach(item=>{
						if(item.wjmc=='经纪机构备案证明'){
			                addfile = false
						}
					})
					if(addfile){
						this.filelist.forEach(item=>{
							if(item.wjmc=='经纪机构备案证明'){
								obj = JSON.parse(JSON.stringify(item))
							}
						})
						if(obj.wjmc){
			                this.zjlbData.unshift(obj)
						}
					}
					this.zjlbData = this.zjlbData.filter(item=>{
						return item.wjmc!='《房地产开发资质等级证书》'
					})
					this.$forceUpdate();
				}
			    else{
					this.zjlbData = this.zjlbData.filter(item=>{
						return item.wjmc!='《房地产开发资质等级证书》'&& item.wjmc!='经纪机构备案证明'
					})
					console.log(this.zjlbData)
					this.$forceUpdate();
				}
			},
			async validatefile(){
				return new Promise((resolve,reject)=>{
					let  fujianvalidate = true
						 this.zjlbData.forEach(item=>{
							if(this.versionType.indexOf('北海') !== -1){
								if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其他资料（非必传资料）'&&item.wjmc!='资质证书'&&item.wjmc!='其他'){
									fujianvalidate = false
								}
							}else{
								if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其他资料（非必传资料）'){
									fujianvalidate = false
								}
							}
						})
					resolve(fujianvalidate)
				})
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
							ywxh: this.ywxh,
							ywbh: this.yw_obj.ywbh,
							"dws":[{
								"olddw": this.oldItems,
								"dw": this.newItems,
							}]
						}
						zyChange('dw', pData).then(resp => {
							console.log('变更成功返回数据：',resp)
							this.yw_obj = resp
							//this.$router.back();
							this.getZjlbFn(this.yw_obj.ywbh)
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
