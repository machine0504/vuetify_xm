<template>
    <div class="page-detail pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation>
			<!-- 模块-->
			<template v-if="pageConfig &&pageConfig.sort.length>0">
				<div v-for="(sort,index) in pageConfig.sort" :key="'index_sort'+index">
						<!-- 活动 -->
						<template v-if="sort.module=='hd'">
							<hd :title="sort.showName" :data="modulesData.hd" ></hd>
						</template >
						
						<!-- 将登人 -->
						<template v-if="ywdy.hddy.hdczqllb=='所有权抵押权'">
							
							<template v-if="sort.module=='jd_gr'&&roleTypeData.hasDyqr=='是'">
								<jd-gr :title="sort.showName" :data="modulesData.jd_gr"  :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr}" :jtinfo="roleTypeData.isJd==='是'?1:jtinfo"></jd-gr>
							</template>
							<template v-if="sort.module=='jd_gr'&&roleTypeData.hasDyqr!='是'&&sort.qllb!='抵押权'&&modulesData.jd_gr.length>0">
								<jd-gr :title="sort.showName" :data="modulesData.jd_gr"  :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr}" :jtinfo="roleTypeData.isJd==='是'?1:jtinfo"></jd-gr>
							</template>
						</template>
						<template v-if="ywdy.hddy.hdczqllb!='所有权抵押权'">
							<template v-if="sort.module=='jd_gr'&&modulesData.jd_gr.length>0">
								<jd-gr :title="sort.showName" :data="modulesData.jd_gr"  :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr}" :jtinfo="roleTypeData.isJd==='是'?1:jtinfo"></jd-gr>
							</template>
						</template>
						
						
						<!-- 已登人 -->
						<template v-if="sort.module=='yd_gr'">
							<yd-gr :title="sort.showName" :canEdit="ywdy.hddy.hdwzh=='首活动'&&roleTypeData.isYdXgr=='是'" :data="modulesData.yd_gr"  :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr}" :jtinfo="roleTypeData.isJd==='是'?jtinfo:1"></yd-gr>
						</template>
						
						<!-- 将登房 -->
						<template v-if="sort.module=='jd_f'">
							<jd-f :title="sort.showName" :data="modulesData.jd_f" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr}"></jd-f>
						</template>
						
						<!-- 已登房 -->
						<template v-if="sort.module=='yd_f'">
							<yd-f :title="sort.showName" :data="modulesData.yd_f" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr}"></yd-f>
						</template>
						
						<!-- 将登权 -->
						<template v-if="sort.module=='jd_ql'">
							<jd-ql :title="sort.showName" :data="modulesData.jd_ql" :grData="modulesData.jd_gr" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr}" :qlDefaultData="qlDefaultData.jd"></jd-ql>
						</template>
						
						<!-- 已登权 -->
						<template v-if="sort.module=='yd_ql'">
							<yd-ql :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr}"></yd-ql>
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
			<template v-if="htwh && htwh.length>0 && ywdy.hddy.hdwzh=='首活动' && ywdy.hddy.xtmc=='一体化'">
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
			
			<!-- 付款信息 -->
			<template>
				<jdht :title="jdht" :item="modulesData.jd_gr" v-if="modulesData.jd_gr.length>0" :data="modulesData.businessinfo"></jdht>
			</template>
			<!-- 收件信息 -->
			<!-- <template>
				<express :title="express" v-if="modulesData.jd_gr.length>0"></express>
			</template> -->
			<!-- 收款信息 -->
			<template>
				<ydht :title="ydht" :item="modulesData.yd_gr" v-if="modulesData.yd_gr.length>0" :data="modulesData.businessinfo"></ydht>
			</template>
			<!-- 水电气有线电视过户-卖方 -->
			<!-- <template>
				<gh :title="ghinfo" v-if="modulesData.yd_gr.length>0&& ywdy.hddy.llywmc.indexOf('存量房转移') !== -1"></gh>
			</template> -->
			<!-- 水电气有线电视过户-买方 -->
			<!-- <template>
				<ghm :title="ghinfo" v-if="modulesData.jd_gr.length>0&& ywdy.hddy.llywmc.indexOf('存量房转移') !== -1"></ghm>
			</template> -->
			<!-- 水电气有线电视过户-买卖方 -->
			<template>
				<ghd :title="ghinfo" v-if="ywdy.hddy.llywmc.indexOf('存量房转移') !== -1"></ghd>
			</template>

			<!-- 上传资料 -->
			<template v-if="zjlbData && zjlbData.length>0">
				<up-load :uploadUnable="ywdy.hddy.hdwzh!='首活动'" :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
			</template>
			
			<!-- 按钮 -->
			<template v-if="ywdy.hddy.xtmc=='一体化' && ywdy.hddy.hdwzh=='首活动'">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<template v-if="btnType.type=='sure'">
								<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
									<bit-tip tip="请确认以上信息及合同真实有效" center nowrap></bit-tip>
									<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
										<v-btn class="px-3" x-large color="error" @click="disagreeFn">不同意</v-btn>
										<v-btn class="px-3" x-large color="primary" @click="agreeFn">同意并授权</v-btn>
									</div>
								</v-col>
							</template>
							<template v-if="btnType.type=='share'">
								<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
									<bit-tip tip="请确认以上信息及合同真实有效" center nowrap></bit-tip>
									<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
										<v-btn class="px-3" x-large color="primary" @click="saveFn(null)">保存</v-btn>
										<v-btn class="px-3" x-large color="primary" @click="shareFn(btnType.str,btnType.path,btnType.param)">分享二维码给{{btnType.str}}</v-btn>
									</div>
								</v-col>
							</template>
							<template v-if="btnType.type=='submit'">
								<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
									<bit-tip tip="请确认以上信息及合同真实有效" center nowrap></bit-tip>
									<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
										<v-btn class="px-3" x-large color="primary" @click="saveFn(null)">保存</v-btn>
										<v-btn class="px-3" x-large color="primary" @click="submitFn">提交管理部门</v-btn>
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
import hd from '@/components/modules/hd.vue';
import ydGr from '@/components/modules/yd-gr.vue';
import jdGr from '@/components/modules/jd-gr.vue';
import ydF from '@/components/modules/yd-f.vue';
import jdF from '@/components/modules/jd-f.vue';
import ydQl from '@/components/modules/yd-ql.vue';
import jdQl from '@/components/modules/jd-ql.vue';
// import gh from "@/components/modules/gh.vue";
// import ghm from "@/components/modules/ghm.vue";
import ghd from "@/components/modules/ghd.vue";
import ydht from "@/components/modules/ydht.vue";
import jdht from "@/components/modules/jdht.vue";
// import express from "@/components/modules/express.vue";
export default {
  components:{upLoad,hd,ydGr,jdGr,ydF,jdF,ydQl,jdQl,ydht,jdht,ghd},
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
				zjlbLoadStr: '',
				htwh:null,
				htyl:null,
				roleTypeData:{},
				confirmData:{},
				btnType:{
					type:'',
					str:'',
					path:'',
					param:''
				},
				qlDefaultData:{
					jd:{
						syq:{},
						dyq:{},
						yyq:{},
						xzq:{}
					},
					yd:{
						syq:{},
						dyq:{},
						yyq:{},
						xzq:{}
					}
				},
				ghinfo: "水、电、气、有线电视联动过户",
				ydht: "收款信息",
				jdht: "付款信息",
				express: "EMS快递",
				jtinfo:0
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
			this.isLoad = true;
			this.pageConfig = null;
			this.ywbh = '';
			this.ywxh = '';
			this.ywdy = null;
			this.modulesData = {};
			this.zjlbData = [];
			this.zjlbLoadStr = '';
			this.htwh = null;
			this.htyl = null;
			this.roleTypeData = {};
			this.confirmData = {};
			this.btnType = {
				type:'',
				str:'',
				path:'',
				param:''
			}
			this.qlDefaultData = {
				jd:{
					syq:{},
					dyq:{},
					yyq:{},
					xzq:{}
				},
				yd:{
					syq:{},
					dyq:{},
					yyq:{},
					xzq:{}
				}
			}
			if(this.$route.query.ywbh && this.$route.query.ywxh){
				this.isLoad = true;
				this.ywbh = this.$route.query.ywbh;
				this.ywxh = this.$route.query.ywxh;
				await this.getPageConfigFn(async()=>{
					await this.getYwdyFn(async ()=>{
						await this.queryhtpageFn(async()=>{
							await this.getZjlbFn(async()=>{
								await this.getRightHolderConfirmData(async ()=>{
									await this.getDetailDataFn();
									console.log('是否确认:',this.confirmData)
								})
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
				console.log(777,this.modulesData)
				this.qlDefaultData.jd.syq = this.modulesData.jd_ql.syq[0]?this.modulesData.jd_ql.syq[0]:{};
				this.qlDefaultData.jd.dyq = this.modulesData.jd_ql.dyq[0]?this.modulesData.jd_ql.dyq[0]:{};
				this.qlDefaultData.jd.yyq = this.modulesData.jd_ql.yyq[0]?this.modulesData.jd_ql.yyq[0]:{};
				this.qlDefaultData.jd.xzq = this.modulesData.jd_ql.xzq[0]?this.modulesData.jd_ql.xzq[0]:{};
				this.qlDefaultData.yd.syq = this.modulesData.yd_ql.syq[0]?this.modulesData.yd_ql.syq[0]:{};
				this.qlDefaultData.yd.dyq = this.modulesData.yd_ql.dyq[0]?this.modulesData.yd_ql.dyq[0]:{};
				this.qlDefaultData.yd.yyq = this.modulesData.yd_ql.yyq[0]?this.modulesData.yd_ql.yyq[0]:{};
				this.qlDefaultData.yd.xzq = this.modulesData.yd_ql.xzq[0]?this.modulesData.yd_ql.xzq[0]:{};
				this.qlDefaultData.jd.syq.cjjg = this.qlDefaultData.jd.syq.cjjg?this.qlDefaultData.jd.syq.cjjg:this.modulesData.hd.jd_cjjg;
				this.qlDefaultData.jd.syq.htsxrq = this.qlDefaultData.jd.syq.htsxrq?this.qlDefaultData.jd.syq.htsxrq:this.modulesData.hd.jd_htsxrq;
				this.qlDefaultData.jd.syq.qlqsrq = this.qlDefaultData.jd.syq.qlqsrq?this.qlDefaultData.jd.syq.qlqsrq:this.modulesData.yd_ql.syq[0].qlqsrq;
				this.qlDefaultData.jd.syq.qljsrq = this.qlDefaultData.jd.syq.qljsrq?this.qlDefaultData.jd.syq.qljsrq:this.modulesData.yd_ql.syq[0].qljsrq;
				
				//角色判断
				await this.roleType();
				await this.btnTypeFn();
				this.isLoad = false;
				await this.$loading.hide();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//角色判断 用于按钮显示 首活动
		async roleType(){
			if(this.modulesData.hd.cjrxh+'' == this.grInfo.grxh+''){
				this.roleTypeData.isCjr = '是';
			}
			//将登
			this.modulesData.jd_gr.forEach(val=>{
				if(this.grInfo.dwinfo){
					if(val.zjlb == this.grInfo.dwinfo.zjlb && val.zjhm == this.grInfo.dwinfo.zjhm){
						this.roleTypeData.isJd = '是';
						this.roleTypeData.roleJd = val.grlb;
					}
				}else{
					if(val.zjlb == this.grInfo.zjlb && val.zjhm == this.grInfo.zjhm){
						this.roleTypeData.isJd = '是';
						this.roleTypeData.roleJd = val.grlb;
					}
				}
				if(val.grlb=='抵押权人'){
					this.roleTypeData.hasDyqr = '是';
				}
			})
			//已登
			this.modulesData.yd_gr.forEach(val=>{
				if(this.grInfo.dwinfo){
					if(val.zjlb == this.grInfo.dwinfo.zjlb && val.zjhm == this.grInfo.dwinfo.zjhm){
						this.roleTypeData.isYd = '是';
						this.roleTypeData.roleYd = val.grlb;
					}
				}else{
					if(val.zjlb == this.grInfo.zjlb && val.zjhm == this.grInfo.zjhm){
						this.roleTypeData.isYd = '是';
						this.roleTypeData.roleYd = val.grlb;
					}
				}
			})
			//将登修改人
			if(this.modulesData.xgr&&this.modulesData.xgr.jd_xgr&&this.grInfo.grxh==this.modulesData.xgr.jd_xgr.grxh){
				this.roleTypeData.isJdXgr = '是';
			}
			//已登修改人
			if(this.modulesData.xgr&&this.modulesData.xgr.yd_xgr&&this.grInfo.grxh==this.modulesData.xgr.yd_xgr.grxh){
				this.roleTypeData.isYdXgr = '是';
			}
			console.log(this.roleTypeData)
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
				this.zjlbData = res.total;
				this.zjlbLoadStr = 'success';
				if(callback){callback()}
			}).catch(async err => {
				await this.$loading.hide();
			});
		},
		//预览合同
		async goContractFn(ht){
			await this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(window.baseConfig.baseUrl + ht.lj)});
		},
		//维护合同
		async goContractFn1(ht){
			await this.$bit.router.push(`${ht.lj}${(this.$bit.transformObjToUrl(this.modulesData.jd_ql.dyq)).replace('?','&')}`);
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback){
			await this.$api.getRightHolderConfirmData({ywbh:`${this.ywbh}`}).then(res=>{
				this.confirmData = res;
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//判断按钮
		async btnTypeFn(){
			let jdStr='';
			let jdQl='';
			if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1){
				jdStr='受让方';
				jdQl="jd_syq";
			}else if(this.ywdy.hddy.hdczqllb=='抵押权'){
				jdStr='抵押权人';
				jdQl="jd_dyq";
			}else if(this.ywdy.hddy.hdczqllb=='用益权'){
				jdStr='承租方';
				jdQl="jd_yyq";
			}else if(this.ywdy.hddy.hdczqllb=='限制权'){
				jdStr='限制方';
				jdQl="jd_xzq";
			}
			let ydStr='';
			let ydQl='';
			if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1){
				ydStr='出让方';
				ydQl="yd_syq";
			}else if(this.ywdy.hddy.hdczqllb=='抵押权'){
				ydStr='抵押人';
				ydQl="yd_dyq";
			}else if(this.ywdy.hddy.hdczqllb=='用益权'){
				ydStr='出租方';
				ydQl="yd_yyq";
			}else if(this.ywdy.hddy.hdczqllb=='限制权'){
				ydStr='被限制方';
				ydQl="yd_xzq";
			}
			
			if(+this.confirmData.yd_qlrsfty==1){
				//本人是否确认
				if(this.grInfo.dwinfo){
					this.confirmData.items.forEach(val=>{
						if(val.grqch==this.grInfo.dwinfo.dwqch&&val.zjhm==this.grInfo.dwinfo.zjhm){
							this.confirmData.brsfty = val.qlrsfty;
						}
					})
				}else{
					this.confirmData.items.forEach(val=>{
						if(val.grqch==this.grInfo.grqch&&val.zjhm==this.grInfo.zjhm){
							this.confirmData.brsfty = val.qlrsfty;
						}
					})
				}
				
				if(+this.confirmData.brsfty==0){
					//本人未确认
					//this.btnType.type = 'sure';
					this.btnType.type = 'share';
					this.btnType.str = '共有人2';
					this.btnType.path = '/detail';
					this.btnType.param = '';
				}else{
					//本人已确认
					this.btnType.type = 'share';
					this.btnType.str = '共有人1';
					this.btnType.path = '/detail';
					this.btnType.param = '';
				}
				
			}else if(+this.confirmData.yd_qlrsfty==0){
				//本人是否确认
				if(this.grInfo.dwinfo){
					this.confirmData.items.forEach(val=>{
						if(val.grqch==this.grInfo.dwinfo.dwqch&&val.zjhm==this.grInfo.dwinfo.zjhm){
							this.confirmData.brsfty = val.qlrsfty;
						}
					})
				}else{
					this.confirmData.items.forEach(val=>{
						if(val.grqch==this.grInfo.grqch&&val.zjhm==this.grInfo.zjhm){
							this.confirmData.brsfty = val.qlrsfty;
						}
					})
				}
				
				if(+this.confirmData.brsfty==0){
					//本人未确认
					this.btnType.type = 'sure';
				}else{
					//本人已确认
					this.btnType.type = 'share';
					this.btnType.str = '共有人3';
					this.btnType.path = '/detail';
					this.btnType.param = '';
				}
			}
			
			

			// if(this.modulesData.jd_gr.length==0){
			// 	this.btnType.type = 'share';
			// 	this.btnType.str = jdStr;
			// 	this.btnType.path = '/validatecode';
			// 	this.btnType.param = 'autofill='+jdQl;
			// }else if (this.modulesData.yd_gr.length==0){
			// 	this.btnType.type = 'share';
			// 	this.btnType.str = ydStr;
			// 	this.btnType.path = '/validatecode';
			// 	this.btnType.param = 'autofill='+ydQl;
			// }else if(this.ywdy.hddy.hdczqllb.indexOf('抵押权')!=-1&&this.roleTypeData.hasDyqr!='是'){
			// 	this.btnType.type = 'share';
			// 	this.btnType.str = '抵押权人';
			// 	this.btnType.path = '/validatecode';
			// 	this.btnType.param = 'autofill=jd_dyq';
			// }else{
			// 	if(this.roleTypeData.isCjr=='是'&&((this.ywdy.hddy.hdczqllb.indexOf('抵押权')!=-1&&this.roleTypeData.hasDyqr=='是')||this.ywdy.hddy.hdczqllb!='所有权抵押权')){
			// 		this.btnType.type = 'submit';
			// 	}
			// }
		},
		//同意
		async agreeFn(){
			console.log('调用签名');
			await this.$signature().then(async res=>{
				console.log('签名的数据:');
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
					await this.saveFn(async()=>{
						await this.$api.ywConfirm({ywbh:this.ywbh,sfty:true}).then(async res=>{
							await this.init();
						}).catch(async err=>{
							await this.$loading.hide();
						})
					})
				}).catch(async err=>{
					await this.$loading.hide();
				})
				
			})
			
		},
		//不同意
		async disagreeFn(){
			await this.$api.ywConfirm({ywbh:this.ywbh,yjnr:'不同意',sfty:-1}).then(async res=>{
				await this.init();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},

		
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			await this.$loading.show();
			if (this.$refs.form.validate()) {
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				await this.$api.saveData(this.modulesData).then(async res=>{
					console.log(888,this.modulesData,res)
					if(callback){
						callback();
					}else{
						await this.$loading.hide();
						await this.$confirm('保存成功',[{text:'知道了'}])
					}
				}).catch(async err=>{
					await this.$loading.hide();
				})
			}else{
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
			console.log(this.modulesData)
		},
		//分享二维码
		async shareFn(str,path,param) {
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
					share: encodeURIComponent(`bitscan${path}?ywbh=${this.ywbh}&ywxh=${this.ywxh}&${param}`),
					shareType: sessionId
				});
			})
		},
		//提交审核
		async submitFn(){
			await this.saveFn(async ()=>{
				//验证数据
				let canSave1 = false;
				let canSave2 = false;
				this.modulesData.jd_gr.forEach(val=>{
					if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='抵押权人'){
						canSave2 = true;
					}else if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='受让方'){
						canSave1 = true;
					}else if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='受让方'){
						canSave1 = true;
					}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押权人'){
						canSave1 = true;
					}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='承租方'){
						canSave1 = true;
					}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.grlb=='限制方'){
						canSave1 = true;
					}
				});
				let canSave3 = false;
				this.modulesData.yd_gr.forEach(val=>{
					if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='出让方'){
						canSave3 = true;
					}else if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='出让方'){
						canSave3 = true;
					}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押人'){
						canSave3 = true;
					}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='出租方'){
						canSave3 = true;
					}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.grlb=='被限制方'){
						canSave3 = true;
					}
				});
				//保存数据
				if((this.ywdy.hddy.hdczqllb=='所有权抵押权'&&canSave1&&canSave2&&canSave3)||(this.ywdy.hddy.hdczqllb!='所有权抵押权'&&canSave1&&canSave3)){
					await this.$api.saveData(this.modulesData).then(async res=>{
						await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
							await this.$loading.hide();
							await this.$confirm('提交成功!',[{text:'知道了',onPress:async ()=>{
								await this.$bit.router.back();
							}}])
						}).catch(async err=>{
							await this.$loading.hide();
						});
					}).catch(async err=>{
						await this.$loading.hide();
					})
				}else{
					await this.$loading.hide();
					await this.$confirm(`缺少角色!`,[{text:'知道了'}]);
				}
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

