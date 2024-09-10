<template>
	<div class="page-examine pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation>
			<!-- 模块-->
			<template v-if="pageConfig &&pageConfig.sort.length>0">
				<div v-for="(sort,index) in pageConfig.sort" :key="'index_sort'+index">
						<!-- 活动 -->
						<template v-if="sort.module=='hd'">
							<hd :title="sort.showName" :data="modulesData.hd" ></hd>
						</template >
						
						<!-- 将登人 -->
						<template v-if="sort.module=='jd_gr'">
							<gr :title="sort.showName" :data="modulesData.jd_gr"  :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'将登'}"></gr>
						</template>
						
						<!-- 已登人 -->
						<template v-if="sort.module=='yd_gr'">
							<gr :title="sort.showName" :data="modulesData.yd_gr"  :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'已登'}"></gr>
						</template>
						
						<!-- 将登房 -->
						<template v-if="sort.module=='jd_f'">
							<f :title="sort.showName" :data="modulesData.jd_f" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'将登'}"></f>
						</template>
						
						<!-- 已登房 -->
						<template v-if="sort.module=='yd_f'">
							<f :title="sort.showName" :data="modulesData.yd_f" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'已登'}"></f>
						</template>
						
						<!-- 将登权 -->
						<template v-if="sort.module=='jd_ql'">
							<ql :title="sort.showName" :data="modulesData.jd_ql" :grData="modulesData.jd_gr" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'将登'}"></ql>
						</template>
						
						<!-- 已登权 -->
						<template v-if="sort.module=='yd_ql'">
							<ql :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr,type:'已登'}"></ql>
						</template>
			
				</div>
			</template>
			
			<!-- 合同预览 -->
			<template v-if="htyl">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="合同预览"></bit-title>
					</div>
					<div class="modules-content pa-2">
						<v-btn class="px-0 pr-3" v-for="(ht,index) in htyl" :key="index"  depressed text color="primary" @click="goContractFn(ht)">
							<span style="line-height: 20px;font-size: 16px;">{{ht.mc}}</span>
						</v-btn>
					</div>
				</div>
			</template>
			
			<!-- 合同维护 -->
			<template v-if="htwh">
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
			</template>
			
			<!-- 上传资料 -->
			<template v-if="zjlbData.length>0">
				<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
			</template>
			
			<!-- 意见内容 -->
			<template>
				<div class="modules-div">
					<div class="bit-title"><bit-title title="意见内容"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 px-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-0" cols="12" sm="12" md="12" lg="12">
										<v-chip class="ma-1 l0" color="primary" @click="setYJFn('同意','同意')"> 同意 </v-chip>
										<v-chip class="ma-1 l0" color="error" @click="setYJFn('资料不全','不同意')"> 资料不全 </v-chip>
										<v-chip class="ma-1 l0" color="error" @click="setYJFn('资料错误','不同意')"> 资料错误 </v-chip>
										<v-chip class="ma-1 l0" color="error" @click="setYJFn('资料模糊','不同意')"> 资料模糊 </v-chip>
									</v-col>
									<v-col class="pa-0 px-2 pt-2" cols="12" sm="12" md="12" lg="12">
										<v-textarea  class="mb-1" auto-grow  hide-details outlined :error="yijian.error" rows="4" v-model="yijian.val" placeholder="请输入意见内容!"></v-textarea>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 按钮 -->
			<template>
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="5" lg="3"  >
								<div class="my-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
									<v-btn x-large color="error" @click="ysDisagreeFn">返回</v-btn>
									<v-btn x-large color="primary" @click="ysAgreeFn">{{ywdy.hddy.hdczqllb=='所有权抵押权'?'保存并通知购房人':'保存并通知抵押人'}}</v-btn>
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
import hd from '@/components/modules/hd.vue';
import gr from '@/components/modules/gr.vue';
import f from '@/components/modules/f.vue';
import ql from '@/components/modules/ql.vue';
export default {
	components: { hd,gr,f,ql,upLoad },
	data() {
		return {
			formRules,
			grInfo:JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad:true,
			pageConfig:null,
			ywbh:'',
			ywxh:'',
			ywdy:null,
			modulesData:{},
			zjlbData: [],
			zjlbLoadSt: '',
			htwh:null,
			htyl:null,
			yijian:{
				error:false,
				val:''
			}
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let examine = await this.$bit.session.getItem('examine');
		if ((examine != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.ywbh + '' != this.$route.query.ywbh + '') || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.grInfo = grInfo;
			await this.init();
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('examine','NoRefresh');
		}else{
			await this.$bit.session.removeItem('examine');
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
			if(this.$route.query.ywbh && this.$route.query.ywxh){
				this.isLoad = true;
				this.ywbh = this.$route.query.ywbh;
				this.ywxh = this.$route.query.ywxh;
				await this.getYwdyFn(async()=>{
					await this.getPageConfigFn(async ()=>{
						await this.queryhtpageFn(async()=>{
							await this.getZjlbFn(async()=>{
								await this.getDetailDataFn();
							})
						})
					})
				})
			}else{
				await this.$loading.hide();
				await this.$confirm('参数错误',[{text:'知道了'}])
			}
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback){
			await this.$bit.returnModulesConfigFn(this.ywdy,this.ywxh).then(async res=>{
				if(res.sort.length>0){
					this.pageConfig = res;
					console.log("pageConfig");
					console.log(this.pageConfig);
					if(callback){callback()}
				}else{
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息',[{text:'知道了'}])
				}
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
				if(this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdczqllb.indexOf('抵押权')!=-1){
					console.log('当前业务:转移银行扫码')
					if(callback){callback()}
				}else{
					await this.$loading.hide();
					await this.$confirm('参数错误',[{text:'知道了'}])
				}
				
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据ywbh获取详情
		async getDetailDataFn() {
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.modulesData = await this.$bit.modulesDataFn(res);
				//将当前人添加到将登人
				await this.setGrToJdFn();
				this.isLoad = false;
				await this.$loading.hide();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//将当前人添加到将登人
		async setGrToJdFn(){
			let isExist = false;
			if(!isExist){
				this.modulesData.jd_gr.forEach(val=>{
					if((val.zjhm == this.grInfo.zjhm &&val.zjlb == this.grInfo.zjlb)){
						isExist = true;
					}
				});
			}
			if(!isExist && this.grInfo.dwinfo){
				this.modulesData.jd_gr.forEach(val=>{
					if((val.zjhm == this.grInfo.dwinfo.zjhm &&val.zjlb == this.grInfo.dwinfo.zjlb)){
						isExist = true;
					}
				});
			}
			if(!isExist){
				this.modulesData.jd_gr.unshift({
					grlb:'抵押权人',
					qllb:this.ywdy.hddy.hdczqllb=='所有权抵押权'?'抵押权':this.ywdy.hddy.hdczqllb,
					grqch:this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:this.grInfo.grqch,
					zjlb:this.grInfo.dwinfo?this.grInfo.dwinfo.zjlb:this.grInfo.zjlb,
					zjhm:this.grInfo.dwinfo?this.grInfo.dwinfo.zjhm:this.grInfo.zjhm,
					lxdh:this.grInfo.dwinfo?this.grInfo.dwinfo.lxdh:this.grInfo.lxdh,
					hj:this.grInfo.dwinfo?this.grInfo.dwinfo.hj:this.grInfo.hj,
					wxno:this.grInfo.dwinfo?this.grInfo.dwinfo.wxno:this.grInfo.wxno,
					dz:this.grInfo.dwinfo?this.grInfo.dwinfo.dz:this.grInfo.dz,
					mz:this.grInfo.dwinfo?this.grInfo.dwinfo.mz:this.grInfo.mz,
					gj:this.grInfo.dwinfo?this.grInfo.dwinfo.gj:this.grInfo.gj,
					sshy:this.grInfo.dwinfo?this.grInfo.dwinfo.sshy:this.grInfo.sshy,
					fzjg:this.grInfo.dwinfo?this.grInfo.dwinfo.fzjg:this.grInfo.fzjg,
				});
			}	
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback){
			let dqwqlb = '';
			if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
				dqwqlb = '抵押权';
			}else{
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}`,dqwqlb }).then(async res=>{
				if(res.htwh){
					this.htwh = res.htwh?res.htwh:null;
				}
				if(res.htyl){
					this.htyl = res.htyl?res.htyl:null;
				}
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//预览合同
		async goContractFn(ht){
			if(ht.lj.indexOf('editContract')!=-1){
				await this.$bit.router.push(`${ht.lj}${(this.$bit.transformObjToUrl(this.modulesData.jd_ql.dyq)).replace('?','&')}`);
			}else{
				await this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(window.baseConfig.baseUrl + ht.lj)});
			}	
		},
		//维护合同
		async goContractFn1(ht){
			await this.$bit.router.push(`${ht.lj}${(this.$bit.transformObjToUrl(this.modulesData.jd_ql.dyq)).replace('?','&')}`);
		},
		//获取资料上传列表
		async getZjlbFn(callback) {
			await this.$loading.show();
			await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
				this.zjlbData = res.total;
				this.zjlbLoadSt = 'success';
				if(callback){callback()}
			}).catch(async err => {
				await this.$loading.hide();
			});
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			await this.$loading.show();
			if (this.$refs.form.validate()) {
				this.yijian.error = false;
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				//验证数据
				let canSave = true;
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
					await this.$confirm(`将登缺少抵押权人!`,[{text:'知道了'}]);
				}
				
			}else{
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
		},
		//分享二维码
		async shareFn(str) {
			await this.$loading.show();
			//保存
			await this.saveFn(async()=>{
				let shareConfig = {
					config1: '坐落:',
					config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
					config11: '业务编号:',
					config22: this.ywbh,
					config3: `请${str}使用${this.$bit.setAppName('APP应用')}扫描此二维码`
				};
				let sessionId = 'shareConfig_' + this.$bit.uuid();
				await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
				await this.$loading.hide();
				this.$bit.router.replace('/share', {
					share: encodeURIComponent(`bitscan/detail?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
					shareType: sessionId
				});
			})
		},
		//快捷输入意见
		async setYJFn(yj,type){
			if(this.yijian.type){
				if(this.yijian.type == type){
					let yjStr = this.yijian.val + (this.yijian.val?';':'') + yj;
					this.$set(this.yijian,'val',yjStr);
				}else{
					this.yijian.type = type;
					let yjStr = yj;
					this.$set(this.yijian,'val',yjStr);
				}
			}else{
				this.yijian.type = type;
				let yjStr = yj;
				this.$set(this.yijian,'val',yjStr);
			}
		},
		//预审审核
		//不同意时 先返回
		async ysDisagreeFn(){
			this.$bit.router.replace('/list');
		},
		async ysAgreeFn(){
			await this.saveFn(async()=>{
				let str = '';
				if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
					str = '购房人';
				}
				if(this.ywdy.hddy.hdczqllb=='抵押权'){
					str = '抵押人';
				}
				await this.shareFn(str);
			})
		}
		
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
	position: relative;
}
</style>
