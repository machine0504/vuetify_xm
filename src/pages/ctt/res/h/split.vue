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
					<bit-res-h :h="obj" :zxhItems="zh1"></bit-res-h>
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
				<v-card class="mb-5 blue lighten-5" v-for="(hItem,i) in newItems" :key="i">
					<v-btn v-if="is_show_btn" class="del-btn" depressed text color="error" @click="delItem(i)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
					<v-card-text>
						<bit-res-h :h="hItem" :ifEdit="is_show_btn" :zxhItems="zh1"></bit-res-h>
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
			<v-btn v-if="is_show_btn" color="primary" @click="splitSave()">保存</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>
	</div>
</template>

<script>
	import Vue from 'vue';
	import upLoad from '@/components/uploads/zjdata';
	import xuanfukuang from '@/components/XuanFuKuang/index.vue';
	import {zy_queryywdetail,zySplit,zy_querybycjrdwmc_all} from '@/apis/ctt-yw/zy.js'
	
	export default {
		components: {upLoad,xuanfukuang},
		data: () => ({
			paramObj:{},
			is_show_btn:false,
			zh1: [],
			obj: {}, //拆分前户
			newItems: [], //拆分后单位集合
			valid: true, //form表单校验结果
			yw_obj:{},
			ywdy:'',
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
			this.paramObj = this.$bit.router.get(this);
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			this.ywdy = this.paramObj.ywdy
			//初始化幢数据
			zy_querybycjrdwmc_all('zh1').then(resp => {
				for (let i in resp.rows){
					resp.rows[i].zxh+=''
				}
				this.zh1 = resp.rows;
			})
			
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.item){
				//获取待拆分户信息
				if(this.paramObj.item.hxh){
					this.obj = this.paramObj.item
					//默认将原户信息复制两份到拆分后的户
					let newHu1 = JSON.parse(JSON.stringify(this.obj));
					newHu1.ywbh = null;
					newHu1.hxh = null;
					newHu1.hdjdydm = null;
					newHu1.fbm = null;
					// newHu1.zl = null;
					newHu1.fcfht = null;
					this.newItems.push(newHu1);
					let newHu2 = JSON.parse(JSON.stringify(newHu1));
					this.newItems.push(newHu2);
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
				zy_queryywdetail('h',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.hs && resp.hs.length>0){
						let hs = resp.hs[0]
						if(hs.oldh && hs.oldh.length>0){
							this.obj=hs.oldh[0]
						}
						if(hs.h){
							this.newItems=hs.h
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
				if('cf_tx' == this.ywdy){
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
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newHu1 = JSON.parse(JSON.stringify(this.obj));
					newHu1.ywbh = null;
					newHu1.hxh = null;
					newHu1.hdjdydm = null;
					newHu1.fbm = null;
					// newHu1.zl = null;
					newHu1.fcfht = null;
					this.newItems.push(newHu1);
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
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.newItems.length < 2){
						this.$message.error("拆分后的户不应少于2个，请确认")
						return false
					}
					
					for (let i=0;i<this.newItems.length;i++) {
						let obj = this.newItems[i]
						if (parseFloat(obj.jzmj).toFixed(2) != (parseFloat(parseFloat(obj.tnjzmj) + parseFloat(obj.ftjzmj)).toFixed(2))) {
							this.$message.error('序号' + (i + 1) + '的户建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
							return false
						}
						let _zrqsc = parseInt(obj.qsc)
						let _zrzzc = parseInt(obj.zhzhc)
						// let current_dscs = 0
						// let current_dxcs = 0
						// for(let i in this.zh1){
						// 	let zh=this.zh1[i]
						// 	if(obj.zxh==zh.zxh){
						// 		current_dscs=zh.dscs
						// 		current_dxcs=zh.dxcs
						// 		break
						// 	}
						// }
						if(_zrqsc>_zrzzc){
							this.$message.error('序号'+(i+1)+'的户起始层('+_zrqsc+')不能大于终止层('+_zrzzc+')，请确认!')
							return false
						}
						// else if(_zrzzc>current_dscs){
						// 	this.$message.error('序号'+(i+1)+'的户终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
						// 	return false
						// }else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
						// 	this.$message.error('序号'+(i+1)+'的户起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
						// 	return false
						// }
						if(obj.zl == this.obj.zl && obj.fh != this.obj.fh){
							obj.zl = this.obj.zl.replace(this.obj.fh,this.newItems[i].fh)
						}
					}
					let postData = {
						ywxh: this.ywdl,
						ywbh:this.yw_obj.ywbh,
						"hs":[{
							"oldh": [this.obj],
							"h": this.newItems
						}]
					}
					zySplit('h', postData).then(resp => {
						this.yw_obj = resp
						this.newItems = resp.hs[0].h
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
