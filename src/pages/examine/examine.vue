<template>
    <div class="page-detail pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			<template v-if="modulesSort.length>0">
				<div v-for="(sort,index) in modulesSort" :key="'index_sort'+index">
			
						<template v-if="sort=='hd'">
							<!-- 活动 -->
							<hd :title="showData.hd.name" :data="modulesData.hd" :ywdy="ywdy" :ywbh="ywbh"></hd>
						</template >
						
						<template v-if="sort=='jd_gr'">
							<!-- 将登人 -->
							<gr :title="showData.jd_gr.name" :data="modulesData.jd_gr" :ywdy="ywdy" :addData="{'qllb':ywdy.hddy.hdczqllb,'sfyd':'将登'}"></gr>
						</template>
						
						<template v-if="sort=='yd_gr'">
							<!-- 已登人 -->
							<gr :title="showData.yd_gr.name" :data="modulesData.yd_gr" :ywdy="ywdy" :addData="{'qllb':ywdy.hddy.hdczqllb,'sfyd':'已登'}"></gr>
						</template>
						
						<template v-if="sort=='jd_f'">
							<!-- 将登房 -->
							<f :title="showData.jd_f.name" :data="modulesData.jd_f" :ywdy="ywdy"></f>
						</template>
						
						<template v-if="sort=='yd_f'">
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
			
			<!-- 合同 -->
			<template v-if="showData && (htyl||htwh)">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="合同预览"></bit-title>
					</div>
				</div>
				<div class="modules-content">
					<v-btn class="px-0 pr-3" v-for="(ht,index) in htyl" :key="'index1_'+index"  depressed text color="primary" @click="goContractFn(ht)"><span style="line-height: 20px;">{{ht.mc}}</span></v-btn>
					<v-btn class="px-0 pr-3" v-for="(ht,index) in htwh" :key="'index2_'+index"  depressed text color="primary" @click="goContractFn1(ht)"><span style="line-height: 20px;">{{ht.mc}}</span></v-btn>
				</div>
			</template>
			

			<!-- 上传资料 -->
			<template v-if="zjlbData.length>0">
				<div class="modules-div">
					<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
				</div>
			</template>
			
			<!-- 意见内容 -->
			<template v-if="showData && grInfo.dwinfo && (grInfo.dwinfo.dwlb=='银行'||grInfo.dwinfo.dwlb=='住建/房管'||grInfo.dwinfo.dwlb=='资规局')">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="意见内容"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-0" cols="12" sm="12" md="12" lg="12">
										<v-chip class="ma-1 l0" color="primary" @click="setYJFn('同意','同意')"> 同意 </v-chip>
										<v-chip class="ma-1 l0" color="error" @click="setYJFn('资料不全','不同意')"> 资料不全 </v-chip>
										<v-chip class="ma-1 l0" color="error" @click="setYJFn('资料错误','不同意')"> 资料错误 </v-chip>
										<v-chip class="ma-1 l0" color="error" @click="setYJFn('资料模糊','不同意')"> 资料模糊 </v-chip>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
										<v-textarea  class="mb-1" auto-grow :error="yijian.error" rows="4" v-model="yijian.val" placeholder="请输入意见内容!"></v-textarea>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 按钮 -->
			<template  v-if="showData && grInfo.dwinfo && (grInfo.dwinfo.dwlb=='银行'||grInfo.dwinfo.dwlb=='住建/房管'||grInfo.dwinfo.dwlb=='资规局')">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="5" lg="3"  >
								<div class="my-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
									<v-btn x-large color="error" @click="ysDisagreeFn">返回</v-btn>
									<v-btn x-large color="primary" @click="ysAgreeFn">{{grInfo.dwinfo.dwlb=='银行'?'提交并通知购房人':'提交'}}</v-btn>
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
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
				formRules,
				isLoad: true,
				isErr: false,
				ywdy: null,
				hdjdydm: '',
				ywxh: '',
				ywbh: '',
				modulesData:{},
				modulesSort:[],
				showData:null,
				gyqkOpts:[],
				zjlbData:[],
				htyl:null,
				htwh:null,
				jd_ql:{
					dyq:{
						qlqsrq:'',
						qljsrq:''
					}
				},
				yijian:{
					error:false,
					val:''
				}
	    }
	},
	async activated(){
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		if(grInfo.dwinfo.dwlb=='银行'||grInfo.dwinfo.dwlb=='住建/房管'||grInfo.dwinfo.dwlb=='资规局'){
			
		}else{
			await this.$confirm('非工作人员角色!',[{text:'知道了',onPress:()=>{this.$bit.router.replace('/index')}}]);
			return false
		}
		//必须得登录
		if(!this.$bit.storage.getItem('isToken')){
			this.$confirm('你还没有登陆,请先登录!',[{text:'知道了'}])
			return false;
		}else{
			if(this.$route.query.ywbh&&this.$route.query.ywxh){
				let examine = await this.$bit.session.getItem('examine');
				if(examine != 'NoRefresh'||grInfo.zjhm!=this.grInfo.zjhm||this.ywbh+''!=this.$route.query.ywbh+''||this.ywxh+''!=this.$route.query.ywxh+'' ){
					this.grInfo = grInfo;
					this.init();
				}
			}else{
				this.$confirm('参数错误!',[{text:'知道了'}])
			}
			
		}
	},
	async beforeRouteLeave(to,from,next){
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
	methods:{
		//初始化
		async init(){
			this.ywbh = this.$route.query.ywbh;
			this.ywxh = this.$route.query.ywxh;
			this.hd = {};
			this.modulesData = {};
			this.zjlbData = {};
			this.gyqkOpts = [];
			this.yijian = {
				error:false,
				val:''
			}
			this.isLoad = true;
			this.isErr = false;
			await this.getDetailDataFn();
		},
		//根据ywbh获取详情
		async getDetailDataFn(){
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res=>{
				this.ywdy = res;
				if(this.ywdy.ywxl.length==0){
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				await this.$api.queryDetailData({ywbh:this.ywbh}).then(async res1=>{
					this.ywxh = res1.ywxh;
					this.ywbh = res1.ywbh;
					let moduleConfig =  this.$bit.moduleConfig(this.ywdy.hddy,res1)
					this.showData = moduleConfig.returnShowData;
					this.modulesData = moduleConfig.returnModuleData;
					this.modulesSort = moduleConfig.returnModulesSort;
					console.log('模块展示:', this.showData);
					console.log('数据:', this.modulesData);
					//添加抵押权人
					let isExist = false;
					this.modulesData.jd_gr.forEach(val=>{
						if(val.zjlb==this.grInfo.dwinfo.zjhm&&val.zjhm==this.grInfo.dwinfo.zjhm){
							isExist = true;
						}
					})
					console.log('添加抵押权人,',isExist)
					if(!isExist){
						this.modulesData.jd_gr.push({
							grlb:'受让方',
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
							sfyx:'1'
						})
					}
					//抵押权评估价格价格默认是成交价格
					this.jd_ql.dyq.pgjg = this.modulesData.jd_ql.syq.cjjg;
					//获取资料
					await this.$api.getZjList({ywbh:this.ywbh}).then(async res => {
						this.zjlbData = res.buyer;
						this.isLoad = false;
						this.isErr = false;
						await this.$loading.hide();
					}).catch(async err=>{});
				}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
				await this.queryhtpageFn();
			})
		},
		//根据ywbh获取合同
		async queryhtpageFn(){
			let dqwqlb = '';
			if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
				dqwqlb = '抵押权';
			}else{
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			await this.$api.queryhtpage({ ywbh: `${this.$route.query.ywbh}`,dqwqlb }).then(async res=>{
				this.htyl = res.htyl.length>0?res.htyl:null;
				this.htwh = res.htwh.length>0?res.htwh:null;
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//预览合同
		goContractFn(ht){
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(baseUrl.baseUrl + ht.lj)});
		},
		//维护合同
		goContractFn1(ht){
			this.$bit.router.push(`${ht.lj}${(this.$bit.transformObjToUrl(this.jd_ql.dyq)).replace('?','&')}`);
		},
		//快捷输入意见
		setYJFn(yj,type){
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
		async ysDisagreeFn(){
			//不同意时 先返回
			this.$bit.router.replace('/index');
		},
		async ysAgreeFn(){
			//同意时 审核意见默认同意
			await document.activeElement.blur();
			if(this.$refs.form.validate()){
				await this.$loading.show();
				this.yijian.error = false;
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				this.modulesData.jd_ql.dyq = this.jd_ql.dyq
				let str = '';
				if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
					str = '购房人';
				}
				if(this.ywdy.hddy.hdczqllb=='抵押权'){
					str = '抵押人';
				}
				if(this.grInfo.dwinfo.dwlb=='银行'){
					// console.log(this.modulesData)
					//验证提交数据的时候至少有一个受让方
					let canSave = false;
					let canSaveTip="";
					this.modulesData.jd_gr.forEach(val=>{
						if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='受让方'){
							canSave = true;
							canSaveTip = '受让方';
						}else if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='受让方'){
							canSave = true;
							canSaveTip = '受让方';
						}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押权人'){
							canSave = true;
							canSaveTip = '抵押权人';
						}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='承租方'){
							canSave = true;
							canSaveTip = '承租方';
						}
					})
					if(canSave){
						await this.$api.saveData(this.modulesData).then(async res=>{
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
								share: encodeURIComponent(`bitscan/detail?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
								shareType: sessionId
							});
						}).catch(err=>{this.$loading.hide();});
					}else{
						await this.$loading.hide();
						await this.$confirm(`至少有一个${canSaveTip}`,[{text:'知道了'}]);
					}
					
				}
				
			}else{
				await this.$bit.scrollToErr();
			}	
		}
		
		
	}
	
}
</script>
<style lang="scss" scoped>
   .modules-content{
   	margin: 8px auto;
   }
   .zj-title{
   	padding: 0 10px;
   	color: #999;
   }
</style>

