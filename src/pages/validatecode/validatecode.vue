<template>
	<div class="page-validatecode pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation>
			<!-- 模块-->
			<template v-if="pageConfig &&pageConfig.sort.length>0">
				<div v-for="(sort,index) in pageConfig.sort" :key="'index_sort'+index">
						<!-- 活动 -->
						<template v-if="sort.module=='hd'">
							<hd :title="sort.showName" :data="modulesData.hd" ></hd>
						</template >
						
						<!-- 将登人 -->
						<template v-if="sort.module=='jd_gr'&&autofill=='jd_syq'&&sort.qllb!='抵押权'">
							<jd-gr :title="sort.showName" :data="modulesData.jd_gr" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr,llywmc:ywdy.hddy.llywmc}"></jd-gr>
						</template>
						<template v-if="sort.module=='jd_gr'&&autofill=='jd_dyq'">
							<jd-gr :title="sort.showName" :data="modulesData.jd_gr" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr,llywmc:ywdy.hddy.llywmc}"></jd-gr>
						</template>
						
						<!-- 已登人 -->
						<template v-if="sort.module=='yd_gr'">
							<yd-gr :title="sort.showName" :data="modulesData.yd_gr" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr,llywmc:ywdy.hddy.llywmc}" :jtinfo="jtinfo"></yd-gr>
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
							<yd-ql  :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{qllb:sort.qllb,hdbgdnr:ywdy.hddy.hdbgdnr}"></yd-ql>
						</template>
						
				</div>
			</template>
			<!-- 付款信息 -->
			<template>
				<jdht :title="jdht" :item="modulesData.jd_gr" v-if="modulesData.jd_gr.length>0" :data="modulesData.businessinfo"></jdht>
			</template>
			<!-- 收件信息 -->
			<!-- <template>
				<express :title="express" v-if="modulesData.jd_gr.length>0" :item="modulesData.jd_gr"></express>
			</template> -->
			<!-- 收款信息 -->
			<template>
				<ydht :title="ydht" :item="modulesData.yd_gr" v-if="modulesData.yd_gr.length>0" :data="modulesData.businessinfo"></ydht>
			</template>
			<!-- 水电气有线电视过户 -->
			<template>
				<ghm :title="ghinfo" v-if="modulesData.yd_gr.length>0&&ywdy.hddy.llywmc.indexOf('存量房转移')!==-1" :data="modulesData.ldgh"></ghm>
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
			
			<!-- 上传资料 -->
			<template v-if="zjlbData.length>0">
				<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
			</template>
			
			<!-- 按钮 -->
			<template>
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="5" lg="3">
								<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="saveFn">已确认,保存</v-btn>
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
import ydGr from '@/components/modules/yd-gr.vue';
import jdGr from '@/components/modules/jd-gr.vue';
import ydF from '@/components/modules/yd-f.vue';
import jdF from '@/components/modules/jd-f.vue';
import ydQl from '@/components/modules/yd-ql.vue';
import jdQl from '@/components/modules/jd-ql.vue';
import ghm from "@/components/modules/ghm.vue";
import ydht from "@/components/modules/ydht.vue";
import jdht from "@/components/modules/jdht.vue";
// import express from "@/components/modules/express.vue";
export default {
	components: { hd,ydGr,ydF,ydQl,jdGr,jdF,jdQl,upLoad ,ghm, ydht, jdht},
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
			autofill:null,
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
			//不显示家庭信息
			jtinfo:0
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let validatecode = await this.$bit.session.getItem('validatecode');
		if ((validatecode != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.ywbh + '' != this.$route.query.ywbh + '') || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.grInfo = grInfo;
			await this.init();
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('validatecode','NoRefresh');
		}else{
			await this.$bit.session.removeItem('validatecode');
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
			this.pageConfig = null;
			this.ywbh = '';
			this.ywxh = '';
			this.ywdy = null;
			this.modulesData = {};
			this.zjlbData = [];
			this.zjlbLoadSt = '';
			this.htwh = null;
			this.htyl = null;
			this.autofill = null;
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
			if(this.$route.query.ywbh && this.$route.query.ywxh && this.$route.query.autofill){
				this.isLoad = true;
				this.ywbh = this.$route.query.ywbh;
				this.ywxh = this.$route.query.ywxh;
				this.autofill = this.$route.query.autofill;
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
				await this.$confirm('二维码已失效!',[{text:'知道了',onPress:()=>{
					this.$bit.router.back();
				}}])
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
					await this.$confirm('未获取到页面配置信息',[{text:'知道了',onPress:()=>{
						this.$bit.router.back();
					}}])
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
				if(this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&this.ywdy.hddy.hdwzh=='首活动'){
					console.log('当前业务:转移扫码')
					if(callback){callback()}
				}else{
					await this.$loading.hide();
					await this.$confirm('二维码已失效!',[{text:'知道了',onPress:()=>{
						this.$bit.router.back();
					}}])
				}
				
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据ywbh获取详情
		async getDetailDataFn() {
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.modulesData = await this.$bit.modulesData(res);
				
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
				
				//自动添加当前人
				await this.autoFillFn(()=>{
					console.log(4444,this.modulesData)
					this.getRightHolderConfirmData();
					this.isLoad = false;
				});
				await this.$loading.hide();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		
		//自动添加当前人
		async autoFillFn(callback){
			let autofill = this.$route.query.autofill?this.$route.query.autofill:'';
			if(autofill&&autofill.indexOf('_')!=-1){
				let fillGR = autofill.split('_')[0];
				let fillQL = autofill.split('_')[1];
				let isExist = false;
				if(!isExist){
					//代表单位
					if(this.grInfo.dwinfo){
						if(fillGR=='jd'){
							this.modulesData.jd_gr.forEach(val=>{
								if((val.zjhm == this.grInfo.dwinfo.zjhm &&val.zjlb == this.grInfo.dwinfo.zjlb)){
									isExist = true;
								}
							});
						}else if(fillGR=='yd'){
							this.modulesData.yd_gr.forEach(val=>{
								if((val.zjhm == this.grInfo.dwinfo.zjhm &&val.zjlb == this.grInfo.dwinfo.zjlb)){
									isExist = true;
								}
							});
						}	
					}else{
						//代表个人
						if(fillGR=='jd'){
							this.modulesData.jd_gr.forEach(val=>{
								if((val.zjhm == this.grInfo.zjhm &&val.zjlb == this.grInfo.zjlb)){
									isExist = true;
								}
							});
						}else if(fillGR=='yd'){
							this.modulesData.yd_gr.forEach(val=>{
								if((val.zjhm == this.grInfo.zjhm &&val.zjlb == this.grInfo.zjlb)){
									isExist = true;
								}
							});
						}
					}
				}
				if(!isExist){
					let grObj_grlb;
					let grObj_qllb;
					if(fillGR=='jd'){
						if(fillQL=='syq'&&this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1){
							grObj_grlb = '受让方';
							grObj_qllb = '所有权';
						}else if(fillQL=='dyq'&&this.ywdy.hddy.hdczqllb.indexOf('抵押权')!=-1){
							grObj_grlb = '抵押权人'
							grObj_qllb = '抵押权';
						}if(fillQL=='yyq'&&this.ywdy.hddy.hdczqllb.indexOf('用益权')!=-1){
							grObj_grlb = '承租方'
							grObj_qllb = '用益权';
						}if(fillQL=='xzq'&&this.ywdy.hddy.hdczqllb.indexOf('限制权')!=-1){
							grObj_grlb = '限制方'
							grObj_qllb = '限制权';
						}
					}else if(fillGR=='yd'){
						if(fillQL=='syq'&&this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1){
							grObj_grlb = '出让方委托代理';
							grObj_qllb = '所有权';
						}else if(fillQL=='dyq'&&this.ywdy.hddy.hdczqllb.indexOf('抵押权')!=-1){
							grObj_grlb = '抵押人委托代理'
							grObj_qllb = '抵押权';
						}if(fillQL=='yyq'&&this.ywdy.hddy.hdczqllb.indexOf('用益权')!=-1){
							grObj_grlb = '出租方委托代理'
							grObj_qllb = '用益权';
						}if(fillQL=='xzq'&&this.ywdy.hddy.hdczqllb.indexOf('限制')!=-1){
							grObj_grlb = '被限制方委托代理'
							grObj_qllb = '限制权';
						}
					}
					if(!grObj_grlb||!grObj_qllb){
						await this.$loading.hide();
						await this.$confirm('二维码错误!',[{text:'知道了',onPress:()=>{
							this.$bit.router.back();
						}}])
						return false;
					}
					let grObj;
					 if(this.grInfo.dwinfo){
						 grObj = {
							grlb:grObj_grlb,
							qllb:grObj_qllb,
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
							fzjg:this.grInfo.dwinfo?this.grInfo.dwinfo.fzjg:this.grInfo.fzjg
						 }
					 }else{
						grObj = {
							grlb:grObj_grlb,
							qllb:grObj_qllb,
							grqch:this.grInfo.grqch,
							zjlb:this.grInfo.zjlb,
							zjhm:this.grInfo.zjhm,
							lxdh:this.grInfo.lxdh,
							hj:this.grInfo.hj,
							wxno:this.grInfo.wxno,
							dz:this.grInfo.dz,
							mz:this.grInfo.mz,
							gj:this.grInfo.gj,
							sshy:this.grInfo.sshy,
							fzjg:this.grInfo.fzjg
						} 
					 }
					if(fillGR=='jd'){
						console.log('自动添加jd',grObj_grlb,grObj_qllb);
						this.modulesData.jd_gr.unshift(grObj);
						if(grObj_qllb=='抵押权'&&this.grInfo.dwinfo){
							this.modulesData.jd_gr.unshift({
								grlb:'抵押权人受托代理',
								qllb:grObj_qllb,
								grqch:this.grInfo.grqch,
								zjlb:this.grInfo.zjlb,
								zjhm:this.grInfo.zjhm,
								lxdh:this.grInfo.lxdh,
								hj:this.grInfo.hj,
								wxno:this.grInfo.wxno,
								dz:this.grInfo.dz,
								mz:this.grInfo.mz,
								gj:this.grInfo.gj,
								sshy:this.grInfo.sshy,
								fzjg:this.grInfo.fzjg
							});
						}
					}else if(fillGR=='yd'){
						console.log('自动添加yd',grObj_grlb,grObj_qllb);
						this.modulesData.yd_gr.unshift(grObj);
					}
				}
				if(callback){callback()}
			}
		},
		
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback){
			await this.$api.getRightHolderConfirmData({ywbh:`${this.ywbh}`}).then(async res=>{
				console.log(8855588,res)
			})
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
			await this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(window.baseConfig.baseUrl + ht.lj)});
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
		async saveFn() {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				//验证数据
				let canSave = true;
				//保存数据
				if(canSave){
					//电子签名
					await this.$signature().then(async res1=>{
						await this.$http.post("/file/upload", {
							zjxh: 15,
							ywbh: this.ywbh,
							zjmc: '电子签名',
							ywmcxh:-1,
							czzt:this.grInfo.grqch,
							czztdm:this.grInfo.zjhm,
							imgdata: res1.split(',')[1],
							suffix:'png'
						}).then(async res2=>{
							await this.$loading.show();	
							await this.$api.saveData(this.modulesData).then(async res=>{
								this.ywbh = res;
								await this.$loading.hide();
								this.$confirm('保存成功!',[{text:'知道了',onPress:async ()=>{
									await this.$bit.router.replace('/list');
								}}]);
								
							}).catch(async err=>{
								await this.$loading.hide();
							})
						}).catch(async err=>{
							await this.$loading.hide();
						})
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
		}
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
}
</style>
