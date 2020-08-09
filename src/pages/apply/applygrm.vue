<template>
	<div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation >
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
												<v-col  v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('所有权')!=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="成交价格" v-model="modulesData.hd.jd_cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
												</v-col>
												<v-col  v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('用益权')!=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="出租价格" v-model="modulesData.hd.jd_cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</template >
						
						<!-- 将登人 -->
						<template v-if="sort.module=='jd_gr'">
							<!-- <gr :title="sort.showName" :data="modulesData.jd_gr"  :config="{qllb:ywdy.hddy.hdczqllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'将登'}"></gr>-->
							<div class="bit-title">
								<bit-title :title="sort.showName">
								</bit-title>
							</div>

							<template v-if="modulesData.jd_gr.length==0">
								<div class="modules-content"></div>
							</template>
							
							<template v-if="modulesData.jd_gr.length>0">
								<div class="modules-content" v-for="(gr, index) in modulesData.jd_gr" :key="'index2_' + index">
									<v-card class="pt-6" outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
											<!--<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" itemValue="dicKey" itemText="dicValue"></bit-select>
												</v-col>-->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="角色" v-model="gr.grlb"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="全称" v-model="gr.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="联系电话" v-model="gr.lxdh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="户籍" v-model="gr.hj"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="QQ号"  v-model="gr.qqh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="微信号"  v-model="gr.wxno"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="地址" v-model="gr.dz"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="民族" v-model="gr.mz"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="国籍" v-model="gr.gj"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="所属行业" v-model="gr.sshy"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="发证机关" v-model="gr.fzjg"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</template>
						</template>
						
						<!-- 已登人 -->
						<template v-if="sort.module=='yd_gr'">
							<gr :title="sort.showName" :data="modulesData.yd_gr"  :config="{qllb:ywdy.hddy.hdczqllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'已登'}"></gr>
						</template>
						
						<!-- 将登房 -->
						<template v-if="sort.module=='jd_f'">
							<f :title="sort.showName" :data="modulesData.jd_f" :config="{qllb:ywdy.hddy.hdczqllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'将登'}"></f>
						</template>
						
						<!-- 已登房 -->
						<template v-if="sort.module=='yd_f'">
							<f :title="sort.showName" :data="modulesData.yd_f" :config="{qllb:ywdy.hddy.hdczqllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'已登'}"></f>
						</template>
						
						<!-- 将登权 -->
						<template v-if="sort.module=='jd_ql'">
							<ql :title="sort.showName" :data="modulesData.jd_ql" :grData="modulesData.jd_gr" :config="{qllb:ywdy.hddy.hdczqllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'将登'}"></ql>
						</template>
						
						<!-- 已登权 -->
						<template v-if="sort.module=='yd_ql'">
							<ql :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{qllb:ywdy.hddy.hdczqllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'已登'}"></ql>
						</template>

				</div>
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
					<div class="bit-title">
						<bit-title title="合同维护"></bit-title>
					</div>
					<div class="modules-content pa-2">
						<v-btn class="px-0 pr-3" v-for="(ht,index) in htwh" :key="index"  depressed text color="primary" @click="goContractFn1(ht)">
							<span style="line-height: 20px;font-size: 16px;">{{ht.mc}}</span>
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
					<template v-if="zjlbLoadSt == 'success'">
						<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
					</template>
				</div>
				
				<!-- 按钮 -->
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
								<bit-tip tip="请确认以上信息及合同真实有效" center nowrap></bit-tip>
								<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
									<v-btn class="px-3" x-large color="primary" @click="submitFn">确认并提交管理部门</v-btn>
									<v-btn class="px-3" x-large color="primary" @click="saveFn">保存</v-btn>
								</div>
							</v-col>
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
import gr from '@/components/modules/gr.vue';
import f from '@/components/modules/f.vue';
import ql from '@/components/modules/ql.vue';
export default {
	components: { gr,f,ql,upLoad },
	data() {
		return {
			formRules,
			hdjdydm:null,
			grInfo:JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad:true,
			pageConfig:null,
			ywbh:'',
			ywxh:'',
			hxh:'',
			ywdy:null,
			modulesData:{},
			zjlbData: [],
			zjlbLoadSt: '',
			htwh:null,
			ldgh:{shh:'',dhh:'',qhh:'',yxdshh:''}
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let apply = await this.$bit.session.getItem('apply');
		if ((apply != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.hdjdydm + '' != this.$route.query.hdjdydm + '') || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.grInfo = grInfo;
			await this.init();
		}else{
			if(this.ywbh!=''&&this.zjlbData.length==0){
				this.getZjlbFn();
			}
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
			await this.$loading.show();
			if(this.$route.query.ywxh){
				this.isLoad = true;
				this.hdjdydm = this.$route.query.hdjdydm?this.$route.query.hdjdydm:'';
				this.ywxh = this.$route.query.ywxh;
				this.hxh = this.$route.query.hxh?this.$route.query.hxh:'';
				await this.getPageConfigFn(async()=>{
					await this.getYwdyFn(async ()=>{
						await this.getHouseDetail();
					})
				})
			}else{
				await this.$loading.hide();
				await this.$confirm('参数错误',[{text:'知道了'}])
			}
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback){
			await this.$api.getPageConfig({ywxh:`${this.ywxh}`}).then(async res=>{
				if(res.length>0){
					this.pageConfig = JSON.parse(res[0].px);
					console.log("pageConfig");
					console.log(this.pageConfig);
					if(callback){callback()}
				}else{
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息',[{text:'知道了'}])
				}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback){
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				//判断当前业务是否适用本页面
				if(this.ywdy.hddy.hdbgdnr.indexOf('更名')!=-1){
					if(callback){callback()}
				}else{
					await this.$loading.hide();
					await this.$confirm('参数错误',[{text:'知道了'}])
				}
				
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据hdjdydm获取房屋信息
		async getHouseDetail() {
			let data = {...this.$route.query,...{ywxh:this.ywxh,hdjdydm:this.hdjdydm,hxh:this.hxh}};
			await this.$api.getHouseDetail(data).then(async res=>{
				this.modulesData = await this.$bit.modulesData(res);
				console.log("modulesData");
				console.log(this.modulesData);
				// this.modulesData.jd_gr = this.modulesData.yd_gr.slice();
				this.modulesData.jd_gr = JSON.parse(JSON.stringify(this.modulesData.yd_gr));

				if(this.ywdy.hddy.hdczqllb == "所有权"){
					for(let i = 0;this.modulesData.jd_gr.length > i; i++){
						this.modulesData.jd_gr[i].grlb = "受让方";
						// this.modulesData.yd_gr[i].grlb = "受让方";
					}
				}
				if(this.ywdy.hddy.hdczqllb == "用益权"){
					for(let i = 0;this.modulesData.jd_gr.length > i; i++){
						this.modulesData.jd_gr[i].grlb = "承租方";
						// this.modulesData.yd_gr[i].grlb = "承租方";
					}
				}
				if(this.ywdy.hddy.hdczqllb == "限制权"){
					for(let i = 0;this.modulesData.jd_gr.length > i; i++){
						this.modulesData.jd_gr[i].grlb = "限制方";
						// this.modulesData.yd_gr[i].grlb = "限制方";
					}
				}
				if(this.ywdy.hddy.hdczqllb == "抵押权"){
					for(let i = 0;this.modulesData.jd_gr.length > i; i++){
						this.modulesData.jd_gr[i].grlb = "抵押权人";
						// this.modulesData.yd_gr[i].grlb = "抵押权人";
					}
				}


				this.isLoad = false;
				await this.$loading.hide();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				if(this.ywdy.hddy.hdbgdnr.indexOf('所有权')!=-1&&this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
					this.modulesData.ldgh = this.ldgh;
				}
				//验证数据
				let canSave = true;
				// let canSave = false;
				// this.modulesData.jd_gr.forEach(val=>{
				// 	if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='出让方'){
				// 		canSave = true;
				// 	}else if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='受让方'){
				// 		canSave = true;
				// 	}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押人'){
				// 		canSave = true;
				// 	}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='出租方'){
				// 		canSave = true;
				// 	}
				// });

				//保存数据
				if(canSave){
					await this.$api.saveData(this.modulesData).then(async res=>{
						this.ywbh = res;
						if(callback){callback()}
					}).catch(async err=>{
						await this.$loading.hide();
					})
				}else{
					await this.$loading.hide();
					await this.$confirm(`已登缺少角色!`,[{text:'知道了'}]);
				}
				
			}else{
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
		},
		//下一步填写合同
		async goNextFn() {
			await this.$loading.show();
			//保存
			await this.saveFn(async()=>{
				//获取合同
				await this.queryhtpageFn(async()=>{
					if(this.htwh){
						await this.$bit.router.push(`${this.htwh[0].lj}`);
					}else{
						await this.getZjlbFn();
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
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//维护合同
		async goContractFn(ht){
			await this.$bit.router.push(`${ht.lj}`);
		},
		//获取资料上传列表
		async getZjlbFn() {
			await this.$loading.show();
			await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
				this.zjlbData = res.seller;
				this.zjlbLoadSt = 'success';
				await this.$loading.hide();
			}).catch(async err => {
				await this.$loading.hide();
			});
		},
		//分享二维码给购房人
		async shareFn(str) {
			await this.$loading.show();
			//保存
			await this.saveFn(async()=>{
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
			})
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
