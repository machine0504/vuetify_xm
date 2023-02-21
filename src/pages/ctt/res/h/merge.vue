<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 合并前 -->
		<template>
			<div class="bit-title">
				<bit-title title="合并前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(hItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-h :h="hItem" class_in="pa-0 px-2" :zxhItems="zh1"></bit-res-h>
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
						<bit-res-h :h="obj" class_in="pa-0 px-2" :ifEdit="is_btn_hb" :zxhItems="zh1"></bit-res-h>
					</v-card-text>
				</v-card>
			</v-form>
			<div v-if="versionType.indexOf('邢台')!=-1">
				<div v-if='zjlbData.length>0' style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
				<template v-if="zjlbData && zjlbData.length>0" >
					<up-load :ywbh="yw_obj.ywbh" :uploadAble="uploadEdit" :zjlbData="zjlbData" :refreshOrupload='false'></up-load>
				</template>
			</div>
		</template>
		<xuanfukuang :showbox='fujianshowbox' @cancelShowfujian='fujianshowbox=false'  :imgArr='zjlbData'></xuanfukuang>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_btn_hb" color="primary" @click="mergeSave()">保存</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>
	</div>
</template>

<script>
	import Vue from 'vue';
	import upLoad from '@/components/uploads/zjdata';
	import xuanfukuang from '@/components/XuanFuKuang/index.vue';
	import { zyMerge,zy_queryywdetail,zy_querybycjrdwmc_all } from '@/apis/ctt-yw/zy.js'
	
	export default {
		components: {upLoad,xuanfukuang},
		data: () => ({
			zh1: [],
			//是否正在编辑
			is_btn_hb: false,
			obj: {}, //合并后户
			oldItems: [], //合并前户集合
			valid: true, //form表单校验结果
			yw_obj:{},
			ywdy: '',
			//上传图片是否可编辑
			uploadEdit:true,
			fujianshowbox:false,
			versionType: window.baseConfig.versionType,
			zjlbData: [],
			filelist:[]
		}),
		computed: {
		},
		created() {
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			this.ywdy = this.paramObj.ywdy
			
			if(!this.paramObj.ywbh){
				//vuex获取待合并户信息
				this.oldItems = this.$store.state.CTTYw.zy.origins;
				//默认将第一个待合并户信息复制到合并后的户
				this.obj = JSON.parse(JSON.stringify(this.oldItems[0]));
				this.obj.ywbh = null;
				this.obj.hxh = null;
				this.obj.hdjdydm = null;
				this.obj.fbm = null;
				/* this.obj.zl = null; */
				this.obj.fcfht = null;
				this.checkIfEdit()
			}else{
				this.getZdAndYw()
			}
			
			//初始化幢数据
			zy_querybycjrdwmc_all('zh1').then(resp => {
				for (let i in resp.rows){
					resp.rows[i].zxh+=''
				}
				this.zh1 = resp.rows;
			}).catch((err) => {
				this.$message.error(err);
			});
			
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
				zy_queryywdetail('h',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.hs && resp.hs.length>0){
						let hs = resp.hs[0]
						if(hs.oldh){
							this.oldItems=hs.oldh
						}
						if(hs.h){
							this.obj=hs.h[0]
						}
					}
					this.checkIfEdit()
					this.getZjlbFn(this.paramObj.ywbh)
				})
			},
			async getZjlbFn(ywbh) {
				await this.$loading.show();
				await this.$api.getZjList({ 'ywbh': ywbh }).then(async res => {
						this.zjlbData = res.total.filter(item=>{
							return item.wjmc!='电子签名'
						})
						this.$loading.hide();
						this.$forceUpdate();
					}).catch(async err => {
						this.$loading.hide();
					});
			},
			//校验是否编辑
			checkIfEdit(){
				if ('hb_tx' == this.ywdy) {//户合并-填写
					this.is_btn_hb = true;
					this.uploadEdit=true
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
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if (parseFloat(this.obj.jzmj).toFixed(2) != (parseFloat(parseFloat(this.obj.tnjzmj) + parseFloat(this.obj.ftjzmj)).toFixed(2))) {
						this.$message.error('建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
						return false
					}
					
					let _zrqsc = parseInt(this.obj.qsc)
					let _zrzzc = parseInt(this.obj.zhzhc)
					// let current_dscs = 0
					// let current_dxcs = 0
					// for(let i in this.zh1){
					// 	let zh=this.zh1[i]
					// 	if(this.obj.zxh==zh.zxh){
					// 		current_dscs=zh.dscs
					// 		current_dxcs=zh.dxcs
					// 		break
					// 	}
					// }
					if(_zrqsc>_zrzzc){
						this.$message.error('户起始层('+_zrqsc+')不能大于终止层('+_zrzzc+')，请确认!')
						return false
					}
					// else if(_zrzzc>current_dscs){
					// 	this.$message.error('户终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
					// 	return false
					// }else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
					// 	this.$message.error('户起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
					// 	return false
					// }
					
					this.obj.zl = this.oldItems[0].zl.replace(this.oldItems[0].fh,this.obj.fh)
					
					let postData = {
						ywxh: this.ywdl,
						ywbh:this.yw_obj.ywbh,
						"hs":[{
							"oldh": this.oldItems,
							"h": [this.obj]
						}]
					}
					zyMerge("h", postData).then(resp => {
						this.yw_obj=resp
						this.obj = resp.hs[0].h[0]
						// this.$router.back();
						this.getZjlbFn(this.yw_obj.ywbh);
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						// this.$message.error(err);
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			},
		},
	}
</script>
<style>
</style>
