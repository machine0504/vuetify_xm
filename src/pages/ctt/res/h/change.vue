<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<template>
			<div class="bit-title">
				<bit-title title="变更前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(hItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-h :h="hItem" :zxhItems="zh1Items"></bit-res-h>
				</v-card-text>
			</v-card>
		</template>
		<!-- 变更后 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更后"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(hItem,i) in newItems" :key="i">
					<v-card-text>
						<bit-res-h :h="hItem" :ifEdit="is_show_btn" :zxhItems="zh1Items"></bit-res-h>
					</v-card-text>
					<div v-if="versionType.indexOf('邢台')!=-1">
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
			<v-btn v-if="is_show_btn" color="primary" @click="change()">保存</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>
	</div>
</template>

<script>
	import Vue from 'vue';
	import upLoad from '@/components/uploads/zjdata';
	import xuanfukuang from '@/components/XuanFuKuang/index.vue';
	import {zy_queryywdetail,zyChange,zy_querybycjrdwmc_all} from '@/apis/ctt-yw/zy.js'
	export default {
		components: {upLoad,xuanfukuang},
		data: () => ({
			is_show_btn: false,
			oldItems: [], //变更前
			newItems: [], //变更后
			valid: true, //form表单校验结果
			zh1Items: [],
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: {},
			yw_obj:{},
			ywdy: '',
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
			this.ywdy = this.paramObj.ywdy
			//初始化幢数据
			zy_querybycjrdwmc_all('zh1').then(res => {
				if(res && res.rows && res.rows.length>0){
					for (let i in res.rows){
						res.rows[i].zxh+=''
					}
					this.zh1Items = res.rows
				}
			})
			
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.item){
				//获取待变更资源信息
				if(this.paramObj.item.hxh){
					this.oldItems.push(this.paramObj.item)
					//默认将原层信息复制到变更后的幢
					let newObj  = JSON.parse(JSON.stringify(this.paramObj.item))
					newObj.hxh = null
					newObj.fcfht = null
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
							this.newItems=hs.h
						}
					}else{
						// this.$message.error("查询成功,但是返回幢数据为空")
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
				if('bg_tx' == this.ywdy){
					this.is_show_btn = true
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
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					for (let i=0;i<this.newItems.length;i++) {
						let obj = this.newItems[i]
						if (parseFloat(obj.jzmj).toFixed(2) != (parseFloat(parseFloat(obj.tnjzmj) + parseFloat(obj.ftjzmj)).toFixed(2))) {
							this.$message.error('建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
							return false
						}
						let _zrqsc = parseInt(obj.qsc)
						let _zrzzc = parseInt(obj.zhzhc)
						// let current_dscs = 0
						// let current_dxcs = 0
						// for(let i in this.zh1Items){
						// 	let zh=this.zh1Items[i]
						// 	if(obj.zxh==zh.zxh){
						// 		current_dscs=zh.dscs
						// 		current_dxcs=zh.dxcs
						// 		break
						// 	}
						// }
						
						if(_zrqsc>_zrzzc){
							this.$message.error('变更后序号'+(i+1)+'的户起始层('+_zrqsc+')不能大于终止层('+_zrzzc+')，请确认!')
							return false
						}
						// else if(_zrzzc>current_dscs){
						// 	this.$message.error('变更后序号'+(i+1)+'的户终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
						// 	return false
						// }else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
						// 	this.$message.error('变更后序号'+(i+1)+'的户起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
						// 	return false
						// }
						if(obj.zl == this.oldItems[i].zl && obj.fh != this.oldItems[i].fh){
							obj.zl = this.oldItems[i].zl.replace(this.oldItems[i].fh,this.newItems[i].fh)
						}
					}
					
					let pData = {
						ywxh: this.ywdl,
						ywbh: this.yw_obj.ywbh,
						"hs":[{
							"oldh": this.oldItems,
							"h": this.newItems,
						}]
					}
					zyChange('h', pData).then(resp => {
						if(resp && resp.hs && resp.hs.length>0){
							this.yw_obj = resp
							let hs = resp.hs[0]
							if(hs.h){
								this.newItems=hs.h
							}
						}
						this.getZjlbFn(this.yw_obj.ywbh);
						// this.$router.back();
						this.$message.success("操作成功");
					}).catch((err) => {
						// this.$message.error(err);
					});
					
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		}
	}
</script>
<style>
</style>
