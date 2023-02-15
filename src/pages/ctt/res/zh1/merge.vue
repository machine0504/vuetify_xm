<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 合并前 -->
		<template>
			<div class="bit-title">
				<bit-title title="合并前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(zhItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-zh1 :zh1="zhItem"></bit-res-zh1>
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
						<bit-res-zh1 :zh1="zhxx" :ifEdit="is_btn_hb"></bit-res-zh1>
					</v-card-text>
				</v-card>
			</v-form>
			<div>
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
	import {zyMerge,zy_queryywdetail,zy_querybycjrdwmc_all} from '@/apis/ctt-yw/zy.js'

	export default {
		components: {upLoad,xuanfukuang},
		data: () => ({
			is_btn_hb:false,
			zhxx: {}, //合并后户
			oldItems: [], //合并前户集合
			valid: true, //form表单校验结果
			paramObj:{},
			zdxhItems:[],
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
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			this.ywdy = this.paramObj.ywdy
			//获取宗地
			zy_querybycjrdwmc_all('zd').then(res => {
				console.log('初始化',res)
				if(res && res.rows && res.rows.length>0){
					this.zdxhItems = res.rows
				}
			});

			if(!this.paramObj.ywbh){
				//vuex获取待合并幢信息
				this.oldItems = this.$store.state.CTTYw.zy.origins;
				for(let i=0;i<this.oldItems.length;i++){
					this.oldItems[i].sfydt+=''
                    //将幢的不动产单元代码返回的28位截取为19位
                    if(this.oldItems[i].zddjdydm && this.oldItems[i].zddjdydm.length > 19){
                        this.oldItems[i].zddjdydm = this.oldItems[i].zddjdydm.substring(0,19)
                    }
				}
				//默认将第一个待合并户信息复制到合并后的户
				this.zhxx = JSON.parse(JSON.stringify(this.oldItems[0]));
				this.zhxx.ywbh = null;
				this.zhxx.zxh = null;
				this.zhxx.zhdjdydm = null;
				this.zhxx.zhbm = null;
				this.zhxx.zl = null;
				this.zhxx.zslt = null;
				this.zhxx.zyxt = null;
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
				zy_queryywdetail('zh1',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.zh1s && resp.zh1s.length>0){
						let zh1s = resp.zh1s[0]
						if(zh1s.oldzh1){
							for(let i=0;i<zh1s.oldzh1.length;i++){
								zh1s.oldzh1[i].sfydt+=''
                                //将幢的宗地不动产单元代码返回的28位截取为19位
                                if(zh1s.oldzh1[i].zddjdydm && zh1s.oldzh1[i].zddjdydm.length > 19){
                                    zh1s.oldzh1[i].zddjdydm = zh1s.oldzh1[i].zddjdydm.substring(0,19)
                                }
							}
							this.oldItems=zh1s.oldzh1
						}
						if(zh1s.zh1){
							for(let i=0;i<zh1s.zh1.length;i++){
								zh1s.zh1[i].sfydt+=''
                                //将幢的宗地不动产单元代码返回的28位截取为19位
                                if(zh1s.zh1[i].zddjdydm && zh1s.zh1[i].zddjdydm.length > 19){
                                    zh1s.zh1[i].zddjdydm = zh1s.zh1[i].zddjdydm.substring(0,19)
                                }
							}
							this.zhxx=zh1s.zh1[0]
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
				if ('hb_tx' == this.ywdy) {//幢合并-填写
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
				console.log("mergeSave")
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					// if(this.$ctt_zh1Check([this.zhxx])){
					let postData = {
						ywxh: this.ywdl,
						ywbh: this.yw_obj.ywbh,
						"zh1s":[{
							"oldzh1": this.oldItems,
							"zh1": [this.zhxx]
						}]
					}

					zyMerge("zh1", postData).then(resp => {
						this.yw_obj = resp
						this.zhxx = resp.zh1s[0].zh1[0]
                        //将幢的宗地不动产单元代码返回的28位截取为19位
                        if(this.zhxx.zddjdydm && this.zhxx.zddjdydm.length > 19){
                            this.zhxx.zddjdydm = this.zhxx.zddjdydm.substring(0,19)
                        }
						// this.$router.back();
						this.getZjlbFn(this.yw_obj.ywbh);
						this.$message.success(this.$CT.OPER_SUCCESS);
					})
					// }
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		},
	}
</script>
<style>
</style>
