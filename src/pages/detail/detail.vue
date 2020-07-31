<template>
    <div class="page-detail pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation>
			<!-- 模块-->
			<template v-if="pageConfig &&pageConfig.sort.length>0">
				<div v-for="(sort,index) in pageConfig.sort" :key="'index_sort'+index">
						<!-- 活动 -->
						<template v-if="sort.module=='hd'">
							<hd :title="sort.showName" :data="modulesData.hd" :ywdy="ywdy"></hd>
						</template >
						
						<!-- 将登人 -->
						<template v-if="sort.module=='jd_gr'">
							<gr :title="sort.showName" :data="modulesData.jd_gr" :ywdy="ywdy" :addData="{'qllb':ywdy.hddy.hdczqllb,'sfyd':'将登'}"></gr>
						</template>
						
						<!-- 已登人 -->
						<template v-if="sort.module=='yd_gr'">
							<gr :title="sort.showName" :data="modulesData.yd_gr" :ywdy="ywdy" :addData="{'qllb':ywdy.hddy.hdczqllb,'sfyd':'已登'}"></gr>
						</template>
						
						<!-- 将登房 -->
						<template v-if="sort.module=='jd_f'">
							<f :title="sort.showName" :data="modulesData.jd_f" :ywdy="ywdy"></f>
						</template>
						
						<!-- 已登房 -->
						<template v-if="sort.module=='yd_f'">
							<f :title="sort.showName" :data="modulesData.yd_f" :ywdy="ywdy"></f>
						</template>
						
						<!-- 将登权 -->
						<template v-if="sort.module=='jd_ql'">
							<ql :title="sort.showName" :data="modulesData.jd_ql" :grData="modulesData.jd_gr" :ywdy="ywdy"></ql>
						</template>
						
						<!-- 已登权 -->
						<template v-if="sort.module=='yd_ql'">
							<ql :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :ywdy="ywdy"></ql>
						</template>
			
				</div>
			</template>
			
			<!-- 合同预览 -->
			<template v-if="htyl && htyl.length>0">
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
			<template v-if="htwh && htwh.length>0">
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
			
			<!-- 按钮 -->
			<template>
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="5" lg="3"  >
								<div class="my-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
									<v-btn x-large color="error" >返回</v-btn>
									<v-btn x-large color="primary" >分享二维码</v-btn>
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
import baseUrl from '@/common/baseurl.js';
import hd from '@/components/modules/hd.vue';
import gr from '@/components/modules/gr.vue';
import f from '@/components/modules/f.vue';
import ql from '@/components/modules/ql.vue';
export default {
  components:{upLoad,hd,gr,f,ql},
	data(){
	    return{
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
				canEdit:'否',
				roleTypeData:{}
	    }
	},
	async activated(){
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let detail = await this.$bit.session.getItem('detail');
		if ((detail != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.ywbh + '' != this.$route.query.ywbh + '') || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.grInfo = grInfo;
			await this.init();
		}
	},
	async beforeRouteLeave(to,from,next){
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('detail','NoRefresh');
		}else{
			await this.$bit.session.removeItem('detail');
			if(this.$refs.form){
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods:{
		//初始化
		async init(){
			await this.$loading.show();
			if(this.$route.query.ywbh && this.$route.query.ywxh){
				this.isLoad = true;
				this.ywbh = this.$route.query.ywbh;
				this.ywxh = this.$route.query.ywxh;
				await this.getPageConfigFn(async()=>{
					await this.getYwdyFn(async ()=>{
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
			await this.$api.getPageConfig({ywxh:`${this.ywxh}`}).then(async res=>{
				if(res.length>0){
					this.pageConfig = JSON.parse(res[0].px);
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
				if(callback){callback()}	
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据ywbh获取详情
		async getDetailDataFn() {
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.modulesData = await this.$bit.modulesData(res);
				//角色判断
				await this.roleType();
				this.isLoad = false;
				await this.$loading.hide();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//角色判断 用于按钮显示 首活动
		async roleType(){
			if(this.ywdy.hddy.hdwzh=='首活动'){
				this.canEdit = '是';
				
				
			}else{
				this.canEdit = '否';
			}
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback){
			let dqwqlb = '';
			dqwqlb = this.ywdy.hddy.hdczqllb;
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
		//获取资料上传列表
		async getZjlbFn(callback) {
			await this.$loading.show();
			await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
				this.zjlbData = res.buyer;
				this.zjlbLoadSt = 'success';
				if(callback){callback()}
			}).catch(async err => {
				await this.$loading.hide();
			});
		},
		//预览合同
		async goContractFn(ht){
			await this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(baseUrl.baseUrl + ht.lj)});
		},
		//维护合同
		async goContractFn1(ht){
			await this.$bit.router.push(`${ht.lj}${(this.$bit.transformObjToUrl(this.jd_ql.dyq)).replace('?','&')}`);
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
				let canSave = false;
				this.modulesData.jd_gr.forEach(val=>{
					if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='受让方'){
						canSave = true;
					}else if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='受让方'){
						canSave = true;
					}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押权人'){
						canSave = true;
					}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='承租方'){
						canSave = true;
					}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.grlb=='限制方'){
						canSave = true;
					}
				});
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
					await this.$confirm(`将登缺少角色!`,[{text:'知道了'}]);
				}
				
			}else{
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
		},
		//分享二维码
		async shareFn(str,path){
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
					share: encodeURIComponent(`bitscan/${path}?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
					shareType: sessionId
				});
			})
		},
		//提交审核
		async submitFn(){
			await this.saveFn(async ()=>{
				await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
					await this.$loading.hide();
					await this.$confirm('提交成功!',[{text:'知道了',onPress:async ()=>{
						await this.init();
					}}])
				}).catch(async err=>{
					await this.$loading.hide();
				});
			})
		}
	}
	
}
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

