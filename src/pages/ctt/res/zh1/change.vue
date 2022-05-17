<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 变更前 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(zhItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-zh1 :zh1="zhItem" :showJsxm="sjly" :jsxmItems="jsxmItems"></bit-res-zh1>
				</v-card-text>
			</v-card>
		</template>
		<!-- 变更后 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更后"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(zhItem,i) in newItems" :key="i">
					<v-card-text>
						<bit-res-zh1 :zh1="zhItem" :ifEdit="is_show_btn" :isChange="is_show_btn" :jsxmItems="jsxmItems" :showJsxm="sjly"></bit-res-zh1>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 变更上传资料 -->
		<template v-if="versionType.indexOf('邢台')!=-1">
			<template v-if="true">
				<template>
					<div class="bit-title">
						<bit-title title="附件材料"></bit-title>
					</div>
					<v-tab>
						<!-- <span>上传资料</span>
						<span class="bit-hidden">{{initTabFn(`tab_zjlb_0`)}}</span> -->
					</v-tab>
					<!-- <v-tab-item> -->
						<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywxh" :uploadAble="ywdy.indexOf('tx')!=-1"></up-load>
						<!-- <up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="modulesData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :confirm="confirmData"></up-load> -->
					<!-- </v-tab-item> -->
				</template>
			</template>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_show_btn" color="primary" @click="change()">保存</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>
	</div>
</template>

<script>
	import upLoad from '@/components/uploads/zjdata';
	import {
		zy_queryywdetail,
		zyChange,
		zy_querybycjrdwmc_all,
		zy_querySjlyByBdcdyh
	} from '@/apis/ctt-yw/zy.js'
	export default {
		components: { upLoad },
		data() {
			return {
				versionType: window.baseConfig.versionType,
				is_show_btn: false,
				oldItems: [], //变更前
				newItems: [], //变更后
				valid: true, //form表单校验结果
				ywbh: null,
				ywxh: null, //步骤序号
				ywdl: null,
				paramObj: null,
				yw_obj: {},
				zdxhItems: [],
				ywdy: '',
				zjlbData:[],
				jsxmItems:[],
				sjly:false
			};
		},
		created() {
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数', this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			this.ywdy = this.paramObj.ywdy
			this.sjly = this.paramObj.sjly != "测绘成果备案新建" ? true : false
			console.log(this.sjly)
			if(this.sjly){
				//初始化宗地数据
				zy_querybycjrdwmc_all('jsxm').then(res => {
					if (res && res.rows && res.rows.length > 0) {
						this.jsxmItems = res.rows
					}
				})
			}

			//资源列表过来的  或者业务列表的详细过来
				if (this.paramObj.item) {                                                                                                                                                                 
					this.paramObj.item.sfydt+=''
					//vuex获取待变更层信息
					if (this.paramObj.item.zxh) {
                        //将幢的宗地不动产单元代码返回的28位截取为19位
                        if(this.paramObj.item.zddjdydm && this.paramObj.item.zddjdydm.length > 19){
                            this.paramObj.item.zddjdydm = this.paramObj.item.zddjdydm.substring(0,19)
                        }
						this.oldItems.push(this.paramObj.item)
						//默认将原层信息复制到变更后的幢
						let newObj = JSON.parse(JSON.stringify(this.paramObj.item))
						newObj.zxh = null
						newObj.ywbh = null;
						newObj.zslt = null;
						newObj.zyxt = null;
						this.newItems.push(newObj)
					} else {
						this.$message.error("列表界面至变更详情界面数据为空,请核实")
					}
					this.checkIfEdit()
				} else {
					this.getZdAndYw()
				}
		},
		watch: {},
		methods: {
			//查询数据
			getZdAndYw() {
				let postData = {}
				if (this.paramObj.ywbh) {
					postData.ywbh = this.paramObj.ywbh
				} else {
					this.$message.error("业务编号为空,不能进行查询")
					return false
				}
				zy_queryywdetail('zh1', postData).then(resp => {
					console.log('页面初始业务数据:', resp)
					//获取数据并校验数据
					this.yw_obj = resp
					
					zy_querySjlyByBdcdyh({bdcdyh: resp.zh1s[0].oldzh1[0].zhdjdydm}).then(async res => {
						this.sjly = res.sjly != "测绘成果备案新建" ? true : false;
					}).catch(async err => {
						await this.$loading.hide();
					});
					if (this.paramObj.ywbh) {
						this.ywbh = this.paramObj.ywbh
					}
					this.getZjlbFn();
					if (resp && resp.zh1s && resp.zh1s.length > 0) {
						let zh1s = resp.zh1s[0]
						if (zh1s.oldzh1) {
							for(let i=0;i<zh1s.oldzh1.length;i++){
								zh1s.oldzh1[i].sfydt+=''
                                //将幢的宗地不动产单元代码返回的28位截取为19位
                                if(zh1s.oldzh1[i].zddjdydm && zh1s.oldzh1[i].zddjdydm.length > 19){
                                    zh1s.oldzh1[i].zddjdydm = zh1s.oldzh1[i].zddjdydm.substring(0,19)
                                }
                            }
							this.oldItems = zh1s.oldzh1
						}
						if (zh1s.zh1) {
							for(let i=0;i<zh1s.zh1.length;i++){
								zh1s.zh1[i].sfydt+=''
                                //将幢的宗地不动产单元代码返回的28位截取为19位
                                if(zh1s.zh1[i].zddjdydm && zh1s.zh1[i].zddjdydm.length > 19){
                                    zh1s.zh1[i].zddjdydm = zh1s.zh1[i].zddjdydm.substring(0,19)
                                }
							}
							this.newItems = zh1s.zh1
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit() {
				if ('bg_tx' == this.ywdy) {//幢变更-填写
					this.is_show_btn = true;
				}
			},
			//获取资料上传列表
			async getZjlbFn(callback) {
				this.zjlbData = [];
				await this.$api.getZjList({ywbh: `${this.ywbh}`}).then(async res => {
						this.zjlbData = res.total;
						if (callback) {
							callback();
						} else {
							await this.$loading.hide();
						}
					}).catch(async err => {
						await this.$loading.hide();
					});
			},
			/**
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					// if(this.$ctt_zh1Check(this.newItems)){
					const postData = {
						ywxh: this.ywdl,
						ywbh: this.yw_obj.ywbh,
						"zh1s": [{
							"oldzh1": this.oldItems,
							"zh1": this.newItems,
						}]
					}
					if(this.newItems[0].zl == this.oldItems[0].zl && this.newItems[0].lh != this.oldItems[0].lh){
						this.newItems[0].zl = this.oldItems[0].zl.replace(this.oldItems[0].lh,this.newItems[0].lh)
					}
					zyChange('zh1', postData).then(resp => {
						if (resp && resp.zh1s && resp.zh1s.length>0) {
							this.yw_obj = resp
							this.ywbh = resp.ywbh
							this.newItems = resp.zh1s[0].zh1
							this.getZjlbFn();
							let zh1s = resp.zh1s[0]
							if(zh1s.zh1){
								this.newItems[0].zxh = resp.zh1s[0].zh1[0].zxh
								this.newItems[0].zddjdydm = this.newItems[0].zddjdydm.substr(0,19)
								this.newItems[0].zhdjdydm = this.newItems[0].zhdjdydm.substr(0,24)
							}
						}
						// 	this.ywbh = resp.ywbh
						// 	this.newItems[0].zhdjdydm = resp.zh1s[0].zh1[0].zhdjdydm
						// 	this.newItems[0].zhbm = resp.zh1s[0].zh1[0].zhbm
						// 	this.newItems[0].zl = resp.zh1s[0].zh1[0].zl
						// this.$router.back();
						this.$message.success("操作成功");
					})
					// }
				} else {
					this.$message.error('输入校验不合格!')
				}
			},
		}
	}
</script>
<style>
</style>
