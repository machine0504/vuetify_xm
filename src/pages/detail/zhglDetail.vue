<template>
	<div class="page-detail" ref="pageDetail" v-if="!isLoad" :style="{width:versionType.indexOf('汉中')!=-1?'calc(100% - 256px)':'100%',left:versionType.indexOf('汉中')!=-1?'256px':'100%'}">
		<v-tabs v-model="tab" class="bit-tabs" dark center-active :centered="false" :prev-icon="undefined" :next-icon="undefined" ref="bitTabsRef">
			<!-- 业务 -->
			<template >
				<v-tab href="#tab_hd_0">
					<span>业务</span>
					<span class="bit-hidden">{{ initTabFn(`tab_hd_0`) }}</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_hd_0`" :key="`tab_hd_0`">
					<div class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select disabled label="业务名称" v-model="ywData.hd.ywxlxh" :items="ywdy.ywxl" itemText="llywmc" itemValue="ywdyxh"></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywData.hd.ywbh" :hint="ywbh?'':'保存后回显业务编号'"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 开发企业 -->
			<template >
				<v-tab href="#tab_kfqy_0">
					<span>开发企业</span>
					<span class="bit-hidden">{{ initTabFn(`tab_kfqy_0`) }}</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_kfqy_0`" :key="`tab_kfqy_0`">
					<v-form ref="tab_kfqy_0" lazy-validation>
						<!-- 开发企业 -->
						<div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="全称" v-model="ywData.kfqy.dwqch"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="证件类别" v-model="ywData.kfqy.zjlb"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="证件号码" v-model="ywData.kfqy.zjhm"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEditFn()" auto-grow label="电话" v-model="ywData.kfqy.lxdh"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="8">
												<bit-input :disabled="!canEditFn()" auto-grow label="地址" v-model="ywData.kfqy.dz"></bit-input>
											</v-col>
											
											<!-- 法定代表人 -->
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							<!-- 代理人 -->
						</div>
					</v-form>
				</v-tab-item>
			</template>
			<!-- 账户管理 -->
			<template >
				<v-tab href="#tab_zh_0">
					<span>账户管理</span>
					<span class="bit-hidden">{{ initTabFn(`tab_zh_0`) }}</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_zh_0`" :key="`tab_zh_0`">
					<v-form ref="tab_zh_0" lazy-validation>
						<div class="bit-title">
							<bit-title title="银行">
								<template slot="btn">
									<template v-if="canEditFn()">
										<v-btn title="添加银行" class="add-btn px-0 ml-3" depressed text color="primary" @click="addYHFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
									</template>
								</template>
							</bit-title>
						</div>
						<template v-for="(yh, index) in ywData.yhlist">
							<div class="modules-content" :key="'index_yh' + index" style="margin-bottom: 10px;">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<div class="tool-btn-div">
											<template v-if="canEditFn()">
												<v-btn title="移除银行" class="del-btn" depressed text color="error" @click="delYHFn(yh)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
											</template>	
										</div>
										<v-row class="pa-0 ma-0">
											<!-- 银行 -->
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="8">
												<bit-input :disabled="!canEditFn()" auto-grow label="开户行" :required="canEditFn()" :rules="canEditFn()?formRules.NOEmpty:[]" v-model="yh.khf"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEditFn()" auto-grow label="联行号" :required="canEditFn()" :rules="canEditFn()?formRules.NOEmpty:[]" v-model="yh.lhh"></bit-input>
											</v-col>
											<!-- 账户 -->
											<v-col class="pa-0 px-2 pt-3" cols="12" sm="12" md="12" lg="12">
												<div class="bit-title">
													<bit-title title="账户">
														<template slot="btn">
															<template v-if="canEditFn()">
																<v-btn title="添加账户" class="add-btn px-0 ml-3" depressed text color="primary" @click="addZHFn(yh)"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
															</template>
														</template>
													</bit-title>
												</div>
												<template v-for="(zh, index1) in yh.zhlist">
													<div class="modules-content" :key="'index_zh' + index1">
														<v-card outlined>
															<v-card-text class="pa-1 pb-3 pt-1">
																<div class="tool-btn-div">
																	<template v-if="canEditFn()">
																		<v-btn title="移除账户" class="del-btn" depressed text color="error" @click="delZHFn(zh,yh)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
																	</template>	
																</div>
																<v-row class="pa-0 ma-0">
																	<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																		<bit-select
																			:disabled="!canEditFn()"
																			:required="canEditFn()"
																			noDefault
																			auto-grow 
																			label="账户类别" 
																			v-model="zh.zhlb" 
																			:items="[{dicKey:'一般户',dicValue:'一般户'},{dicKey:'基本户',dicValue:'基本户'},{dicKey:'监管户',dicValue:'监管户'}]" 
																			:rules="(canEditFn())?formRules.NOEmpty:[]"
																			itemValue="dicKey" 
																			itemText="dicValue"
																		></bit-select>
																	</v-col>
																	<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																		<bit-input :disabled="!canEditFn()" auto-grow label="账户名" :required="canEditFn()" :rules="canEditFn()?formRules.NOEmpty:[]" v-model="zh.zhm"></bit-input>
																	</v-col>
																	<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																		<bit-input :disabled="!canEditFn()" auto-grow label="账户" :required="canEditFn()" :rules="canEditFn()?formRules.NOEmpty:[]" v-model="zh.zh"></bit-input>
																	</v-col>
																	<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																		<bit-select
																			:disabled="!canEditFn()"
																			:required="canEditFn()"
																			noDefault
																			auto-grow 
																			label="是否已申领POS机" 
																			
																			:items="[{dicKey:'是',dicValue:'是'},{dicKey:'否',dicValue:'否'}]" 
																			:rules="(canEditFn())?formRules.NOEmpty:[]"
																			@change="getPosChangeFn($event,zh)"
																			itemValue="dicKey" 
																			itemText="dicValue"
																		></bit-select>
																	</v-col>
																	<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="zh.getPos=='是'">
																		<bit-input :disabled="!canEditFn()" auto-grow label="POS机编号" :required="canEditFn()" :rules="canEditFn()?formRules.NOEmpty:[]" v-model="zh.posnum"></bit-input>
																	</v-col>
																</v-row>
															</v-card-text>
														</v-card>
													</div>
												</template>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</template>
					</v-form>
				</v-tab-item>
			</template>
			<!-- 附件 -->
			<!-- <template >
				<v-tab href="#tab_fj_0">
					<span>附件</span>
					<span class="bit-hidden">{{ initTabFn(`tab_fj_0`) }}</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_fj_0`" :key="`tab_fj_0`">
					<template v-if="ywbh">
						<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动'"></up-load>
					</template>
					<template v-else>
						<span style="display: flex;justify-content: center;align-items: center;color: rgba(0,0,0,.6);line-height: 50px;">保存后显示附件列表</span>
					</template>
				</v-tab-item>
			</template> -->
		</v-tabs>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType" style="background-color: #fff;padding-left: 256px;"></btn>
		
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import upLoad from '@/components/uploads/zjdata';

export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { btn },
	data() {
		return {
			formRules,
			tab:'tab_hd_0',
			tabArr: [],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			zhlbArr:[],
			isLoad: true,
			ywbh: '',
			ywxh: '',
			ywdy: null,
			ywData:{},
			dwinfoData:{},
			btnType:{},
			zjlbData: [],
			listLoad:false,
			isFQR:'',
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		this.grInfo = grInfo;
		if( this.$route.query.ywxh){
			this.ywxh = this.$route.query.ywxh;
			if(this.$route.query.ywbh){
				this.ywbh = this.$route.query.ywbh;	
			}
			await this.init();
		}else{
			await this.$loading.hide();
			await this.$confirm('参数错误,缺少ywxh!', [
				{
					text: '知道了'
				}
			]);
		}
		
	},
	async beforeRouteLeave(to, from, next) {
		this.hiddenLoadFn(false);
		next();
	},
	methods: {
		//初始化tab
		initTabFn(refTab) {
			if (this.tabArr.indexOf(refTab) == -1) {
				this.tabArr.push(refTab);
			}
			return '';
		},
		//初始化
		async init() {
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.isLoad = true;
			await this.getYwdyFn(async () => {
				if(this.ywbh){
					await this.getDetailDataFn(async ()=>{
						await this.getZjlbFn(async () => {
							this.btnTypeFn();
						})
					})
				}else{
					await this.getDwInfo(async()=>{
						//初始数据
						this.ywData.hd = {};
						this.ywData.ywxh = this.ywxh;
						this.ywData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
						this.ywData.kfqy = {
							dwlb: '开发企业',
							js: '开发企业',
							dwqch: this.dwinfoData.dwqch,
							zjlb: this.dwinfoData.zjlb,
							zjhm: this.dwinfoData.zjhm,
							lxdh:this.dwinfoData.lxdh,
							dz:this.dwinfoData.dz
						}
						this.ywData.yhlist = [
							{
								khf:'',
								lhh:'',
								zhlist:[
									{
										zhm:'',
										zh:'',
										zhlb:'',
										getPos:'',
										posnum:''
									}
								]
							}
						];
						this.isFQR = '是';
						this.btnTypeFn();
					})
				}
			});
		},
		//获取单位详细信息
		async getDwInfo(callback) {
			if(this.ywdy.hddy.hdwzh=='首活动'){
				await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
					this.dwinfoData = res ? res : {};
					if (callback) {
						callback();
					}		
				});
			}else{
				if (callback) {
					callback();
				}	
			}
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//获取业务详情
		async getDetailDataFn(callback){
			await this.$http.post('/zhgl/getZhglDetail',{ ywbh: this.ywbh },{ bitload: false }).then(async res=>{
				this.ywData = res;
				if(this.ywData.hd&&this.ywData.hd.cjrdwmc==this.grInfo.dwinfo.dwqch&&(this.ywData.hd.cjrxh==this.grInfo.grxh||(this.ywData.hd.cjrmc==this.grInfo.grqch&&this.ywData.hd.cjrzjhm==this.grInfo.zjhm))){
					this.isFQR = '是';
				}
				if (callback) {
					callback();
				}	
			})
		},
		//按钮判断
		async btnTypeFn(){
			if(this.ywdy.hddy.hdwzh==='首活动'&&this.isFQR=='是'){
				this.btnType = {
				  tip: `请确认以上信息,如实无误!`,
				  btns: [
				    {
				      str: `保存`,
				      color: '#FF9652',
				      fn: async () => {
								if(this.formValidateFn()){
									//保存
									await this.$loading.show();
									await this.saveFn(this.ywData,async(res)=>{
										if(!this.ywbh){
												this.ywbh = res.ywbh;
												await this.$loading.hide();
												await this.$message.success('业务生成成功!');
												await this.$bit.router.replace('/zhglDetail',{ywbh:this.ywbh,ywxh:this.ywxh});
											}else{
												await this.$loading.hide();
												await this.$message.success('保存成功!');
											}
									})
								}
				      }
				    }
				  ]
				};
				if(this.ywbh){
					this.btnType.btns.push(
						{
						  str: `提交管理部门审核`,
						  color: '#FF9652',
						  fn: async () => {
								if(this.formValidateFn()){
									//保存
									await this.$loading.show();
									await this.saveFn(this.ywData,async(res)=>{
										if(!this.ywbh){
											this.ywbh = res.ywbh;
										}
										//提交流程
										await this.$api.submitData({hdxh: this.ywxh,ywbh: this.ywbh,yijian: '同意'}).then(async res => {
											await this.$loading.hide();
											await this.$confirm('提交成功!', [
												{
													text: '知道了',
													onPress: async () => {
														await this.$bit.router.replace('/list_history');
													}
												}
											]);
										});
									})
								}
						  }
						}
					)
				}
			}
			
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight+60}px)`;
				this.listDivW = (this.$refs.bitTabsRef.$el.offsetWidth - 40)/2;
				this.listDivH = this.$refs.bitTabsRef.$el.offsetHeight -52;
				this.loadOnceFn();
			},0);
			this.hiddenLoadFn(false)
			await this.$loading.hide();
		},
		//保存saveData
		async saveFn(modulesData,callback){
			await this.$http.post('/zhgl/saveZhglInfo',modulesData,{ bitload: false }).then(async res=>{
				if(callback){
					callback(res);
				}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//是否可编辑
		canEditFn(zd) {
			if(this.ywdy.hddy.hdwzh=='首活动'&&this.isFQR=='是'){
				return true;
			}else{
				return false;
			}
		},
		//获取资料上传列表
		async getZjlbFn(callback) {
			this.zjlbData = [];
			if(this.ywbh){
				await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
					this.zjlbData = res.total;
					if (callback) {
						callback();
					} else {
						await this.$loading.hide();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
			}else{
				if (callback) {
					callback();
				} else {
					await this.$loading.hide();
				}
			}	
		},
		//添加银行
		addYHFn(){
			this.ywData.yhlist.push(
				{
					khf:'',
					lhh:'',
					zhlist:[
						{
							zhm:'',
							zh:'',
							zhlb:'',
							getPos:'',
							posnum:''
						}
					]
				}
			)
			this.$forceUpdate();
		},
		//删除银行
		async delYHFn(yh){
			await this.$loading.show();
			yh.sfyx = '0';
			let index = this.ywData.yhlist.findIndex(val => val.sfyx && val.sfyx === '0');
			this.ywData.yhlist.splice(index,index>-1?1:0);
			this.$forceUpdate();
			await this.$loading.hide();
		},
		//添加账户
		addZHFn(yh){
			yh.zhlist.push(
				{
					zhm:'',
					zh:'',
					zhlb:'',
					getPos:'',
					posnum:''
				}
			);
			this.$forceUpdate();
		},
		//删除账户
		async delZHFn(zh,yh){
			await this.$loading.show();
			zh.sfyx = '0';
			let index = yh.zhlist.findIndex(val => val.sfyx && val.sfyx === '0');
			yh.zhlist.splice(index,index>-1?1:0);
			this.$forceUpdate();
			await this.$loading.hide();
		},
		//getPosChangeFn
		getPosChangeFn(e,zh){
			this.$set(zh,'getPos',e);
			this.$set(zh,'posnum','');
			this.$forceUpdate();
		},
		//验证
		formValidateFn(validate){
			if(validate == void 0){validate = false}
			if(validate){
				return validate;
			}else{
				let returnValidate = true;
				let falseTab = null;
				if(this.tabArr.length>0){
					this.tabArr.forEach(val=>{
						if(this.$refs[val]&&this.$refs[val].validate){
							if(!this.$refs[val].validate()){
								falseTab = falseTab?falseTab:val;
								returnValidate = false;
							}
						}
						if(this.$refs[val]&&this.$refs[val][0]&&this.$refs[val][0].validate){
							if(!this.$refs[val][0].validate()){
								falseTab = falseTab?falseTab:val;
								returnValidate = false;
							}
						}
					})
				}
				if(falseTab&&!returnValidate&&!validate){
					this.tab = falseTab;
				}
				console.log('表单验证：',returnValidate)
				return returnValidate;
			}
		},
		//初始化先加载一次
		async loadOnceFn() {
			if (this.tabArr.length > 0) {
				await this.$loading.show();
				let count = 1;
				this.hiddenLoadFn(true);
				this.hiddenLoadFn(true);
				let timer = setInterval(async () => {
					await this.$loading.show();
					count++;
					this.tab = `${this.tabArr[count - 1]}`;
					if (count == this.tabArr.length) {
						this.tab = `${this.tabArr[0]}`;
					}
					if (count > this.tabArr.length + 2) {
						clearInterval(timer);
						this.hiddenLoadFn(false);
						await this.$loading.hide();
					}
				}, 150);
			} else {
				this.hiddenLoadFn(false);
			}
		},
	}
};
</script>
<style lang="scss" scoped>
.page-detail{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
.list-div{
	width: 100%;
	height: 100%;
	position: relative;
	box-sizing: border-box;
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: nowrap;
	.list-div-l{
		position: relative;
		box-sizing: border-box;
		height: 100%;
		outline:thin solid rgba(0, 0, 0, 0.12);
		padding: 5px 10px;
		overflow: hidden;
		.list-table-div{
			width: 100%;
			height: 100%;
			overflow: hidden;
			position: relative;
		}
	}
	.list-div-r{
		position: relative;
		box-sizing: border-box;
		height: 100%;
		outline:thin solid rgba(0, 0, 0, 0.12);
		padding: 5px 10px;
		overflow: hidden;
		.list-table-div{
			width: 100%;
			height: 100%;
			overflow: hidden;
			position: relative;
		}
	}
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.tool-btn-div{
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -4px;
	padding:2px 9px 0 ;
}
.del-btn {
	position: relative;
	min-width: initial !important;
	padding: 0 !important;
	margin-left: 5px;
}
.tool-btn{
	min-width: 50px;
	height: 34px !important;
	margin-left: 5px;
}
</style>
