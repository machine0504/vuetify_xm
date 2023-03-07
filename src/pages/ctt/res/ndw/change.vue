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
				<div >
					<!-- <div v-if='oldZjlbData.length>0' style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div> -->
					<template >
						<up-load :ywbh="dwItem.ywbh" :uploadAble = 'false'  :zjlbData="oldZjlbData" :refreshOrupload='false'></up-load>
					</template>
				</div>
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
						<div v-if='newZjlbData.length>0' style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
						<template v-if="newZjlbData && newZjlbData.length>0" >
							<up-load :ywbh="yw_obj.ywbh" :uploadAble="uploadEdit" :zjlbData="newZjlbData" :refreshOrupload='false'></up-load>
						</template>
					</div>
				</v-card>
			</v-form>
		</template>
		<xuanfukuang :showbox='fujianshowbox' @cancelShowfujian='fujianshowbox=false'  :imgArr='newZjlbData'></xuanfukuang>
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
			oldZjlbData: [],
			newZjlbData: [],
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
				console.log('列表至详细的参数无业务编号',this.paramObj)
				//获取待变更资源信息
				if(this.paramObj.item.dwxh){
					this.oldItems.push(this.paramObj.item)
					//默认将原层信息复制到变更后的幢
					let newObj  = JSON.parse(JSON.stringify(this.paramObj.item))
					newObj.dwxh = null
					this.newItems.push(newObj)
					//调用证件资料和法人、代理人等
					if(this.paramObj.item.ywbh){
						this.getZjlbFn(this.paramObj.item.ywbh,0)
						this.getDwfrInfo(this.paramObj.item.ywbh,2);
					}
				}else{
					this.$message.error("列表界面至变更详情界面数据为空,请核实")
				}
				this.checkIfEdit()
			}else{
				console.log('列表至详细的参数有业务编号')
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
							console.log("老单位信息",this.oldItems)
							if(this.oldItems[0].ywbh){
								this.getZjlbFn(this.oldItems[0].ywbh,0)
								if(this.oldItems[0].grqch==null && this.oldItems[0].grzjhm==null){
									this.getDwfrInfo(this.oldItems[0].ywbh,0);
								}
							}
						}
						if(dws.dw){
							this.newItems=dws.dw
							console.log("新单位信息",this.newItems)
							if(this.newItems[0].grqch==null && this.newItems[0].grzjhm==null){
								this.getDwfrInfo(this.paramObj.ywbh,1);
							}
						}
					}
					this.checkIfEdit()
					this.getZjlbFn(this.paramObj.ywbh,1)
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.ywxh == 7663){
					this.is_show_btn = true
					this.uploadEdit=true
				}
			},
			//获取单位法人信息
			async getDwfrInfo(ywbh,oldOrnew) {
				console.log('获取单位法人信息',ywbh);
				await this.$http.get(`/get/legalRepresentative/info?ywbh=${ywbh}`).then(res=>{
					if(res){
						for(let i = 0; res.length > i; i++){
							if(oldOrnew==0){
								if(res[i].type=='法定代表人'){
									if(oldOrnew==0){
										this.oldItems[0].grzjhm = res[i].id;
										this.oldItems[0].grqch = res[i].name;
										this.oldItems[0].grlxdh = res[i].telephone;
									}else if(oldOrnew==1){
										this.newItems[0].grzjhm = res[i].id;
										this.newItems[0].grqch = res[i].name;
										this.newItems[0].grlxdh = res[i].telephone;
									}else{
										this.oldItems[0].grzjhm = res[i].id;
										this.oldItems[0].grqch = res[i].name;
										this.oldItems[0].grlxdh = res[i].telephone;
										this.newItems[0].grzjhm = res[i].id;
										this.newItems[0].grqch = res[i].name;
										this.newItems[0].grlxdh = res[i].telephone;
									}
								}
								if(res[i].type=='委托代理人' || res[i].type=='单位管理员'){
									if(oldOrnew==0){
										this.oldItems[0].dlrzjhm = res[i].id;
										this.oldItems[0].dlrqch = res[i].name;
										this.oldItems[0].dlrlxdh = res[i].telephone;
									}else if(oldOrnew==1){
										this.newItems[0].dlrzjhm = res[i].id;
										this.newItems[0].dlrqch = res[i].name;
										this.newItems[0].dlrlxdh = res[i].telephone;
									}else{
										this.oldItems[0].dlrzjhm = res[i].id;
										this.oldItems[0].dlrqch = res[i].name;
										this.oldItems[0].dlrlxdh = res[i].telephone;
										this.newItems[0].dlrzjhm = res[i].id;
										this.newItems[0].dlrqch = res[i].name;
										this.newItems[0].dlrlxdh = res[i].telephone;
									}
								}
							}
						}
					}
				})
			},
			//保存单位法人代表
			async saveDwfrInfo() {
				let postData_fr = {
				    id: this.newItems[0].grzjhm,
				    name: this.newItems[0].grqch,
				    telephone: this.newItems[0].grlxdh,
					ywbh: this.yw_obj.ywbh,
					type: "法定代表人"
				}
				let wtdlOrdwgl="委托代理人";
				if(this.versionType.indexOf('北海') !== -1){
					wtdlOrdwgl="单位管理员";
				}
				let postData_dl = {
				    id: this.newItems[0].dlrzjhm,
				    name: this.newItems[0].dlrqch,
				    telephone: this.newItems[0].dlrlxdh,
					ywbh: this.yw_obj.ywbh,
					type: wtdlOrdwgl
				}
				let postData = [];
				postData.push(postData_fr);
				postData.push(postData_dl);
				await this.$http.post("/save/legalRepresentative/info", postData).then(async res => {
					if(res){
						console.log("保存单位法人代表res",res);
					}
					this.$loading.hide();
					}).catch(async err => {
						console.log("err");
						await this.$loading.hide();
					});
			},
			async getZjlbFn(ywbh,oldOrnew) {
				await this.$loading.show();
				await this.$api.getZjList({ 'ywbh': ywbh }).then(async res => {
					    if(oldOrnew==0){
							this.oldZjlbData = res.total.filter(item=>{
								return item.wjmc!='电子签名'
							})
						}else{
							this.newZjlbData = res.total.filter(item=>{
								return item.wjmc!='电子签名'
							})
						}
						this.$loading.hide();
						this.$forceUpdate();
					}).catch(async err => {
						this.$loading.hide();
					});
			},
			async validatefile(){
				return new Promise((resolve,reject)=>{
					let  fujianvalidate = true
						 this.newZjlbData.forEach(item=>{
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
							this.getZjlbFn(this.yw_obj.ywbh,1)
							//this.saveDwfrInfo();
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
