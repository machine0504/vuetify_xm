<template>
	<div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation>
			<!-- 模块 所有权抵押权 所有权 转移 注释将登-->
			<template v-if="pageConfig &&pageConfig.sort.length>0">
				<div v-for="(sort,index) in pageConfig.sort" :key="'index_sort'+index">
						<!-- 活动 -->
						<template v-if="sort.module=='hd'">
							<div class="modules-div">
								<div class="bit-title"><bit-title :title="sort.showName"></bit-title></div>
								<div class="modules-content">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="业务大类" v-model="ywdy.ywdy.hdmc"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="业务细类" v-model="modulesData.hd.ywxlxh" :items="ywdy.ywxl" item-text="hdmc" item-value="ywdyxh"></bit-select>
												</v-col>
												<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('所有权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input required uppercase auto-grow label="成交价格" v-model="modulesData.hd.jd_cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-date required auto-grow date label="合同生效日期" v-model="modulesData.hd.jd_htsxrq" :rules="formRules.NOEmpty"></bit-date>
													</v-col>
												</template>
												<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('用益权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input required uppercase auto-grow label="出租价格" v-model="modulesData.hd.jd_cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
													</v-col>
												</template>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</template >
						
						<!-- 将登人 -->
						<template v-if="sort.module=='jd_gr'">
							<!-- <jd-gr :title="sort.showName" :data="modulesData.jd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}"></jd-gr> -->
						</template>
						
						<!-- 已登人 -->
						<template v-if="sort.module=='yd_gr'">
							<yd-gr :title="sort.showName" :data="modulesData.yd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-gr>
						</template>
						
						<!-- 将登房 -->
						<template v-if="sort.module=='jd_f'">
							<!-- <jd-f :title="sort.showName" :data="modulesData.jd_f" :config="{qllb:sort.qllb,...ywdy.hddy}"></jd-f> -->
						</template>
						
						<!-- 已登房 -->
						<template v-if="sort.module=='yd_f'">
							<yd-f :title="sort.showName" :data="modulesData.yd_f" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-f>
						</template>
						
						<!-- 将登权 -->
						<template v-if="sort.module=='jd_ql'">
							<!-- <jd-ql :title="sort.showName" :data="modulesData.jd_ql" :grData="modulesData.jd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}"></jd-ql> -->
						</template>
						
						<!-- 已登权 -->
						<template v-if="sort.module=='yd_ql'">
							<yd-ql  :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-ql>
						</template>
						
				</div>
			</template>
			<!-- 收款信息 -->
			<template>
				<ydht :title="ydht" :item="modulesData.yd_gr" v-if="modulesData.yd_gr.length > 0" :data="modulesData.businessinfo" :hdjg="modulesData.hd"></ydht>
			</template>
			<!-- 水电气有线电视过户 -->
			<template>
				<gh :title="ghinfo" v-if="modulesData.yd_gr.length > 0 && ywdy.hddy.llywmc.indexOf('存量房转移') !== -1" :data="modulesData.ldgh"></gh>
			</template>
			<!-- 下一步 填写合同-->
			<template v-if="this.ywbh == ''">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="5" lg="3">
								<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="goNextFn">下一步</v-btn>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>

			<!-- 从维护合同返回后 -->
			<template v-if="this.ywbh != ''">
				<!-- 维护合同 -->
				<div class="modules-div">
					<div class="bit-title"><bit-title title="合同维护"></bit-title></div>
					<div class="modules-content pa-2">
						<v-btn class="px-0 pr-3" v-for="(ht, index) in htwh" :key="index" depressed text color="primary" @click="goContractFn(ht)">
							<span style="line-height: 20px;font-size: 16px;">{{ ht.mc }}</span>
						</v-btn>
					</div>
				</div>
				
				<!-- 上传资料-->
				<div class="modules-div">
					<template v-if="zjlbLoadSt != 'success'">
						<div class="bit-title"><bit-title title="附件资料"></bit-title></div>
						<!-- 骨架加载 -->
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
					</template>
					<template v-if="zjlbLoadSt == 'success' && zjlbData.length > 0">
						<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
					</template>
				</div>

				<!-- 按钮 -->
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<template v-if="btnType.type=='share'">
								<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
									<bit-tip tip="确认以上信息如实有效,修改后请保存" center nowrap></bit-tip>
									<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
										<v-btn class="px-3" x-large color="primary" @click="shareFn(btnType.str,btnType.path,btnType.param)">分享二维码给{{btnType.str}}</v-btn>
									</div>
								</v-col>
							</template>
						</v-row>
					</div>
				</div>
			</template>
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import ydGr from '@/components/modules/yd-gr.vue';
import jdGr from '@/components/modules/jd-gr.vue';
import ydF from '@/components/modules/yd-f.vue';
import jdF from '@/components/modules/jd-f.vue';
import ydQl from '@/components/modules/yd-ql.vue';
import jdQl from '@/components/modules/jd-ql.vue';
import gh from '@/components/modules/gh.vue';
import ydht from '@/components/modules/ydht.vue';
import jdht from '@/components/modules/jdht.vue';
import express from '@/components/modules/express.vue';
export default {
	components: { ydGr,ydF,ydQl, upLoad, gh, ydht },
	data() {
		return {
			formRules,
			hdjdydm: null,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad: true,
			pageConfig: null,
			ywbh: '',
			ywxh: '',
			hxh: '',
			ywdy: null,
			modulesData: {},
			zjlbData: [],
			zjlbLoadSt: '',
			htwh: null,
			htyl: null,
			ldgh: { shh: '', dhh: '', qhh: '', yxdshh: '' },
			confirmData:{},
			btnType:{
				type:'',
				str:'',
				path:'',
				param:''
			},
			ghinfo: '水、电、气、有线电视联动过户',
			ydht: '收款信息',
			jdht: '付款信息',
			express: 'EMS快递'
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let apply = await this.$bit.session.getItem('apply');
		if (apply != 'NoRefresh' || grInfo.zjhm != this.grInfo.zjhm || this.hdjdydm + '' != this.$route.query.hdjdydm + '' || this.ywxh + '' != this.$route.query.ywxh + '') {
			this.grInfo = grInfo;
			await this.init();
		} else {
			if (this.ywbh != '' && this.zjlbData.length == 0) {
				this.getZjlbFn();
			}
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht') != -1 || to.path.indexOf('/pdf-view') != -1) {
			await this.$bit.session.setItem('apply', 'NoRefresh');
		} else {
			await this.$bit.session.removeItem('apply');
			if (this.$refs.form) {
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		//初始化
		async init() {
			await this.$loading.show();
			this.hdjdydm = null;
			this.pageConfig = null;
			this.ywbh = '';
			this.ywxh = '';
			this.hxh = '';
			this.ywdy = null;
			this.modulesData = {};
			this.zjlbData =  [];
			this.zjlbLoadSt =  '';
			this.htwh = null;
			this.htyl = null;
			this.ldgh = {shh:'',dhh:'',qhh:'',yxdshh:''};
			this.confirmData = {};
			this.btnType = {
				type:'',
				str:'',
				path:'',
				param:''
			}
			if (this.$route.query.ywxh) {
				this.isLoad = true;
				this.hdjdydm = this.$route.query.hdjdydm ? this.$route.query.hdjdydm : '';
				this.ywxh = this.$route.query.ywxh;
				this.hxh = this.$route.query.hxh ? this.$route.query.hxh : '';
				await this.getPageConfigFn(async () => {
					await this.getYwdyFn(async () => {
						await this.getHouseDetail();
					});
				});
			} else {
				await this.$loading.hide();
				await this.$confirm('参数错误', [{ text: '知道了' }]);
			}
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback) {
			await this.$api
				.getPageConfig({ ywxh: `${this.ywxh}` })
				.then(async res => {
					if (res.length > 0) {
						this.pageConfig = JSON.parse(res[0].px);
						if (callback) {
							callback();
						}
					} else {
						await this.$loading.hide();
						await this.$confirm('未获取到页面配置信息', [{ text: '知道了' }]);
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api
				.getYwdy({ ywmcxh: this.ywxh })
				.then(async res => {
					this.ywdy = res;
					console.log(8885, res);
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					//判断当前业务是否适用本页面
					if (this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && this.ywdy.hddy.hdczqllb != '所有权抵押权') {
						console.log('当前业务:转移');
						if (callback) {
							callback();
						}
					} else {
						await this.$loading.hide();
						await this.$confirm('参数错误', [{ text: '知道了' }]);
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据hdjdydm hxh获取房屋信息
		async getHouseDetail() {
			let data = {
				...this.$route.query,
				...{ ywxh: this.ywxh, hdjdydm: this.hdjdydm, hxh: this.hxh }
			};
			await this.$api
				.getHouseDetail(data)
				.then(async res => {
					this.modulesData = await this.$bit.modulesData(res);
					this.modulesData.jd_ql.syq.qlqsrq = this.modulesData.yd_ql.syq.qlqsrq;
					this.modulesData.jd_ql.syq.qljsrq = this.modulesData.yd_ql.syq.qljsrq;
					this.isLoad = false;
					await this.$loading.hide();
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback){
			if(this.ywbh){
				await this.$api.getRightHolderConfirmData({ywbh:`${this.ywbh}`}).then(res=>{
					this.confirmData = res;
					let jd_gr,yd_gr;
					this.pageConfig.sort.forEach(val=>{
						if(val.qllb=='所有权'&&val.module=='jd_gr'){
							jd_gr = val.showName;
						}
						if(val.qllb=='所有权'&&val.module=='yd_gr'){
							yd_gr = val.showName;
						}
					})
					let qlrLen = 0,isQlr,isDlr;
					this.modulesData.yd_gr.forEach(val=>{
						if(val.grlb=='出让方'){
							qlrLen++;
							if(this.grInfo.dwinfo){
								if(val.zjhm==this.grInfo.dwinfo.zjhm&&val.zjlb==this.grInfo.dwinfo.zjlb&&val.grqch==this.grInfo.dwinfo.dwqch){
									isQlr = '是'
								}
							}else{
								if(val.zjhm==this.grInfo.zjhm&&val.zjlb==this.grInfo.zjlb&&val.grqch==this.grInfo.grqch){
									isQlr = '是'
								}
							}		
						}
						if(val.grlb.indexOf('代理')!=-1){
							if(this.grInfo.dwinfo){
								if(val.zjhm==this.grInfo.dwinfo.zjhm&&val.zjlb==this.grInfo.dwinfo.zjlb&&val.grqch==this.grInfo.dwinfo.dwqch){
									isDlr = '是'
								}
							}else{
								if(val.zjhm==this.grInfo.zjhm&&val.zjlb==this.grInfo.zjlb&&val.grqch==this.grInfo.grqch){
									isDlr = '是'
								}
							}
						}
					})
					if(qlrLen==1){
						if(isQlr=='是'){
							this.btnType.type = 'share';
							this.btnType.str = jd_gr;
							this.btnType.path = '/validatecode';
							this.btnType.param = 'autofill=jd_syq';
						}
					}else if(qlrLen>1){
						if(isQlr=='是'){
							this.btnType.type = 'share';
							this.btnType.str = '共有人';
							this.btnType.path = '/detail';
							this.btnType.param = '';
						}else if(isDlr=='是'){
							this.btnType.type = 'share';
							this.btnType.str = yd_gr;
							this.btnType.path = '/detail';
							this.btnType.param = '';
						}	
					}
					if(callback){callback()}
				}).catch(async err=>{
					await this.$loading.hide();
				})
			}else{
				await this.$confirm('缺少业务编号',[{text:'知道了'}]);
			}
			
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				if (this.ywdy.hddy.hdbgdnr.indexOf('所有权') != -1 && this.ywdy.hddy.llywmc.indexOf('存量房') != -1) {
					this.modulesData.ldgh = this.ldgh;
				}
				//验证数据
				let canSave = true;
				//保存数据
				if (canSave) {
					await this.$api
						.saveData(this.modulesData)
						.then(async res => {
							this.ywbh = res;
							if (callback) {
								callback();
							}
						})
						.catch(async err => {
							await this.$loading.hide();
						});
				} else {
					await this.$loading.hide();
					await this.$confirm(`已登缺少角色!`, [{ text: '知道了' }]);
				}
			} else {
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
			// console.log(5986,this.modulesData);
		},
		//下一步填写合同
		async goNextFn() {
			await this.$loading.show();
			//保存
			await this.saveFn(async()=>{
				await this.getRightHolderConfirmData(async ()=>{
					//获取合同
					await this.queryhtpageFn(async()=>{
						if(this.htwh){
							await this.$bit.router.push(`${this.htwh[0].lj}`);
						}else{
							await this.getZjlbFn();
						}
					});
				})
			});
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback) {
			let dqwqlb = '';
			if (this.ywdy.hddy.hdczqllb == '所有权抵押权') {
				dqwqlb = '所有权';
			} else {
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			await this.$api
				.queryhtpage({ ywbh: `${this.ywbh}`, dqwqlb })
				.then(async res => {
					if (res.htwh) {
						this.htwh = res.htwh ? res.htwh : null;
					}
					if (res.htyl) {
						this.htyl = res.htyl ? res.htyl : null;
					}
					if (callback) {
						callback();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//维护合同
		async goContractFn(ht) {
			await this.$bit.router.push(`${ht.lj}`);
		},
		//获取资料上传列表
		async getZjlbFn() {
			await this.$loading.show();
			await this.$api
				.getZjList({ ywbh: `${this.ywbh}` })
				.then(async res => {
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//分享二维码
		async shareFn(str,path,param) {
			//签名确认
			await this.$signature().then(async res=>{
				await this.$http.post("/file/upload", {
					zjxh: 15,
					ywbh: this.ywbh,
					zjmc: '电子签名',
					ywmcxh:-1,
					czzt:this.grInfo.grqch,
					czztdm:this.grInfo.zjhm,
					imgdata: res.split(',')[1],
					suffix:'png'
				}).then(async res1=>{
					await this.$loading.show();	
					//保存
					await this.saveFn(async()=>{
						//确认
						await this.$api.ywConfirm({ywbh:this.ywbh,sfty:true}).then(async ()=>{
							let shareConfig = {
								config1: '坐落:',
								config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
								config11: '业务编号:',
								config22: this.ywbh,
								config3: `请${str}使用APP应用扫描此二维码`
							};
							let sessionId = 'shareConfig_' + this.$bit.uuid();
							await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
							await this.$loading.hide();
							this.$bit.router.replace('/share', {
								share: encodeURIComponent(`bitscan${path}?ywbh=${this.ywbh}&ywxh=${this.ywxh}&${param}`),
								shareType: sessionId
							});
						}).catch(async err=>{
							await this.$loading.hide();
						})	
					})
				}).catch(async err=>{
					await this.$loading.hide();
				})
			})
		}
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
}
</style>
