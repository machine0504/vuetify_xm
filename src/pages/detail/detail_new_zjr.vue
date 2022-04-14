<template>
	<div class="page-detail" ref="pageDetail" v-if="!isLoad">
		<!-- 滚动提示 -->
		<!-- <template v-if="ywdy.hddy.hdwzh=='首活动'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1">
			<notice ref="notice" text="温馨提示：提交管理部门受理后，请购房人再交款。"></notice>
			<div style="width:0;height: 21px;"></div>
		</template> -->
		<v-tabs
			ref="bitTabs"
			v-model="tab"
			class="bit-tabs"
			dark
			center-active
			:centered="false"
			:grow="false"
			:prev-icon="undefined"
			:next-icon="undefined"
			v-if="!qianZiScan"
		  >
			<!-- 2020-12-22 最新排序 -->
			<!-- 业务 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'hd'">
						<v-tab :href="`#tab_hd_${index}`" :key="'index_hd' + index">
							<span>{{configName.group_hd_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_hd_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_hd_${index}`" :key="'index_hd' + index">
							<hd2 notitle :ref="`tab_hd_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData" :forceNoChange='hdforceNoInfo'></hd2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 已登房 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'yd_f'">
						<v-tab :href="`#tab_yd_f_${index}`" :key="'index_yd_f' + index">
							<span>{{configName.group_yd_f_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_yd_f_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_yd_f_${index}`" :key="'index_yd_f' + index">
							<ydF2 notitle :ref="`tab_yd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData" ></ydF2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 将登房 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'jd_f'">
						<v-tab :href="`#tab_jd_f_${index}`" :key="'index_jd_f' + index">
							<span>{{configName.group_jd_f_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_jd_f_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_jd_f_${index}`" :key="'index_jd_f' + index">
							<jdF2 notitle :ref="`tab_jd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdF2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 已登权利 -->
			<!-- 首次抵押时，不显示此分组；二次抵押时，显示分组名称为：老抵押权。存量房抵押登记申请表v20201128-1 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'yd_ql'&&(ywdy.hddy.hdczqllb!='抵押权'||(ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '否'))">
						<v-tab :href="`#tab_yd_ql_${index}`" :key="'index_yd_ql' + index">
							<span v-if="ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '否'">老抵押权</span>
							<span v-else>{{configName.group_yd_ql_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_yd_ql_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_yd_ql_${index}`" :key="'index_yd_ql' + index">
							<ydQl2 notitle :ref="`tab_yd_ql_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydQl2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 已登人 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'yd_gr'">
						<v-tab :href="`#tab_yd_gr_${index}`" :key="'index_yd_gr' + index">
							<span>{{configName.group_yd_gr_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_yd_gr_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_yd_gr_${index}`" :key="'index_yd_gr' + index">
							<ydGr2 notitle :ref="`tab_yd_gr_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData" :forceNoChange='forceNoInfo'></ydGr2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 将登人 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'jd_gr'">
						<v-tab :href="`#tab_jd_gr_${index}`" :key="'index_jd_gr' + index">
							<span>{{configName.group_jd_gr_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_jd_gr_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_jd_gr_${index}`" :key="'index_jd_gr' + index">
							<jdGr2 notitle @changge_jd='changeJD' :ref="`tab_jd_gr_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData" :changeInfo="true" :forceNoChange='forceNoInfo'>
								<!-- <template v-slot:default="slotProps">
									<template v-for='ql in modulesData.jd_ql.syq'>
										<v-row  :key='ql.zjhm' v-if='ql.zjhm==slotProps.gr.zjhm' class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select
													noDefault
													required
													auto-grow
													label="共有情况"
													:items="tempSelectList.gyqk"
													itemValue="dicvalue"
													itemText="dickey"
													v-model='ql.gyqk'
													:rules="formRules.NOEmpty"
												></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" v-if="ql.gyqk == '按份共有'" cols="12" sm="12" md="6" lg="4">
												<bit-input
													required
													auto-grow
													label="共有份额"
													:rules="formRules.NOEmpty"
													v-model='ql.gyfe'
												></bit-input>
											</v-col>
										</v-row>
									</template>
								</template> -->
							</jdGr2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 将登权利 -->
			<!-- 首次抵押时，显示分组名称为：抵押权；二次抵押时，显示分组名称为：新抵押权。 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'jd_ql'&&((ywdy.hddy.hdczqllb=='所有权'&&modulesData.jd_ql.syq.length>0)||(ywdy.hddy.hdczqllb=='抵押权'&&modulesData.jd_ql.dyq.length>0)||(ywdy.hddy.hdczqllb=='用益权'&&modulesData.jd_ql.yyq.length>0)||(ywdy.hddy.hdczqllb=='限制权'&&modulesData.jd_ql.xzq.length>0))">
						<v-tab :href="`#tab_jd_ql_${index}`" :key="'index_jd_ql' + index">
							<span v-if="ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '是'">抵押权</span>
							<span v-else-if="ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '否'">新抵押权</span>
							<span v-else>{{configName.group_jd_ql_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_jd_ql_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_jd_ql_${index}`" :key="'index_jd_ql' + index">
							<jdQl2 notitle :ref="`tab_jd_ql_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData" :forceNoChange='forceNoInfo'></jdQl2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			
			
			<!-- 合同维护 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template>
					<template v-for="(ht, index) in htwh">
						<template v-if="(giveupzjtg)||(ht.mc!='自愿放弃资管确认书')">
							<v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
								<span>{{ht.mc}}</span>
								<span class="bit-hidden">{{initTabFn(`tab_htwh_${index}`)}}</span>
							</v-tab>
							<v-tab-item :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
								<template v-if="ht.lj.indexOf('editContractCol') != -1">
									<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
								</template>
								<template v-else-if="ht.lj.indexOf('editContract') != -1">
									<htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htwh>
								</template>
								<template v-else>
									<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
								</template>
							</v-tab-item>
						</template>
					</template>
				</template>
			</template>
			
			<!-- 合同预览 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template>
					<template v-for="(ht, index) in htyl">
						<template v-if="(giveupzjtg)||(ht.mc!='自愿放弃资管确认书')">
							<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
								<span>{{ht.mc}}</span>
								<span class="bit-hidden">{{initTabFn(`tab_htyl_${index}`)}}</span>
							</v-tab>
							<v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
								<template v-if="ht.lj.indexOf('editContractCol') != -1">
									<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
								</template>
								<template v-else-if="ht.lj.indexOf('editContract') != -1">
									<htwh :isComponent="true" :urlStr="ht.lj"></htwh>
								</template>
								<template v-else>
									<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
								</template>
							</v-tab-item>
						</template>
					</template>
				</template>
			</template>
			
			<!-- 资金托管 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="ywdy.hddy.llywmc.indexOf('存量房')!=-1&&modulesData.jd_gr.length>0">
					<template>
						<v-tab :href="`#tab_zjjg_0`" :key="'index_zjjg0'">
							<span>资金托管</span>
							<span class="bit-hidden">{{initTabFn(`tab_zjjg_0`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_zjjg_0`" :key="'index_zjjg0'">
							<zjjg @giveup="giveupclick" notitle :ref="`tab_zjjg_0`" title="资金监管" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData" :configName="configName" :forceNoChange='forceNoInfo' :showInfo="true"></zjjg>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 水电气 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="ywdy.hddy.llywmc.indexOf('存量房')!=-1&&ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1">
					<template>
						<v-tab :href="`#tab_gh_0`">
							<span>水 电 气 有线电视</span>
							<span class="bit-hidden">{{initTabFn(`tab_gh_0`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_gh_0`">
							<gh notitle :ref="`tab_gh_0`" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></gh>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 上传资料 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="zjlbData.length>0">
					<template>
						<v-tab :href="`#tab_zjlb_0`">
							<span>上传资料</span>
							<span class="bit-hidden">{{initTabFn(`tab_zjlb_0`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_zjlb_0`">
							<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="modulesData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :confirm="confirmData" :data="modulesData"></up-load>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- ems -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="$bitconfig.showEMS()&&modulesData.kdxx.length>0">
					<template>
						<v-tab :href="`#tab_ems_0`">
							<span>EMS</span>
							<span class="bit-hidden">{{initTabFn(`tab_ems_0`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_ems_0`">
							<ems notitle :ref="`tab_ems_0`" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData" :configName="configName"></ems>
						</v-tab-item>
					</template>
				</template>
			</template>
			
		</v-tabs>
		
		<!-- 按钮 -->
		<scan :ywbh="$route.query.ywbh" :ywxh="$route.query.ywxh" v-if="qianZiScan" @closeSan="close" :grType="grType" :signType="signType" :confirm="confirmData"></scan>
		<btn ref="btn" :btnType="btnType"></btn>
		
	</div>
</template>
<script>
import hd2 from '@/components/modules/hd2.vue';
import jdGr2 from '@/components/modules/jd-gr2.vue';
import jdQl2 from '@/components/modules/jd-ql2.vue';
import jdF2 from '@/components/modules/jd-f2.vue';
import ydF2 from '@/components/modules/yd-f2.vue';
import ydGr2 from '@/components/modules/yd-gr2.vue';
import ydQl2 from '@/components/modules/yd-ql2.vue';
import btn from '@/components/modules/btn';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import upLoad from '@/components/uploads/zjdata';
import ems from '@/components/modules/ems2.vue';
import gh from '@/components/modules/gh2.vue';
import zjjg from '@/components/modules/zjjg.vue';
import scan from '@/components/modules/scan.vue';
import { formRules } from '@/common/validate-rules.js';
import { updateContractContentTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';

export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { hd2,jdGr2,jdF2,jdQl2,ydF2,ydGr2,ydQl2,btn,htcol,htwh,htyl,upLoad,ems,gh,zjjg,scan },
	data() {
		return {
			tabArr:[],
			tab:'',
			updateContractContentTb,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
			versionType: window.baseConfig.versionType,
			isLoad: true,
			pageConfig: null,
			formRules:formRules,
			configName:{},
			ywbh: '',
			ywxh: '',
			ywdy: null,
			confirmData:{},
			modulesData: {},
			zjlbData:[],
			htwh:[],
			htyl:[],
			isFQR:'',
			btnType:{},
			//新增
			qianZiScan:false,
			grType:null,
			signType:null,
			//自愿放弃资金托管确认书
			giveupzjtg:false,

			
			qianziobj:{},
			qzIsBegin:{},
			//判断经纪人是否开始进行签字或者进行分享同意阶段
			acceptObj:{},

			//是否需要电子签名签字
            needQianZi:true,

			//当前用户是否同意与全部用户是否同意
            submitISshow:false,
            loginUser:false,

			grlb:'',
            sfyd:"",

			forceNoInfo:false,
			//活动页签需要单独判断 更内容在申请阶段仅允许活动页签和买卖合同保存信息
			hdforceNoInfo:false,
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		this.grInfo = grInfo;
		this.qianZiScan=false
		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			if(this.isChongQing){
				this.needQianZi = true
			}else{
				this.needQianZi = false
			}

			this.init();
		}else{
			await this.$confirm('参数错误!', [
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
	watch:{
		'modulesData.hd.ywxlxh'(nVal,oVal){
			console.log(nVal,oVal)
			this.ywxlChangeFn(nVal);
		}
	},
	methods: {
		//放弃资金托管显示确认书
		giveupclick(data){
			this.giveupzjtg=data
		},
		//新增
		close(data){
			this.qianZiScan=data;
			this.init();
		},
		//初始化tab
		initTabFn(refTab){
			if(this.tabArr.indexOf(refTab)==-1){
				this.tabArr.push(refTab);
			}
			return '';
		},
		//保存信息后回显
		saveInit(){
			this.$loading.show()
			this.hiddenLoadFn(true);
			this.isLoad = true;
			this.tabArr = [];
			this.getDetailDataFn(async ()=>{
				this.getHtFn(()=>{
					this.btnTypeFn();
				})
			})
		},
		//初始化
		async init() {
			if (this.ywxh&&this.ywbh) {
				await this.$loading.show();
				this.hiddenLoadFn(true);
				//这里添加以下调用电子签名签章
				if(this.needQianZi){
                    this.$bit.kaiqiDianZi(this.ywbh)
				}
				this.isLoad = true;
				this.tabArr = [];
				this.newQianZi(async ()=>{
					await this.getYwdyFn(async () => {
						await this.getPageConfigFn(async () => {
							await this.getDetailDataFn(async ()=>{
								await this.getRightHolderConfirmData(async ()=>{
									await this.getHtFn(async ()=>{
										await this.getZjlbFn(async ()=>{
											this.btnTypeFn();
										});
									})
								});
							})
						});
					});
				})
				
			} else {
				await this.$loading.hide();
				await this.$confirm('参数错误,缺少ywxh!', [
					{
						text: '知道了'
					}
				]);
			}
		},
		//根据ywxh获取ywdy 获取是否开始进行同意阶段
		async getYwdyFn(callback) {
			this.acceptObj = await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"query"})
			if(this.acceptObj&&this.acceptObj.yjnr=='1'){
				this.forceNoInfo = true
				this.hdforceNoInfo = true
			}
			
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					//加一个判断如果为更内容就不能修改
					if(this.ywdy.hddy.sjywmc.indexOf('更内容')>=0&&this.ywdy.hddy.hdmc=='申请'){
						this.forceNoInfo = true
					}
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
		//判断签字是否完成
		async newQianZi(callback){
                this.qzIsBegin =  await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
                if(this.qzIsBegin.isExist){
					this.forceNoInfo = true
					this.hdforceNoInfo = true 
                    await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
				    this.qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
				    await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:this.qianziobj.flowId})
                }
			if(callback){
			    callback()
			}
		},
		//开始一个新的签字任务
		async BeginnewQianZi(callback){
                await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
                this.qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
                await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:this.qianziobj.flowId})
			if(callback){
			    callback()
			}
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback, ywxlxh) {
			if (!ywxlxh) {
				ywxlxh = this.ywdy.ywxl[0].ywdyxh;
			}
			await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh, ywxlxh).then(async res => {
				if (res.sort.length > 0) {
					this.pageConfig = res;
					this.configName = this.$bit.returnConfigNameFn(this.pageConfig,this.ywdy.hddy);
					if (callback) {
						callback();
					}
				} else {
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息', [
						{
							text: '知道了'
						}
					]);
				}
			});
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback) {
			if (this.ywbh) {
				await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
					    //这里添加一下同意的判断
						this.submitISshow = true
						res.items.forEach(gr=>{
							if(gr.qllb=='所有权'){
								if(gr.grqch==this.grInfo.grqch&&gr.zjhm==this.grInfo.zjhm){
									if(gr.qlrsfty=='同意'){
										this.loginUser = true
									}
								}
								if(gr.qlrsfty!='同意'){
									this.submitISshow = false
								}
							}
							
						})
						this.confirmData = this.$bit.confirmDataFn(res,this.modulesData,this.ywdy.hddy);
						console.log(this.confirmData)
						if(this.$bit.canEditJDFn(this.modulesData,this.confirmData)||this.$bit.canEditYDFn(this.modulesData,this.confirmData)||this.$bit.canEditFn(this.modulesData,this.confirmData,this.ywdy)){
							console.log(123123)
							this.modulesData = this.$bit.initKDXXFn(this.modulesData);
						}	
						if(callback){
							callback();
						}
					}).catch(async err => {
						console.log(err)
						await this.$loading.hide();
					});
			} else {
				await this.$confirm('缺少业务编号', [
					{
						text: '知道了'
					}
				]);
			}
		},
		//获取业务详情
		async getDetailDataFn(callback){
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.modulesData = await this.$bit.modulesDataFn(res);
				//判断当前登录人的个人类别和是否已登
                this.modulesData.jd_gr.forEach(jd=>{
					if(jd.qllb=='所有权'){
						if(jd.grqch==this.grInfo.grqch&&jd.zjhm==this.grInfo.zjhm){
							this.sfyd = '将登'
                            this.grlb = jd.grlb
						}
					}
                })

                this.modulesData.yd_gr.forEach(yd=>{
					if(yd.qllb=='所有权'){
						if(yd.grqch==this.grInfo.grqch&&yd.zjhm==this.grInfo.zjhm){
							this.sfyd = '已登'
                            this.grlb = yd.grlb
						}
					}
                })
				console.log(88888,this.modulesData)
				this.isFQR = this.$bit.isFQRFn(res,this.ywdy.hddy);
			})
			if (callback) {
				callback();
			}
		},
		//根据ywbh获取合同
		async getHtFn(callback) {
			this.htwh = [];
			this.htyl = [];
			let dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '';
			if(this.$bit.isYDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '已登';
			}
			if(this.$bit.isJDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '将登';
			}
			let sfkbj = (this.confirmData.isFQR=='是'&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'&&this.confirmData.jd_hasty!='是'&&this.confirmData.yd_hasty!='是')?1:0;
			//仅判断买卖业务和买卖抵押业务编辑
			if(this.forceNoInfo&&this.ywdy.hddy.sjywmc.indexOf('更内容')<0){
				sfkbj = 0
			}
			if(this.hdforceNoInfo){
				sfkbj = 0
			}
			await this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj}).then(async res => {
					if (res.htwh) {
						this.htwh = res.htwh ? res.htwh : [];
					}
					if (res.htyl) {
						this.htyl = res.htyl ? res.htyl : [];
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//获取资料上传列表
		async getZjlbFn(callback) {
			this.zjlbData = [];
			await this.$api.getZjList({ywbh: `${this.ywbh}`}).then(async res => {
					this.zjlbData = res.total;
					if (callback) {
						callback();
					} else {
						await this.$loading.hide();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//业务细类change
		async ywxlChangeFn(e){
			if (!this.isLoad&&this.ywbh) {
				console.log('业务细类change')
				await this.$loading.show();
				this.hiddenLoadFn(true);
				this.isLoad = true;
				this.tabArr = [];
				//切换业务细类后重新保存并获取证件列表
				this.modulesData.ywbh = this.ywbh;
				await this.$api.saveData(this.modulesData).then(async res1=>{
					this.ywbh = res1;
					//获取合同
					await this.getPageConfigFn(async () => {
						await this.getDetailDataFn(async ()=>{
							await this.getRightHolderConfirmData(async ()=>{
								await this.getHtFn(async ()=>{
									await this.getZjlbFn(async()=>{
										this.btnTypeFn();
									});
								})
							});
						})
					},e);
					
				}).catch(async err => {
					this.isLoad = false;
					await this.$loading.hide();
				});
			}
		},
		//如果添加了将登人那么必须要先保存信息才能提交管理部门
		changeJD(){
			this.btnType = {
				     backFn:'否',
                    tip: `请确认以上信息,如实无误!`,
                    btns:[
                        {str: `保存信息`,
                            color: '#FF9652',
                            fn: async () => {
                                //保存转入方
                                if(this.modulesData.jd_gr.length<=0){
                                    this.$message.error('至少需要一个转入方')
                                    return false
                                }
                                //转入方保存时需要填写完成才能保存
                                let jd_gr_va = ''
                                this.tabArr.forEach(val=>{
                                    if(val.indexOf('tab_jd_gr')>=0){
                                        jd_gr_va = val
                                    }
                                })
                                if(this.$refs[jd_gr_va]&&this.$refs[jd_gr_va].validate){
                                    if(!this.$refs[jd_gr_va].validate()){
                                        this.tab = jd_gr_va
                                        return false
                                    }
                                }
                                if(this.$refs[jd_gr_va]&&this.$refs[jd_gr_va][0]&&this.$refs[jd_gr_va][0].validate){
                                    if(!this.$refs[jd_gr_va][0].validate()){
                                        this.tab = jd_gr_va
                                        return false
                                    }
                                }
                                
                                //为添加的将登个人添加将登权利
                                this.modulesData.jd_gr.forEach(item=>{
                                    if(item.qllb=='所有权'){
                                        let addql =true
                                        //如果在将登权利里面存在将登个人的信息则不为这个人添加将登信息
                                        this.modulesData.jd_ql.syq.forEach(syq=>{
                                            if(syq.grqch==item.grqch&&syq.zjhm==item.zjhm){
                                                addql = false
                                            }
                                        })
                                        if(addql){
                                            this.$bit.addJDQLFn(this.modulesData,this.ywdy.hddy,item);
                                        }
                                    }
                                })
                                
                                this.$loading.show()
                                this.saveHtcol();//保存合同字段
                                this.$api.saveData(this.modulesData).then(res=>{
                                    this.$loading.hide()
                                    this.$message.success('保存信息成功')
                                    this.$loading.show()
									
                                    this.saveInit();
                                })
                            }
                        },
                    ]
            }
		},
		//按钮判断
		btnTypeFn(){
			this.btnType = {};
			if(this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
				//如果是更内容且未同意阶段或者未开始签字
				if(this.ywdy.hddy.sjywmc.indexOf('更内容')>=0){
					if(!this.qzIsBegin.isExist){
						this.changeBtnFn()
						return false	
					}
					if(this.acceptObj&&this.acceptObj.yjnr!='1'){
						this.changeBtnFn()
						return false	
					}
				}
				//需要电子签名签字的按钮流程
				if(this.needQianZi){
					if(this.grInfo.dwinfo.dwlb=='经纪企业'){
						//先判断签字任务是否开始  开始则判断电子签名签章完成
						if(!this.qzIsBegin.isExist){
							this.btnType = {
								tip: `请确认以上信息,如实无误!`,
								backFn:'否',
								btns:[
									{str: `保存信息`,
										color: '#FF9652',
										fn: async () => {
											//保存转入方
											if(this.modulesData.jd_gr.length<=0){
												this.$message.error('至少需要一个转入方')
												return false
											}
											//转入方保存时需要填写完成才能保存
											let jd_gr_va = ''
											this.tabArr.forEach(val=>{
												if(val.indexOf('tab_jd_gr')>=0){
													jd_gr_va = val
												}
											})
											if(this.$refs[jd_gr_va]&&this.$refs[jd_gr_va].validate){
												if(!this.$refs[jd_gr_va].validate()){
													this.tab = jd_gr_va
													return false
												}
											}
											if(this.$refs[jd_gr_va]&&this.$refs[jd_gr_va][0]&&this.$refs[jd_gr_va][0].validate){
												if(!this.$refs[jd_gr_va][0].validate()){
													this.tab = jd_gr_va
													return false
												}
											}
											
											//为添加的将登个人添加将登权利
											this.modulesData.jd_gr.forEach(item=>{
												if(item.qllb=='所有权'){
													let addql =true
													//如果在将登权利里面存在将登个人的信息则不为这个人添加将登信息
													this.modulesData.jd_ql.syq.forEach(syq=>{
														if(syq.grqch==item.grqch&&syq.zjhm==item.zjhm){
															addql = false
														}
													})
													if(addql){
														this.$bit.addJDQLFn(this.modulesData,this.ywdy.hddy,item);
													}
												}
											})
											//this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"add",yjnr:'签章签字'})
											this.$loading.show()
											this.saveHtcol();//保存合同字段
											this.$api.saveData(this.modulesData).then(res=>{
												this.$loading.hide()
												this.$message.success('保存信息成功')
												this.$loading.show()
												this.showsubmit = true
												this.saveInit();
											})
										}
									},
									{
										str: `开始电子签名`,
										color: '#FF9652',
										fn: async () => {
											if(this.modulesData.jd_gr.length<=0){
												this.$message.error('至少需要一个转入方')
												return false
											}
											if(this.formValidateFn()){
												this.$loading.show()
												this.saveHtcol();//保存合同字段
												this.$loading.show()
												this.$api.saveData(this.modulesData).then(res=>{
													this.$loading.show()
													this.BeginnewQianZi(()=>{
														this.$loading.show()
														this.init()
													})
												})
											}
										
										}
									},
								]
							}
						}//判断是否双方是否完成电子签名签章
						else if(this.qianziobj.isFinish == true){
							this.btnType = {
									backFn:'否',
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{str: `提交管理部门`,
											color: '#FF9652',
											fn: async () => {
												if(this.formValidateFn()){
													this.$loading.show()
													this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
														await this.$loading.hide();
														await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
																	await this.$bit.router.replace('/index');
																}
															}
														]);
													})
												}
											
											}
										},
									]
							}
						}else{
							this.btnType = {
								backFn:'否',
								tip: `请确认以上信息,如实无误!`,
								btns:[
									{str: `分享签字二维码给买卖双方`,
										color: '#FF9652',
										fn: async () => {
											if(this.formValidateFn()){
												let shareConfig={
														config1: `扫码确认买卖业务信息:`,
														config2: '有待签署的文件',
														config11: '业务编号:',
														config22: this.ywbh,
														config3: `请您确认签字信息是否无误`
													}
												this.$bit.shareCodeFn(shareConfig, '/detail_new_zjr', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
											}
										}
									},
								]
							}
						}
					}

					if(this.grInfo.dwinfo.dwlb=='有房家庭') {
						//开启了电子签名签章且未完成电子签名签章显示按钮
						if(this.qzIsBegin.isExist&&!this.qianziobj.isFinish){
							this.btnType = {
								backFn:'否',
								tip: `请确认以上信息,如实无误!`,
								btns:[
									{str: `前往电子签字页面`,
										color: '#FF9652',
										fn: async () => {
											if(this.formValidateFn()){
												this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh}})
											}
										}
									},
								]
							}
						}
					}
				//不需要电子签名签字的按钮流程
				}else{
					if(this.grInfo.dwinfo.dwlb=='经纪企业'){
						if(this.acceptObj&&this.acceptObj.yjnr=='1'){
							if(this.submitISshow){
                                this.btnType = {
									backFn:'否',
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{str: `提交管理部门`,
											color: '#FF9652',
											fn: async () => {
												if(this.formValidateFn()){
													this.$loading.show()
													this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
														await this.$loading.hide();
														await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
																	await this.$bit.router.replace('/index');
																}
															}
														]);
													})
												}
											
											}
										},
									]
								}
							}else{
								this.shareCodeBtnFn()
							}
						}else{
							this.btnType = {
								tip: `请确认以上信息,如实无误!`,
								backFn:'否',
								btns:[
									{str: `保存信息`,
										color: '#FF9652',
										fn: async () => {
											//保存转入方
											if(this.modulesData.jd_gr.length<=0){
												this.$message.error('至少需要一个转入方')
												return false
											}
											//转入方保存时需要填写完成才能保存
											let jd_gr_va = ''
											this.tabArr.forEach(val=>{
												if(val.indexOf('tab_jd_gr')>=0){
													jd_gr_va = val
												}
											})
											if(this.$refs[jd_gr_va]&&this.$refs[jd_gr_va].validate){
												if(!this.$refs[jd_gr_va].validate()){
													this.tab = jd_gr_va
													return false
												}
											}
											if(this.$refs[jd_gr_va]&&this.$refs[jd_gr_va][0]&&this.$refs[jd_gr_va][0].validate){
												if(!this.$refs[jd_gr_va][0].validate()){
													this.tab = jd_gr_va
													return false
												}
											}
											
											//为添加的将登个人添加将登权利
											this.modulesData.jd_gr.forEach(item=>{
												if(item.qllb=='所有权'){
													let addql =true
													//如果在将登权利里面存在将登个人的信息则不为这个人添加将登信息
													this.modulesData.jd_ql.syq.forEach(syq=>{
														if(syq.grqch==item.grqch&&syq.zjhm==item.zjhm){
															addql = false
														}
													})
													if(addql){
														this.$bit.addJDQLFn(this.modulesData,this.ywdy.hddy,item);
													}
												}
											})
											//this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"add",yjnr:'签章签字'})
											this.$loading.show()
											this.saveHtcol();//保存合同字段
											this.$api.saveData(this.modulesData).then(res=>{
												this.$loading.hide()
												this.$message.success('保存信息成功')
												this.$loading.show()
												this.showsubmit = true
												this.saveInit();
											})
										}
									},
									{
										str: `开始邀请买卖双方同意`,
										color: '#FF9652',
										fn: async () => {
											if(this.modulesData.jd_gr.length<=0){
												this.$message.error('至少需要一个转入方')
												return false
											}
											if(this.formValidateFn()){
												this.$loading.show()
												this.saveHtcol();//保存合同字段
												this.$loading.show()
												await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"add",yjnr:'1'})
												this.$api.saveData(this.modulesData).then(res=>{
													this.$loading.show()
													this.init()
												})
											}
										
										}
									},
								]
							}
						}
					}
					if(this.grInfo.dwinfo.dwlb=='有房家庭'){
						if(this.acceptObj&&this.acceptObj.yjnr=='1'){
							if(!this.submitISshow){
								if(this.loginUser){
									this.shareCodeBtnFn()
								}else{
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										backFn:'否',
										btns:[{
												str: `同意`,color: '#FF9652',backFn:'否',fn: async () =>{
													await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
														await this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'所有权',grlb:this.grlb}).then(async res4=>{
															await this.$loading.hide();
															await this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
																await this.$bit.router.replace('/list_history');
															}}])
														})
													})
												}
											}]
									}
								}
							}
						}else{
                            this.btnType = {tip: `请确认以上信息,如实无误!`,backFn:'否', btns:[{str: `请等待经纪企业填写信息`,color: '#FF9652',}]}
						}
					}
				}
				
				
            }
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight+60}px)`;
				this.loadOnceFn();
			},0)
			this.$loading.hide();
		},
		changeBtnFn(){
			//同意方法
			let saveinfo = {str: `保存信息`,
								color: '#FF9652',
								fn: async () => {
									this.$loading.show()
									this.saveHtcol();//保存合同字段
									this.$api.saveData(this.modulesData).then(res=>{
										this.$loading.hide()
										this.$message.success('保存信息成功')
										this.$loading.show()
										this.showsubmit = true
										this.saveInit();
									})
								}
							}
			//签字方法
		    let qianzi = {
							str: `开始电子签名`,
							color: '#FF9652',
							fn: async () => {
								if(this.formValidateFn()){
									this.$loading.show()
									this.saveHtcol();//保存合同字段
									this.$loading.show()
									this.$api.saveData(this.modulesData).then(res=>{
										this.$loading.show()
										this.BeginnewQianZi(()=>{
											this.$loading.show()
											this.init()
										})
									})
								}
							}
					    }
			//同意的方法
			let tongyi = {
							str: `开始邀请买卖双方同意`,
							color: '#FF9652',
							fn: async () => {
								if(this.formValidateFn()){
									this.$loading.show()
									this.saveHtcol();//保存合同字段
									this.$loading.show()
									await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"add",yjnr:'1'})
									this.$api.saveData(this.modulesData).then(res=>{
										this.$loading.show()
										this.init()
									})
								}
							
							}
						}
			this.btnType = {tip: `请确认以上信息,如实无误!`,backFn:'否',btns:[]}
            if(this.needQianZi){
				//如果存在中介机构就让中介来开始电子签名签章
                if(this.modulesData.zjr.length>0){
					if(this.grInfo.dwinfo.dwlb=='经纪企业'){
                        this.btnType.btns.push(saveinfo)
						this.btnType.btns.push(qianzi)
					}
				}else{
                    if(this.grInfo.dwinfo.dwlb=='有房家庭'){
						this.btnType.btns.push(saveinfo)
						this.btnType.btns.push(qianzi)
					}
				}
			}else{
                if(this.modulesData.zjr.length>0){
					if(this.grInfo.dwinfo.dwlb=='经纪企业'){
                        this.btnType.btns.push(saveinfo)
						this.btnType.btns.push(tongyi)
					}
				}else{
                    if(this.grInfo.dwinfo.dwlb=='有房家庭'){
						this.btnType.btns.push(saveinfo)
						this.btnType.btns.push(tongyi)
					}
				}
			}
            console.log(this.btnType)
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight+60}px)`;
				this.loadOnceFn();
			},0)
			this.$loading.hide();
		},
		//将录入的家庭成员保存到 modulesData 并保存合同
		async saveDataFn(){
			Object.keys(this.$refs).forEach(async key=>{
				if(this.$refs[key]){
					if(this.$refs[key].dealJtcyFn){
						await this.$refs[key].dealJtcyFn();
					}
					if(this.$refs[key].saveHtNolog){
						await this.$refs[key].saveHtNolog();
						await this.$loading.show();
					}
				}
				if(this.$refs[key]&&this.$refs[key][0]){
					if(this.$refs[key][0].dealJtcyFn){
						await this.$refs[key][0].dealJtcyFn();
					}
					if(this.$refs[key][0].saveHtNolog){
						await this.$refs[key][0].saveHtNolog();
						await this.$loading.show();
					}
				}
			})
		},
		//表单验证
		formValidateFn(validate){
			if(validate == void 0){validate = false}
			if(validate){
				return validate;
			}else{
				let returnValidate = true;
				let falseTab = null;
				if(this.tabArr.length>0){
					this.tabArr.forEach(val=>{
                        console.log(val)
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
		async loadOnceFn(){
			if(this.tabArr.length>0){
				let tabchange = this.tab
				await this.$loading.show();
				let count = 1;
				let timer = setInterval(async ()=>{
					await this.$loading.show();
					count++;
					this.tab = `${this.tabArr[count-1]}`;
					if(count==this.tabArr.length){
						this.tab = `${this.tabArr[0]}`;
					}
					if(count>this.tabArr.length+2){
						clearInterval(timer);
						this.tab = tabchange
						this.hiddenLoadFn(false);
						await this.$loading.hide();
					}
				},150)
			}else{
				this.hiddenLoadFn(false);
			}
		},
		//保存合同信息
		async saveHtcol(){
			try {
				if(this.$refs['tab_htwh_0']){
					this.$refs['tab_htwh_0'][0].saveHtNolog()
				}
			}catch (err){

			}
		},

		//分享二维码按钮方法
        shareCodeBtnFn(){
            this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    backFn:'否',
                    btns:[
                        {
                            str: `分享确认二维码`,
                            color: '#FF9652',
                            fn: async () =>{
                                let shareConfig={
                                        config1: `扫码前往同意确认页面:`,
                                        config2: '有待确认信息的业务',
                                        config11: '业务编号:',
                                        config22: this.ywbh,
                                        config3: `请您确认相关业务信息是否无误`
                                        }
                                this.$bit.shareCodeFn(shareConfig, '/detail_new_zjr', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                            }
                        },
                      
                    ]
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
</style>
