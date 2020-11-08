<template>
    <div class="page-detail pa-4" v-if="!isLoad">
		<template v-if="roleTypeData.btyData">
			<div  style="display: flex;justify-content: center;align-items: center; width: 100%;color: #ff5252;">
				<span>{{roleTypeData.btyData.grqch}},不同意!原因：{{ roleTypeData.btyData.yjnr}}</span>
			</div>
		</template>
		<v-form ref="form" lazy-validation>
			<!-- 模块-->
			<template v-if="pageConfig &&pageConfig.sort.length>0">
				<div v-for="(sort,index) in pageConfig.sort" :key="'index_sort'+index">
						<!-- 活动 -->
						<!-- <template v-if="sort.module=='hd'&&modulesData.jd_gr.length>0">
							<hd :title="sort.showName" :data="modulesData.hd" ></hd>
						</template > -->
						<template v-if="sort.module=='hd'">
							<div class="modules-div">
								<div class="bit-title"><bit-title :title="sort.showName"></bit-title></div>
								<div class="modules-content">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="业务编号" v-model="modulesData.hd.ywbh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="业务名称" v-model="modulesData.hd.sjywmc"></bit-input>
												</v-col>
												<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('所有权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-date :disabled="ywdy.hddy.hdwzh!='首活动'||roleTypeData.isYdXgr!='是'||+roleTypeData.ydxgr_sfty==1" required auto-grow date label="合同生效日期" v-model="modulesData.yd_ql.syq[0].htsxrq" :rules="formRules.NOEmpty"></bit-date>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="ywdy.hddy.hdwzh!='首活动'||roleTypeData.isYdXgr!='是'||+roleTypeData.ydxgr_sfty==1" required uppercase auto-grow label="成交价格" v-model="modulesData.yd_ql.syq[0].cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
													</v-col>
													<template>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<template v-if="ywdy.hddy.hdwzh!='首活动'||roleTypeData.isYdXgr!='是'||+roleTypeData.ydxgr_sfty==1">
																<bit-input disabled auto-grow :label="ydStr+'开户名称'" v-model="skfData.grqch"></bit-input>
															</template>
															<template v-else>
																<bit-select auto-grow :label="ydStr+'开户名称'" v-model="skfData.zjhm" @change="skfChangeFn" :items="skfOpts" itemValue="zjhm" itemText="grqch"></bit-select>
															</template>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="ywdy.hddy.hdwzh!='首活动'||roleTypeData.isYdXgr!='是'||+roleTypeData.ydxgr_sfty==1" auto-grow :label="ydStr+'开户行'" v-model="skfData.khyh"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="ywdy.hddy.hdwzh!='首活动'||roleTypeData.isYdXgr!='是'||+roleTypeData.ydxgr_sfty==1" auto-grow :label="ydStr+'银行账号'" v-model="skfData.yhzh"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<template v-if="ywdy.hddy.hdwzh!='首活动'||roleTypeData.isYdXgr!='是'||+roleTypeData.ydxgr_sfty==1">
																<bit-input disabled auto-grow label="保证企业全称" v-model="bzjgData.qc"></bit-input>
															</template>
															<template v-else>
																<bit-input auto-grow label="保证企业全称" v-model="bzjgData.qc"></bit-input>
																<!-- <bit-autocomplete auto-grow label="保证企业全称" v-model="bzjgData.qc" @change="bzjgChangeFn" :items="bzjgList" itemValue="dwqch" itemText="dwqch" :rules="formRules.NOEmpty"></bit-autocomplete> -->
																<!-- <bit-select auto-grow label="保证企业全称" v-model="bzjgData.qc" :items="bzjgList" itemValue="dwqch" itemText="dwqch"></bit-select> -->
															</template>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<template v-if="ywdy.hddy.hdwzh!='首活动'||roleTypeData.isYdXgr!='是'||+roleTypeData.ydxgr_sfty==1">
																<bit-input disabled auto-grow label="保证企业开户行" v-model="bzjgData.khyh"></bit-input>
															</template>
															<template v-else>
																<bit-input auto-grow label="保证企业开户行" v-model="bzjgData.khyh"></bit-input>
																<!-- <bit-autocomplete auto-grow label="保证企业开户行" v-model="bzjgData.khyh" @change="bzjgListChangeFn" :items="bzjgListChild" itemValue="khyh" itemText="khyh" :rules="formRules.NOEmpty"></bit-autocomplete> -->
																<!-- <bit-select auto-grow label="保证企业开户行" v-model="bzjgData.khyh" :items="bzjgListChild" itemValue="khyh" itemText="khyh"></bit-select> -->
															</template>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="ywdy.hddy.hdwzh!='首活动'||roleTypeData.isYdXgr!='是'||+roleTypeData.ydxgr_sfty==1" auto-grow label="保证企业银行账号" v-model="bzjgData.yhzh"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="ywdy.hddy.hdwzh!='首活动'||roleTypeData.isYdXgr!='是'||+roleTypeData.ydxgr_sfty==1" uppercase auto-grow label="托管金额" v-model="bzjgData.cjjg" suffix="元"></bit-input>
														</v-col>
													</template>
													
												</template>
												<!-- <template v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('用益权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="ywdy.hddy.hdwzh!='首活动'||roleTypeData.isYdXgr!='是'||+roleTypeData.ydxgr_sfty==1" required uppercase auto-grow label="出租价格" v-model="modulesData.yd_ql.yyq[0].cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-date :disabled="ywdy.hddy.hdwzh!='首活动'||roleTypeData.isYdXgr!='是'||+roleTypeData.ydxgr_sfty==1" required auto-grow date label="合同生效日期" v-model="modulesData.yd_ql.yyq[0].htsxrq" :rules="formRules.NOEmpty"></bit-date>
													</v-col>
												</template> -->
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</template >
						
						<!-- 将登人 -->
						<template v-if="ywdy.hddy.hdczqllb=='所有权抵押权'">
							<template v-if="sort.module=='jd_gr'&&roleTypeData.hasDyqr=='是'">
								<jd-gr :title="sort.showName" :editAble="false" :canAddQlr="false" :canDelQlr="false" :data="modulesData.jd_gr"  :config="{qllb:sort.qllb,...ywdy.hddy}" :jtinfo="grInfo.dqdwlb==='资规局'||grInfo.dqdwlb==='住建房管'?1:roleTypeData.isJd==='是'?1:jtinfo"></jd-gr>
							</template>
							<template v-if="sort.module=='jd_gr'&&roleTypeData.hasDyqr!='是'&&sort.qllb!='抵押权'&&modulesData.jd_gr.length>0">
								<jd-gr :title="sort.showName" :editAble="false" :canAddQlr="false" :canDelQlr="false" :data="modulesData.jd_gr"  :config="{qllb:sort.qllb,...ywdy.hddy}" :jtinfo="grInfo.dqdwlb==='资规局'||grInfo.dqdwlb==='住建房管'?1:roleTypeData.isJd==='是'?1:jtinfo"></jd-gr>
							</template>
						</template>
						<template v-if="ywdy.hddy.hdczqllb!='所有权抵押权'">
							<template v-if="sort.module=='jd_gr'&&modulesData.jd_gr.length>0">
								<jd-gr :title="sort.showName" :editAble="false" :canAddQlr="false" :canDelQlr="false" :data="modulesData.jd_gr"  :config="{qllb:sort.qllb,...ywdy.hddy}" :jtinfo="grInfo.dqdwlb==='资规局'||grInfo.dqdwlb==='住建房管'?1:roleTypeData.isJd==='是'?1:jtinfo"></jd-gr>
							</template>
						</template>
						
						
						<!-- 已登人 -->
						<template v-if="sort.module=='yd_gr'">
							<yd-gr :title="sort.showName" :editAble="roleTypeData.isYdXgr=='是'&&+roleTypeData.yd_brsfty!=1" :data="modulesData.yd_gr" :canAddQlr="false" :canDelQlr="false" :config="{qllb:sort.qllb,...ywdy.hddy}" :jtinfo="grInfo.dqdwlb==='资规局'||grInfo.dqdwlb==='住建房管'?1:roleTypeData.isJd==='是'?jtinfo:1"></yd-gr>
						</template>
						
						<!-- 将登房 -->
						<template v-if="sort.module=='jd_f'">
							<jd-f :title="sort.showName" :data="modulesData.jd_f" :config="{qllb:sort.qllb,...ywdy.hddy}"></jd-f>
						</template>
						
						<!-- 已登房 -->
						<template v-if="sort.module=='yd_f'">
							<yd-f :title="sort.showName" :data="modulesData.yd_f" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-f>
						</template>
						
						<!-- 将登权 -->
						<template v-if="sort.module=='jd_ql'&&sort.qllb=='所有权'">
							<jd-ql :title="sort.showName" :editAble="roleTypeData.roleJd!='抵押权人'&&roleTypeData.isJdXgr=='是'&&+roleTypeData.jd_brsfty!=1" :data="modulesData.jd_ql" :grData="modulesData.jd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}" :qlDefaultData="qlDefaultData.jd"></jd-ql>
						</template>
						<template v-if="sort.module=='jd_ql'&&sort.qllb=='抵押权'">
							<jd-ql :title="sort.showName" :editAble="roleTypeData.roleJd=='抵押权人'&&+roleTypeData.jd_brsfty!=1" :data="modulesData.jd_ql" :grData="modulesData.jd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}" :qlDefaultData="qlDefaultData.jd"></jd-ql>
						</template>
						
						<!-- 已登权 -->
						<template v-if="sort.module=='yd_ql'">
							<yd-ql :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-ql>
						</template>
			
				</div>
			</template>
			
			<!-- 合同维护 -->
			<template v-if="htwh && htwh.length>0 && ywdy.hddy.hdwzh=='首活动' && ywdy.hddy.xtmc=='一体化'&&((roleTypeData.isYdXgr=='是'&&+roleTypeData.yd_brsfty!=1)||(roleTypeData.roleJd=='抵押权人'&&+confirmData.jd_qlrsfty==-1))">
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
				<ghd :title="ghinfo" v-if="ywdy.hddy.llywmc.indexOf('存量房转移') !== -1" :ldgh="modulesData.ldgh"></ghd>
			</template>
			<!-- 缴费项目名称 -->
			<template v-if="ywbh&&fyData.length>0">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="缴费项目名称"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-for="(fy,index) in fyData" :key="index">
										<bit-input :disabled="!ignoreLb.includes(grInfo.dqdwlb)||ywdy.hddy.hdwzh!='首活动'" required uppercase auto-grow :label="fy.sfzjlb" v-model="fy.xzhbqfs" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<!-- 上传资料 -->
			<template v-if="zjlbData && zjlbData.length>0">
				<up-load :uploadAble="ywdy.hddy.hdwzh=='首活动'" :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
			</template>
			
			<!-- 按钮 -->
			<template v-if="ywdy.hddy.xtmc=='一体化' && ywdy.hddy.hdwzh=='首活动'&&modulesData.hd.hdwzh=='首活动'">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col class="px-0" cols="10" sm="7" md="6" lg="4">	
								<bit-tip :tip="btnType.tip" center nowrap></bit-tip>
								<div class="mt-2" style="display: flex;justify-content: center;align-items: center; width: 100%;">
									<v-btn v-for="(btn,index) in btnType.btns" :key="index" class="px-5 mx-2" x-large min-width="100" :color="btn.color?btn.color:'primary'" @click="btn.fn">{{btn.str}}</v-btn>
								</div>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>
			<!-- 意见内容 -->
			<template>
				<v-dialog v-model="yjData.show">
					<v-card outlined>
						<v-card-text class="pa-2">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2 pt-2" cols="12" sm="12" md="12" lg="12">
									<v-textarea  class="mb-1" auto-grow  hide-details outlined  rows="5" placeholder="请输入不同意的原因!" v-model="yjData.yjnr"></v-textarea>
								</v-col>
								<v-col class="pa-0 px-0 pt-3" cols="12" sm="12" md="12" lg="12" style="display: flex;justify-content: center;align-items: center;">
									<v-btn class="px-5 mx-2" large min-width="100" color="error" @click="yjData.show = false">取消</v-btn>
									<v-btn v-if="roleTypeData.hasDyqr=='是'&&ywdy.hddy.hdczqllb=='所有权抵押权'" class="px-5 mx-2 notall" large min-width="100" color="primary" @click="ywDisagree1">提交意见</v-btn>
									<v-btn v-else class="px-5 mx-2" large min-width="100" color="primary" @click="ywDisagree">提交意见</v-btn>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</v-dialog>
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
import ghd from "@/components/modules/ghd.vue";
export default {
  components:{upLoad,ydGr,jdGr,ydF,jdF,ydQl,jdQl,ghd},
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
					btns:[],
					tip:''
				},
				btnType1:{
					btns:[],
					tip:''
				},
				btnType2:{
					btns:[],
					tip:''
				},
				btnType3:{
					btns:[],
					tip:''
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
				fyData:[],
				ghinfo: "水、电、气、有线电视联动过户",
				ydht: "收款信息",
				jdht: "付款信息",
				express: "EMS快递",
				jtinfo:0,
				ignoreLb:['经纪企业','住建/房管','资规局','法院'],
				yjData:{
					show:false,
					yjnr:''
				},
				jdStr:'',
				ydStr:'',
				bzjgList:[],
				bzjgListChild:[],
				bzjgData:{},
				skfOpts:[],
				skfData:{}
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
				btns:[],
				tip:''
			};
			this.btnType1 = {
				btns:[],
				tip:''
			};
			this.btnType2 = {
				btns:[],
				tip:''
			};
			this.btnType3 = {
				btns:[],
				tip:''
			};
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
			};
			this.fyData = [];
			this.yjData = {
				show:false,
				yjnr:''
			};
			this.jdStr = '';
			this.ydStr = '';
			this.bzjgList = [];
			this.bzjgListChild = [];
			this.bzjgData = {};
			this.skfOpts = [];
			this.skfData = {};
			if(this.$route.query.ywbh && this.$route.query.ywxh){
				this.isLoad = true;
				this.ywbh = this.$route.query.ywbh;
				this.ywxh = this.$route.query.ywxh;
				await this.getBzjgList(async ()=>{
					await this.getYwdyFn(async ()=>{
						await this.getPageConfigFn(async()=>{
							await this.getZjlbFn(async()=>{
								await this.getDetailDataFn(async ()=>{
									await this.getBdcFeiYongFn(async ()=>{
										await this.getRightHolderConfirmData(async ()=>{
											await this.roleType(async ()=>{
												await this.btnTypeFn(async ()=>{
													await this.queryhtpageFn();
												});
											});	
										});
									});
								});
							});
						});
					});	
				});
			}else{
				await this.$loading.hide();
				await this.$confirm('参数错误,缺少ywbh或ywxh!',[{text:'知道了'}])
			}
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback){
			await this.$bit.returnModulesConfigFn(this.ywdy,this.ywxh).then(async res=>{
				if(res.sort.length>0){
					this.pageConfig = res;
					this.pageConfig.sort.forEach(val=>{
						if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&val.qllb=='所有权'&&val.module=='jd_gr'){
							this.jdStr=val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.qllb=='抵押权'&&val.module=='jd_gr'){
							this.jdStr=val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.qllb=='用益权'&&val.module=='jd_gr'){
							this.jdStr=val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.qllb=='限制权'&&val.module=='jd_gr'){
							this.jdStr=val.showName;
						}
						if(this.jdStr==''){this.jdStr='将登'}
						
						if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&val.qllb=='所有权'&&val.module=='yd_gr'){
							this.ydStr = val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.qllb=='抵押权'&&val.module=='yd_gr'){
							this.ydStr=val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.qllb=='用益权'&&val.module=='yd_gr'){
							this.ydStr=val.showName;
						}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.qllb=='限制权'&&val.module=='yd_gr'){
							this.ydStr=val.showName;
						}
						if(this.jdStr==''){this.jdStr='已登'}
					})
					if(callback){callback()}
				}else{
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息',[{text:'知道了'}])
				}
			})
		},
		//获取保证企业
		async getBzjgList(callback){
			await this.$api.getZjjgjgList().then(async res=>{
				this.bzjgList = res;
				if(callback){callback()}
			})
		},
		//保证企业change
		async bzjgChangeFn(e){
			this.bzjgList.forEach(val=>{
				if(val.dwqch==e){
					this.bzjgListChild = val.list
				}
			})
			this.bzjgListChangeFn(this.bzjgData.khyh);
		},
		//保证企业listchange
		async bzjgListChangeFn(e){
			this.bzjgListChild.forEach(val=>{
				if(val.khyh==e){
					this.bzjgData.xh = val.dwxh;
					this.bzjgData.qc = val.dwqch;
					this.bzjgData.zjlb = val.zjlb;
					this.bzjgData.zjhm = val.zjhm;
					this.bzjgData.khyh = val.khyh;
					this.bzjgData.yhzh = val.yhzh;
					this.bzjgData.zjrlb = val.zhlb;
				}
			})
			this.$forceUpdate();
		},
		//skf change
		async skfChangeFn(e){
			this.skfOpts.forEach(val=>{
				if(val.zjhm==e){
					this.skfData.grqch = val.grqch;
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
				if(callback){callback()}	
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据ywbh获取详情
		async getDetailDataFn(callback) {
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.modulesData = await this.$bit.modulesData(res);
				//初始赋值
				
				this.qlDefaultData.jd.syq = this.modulesData.jd_ql.syq[0]?this.modulesData.jd_ql.syq[0]:{};
				this.qlDefaultData.jd.dyq = this.modulesData.jd_ql.dyq[0]?this.modulesData.jd_ql.dyq[0]:{};
				this.qlDefaultData.jd.yyq = this.modulesData.jd_ql.yyq[0]?this.modulesData.jd_ql.yyq[0]:{};
				this.qlDefaultData.jd.xzq = this.modulesData.jd_ql.xzq[0]?this.modulesData.jd_ql.xzq[0]:{};
				this.qlDefaultData.yd.syq = this.modulesData.yd_ql.syq[0]?this.modulesData.yd_ql.syq[0]:{};
				this.qlDefaultData.yd.dyq = this.modulesData.yd_ql.dyq[0]?this.modulesData.yd_ql.dyq[0]:{};
				this.qlDefaultData.yd.yyq = this.modulesData.yd_ql.yyq[0]?this.modulesData.yd_ql.yyq[0]:{};
				this.qlDefaultData.yd.xzq = this.modulesData.yd_ql.xzq[0]?this.modulesData.yd_ql.xzq[0]:{};
				
				this.qlDefaultData.jd.syq.qlqsrq = this.modulesData.yd_ql.syq[0]?this.modulesData.yd_ql.syq[0].qlqsrq:'';
				this.qlDefaultData.jd.syq.qljsrq = this.modulesData.yd_ql.syq[0]?this.modulesData.yd_ql.syq[0].qljsrq:'';
				this.qlDefaultData.jd.syq.qllx = this.modulesData.yd_ql.syq[0]?this.modulesData.yd_ql.syq[0].qllx:'';
				this.qlDefaultData.jd.syq.qlxz = this.modulesData.yd_ql.syq[0]?this.modulesData.yd_ql.syq[0].qlxz:'';
				//所有权
				if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1){
					
					if(!this.modulesData.yd_ql.syq[0].cjjg){
						if(this.modulesData.jd_ql.syq&&this.modulesData.jd_ql.syq[0]){
							this.modulesData.yd_ql.syq[0].cjjg = this.modulesData.jd_ql.syq[0].cjjg;
						}
					}
					if(!this.modulesData.yd_ql.syq[0].htsxrq){
						if(this.modulesData.jd_ql.syq&&this.modulesData.jd_ql.syq[0]){
							this.modulesData.yd_ql.syq[0].htsxrq = this.modulesData.jd_ql.syq[0].htsxrq;
						}
					}
					if(this.modulesData.jd_gr.length==0){
						this.qlDefaultData.jd.syq.cjjg = this.modulesData.yd_ql.syq?this.modulesData.yd_ql.syq[0].cjjg:'';
						this.qlDefaultData.jd.syq.htsxrq = this.modulesData.yd_ql.syq?this.modulesData.yd_ql.syq[0].htsxrq:'';
					}else{
						this.qlDefaultData.jd.syq.cjjg = this.modulesData.jd_ql.syq?this.modulesData.jd_ql.syq[0].cjjg:'';
						this.qlDefaultData.jd.syq.htsxrq = this.modulesData.jd_ql.syq?this.modulesData.jd_ql.syq[0].htsxrq:'';
						this.qlDefaultData.jd.syq.djywzmzsh = this.modulesData.jd_ql.syq[0].djywzmzsh;
					}
					
				}else{
					this.qlDefaultData.jd.syq.djywzmzsh = this.modulesData.yd_ql.syq[0]?this.modulesData.yd_ql.syq[0].djywzmzsh:'';
				}
				
				//用益权
				if(this.ywdy.hddy.hdczqllb.indexOf('用益权')!=-1&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1){
					if(this.modulesData.jd_gr.length==0){
						this.qlDefaultData.jd.yyq.cjjg = this.modulesData.yd_ql.yyq?this.modulesData.yd_ql.yyq[0].cjjg:'';
						this.qlDefaultData.jd.yyq.htsxrq = this.modulesData.yd_ql.yyq?this.modulesData.yd_ql.yyq[0].htsxrq:'';
					}else{
						this.qlDefaultData.jd.yyq.cjjg = this.modulesData.jd_ql.yyq?this.modulesData.jd_ql.yyq[0].cjjg:'';
						this.qlDefaultData.jd.yyq.htsxrq = this.modulesData.jd_ql.yyq?this.modulesData.jd_ql.yyq[0].htsxrq:'';
					}
				}
				//付款方选项
				this.modulesData.yd_gr.forEach(val=>{
					if(val.grlb=='出让方'||val.grlb=='抵押人'||val.grlb=='承租方'||val.grlb=='被限制方'){
						this.skfOpts.push(val);
					}
					if((val.grlb=='出让方'||val.grlb=='抵押人'||val.grlb=='承租方'||val.grlb=='被限制方')&&val.khyh&&val.yhzh){
						this.skfData = {
							grqch:val.grqch,
							zjhm:val.zjhm,
							khyh:val.khyh,
							yhzh:val.yhzh
						}
					}
				})
				//zjr
				this.modulesData.zjr.forEach(val=>{
					if(val.zjrlb=='资金托管'){
						this.bzjgData = val;
					}
				})
				this.bzjgChangeFn(this.bzjgData.qc)
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback){
			await this.$api.getRightHolderConfirmData({ywbh:`${this.ywbh}`}).then(async res=>{
				this.confirmData = res;
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//角色判断
		async roleType(callback){
			if(this.modulesData.hd.cjrxh+'' == this.grInfo.grxh+''){
				this.roleTypeData.isCjr = '是';
			}
			//将登
			let jd_gr_arr = [];
			this.modulesData.jd_gr.forEach(val=>{
				if(this.grInfo.dwinfo){
					if(val.grqch == this.grInfo.dwinfo.dwqch && val.zjhm == this.grInfo.dwinfo.zjhm){
						this.roleTypeData.isJd = '是';
						if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
							if(val.qllb=='所有权'){
								this.roleTypeData.roleJd = this.roleTypeData.roleJd=='抵押权人'?'抵押权人':val.grlb;
							}
							if(val.qllb=='抵押权'){
								this.roleTypeData.roleJd = val.grlb;
							}
						}else{
							if(val.qllb==this.ywdy.hddy.hdczqllb){
								this.roleTypeData.roleJd = val.grlb;
							}
						}	
					}
				}else{
					if(val.grqch == this.grInfo.grqch && val.zjhm == this.grInfo.zjhm){
						this.roleTypeData.isJd = '是';
						if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
							if(val.qllb=='所有权'){
								this.roleTypeData.roleJd = this.roleTypeData.roleJd=='抵押权人'?'抵押权人':val.grlb;
							}
							if(val.qllb=='抵押权'){
								this.roleTypeData.roleJd = val.grlb;
							}
						}else{
							if(val.qllb==this.ywdy.hddy.hdczqllb){
								this.roleTypeData.roleJd = val.grlb;
							}
						}	
					}
				}
				if(val.grlb=='抵押权人'&&this.ywdy.hddy.hdczqllb.indexOf('抵押权')!=-1){
					this.roleTypeData.hasDyqr = '是';
				}
				if(!jd_gr_arr.includes(val.zjhm)&&val.grlb.indexOf('代理')==-1){
					jd_gr_arr.push(val.zjhm);
				}
			})
			//已登
			let yd_gr_arr = [];
			this.modulesData.yd_gr.forEach(val=>{
				if(this.grInfo.dwinfo){
					if(val.grqch == this.grInfo.dwinfo.dwqch && val.zjhm == this.grInfo.dwinfo.zjhm){
						this.roleTypeData.isYd = '是';
						if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
							if(val.qllb=='所有权'){
								this.roleTypeData.roleYd = this.roleTypeData.roleYd=='抵押人'?'抵押人':val.grlb;
							}
							if(val.qllb=='抵押权'){
								this.roleTypeData.roleYd = val.grlb;
							}
						}else{
							if(val.qllb==this.ywdy.hddy.hdczqllb){
								this.roleTypeData.roleYd = val.grlb;
							}
						}	
					}
				}else{
					if(val.grqch == this.grInfo.grqch && val.zjhm == this.grInfo.zjhm){
						this.roleTypeData.isYd = '是';
						if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
							if(val.qllb=='所有权'){
								this.roleTypeData.roleYd = this.roleTypeData.roleYd=='抵押人'?'抵押人':val.grlb;
							}
							if(val.qllb=='抵押权'){
								this.roleTypeData.roleYd = val.grlb;
							}
						}else{
							if(val.qllb==this.ywdy.hddy.hdczqllb){
								this.roleTypeData.roleYd = val.grlb;
							}
						}	
					}
				}
				if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1){
					if(!yd_gr_arr.includes(val.zjhm)&&val.qllb=='所有权'&&val.grlb.indexOf('代理')==-1){
						yd_gr_arr.push(val.zjhm);
					}
				}else{
					if(!yd_gr_arr.includes(val.zjhm)&&val.qllb==this.ywdy.hddy.hdczqllb&&val.grlb.indexOf('代理')==-1){
						yd_gr_arr.push(val.zjhm);
					}
				}
			})
			if(this.modulesData.yd_gr.length>0){
				this.roleTypeData.hasYd = '是';
				this.roleTypeData.ydLen = yd_gr_arr.length;
			}else{
				this.roleTypeData.ydLen = 0;
			}
			if(this.modulesData.jd_gr.length>0){
				this.roleTypeData.hasJd = '是';
				this.roleTypeData.jdLen = jd_gr_arr.length;
			}else{
				this.roleTypeData.jdLen = 0;
			}
			//将登修改人
			if(this.modulesData.xgr&&this.modulesData.xgr.jd_xgr){
				if(this.grInfo.grxh==this.modulesData.xgr.jd_xgr.grxh){
					this.roleTypeData.isJdXgr = '是';
				}
			}
			
			//已登修改人
			if(this.modulesData.xgr&&this.modulesData.xgr.yd_xgr){
				if(this.grInfo.grxh==this.modulesData.xgr.yd_xgr.grxh){
					this.roleTypeData.isYdXgr = '是';
				}
			}
			
			if(callback){callback()}
		},
		//判断按钮
		async btnTypeFn(callback){
			let jdStr1='';
			let jdQl1='';
			let jdStr='';
			let jdQl='';
			let ydStr='';
			let ydQl='';
			this.pageConfig.sort.forEach(val=>{
				if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&val.qllb=='抵押权'&&val.module=='jd_gr'){
					jdStr1=val.showName;
					jdQl1="jd_dyq";
				}
				if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&val.qllb=='所有权'&&val.module=='jd_gr'){
					jdStr=val.showName;
					jdQl="jd_syq";
				}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.qllb=='抵押权'&&val.module=='jd_gr'){
					jdStr=val.showName;
					jdQl="jd_dyq";
				}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.qllb=='用益权'&&val.module=='jd_gr'){
					jdStr=val.showName;
					jdQl="jd_yyq";
				}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.qllb=='限制权'&&val.module=='jd_gr'){
					jdStr=val.showName;
					jdQl="jd_xzq";
				}
				if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&val.qllb=='所有权'&&val.module=='yd_gr'){
					ydStr=val.showName;
					ydQl="yd_syq";
				}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.qllb=='抵押权'&&val.module=='yd_gr'){
					ydStr=val.showName;
					ydQl="yd_dyq";
				}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.qllb=='用益权'&&val.module=='yd_gr'){
					ydStr=val.showName;
					ydQl="yd_yyq";
				}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.qllb=='限制权'&&val.module=='yd_gr'){
					ydStr=val.showName;
					ydQl="yd_xzq";
				}
			})
			this.roleTypeData.btyData = null;
			//已登 本人是否确认
			if(this.grInfo.dwinfo){
				this.confirmData.items.forEach(val=>{
					if(val.sfyd&&val.sfyd.indexOf('已登')!=-1&&val.grqch==this.grInfo.dwinfo.dwqch){
						this.roleTypeData.yd_brsfty = val.qlrsfty;
					}
				})
			}else{
				this.confirmData.items.forEach(val=>{
					if(val.sfyd&&val.sfyd.indexOf('已登')!=-1&&val.grqch==this.grInfo.grqch&&val.zjhm==this.grInfo.zjhm){
						this.roleTypeData.yd_brsfty = val.qlrsfty;
					}
				})
			}
			//将登 本人是否确认
			if(this.grInfo.dwinfo){
				this.confirmData.items.forEach(val=>{
					if(val.sfyd&&val.sfyd.indexOf('将登')!=-1&&val.grqch==this.grInfo.dwinfo.dwqch){
						this.roleTypeData.jd_brsfty = val.qlrsfty;
					}
				})
			}else{
				this.confirmData.items.forEach(val=>{
					if(val.sfyd&&val.sfyd.indexOf('将登')!=-1&&val.grqch==this.grInfo.grqch&&val.zjhm==this.grInfo.zjhm){
						this.roleTypeData.jd_brsfty = val.qlrsfty;
					}
				})
			}
			
			//不同意	
			this.confirmData.items.forEach(val=>{
				if(+val.qlrsfty==-1){
					this.roleTypeData.btyData = val;
				}
			})
			//已登修改人是否确认
			if(this.modulesData.xgr&&this.modulesData.xgr.yd_xgr){
				this.confirmData.items.forEach(val=>{
					if(val.grqch==this.modulesData.xgr.yd_xgr.grqch&&val.zjhm==this.modulesData.xgr.yd_xgr.zjhm){
						this.roleTypeData.ydxgr_sfty = val.qlrsfty;
					}
				})
			}
			if(this.confirmData.yd_qlrsfty==1){this.roleTypeData.ydxgr_sfty=1}
			//抵押权人状态
			if(this.roleTypeData.hasDyqr=='是'){
				this.confirmData.items.forEach(val=>{
					if(val.qllb=='抵押权'&&val.sfyd=='将登代理人'){
						this.roleTypeData.jddyqr_sfty = val.qlrsfty;
					}
				})
			}
			
			//申请流程 无中介 转移
			//期房并案：开发-消费者-开发-银行-消费者-政府。
			//现房并案：开发-消费者-开发-银行-消费者-政府。
			//存量房并案：存量房主-消费者-存量房主-银行-消费者-政府。
			//抵押权转移: 银行-消费者/开发-政府 暂无判断。
			//其他转移：开发/存量房主-消费者-政府。
			
			//所有权转移时 已登只需要所有权权利人同意 其他单权利 对应权利人同意
			let confirmData = {items:[],yd_qlrsfty:1};
			if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1){
				this.confirmData.items.forEach((val,index)=>{
					if(val.sfyd.indexOf('已登')!=-1&&val.qllb=='所有权'){
						confirmData.items.push(val)
					}
				})
				confirmData.items.forEach(val=>{
					confirmData.yd_qlrsfty = +val.qlrsfty<+confirmData.yd_qlrsfty ? +val.qlrsfty : +confirmData.yd_qlrsfty;
				})
			}else{
				this.confirmData.items.forEach((val,index)=>{
					if(val.sfyd.indexOf('已登')!=-1&&val.qllb==this.ywdy.hddy.hdczqllb){
						confirmData.items.push(val)
					}
				})
				confirmData.items.forEach(val=>{
					confirmData.yd_qlrsfty = +val.qlrsfty<+confirmData.yd_qlrsfty ? +val.qlrsfty : +confirmData.yd_qlrsfty;
				})
			}
			this.confirmData = {...this.confirmData,...confirmData};
			console.log('确认的状态：',JSON.stringify(this.confirmData))
			
			
			//所有权转移时 无抵押权人
			if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.roleTypeData.hasDyqr!='是'){
				
				//登录人 已登
				if(this.roleTypeData.isYd=='是'){
					if(+this.confirmData.yd_qlrsfty==1){
						//已登同意
						if(+this.confirmData.jd_qlrsfty==1){
							//将登同意
							if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
								//商品房 房主分享给抵押权人 存量房消费者分享二维码给银行
								if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1||this.ywdy.hddy.llywmc.indexOf('现房')!=-1){
									this.btnType1 = {tip:`确认所有${jdStr}扫码完成后,再分享!`,btns:[{str:`分享二维码给${jdStr1}`,color:'primary',fn:async ()=>{await this.shareFn(jdStr1,'/validatecode','autofill='+jdQl1);}}]};
								}else if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
									this.btnType1 = {btns:[{str:`待${jdStr}分享二维码给${jdStr1}`,color:'bitwait',fn:async ()=>{}}]};
								}
							}else{
								//提交 所有权纯转移 开发商/存量房主提交
								this.btnType1 = {tip:`确认以上信息如实有效!`,btns:[{str:`提交管理部门`,color:'primary',fn:async ()=>{await this.submitFn();}}]};
							}
						}else if(+this.confirmData.jd_qlrsfty==-1){
							//将登不同意
							this.btnType1 = {btns:[{str:`待${jdStr}重新同意`,color:'bitwait',fn:async ()=>{}}]};
						}else{
							//将登未同意
							if(this.roleTypeData.hasJd=='是'){
								this.btnType1 = {btns:[{str:`待${jdStr}同意`,color:'bitwait',fn:async ()=>{}}]};
							}else{
								this.btnType1 = {tip:'确认以上信息如实有效',btns:[{str:`分享二维码给${jdStr}`,color:'primary',fn:async ()=>{await this.shareFn(jdStr,'/validatecode','autofill='+jdQl);}}]};
							}
						}
					}else if(+this.confirmData.yd_qlrsfty==-1){
						//已登有不同意
						if(+this.roleTypeData.yd_brsfty==1){
							//本人同意
							this.btnType1 = {btns:[{str:`已同意,待其他${ydStr}同意`,color:'bitwait',fn:async ()=>{}}]}
						}else if(+this.roleTypeData.yd_brsfty== -1){
							//本人不同意
							if(this.roleTypeData.isYdXgr=='是'){
								this.btnType1 = {tip:'修改的数据,重新发起后生效!',btns:[{str:'重新发起同意',color:'primary',fn:async ()=>{await this.saveFn(async ()=>{await this.$loading.hide();await this.ywConfirm();}) }}]}
							}else{
								if(+this.roleTypeData.ydxgr_sfty==1){
									this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
								}else{
									this.btnType1 = {btns:[{str:`待发起人发起同意`,color:'bitwait',fn:async ()=>{}}]}
								}
							}
						}else{
							//本人未同意
							if(this.roleTypeData.isYdXgr=='是'){
								this.btnType1 = {tip:'修改的数据,重新发起后生效!',btns:[{str:'重新发起同意',color:'primary',fn:async ()=>{await this.saveFn(async ()=>{await this.$loading.hide();await this.ywConfirm();}) }}]}
							}else{
								if(+this.roleTypeData.ydxgr_sfty==1){
									this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
								}else{
									this.btnType1 = {btns:[{str:`待发起人发起同意`,color:'bitwait',fn:async ()=>{}}]}
								}
							}
							
						}	
					} else {
						//已登未同意
						if(this.roleTypeData.hasJd=='是'){
							//有将登
							if(+this.roleTypeData.yd_brsfty==1){
								//本人同意
								this.btnType1 = {btns:[{str:`已同意,待其他${ydStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else{
								//本人未同意
								if(this.roleTypeData.isYdXgr=='是'){
									this.btnType1 = {tip:'修改的数据,重新发起后生效!',btns:[{str:'重新发起同意',color:'primary',fn:async ()=>{await this.saveFn(async ()=>{await this.$loading.hide();await this.ywConfirm();})}}]}
								}else{
									if(+this.roleTypeData.ydxgr_sfty==1){
										this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
									}else{
										this.btnType1 = {btns:[{str:`待发起人发起同意`,color:'bitwait',fn:async ()=>{}}]}
									}
								}
							}
						}else{
							//无将登
							if(+this.roleTypeData.yd_brsfty==1){
								//本人同意
								this.btnType1 = {btns:[{str:`已同意,待其他${ydStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else{
								//本人未同意
								if(this.roleTypeData.isYdXgr=='是'){
									if(this.roleTypeData.ydLen==1){
										this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:`分享二维码给${jdStr}`,color:'primary',fn:async ()=>{await this.saveFn(async ()=>{await this.ywConfirm(async ()=>{await this.shareFn(jdStr,'/validatecode','autofill='+jdQl);});});}}]}
									}else{
										this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:`分享二维码给其他${ydStr}同意`,color:'primary',fn:async ()=>{await this.ywConfirm(async ()=>{await this.shareFn(ydStr,'/detail','');});}}]}
									}
								}else{
									if(+this.roleTypeData.ydxgr_sfty==1){
										this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
									}else{
										this.btnType1 = {btns:[{str:`待发起人发起同意`,color:'bitwait',fn:async ()=>{}}]}
									}
								}
							}
						}
						
					}
				}
			
				//登录人 将登
				if(this.roleTypeData.isJd=='是'){
					if(+this.confirmData.yd_qlrsfty==1){
						//已登同意
						if(+this.confirmData.jd_qlrsfty==1){
							//将登同意
							if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
								//存量房 消费者分享给抵押权人 期房现房 开发商分享给银行
								if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
									this.btnType2 = {tip:`确认所有${jdStr}扫码完成后,再分享!`,btns:[{str:`分享二维码给${jdStr1}`,color:'primary',fn:async ()=>{await this.shareFn(jdStr1,'/validatecode','autofill='+jdQl1);}}]};
								}else if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1||this.ywdy.hddy.llywmc.indexOf('现房')!=-1){
									this.btnType2 = {btns:[{str:`待${ydStr}分享二维码给${jdStr1}`,color:'bitwait',fn:async ()=>{}}]};
								}
							}else{
								//所有权纯转移 开发商/存量房住提交
								this.btnType2 = {btns:[{str:`待${ydStr}提交管理部门`,color:'bitwait',fn:async ()=>{}}]};
							}
						}else if(+this.confirmData.jd_qlrsfty==-1){
							//将登有不同意
							if(+this.roleTypeData.jd_brsfty==1){
								//本人同意
								this.btnType2 = {btns:[{str:`已同意,待其他${jdStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else if(+this.roleTypeData.jd_brsfty== -1){
								//本人不同意
								this.btnType2 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
							}else{
								//本人未同意
								this.btnType2 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
							}	
						}else{
							//将登未同意
							if(+this.roleTypeData.jd_brsfty==1){
								//本人同意
								this.btnType2 = {btns:[{str:`已同意,待其他${jdStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else{
								//本人未同意
								this.btnType2 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
							}	
						}
					}else if(+this.confirmData.yd_qlrsfty==-1){
						//已登有不同意
						this.btnType2 = {btns:[{str:`待${ydStr}重新发起同意`,color:'bitwait',fn:async ()=>{}}]}	
					}else {
						//已登未同意
						this.btnType2 = {btns:[{str:`待${ydStr}重新同意`,color:'bitwait',fn:async ()=>{}}]}
					}
				}
				
				//按钮判断
				console.log('按钮判断1:',this.btnType1,this.btnType2)
				if(this.roleTypeData.isYd=='是'&&this.roleTypeData.isJd=='是'){
					if(this.btnType1.btns[0]&&this.btnType1.btns[0].color!='bitwait'){
						this.btnType = this.btnType1;
					}else{
						this.btnType = this.btnType2;
					}
				}else if(this.roleTypeData.isYd=='是'){
					this.btnType = this.btnType1;
				}else if(this.roleTypeData.isJd=='是'){
					this.btnType = this.btnType2;
				}
			}

			
			//并案时 有抵押权人
			if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.roleTypeData.hasDyqr=='是'){
				//登录人 已登
				if(this.roleTypeData.isYd=='是'){
					if(+this.confirmData.yd_qlrsfty==1){
						if(+this.confirmData.jd_qlrsfty==1){
							//商品房 开发商提交 存量房银行提交
							if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1||this.ywdy.hddy.llywmc.indexOf('现房')!=-1){
								this.btnType1 = {tip:`确认以上信息如实有效!`,btns:[{str:`提交管理部门`,color:'primary',fn:async ()=>{await this.submitFn();}}]};
							}else if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){	
								this.btnType1 = {btns:[{str:`待${jdStr1}提交管理部门`,color:'bitwait',fn:async ()=>{}}]};
							}
						}else{
							//将登有不同意或未同意
							if(this.roleTypeData.jddyqr_sfty==1){
								this.btnType1 = {btns:[{str:`待${jdStr}同意`,color:'bitwait',fn:async ()=>{}}]};	
							}else{
								this.btnType1 = {btns:[{str:`待${jdStr1}重新发起同意`,color:'bitwait',fn:async ()=>{}}]};	
							}	
						}
					}else{
						await this.$loading.hide();
						console.log('判断有误!')
					}
				}
				
				//登录人 将登所有权
				if(this.roleTypeData.isJd=='是'&&this.roleTypeData.roleJd!='抵押权人'){
					if(+this.confirmData.yd_qlrsfty==1){
						if(+this.confirmData.jd_qlrsfty==1){
							//将登都同意 银行提交
							//商品房 开发商提交 存量房银行提交
							if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1||this.ywdy.hddy.llywmc.indexOf('现房')!=-1){
								this.btnType2 = {btns:[{str:`待${ydStr}提交管理部门`,color:'bitwait',fn:async ()=>{}}]};
							}else if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){	
								this.btnType2 = {btns:[{str:`待${jdStr1}提交管理部门`,color:'bitwait',fn:async ()=>{}}]};
							}
						}else if(+this.confirmData.jd_qlrsfty==-1){
							//将登有不同意
							if(+this.roleTypeData.jd_brsfty==1){
								//本人同意
								this.btnType2 = {btns:[{str:`已同意,待其他${jdStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else if(+this.roleTypeData.jd_brsfty== -1){
								//本人不同意
								if(+this.roleTypeData.jddyqr_sfty==1){
									this.btnType2 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
								}else{
									this.btnType2 = {btns:[{str:`待${jdStr1}重新发起同意`,color:'bitwait',fn:async ()=>{}}]}
								}
							}else{
								//本人未同意
								if(+this.roleTypeData.jddyqr_sfty==1){
									this.btnType2 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
								}else{
									this.btnType2 = {btns:[{str:`待${jdStr1}重新发起同意`,color:'bitwait',fn:async ()=>{}}]}
								}
							}		
						}else{
							//将登未同意
							if(+this.roleTypeData.jd_brsfty==1){
								//本人同意
								this.btnType2 = {btns:[{str:`已同意,待其他${jdStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else{
								//本人未同意
								if(+this.roleTypeData.jddyqr_sfty==1){
									this.btnType2 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
								}else{
									this.btnType2 = {btns:[{str:`待${jdStr1}重新发起同意`,color:'bitwait',fn:async ()=>{}}]}
								}
							}	
						}
					}else{
						await this.$loading.hide();
						console.log('判断有误!')
					}
				}
				
				//登录人 将登抵押权
				if(this.roleTypeData.isJd=='是'&&this.roleTypeData.roleJd=='抵押权人'){
					if(+this.confirmData.yd_qlrsfty==1){
						if(+this.confirmData.jd_qlrsfty==1){
							//将登都同意 
							//商品房 开发商提交 存量房银行提交
							if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1||this.ywdy.hddy.llywmc.indexOf('现房')!=-1){
								this.btnType3 = {btns:[{str:`待${ydStr}提交管理部门`,color:'bitwait',fn:async ()=>{}}]};
							}else if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){	
								this.btnType3 = {tip:`确认以上信息如实有效!`,btns:[{str:`提交管理部门`,color:'primary',fn:async ()=>{await this.submitFn();}}]};
							}
							
						}else if(+this.confirmData.jd_qlrsfty==-1){
							//将登有不同意
							if(+this.roleTypeData.jd_brsfty==1){
								//本人同意
								this.btnType3 = {btns:[{str:`已同意,待其他${jdStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else{
								//本人未同意
								this.btnType3 = {tip:'修改的数据,重新发起后生效!',btns:[{str:'重新发起同意',color:'primary',fn:async ()=>{await this.saveFn(async ()=>{await this.$loading.hide();await this.ywConfirm();}) }}]}
							}		
						}else{
							//将登未同意
							if(+this.roleTypeData.jd_brsfty==1){
								//本人同意
								this.btnType3 = {btns:[{str:`已同意,待其他${jdStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else{
								//本人未同意
								this.btnType3 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
							}	
						}
					}else{
						await this.$loading.hide();
						console.log('判断有误!')
					}
				}
				
				//按钮判断
				console.log('按钮判断2:',this.btnType1,this.btnType2,this.btnType3)
				if(this.roleTypeData.isYd=='是'&&this.roleTypeData.isJd=='是'&&this.roleTypeData.roleJd=='抵押权人'){
					if(this.btnType1.btns[0]&&this.btnType1.btns[0].color!='bitwait'){
						this.btnType = this.btnType1;
					}else if(this.btnType2.btns[0]&&this.btnType2.btns[0].color!='bitwait'){
						this.btnType = this.btnType2;
					}else if(this.btnType3.btns[0]&&this.btnType3.btns[0].color!='bitwait'){
						this.btnType = this.btnType3;
					}
				}else if(this.roleTypeData.isYd=='是'&&this.roleTypeData.isJd=='是'){
					if(this.btnType1.btns[0]&&this.btnType1.btns[0].color!='bitwait'){
						this.btnType = this.btnType1;
					}else if(this.btnType2.btns[0]&&this.btnType2.btns[0].color!='bitwait'){
						this.btnType = this.btnType2;
					}else{
						this.btnType = this.btnType2;
					}
				}else if(this.roleTypeData.isYd=='是'){
					this.btnType = this.btnType1;
				}else if(this.roleTypeData.isJd=='是'&&this.roleTypeData.roleJd!='抵押权人'){
					this.btnType = this.btnType2;
				}else if(this.roleTypeData.isJd=='是'&&this.roleTypeData.roleJd=='抵押权人'){
					this.btnType = this.btnType3;
				}
				
			}
			
			
			//其他单权利转移
			if(this.ywdy.hddy.hdczqllb.indexOf('所有权')==-1&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1){
				
				//登录人 已登
				if(this.roleTypeData.isYd=='是'){
					if(+this.confirmData.yd_qlrsfty==1){
						//已登同意
						if(+this.confirmData.jd_qlrsfty==1){
							//将登同意 抵押银行提交
							if(this.ywdy.hddy.hdczqllb=='抵押权'){
								this.btnType1 = {btns:[{str:`待${jdStr}提交管理部门`,color:'bitwait',fn:async ()=>{}}]};
							}else{
								this.btnType1 = {tip:`确认所有${jdStr}扫码完成后,再提交!`,btns:[{str:`提交管理部门`,color:'primary',fn:async ()=>{await this.submitFn();}}]};
							}
						}else if(+this.confirmData.jd_qlrsfty==-1){
							//将登不同意
							this.btnType1 = {btns:[{str:`待${jdStr}重新同意`,color:'bitwait',fn:async ()=>{}}]};
						}else{
							//将登未同意
							if(this.roleTypeData.hasJd=='是'){
								this.btnType1 = {btns:[{str:`待${jdStr}同意`,color:'bitwait',fn:async ()=>{}}]};
							}else{
								this.btnType1 = {tip:'确认以上信息如实有效',btns:[{str:`分享二维码给${jdStr}`,color:'primary',fn:async ()=>{await this.shareFn(jdStr,'/validatecode','autofill='+jdQl);}}]};
							}
						}
					}else if(+this.confirmData.yd_qlrsfty==-1){
						//已登有不同意
						if(+this.roleTypeData.yd_brsfty==1){
							//本人同意
							this.btnType1 = {btns:[{str:`已同意,待其他${ydStr}同意`,color:'bitwait',fn:async ()=>{}}]}
						}else if(+this.roleTypeData.yd_brsfty== -1){
							//本人不同意
							if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.roleTypeData.hasJd=='是'){
								if(this.confirmData.jd_qlrsfty==1){
									this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
								}else{
									this.btnType1 = {btns:[{str:`待${jdStr}发起同意`,color:'bitwait',fn:async ()=>{}}]}
								}
							}else{
								if(this.roleTypeData.isYdXgr=='是'){
									this.btnType1 = {tip:'修改的数据,重新发起后生效!',btns:[{str:'重新发起同意',color:'primary',fn:async ()=>{await this.saveFn(async ()=>{await this.$loading.hide();await this.ywConfirm();}) }}]}
								}else{
									if(+this.roleTypeData.ydxgr_sfty==1){
										this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
									}else{
										this.btnType1 = {btns:[{str:`待发起人发起同意`,color:'bitwait',fn:async ()=>{}}]}
									}
								}
							}
						}else{
							//本人未同意
							if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.roleTypeData.hasJd=='是'){
								if(this.confirmData.jd_qlrsfty==1){
									this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
								}else{
									this.btnType1 = {btns:[{str:`待${jdStr}发起同意`,color:'bitwait',fn:async ()=>{}}]}
								}
							}else{
								if(this.roleTypeData.isYdXgr=='是'){
									this.btnType1 = {tip:'修改的数据,重新发起后生效!',btns:[{str:'重新发起同意',color:'primary',fn:async ()=>{await this.saveFn(async ()=>{await this.$loading.hide();await this.ywConfirm();}) }}]}
								}else{
									if(+this.roleTypeData.ydxgr_sfty==1){
										this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
									}else{
										this.btnType1 = {btns:[{str:`待发起人发起同意`,color:'bitwait',fn:async ()=>{}}]}
									}
								}
							}
						}	
					} else {
						//已登未同意
						if(this.roleTypeData.hasJd=='是'){
							//有将登
							if(+this.roleTypeData.yd_brsfty==1){
								//本人同意
								this.btnType1 = {btns:[{str:`已同意,待其他${ydStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else{
								//本人未同意
								if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.roleTypeData.hasJd=='是'){
									if(this.confirmData.jd_qlrsfty==1){
										this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
									}else{
										this.btnType1 = {btns:[{str:`待${jdStr}发起同意`,color:'bitwait',fn:async ()=>{}}]}
									}
								}else{
									if(this.roleTypeData.isYdXgr=='是'){
										this.btnType1 = {tip:'修改的数据,重新发起后生效!',btns:[{str:'重新发起同意',color:'primary',fn:async ()=>{await this.saveFn(async ()=>{await this.$loading.hide();await this.ywConfirm();}) }}]}
									}else{
										if(+this.roleTypeData.ydxgr_sfty==1){
											this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
										}else{
											this.btnType1 = {btns:[{str:`待发起人发起同意`,color:'bitwait',fn:async ()=>{}}]}
										}
									}
								}
							}
						}else{
							//无将登
							if(+this.roleTypeData.yd_brsfty==1){
								//本人同意
								this.btnType1 = {btns:[{str:`已同意,待其他${ydStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else{
								//本人未同意
								if(this.roleTypeData.isYdXgr=='是'){
									if(this.roleTypeData.ydLen==1){
										this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:`分享二维码给${jdStr}`,color:'primary',fn:async ()=>{await this.saveFn(async ()=>{await this.ywConfirm(async ()=>{await this.shareFn(jdStr,'/validatecode','autofill='+jdQl);});});}}]}
									}else{
										this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:`分享二维码给其他${ydStr}同意`,color:'primary',fn:async ()=>{await this.ywConfirm(async ()=>{await this.shareFn(ydStr,'/detail','');});}}]}
									}
								}else{
									if(+this.roleTypeData.ydxgr_sfty==1){
										this.btnType1 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
									}else{
										this.btnType1 = {btns:[{str:`待发起人发起同意`,color:'bitwait',fn:async ()=>{}}]}
									}
								}
							}
						}
						
					}
				}
							
				//登录人 将登
				if(this.roleTypeData.isJd=='是'){
					if(+this.confirmData.yd_qlrsfty==1){
						//已登同意
						if(+this.confirmData.jd_qlrsfty==1){
							//将登同意
							//将登同意 抵押银行提交
							if(this.ywdy.hddy.hdczqllb=='抵押权'){
								this.btnType2 = {tip:`确认所有${jdStr}扫码完成后,再提交!`,btns:[{str:`提交管理部门`,color:'primary',fn:async ()=>{await this.submitFn();}}]};
							}else{
								this.btnType2 = {btns:[{str:`待${ydStr}提交管理部门`,color:'bitwait',fn:async ()=>{}}]};
							}
						}else if(+this.confirmData.jd_qlrsfty==-1){
							//将登有不同意
							if(+this.roleTypeData.jd_brsfty==1){
								//本人同意
								this.btnType2 = {btns:[{str:`已同意,待其他${jdStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else if(+this.roleTypeData.jd_brsfty== -1){
								//本人不同意
								this.btnType2 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
							}else{
								//本人未同意
								this.btnType2 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
							}	
						}else{
							//将登未同意
							if(+this.roleTypeData.jd_brsfty==1){
								//本人同意
								this.btnType2 = {btns:[{str:`已同意,待其他${jdStr}同意`,color:'bitwait',fn:async ()=>{}}]}
							}else{
								//本人未同意
								this.btnType2 = {tip:'确认以上信息如实有效!',btns:[{str:'不同意',color:'error',fn:async ()=>{await this.disagreeDialogShow();}},{str:'同意',color:'primary',fn:async ()=>{await this.ywConfirm();}}]}
							}	
						}
					}else if(+this.confirmData.yd_qlrsfty==-1){
						//已登有不同意
						if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.roleTypeData.hasJd=='是'){
							if(this.roleTypeData.jd_brsfty==1){
								this.btnType2 = {btns:[{str:`待${ydStr}重新同意`,color:'bitwait',fn:async ()=>{}}]}
							}else{
								this.btnType2 = {tip:'修改的数据,重新发起后生效!',btns:[{str:'重新发起同意',color:'primary',fn:async ()=>{await this.saveFn(async ()=>{await this.$loading.hide();await this.ywConfirm();}) }}]}	
							}
						}else{
							this.btnType2 = {btns:[{str:`待${ydStr}重新发起同意`,color:'bitwait',fn:async ()=>{}}]}	
						}
						
					}else {
						//已登未同意
						if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.roleTypeData.hasJd=='是'){
							if(this.roleTypeData.jd_brsfty==1){
								this.btnType2 = {btns:[{str:`待${ydStr}重新同意`,color:'bitwait',fn:async ()=>{}}]}
							}else{
								this.btnType2 = {tip:'修改的数据,重新发起后生效!',btns:[{str:'重新发起同意',color:'primary',fn:async ()=>{await this.saveFn(async ()=>{await this.$loading.hide();await this.ywConfirm();}) }}]}	
							}
						}else{
							this.btnType2 = {btns:[{str:`待${ydStr}重新发起同意`,color:'bitwait',fn:async ()=>{}}]}	
						}
					}
				}
				
				//按钮判断
				console.log('按钮判断3:',this.btnType1,this.btnType2)
				if(this.roleTypeData.isYd=='是'&&this.roleTypeData.isJd=='是'){
					if(this.btnType1.btns[0]&&this.btnType1.btns[0].color!='bitwait'){
						this.btnType = this.btnType1;
					}else{
						this.btnType = this.btnType2;
					}
				}else if(this.roleTypeData.isYd=='是'){
					this.btnType = this.btnType1;
				}else if(this.roleTypeData.isJd=='是'){
					this.btnType = this.btnType2;
				}
				
			}
			
			
			console.log(this.roleTypeData)
			console.log(JSON.stringify(this.btnType))
			if(callback){callback()}
		},
		//签名确认
		async signature(callback){
			await this.$loading.hide();
			await this.$signature().then(async base64=>{
				await this.$loading.show();
				await this.$http.post("/file/upload", {zjxh: 15,ywbh: this.ywbh,zjmc: '电子签名',ywmcxh:-1,czzt:this.grInfo.grqch,czztdm:this.grInfo.zjhm,imgdata: base64.split(',')[1],suffix:'png'}).then(async res=>{
					if (callback) {callback();}
				})   
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//确认
		async ywConfirm(callback){
			//签名 
			await this.signature(async ()=>{
				await this.$loading.show();
				await this.$api.ywConfirm({ywbh:this.ywbh,sfty:true}).then(async res=>{
					if (callback) {
						callback();
					}else{
						await this.$loading.hide();
						await this.$confirm('确认成功',[{text:'知道了',onPress:async()=>{
							await this.init();
						}}])
					}
				}).catch(async err=>{
					await this.$loading.hide();
				})
			})
			
		},
		//不同意 重置所有
		async ywDisagree(){
			await document.activeElement.blur();
			if(this.yjData.yjnr!=''&&this.yjData.yjnr!=' '&&this.yjData.yjnr!=null&&this.yjData.yjnr!=undefined){
				await this.$loading.show();
				this.yjData.show = false;
				await this.saveFn(async ()=>{
					await this.$api.ywDisagree({ywbh:this.ywbh,sfty:false,optType:'clearAll'}).then(async res=>{
						await this.$api.ywDisagree({ywbh:this.ywbh,sfty:false,yjnr:this.yjData.yjnr}).then(async res1=>{
							await this.$loading.hide();
							await this.$confirm('提交成功',[{text:'知道了',onPress:async()=>{
								await this.init();
							}}])
						}).catch(async err=>{
							await this.$loading.hide();
						})	
					}).catch(async err=>{
						await this.$loading.hide();
					})
				})
			}else{
				await this.$message.warning('请输入不同意的原因!')
			}
		},
		
		//不同意 不重置所有
		async ywDisagree1(){
			await document.activeElement.blur();
			if(this.yjData.yjnr!=''&&this.yjData.yjnr!=' '&&this.yjData.yjnr!=null&&this.yjData.yjnr!=undefined){
				await this.$loading.show();
				this.yjData.show = false;
				await this.saveFn(async ()=>{
					await this.$api.ywDisagree({ywbh:this.ywbh,sfty:false,yjnr:this.yjData.yjnr}).then(async res1=>{
						await this.$loading.hide();
						await this.$confirm('提交成功',[{text:'知道了',onPress:async()=>{
							await this.init();
						}}])
					}).catch(async err=>{
						await this.$loading.hide();
					})
				})
			}else{
				await this.$message.warning('请输入不同意的原因!')
			}
		},
		
		//不同意弹框
		async disagreeDialogShow(){
			await document.activeElement.blur();
			if(this.$refs.form.validate()){
				this.yjData.show = true;
			}else{
				await this.$bit.scrollToErr();
			}
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback){
			let dqwqlb = '';
			if (this.ywdy.hddy.hdczqllb == '所有权抵押权') {
				dqwqlb = '所有权';
			} else {
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			let ydjd='';
			ydjd = this.roleTypeData.isJd=='是'?'将登':(this.roleTypeData.isYd=='是'?'已登':'');
			let sfkbj = 0;
			if(this.roleTypeData.isYdXgr=='是'&&+this.roleTypeData.yd_brsfty==0){
				sfkbj = 1
			}
			if(this.roleTypeData.roleJd=='抵押权人'&&+this.confirmData.jd_qlrsfty==-1){
				dqwqlb = '抵押权';
				ydjd=  '将登';
				sfkbj = 1
			}
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj }).then(async res=>{
				if(res.htwh){
					this.htwh = res.htwh?res.htwh:null;
				}
				if(res.htyl){
					this.htyl = res.htyl?res.htyl:null;
				}
				if(callback){callback()}
				this.isLoad = false;
				await this.$loading.hide();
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
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			await this.$loading.show();
			if (this.$refs.form.validate()) {
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				//修改过 所有权
				if(this.roleTypeData.hasJd=='是'&&this.modulesData.jd_ql.syq.length>0){
					if(this.roleTypeData.isYdXgr=='是'&&this.roleTypeData.yd_brsfty!=1){
						this.modulesData.jd_ql.syq.forEach(val=>{
							val.cjjg = this.modulesData.yd_ql.syq[0].cjjg;
							val.htsxrq = this.modulesData.yd_ql.syq[0].htsxrq;
						})
					}
				}
				//ems-----------
					//输出确认修改未选择EMS，数据保存不带默认的省、市、区(县)
				for(let i = 0; this.modulesData.kdxx.length > i; i++){
					if(!this.modulesData.kdxx[i].grqch && !this.modulesData.kdxx[i].lxxxdz && !this.modulesData.kdxx[i].yddhhm){
						this.modulesData.kdxx[i].lxs = '';
						this.modulesData.kdxx[i].lxshi = '';
						this.modulesData.kdxx[i].lxqx = '';
					}
				}
				//ems-----------
				if(this.modulesData.yd_gr.length>0){
					this.modulesData.yd_gr.forEach(val=>{
						if(val.zjhm==this.skfData.zjhm){
							val.khyh = this.skfData.khyh;
							val.yhzh = this.skfData.yhzh;
						}else{
							delete val.khyh;
							delete val.yhzh;
						}
					})
				}
				this.modulesData.zjr = [];
				this.modulesData.zjr.push(this.bzjgData);
				await this.$api.saveData(this.modulesData).then(async res=>{
					this.ywbh = res;
					if(callback){
						callback()
					}else{
						await this.$loading.hide();
						await this.$confirm('保存成功',[{text:'知道了',onPress:async()=>{
							await this.init();
						}}])
					}
				}).catch(async err=>{
					await this.$loading.hide();
				})
			}else{
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
		},
		//分享二维码
		async shareFn(str,path,param) {
			if(str&&path){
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
				this.$bit.router.push('/share', {
					share: encodeURIComponent(`bitscan${path}?ywbh=${this.ywbh}&ywxh=${this.ywxh}&${param}`),
					shareType: sessionId
				});
			}
		},
		//提交审核
		async submitFn(){
			await this.$loading.show();
			//验证数据
			let canSave1 = false;
			let canSave2 = false;
			this.modulesData.jd_gr.forEach(val=>{
				if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='抵押权人'){
					canSave2 = true;
				}
				if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='受让方'){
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
			//提交审核
			if((this.ywdy.hddy.hdczqllb=='所有权抵押权'&&canSave1&&canSave2&&canSave3)||(this.ywdy.hddy.hdczqllb!='所有权抵押权'&&canSave1&&canSave3)){
				if(+this.confirmData.yd_qlrsfty==1&&+this.confirmData.jd_qlrsfty==1){
					await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
						await this.$loading.hide();
						await this.$confirm('提交成功!',[{text:'知道了',onPress:async ()=>{
							await this.$bit.router.replace('/list1')
						}}])
					}).catch(async err=>{
						await this.$loading.hide();
					});
				}else{
					await this.$loading.hide();
					await this.$confirm(`权利人未全部确认!`,[{text:'知道了'}]);
				}
			}else{
				await this.$loading.hide();
				await this.$confirm(`缺少权利人!`,[{text:'知道了'}]);
			}
		},
		//根据ywbh获取登记费和工本费
		async getBdcFeiYongFn(callback){
			if(callback){callback()}
			// await this.$http.post('/sfzj/getBdcFeiYong',{ywbh:this.ywbh},{bitload:false}).then(async res=>{
			// 	this.fyData = res;
			// 	if(callback){callback()}
			// }).catch(async err=>{
			// 	await this.$loading.hide();
			// })
		},
		//保存登记费和工本费
		async saveBdcFeiYongFn(callback){
			await this.$http.post('/sfzj/saveBdcFeiYong',{ywbh:this.ywbh,bdcfy:this.fyData},{bitload:false}).then(async res=>{
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//gov提交审核
		async submitFn1(){
			await this.$loading.show();
			//验证数据
			let canSave1 = false;
			let canSave2 = false;
			this.modulesData.jd_gr.forEach(val=>{
				if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='抵押权人'){
					canSave2 = true;
				}
				if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='受让方'){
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
				await this.saveFn(async ()=>{
					await this.saveBdcFeiYongFn(async ()=>{
						await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
							await this.$loading.hide();
							await this.$confirm('提交成功!',[{text:'知道了',onPress:async ()=>{
								await this.$bit.router.back();
							}}])
						}).catch(async err=>{
							await this.$loading.hide();
						});
					})
				})
			}else{
				await this.$loading.hide();
				await this.$confirm(`缺少权利人!`,[{text:'知道了'}]);
			}
		}
	}
	
}
</script>
<style lang="scss" scoped>
   .modules-content {
   	margin: 8px auto;
		position: relative;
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

