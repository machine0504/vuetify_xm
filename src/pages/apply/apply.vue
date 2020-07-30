<template>
	<div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			<template v-if="modulesSort.length>0">
				<div v-for="(sort,index) in modulesSort" :key="'index_sort'+index">
						
						<template v-if="sort=='hd' && showData.hd.applyShow">
							<!-- 活动 -->
							<div class="modules-div">
								<div class="bit-title"><bit-title :title="showData.hd.name"></bit-title></div>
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
												<v-col  v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('所有权')!=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="成交价格" v-model="modulesData.hd.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
												</v-col>
												<v-col  v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('用益权')!=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="出租价格" v-model="modulesData.hd.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</template >
						
						<template v-if="sort=='jd_gr' && showData.jd_gr.applyShow">
							<!-- 将登人 -->
							<gr :title="showData.jd_gr.name" :data="modulesData.jd_gr" :ywdy="ywdy" :addData="{'qllb':ywdy.hddy.hdczqllb,'sfyd':'将登'}"></gr>
						</template>
						
						<template v-if="sort=='yd_gr' && showData.yd_gr.applyShow">
							<!-- 已登人 -->
							<gr :title="showData.yd_gr.name" :data="modulesData.yd_gr" :ywdy="ywdy" :addData="{'qllb':ywdy.hddy.hdczqllb,'sfyd':'已登'}"></gr>
						</template>
						
						<template v-if="sort=='jd_f' && showData.jd_f.applyShow">
							<!-- 将登房 -->
							<f :title="showData.jd_f.name" :data="modulesData.jd_f" :ywdy="ywdy"></f>
						</template>
						
						<template v-if="sort=='yd_f' && showData.yd_f.applyShow">
							<!-- 已登房 -->
							<f :title="showData.yd_f.name" :data="modulesData.yd_f" :ywdy="ywdy"></f>
						</template>
						
						<template v-if="sort=='jd_ql'">
							<!-- 将登权 -->
							<ql title="将登权" :data="modulesData.jd_ql" :showData="showData.jd_ql" :grData="modulesData.jd_gr" :ywdy="ywdy"></ql>
						</template>
						
						<template v-if="sort=='yd_ql'">
							<!-- 已登权 -->
							<ql title="已登权" :data="modulesData.yd_ql" :showData="showData.yd_ql" :grData="modulesData.yd_gr" :ywdy="ywdy"></ql>
						</template>
						
				</div>
			</template>
			<!-- 水电气有线电视 -->
			<template v-if="ywdy.hddy.hdbgdnr.indexOf('所有权')!=-1&&ywdy.hddy.llywmc.indexOf('存量房')!=-1">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="联动过户"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="自来水公司名称" placeholder="如不需过户请勿填写"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="水户号" placeholder="如不需过户请勿填写"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="电户号" placeholder="如不需过户请勿填写"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="天然气公司名称" placeholder="如不需过户请勿填写"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="天然气户号" placeholder="如不需过户请勿填写"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="有线电视户号" placeholder="如不需过户请勿填写"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 下一步 填写合同-->
			<template v-if="this.ywbh == ''">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="4" lg="2">
								<bit-tip tip="请仔细核对以上填写的信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="goNextFn">下一步</v-btn>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>

			<!-- 从填写合同后返回 -->
			<template v-if="this.ywbh != ''">
				<!-- 维护合同 -->
				<div class="modules-div" v-if="htwh">
					<div class="bit-title">
						<bit-title title="填写合同"></bit-title>
						<div class="modules-content">
							<v-btn class="px-0 pr-3" v-for="(ht,index) in htwh" :key="index"  depressed text color="primary" @click="goContractFn(ht)"><span style="line-height: 20px;">{{ht.mc}}</span></v-btn>
						</div>
					</div>
				</div>
				<!-- 上传资料 拉取-->
				<div class="modules-div">
					<template v-if="zjlbLoadSt != 'success'">
						<div class="bit-title"><bit-title title="附件资料"></bit-title></div>
						<!-- 骨架加载 -->
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
					</template>
					<template v-if="zjlbLoadSt == 'success'">
						<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
					</template>
				</div>

				<!-- 按钮 -->
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb.indexOf('所有权')!=-1">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareFn('购房人')">已确认,分享二维码给购房人</v-btn>
								</v-col>
							</template>
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb=='抵押权'">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareToBankFn">已确认,分享二维码给银行</v-btn>
								</v-col>
							</template>
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb=='限制权'">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareFn('法院')">已确认,分享二维码给法院</v-btn>
								</v-col>
							</template>
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb=='用益权'">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareFn('承租人')">已确认,分享二维码给承租人</v-btn>
								</v-col>
							</template>
							<template v-if="!showData.needSure">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="submitFn">提交管理部门</v-btn>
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
import hd from '@/components/modules/hd.vue';
import gr from '@/components/modules/gr.vue';
import f from '@/components/modules/f.vue';
import ql from '@/components/modules/ql.vue';
export default {
	components: { upLoad,gr,f,ql },
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			isLoad: true,
			isErr: false,
			showData:null,
			ywdy: null,
			hdjdydm: '',
			ywxh: '',
			ywbh: '',
			modulesData: {},
			modulesSort:[],
			zjlbLoadSt: '',
			zjlbData: [],
			ldgh:{
				shh:'',
				dhh:'',
				qhh:'',
				yxdshh:''
			},
			htwh:null
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let apply = await this.$bit.session.getItem('apply');
		if ((apply != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.hdjdydm + '' != this.$route.query.hdjdydm + '') || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.grInfo = grInfo;
			await this.init();
		}else if(this.ywbh){
			this.getZjlbFn();
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('apply','NoRefresh');
		}else{
			await this.$bit.session.removeItem('apply');
			if(this.$refs.form){
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		//初始化
		async init() {
			this.isLoad = true;
			this.isErr = false;
			this.hdjdydm = this.$route.query.hdjdydm;
			this.ywxh = this.$route.query.ywxh;
			this.htwh = null;
			this.ywbh = '';
			this.modulesData = {}
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					await this.getHouseDetail();
				}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//根据hdjdydm获取房屋信息
		async getHouseDetail() {
			await this.$api.getHouseDetail({ywxh:this.ywxh, hdjdydm: this.hdjdydm, dwqch: this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:'000' }).then(async res => {
					let moduleConfig =  this.$bit.moduleConfig(this.ywdy.hddy,res)
					this.showData = moduleConfig.returnShowData;
					this.modulesData = moduleConfig.returnModuleData;
					this.modulesSort = moduleConfig.returnModulesSort;
					this.isLoad = false;
					this.isErr = false;
					console.log('模块展示:',this.showData)
					console.log('数据:', this.modulesData);
					await this.$loading.hide();
				}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				if (callback == void 0) {
					callback = () => {};
				}
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
					this.modulesData.ldgh = this.ldgh;
				}
				//验证提交数据的时候至少有一个出让方
				let canSave = false;
				let canSaveTip="";
				this.modulesData.yd_gr.forEach(val=>{
					if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='出让方'){
						canSave = true;
						canSaveTip = '出让方';
					}else if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='出让方'){
						canSave = true;
						canSaveTip = '出让方';
					}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押人'){
						canSave = true;
						canSaveTip = '抵押人';
					}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='出租方'){
						canSave = true;
						canSaveTip = '出租方';
					}
				})
				if(canSave){
					console.log(999888,this.modulesData)
					await this.$api.saveData(this.modulesData).then(async res => {
							this.ywbh = res;
							callback();
						}).catch(async err => {
							await this.$loading.hide();
						});
				}else{
					await this.$loading.hide();
					await this.$confirm(`至少有一个${canSaveTip}`,[{text:'知道了'}]);
				}
				
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//填写合同
		async goNextFn() {
			//保存数据后再跳转
			await this.saveFn(async () => {
				await this.queryhtpageFn(async ()=>{
					if(this.htwh){
						this.$bit.router.push(`${this.htwh[0].lj}`);
					}else{
						console.log(123)
						this.getZjlbFn();
					}
				});
			});
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback){
			let dqwqlb = '';
			if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
				dqwqlb = '所有权';
			}else{
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}`,dqwqlb }).then(async res=>{
				if(res.htwh){
					this.htwh = res.htwh?res.htwh:null;
				}
				callback();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//预览合同
		goContractFn(ht){
			this.$bit.router.push(`${ht.lj}`);
		},
		//获取资料上传列表
		async getZjlbFn() {
			await this.$loading.show();
			await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
				console.log(159,res)
				//await getZjList(JSON.parse(window.localStorage.getItem('_userinfo')))
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				}).catch(async err => {});
		},
		//分享二维码给购房人
		async shareFn(str) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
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
						share: encodeURIComponent(`bitscan/validatecode?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
						shareType: sessionId
					});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//分享二维码给银行
		async shareToBankFn() {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
					let shareConfig = {
						config1: '坐落:',
						config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
						config11: '业务编号:',
						config22: this.ywbh,
						config3: '请银行使用APP应用扫描此二维码'
					};
					let sessionId = 'shareConfig_' + this.$bit.uuid();
					await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
					await this.$loading.hide();
					this.$bit.router.replace('/share', {
						share: encodeURIComponent(`bitscan/examine?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
						shareType: sessionId
					});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//提交
		async submitFn(){
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
					await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
						await this.$loading.hide();
						await this.$message.success('提交成功!');
						this.$bit.router.replace('/index');
					}).catch(err=>{this.$loading.hide();});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
		}
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
}
.zj-title {
	padding: 0 10px;
	color: #999;
}
.add-btn{
	min-width: initial !important;
	padding: 0 !important;
}
.del-btn{
	position: absolute;
	right: 0;
	top: 0;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
