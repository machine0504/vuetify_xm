<template>
	<div class="page-validatecode" ref="pageValidatecode" v-if="!isLoad">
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
							<hd2 notitle :ref="`tab_hd_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></hd2>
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
							<ydF2 notitle :ref="`tab_yd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydF2>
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
							<ydGr2 notitle :ref="`tab_yd_gr_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydGr2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 家庭详情 -->
			<!-- <template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="grInfo.dwinfo.dwlb.indexOf('有房家庭')!==-1">
					<v-tab :href="`#tab_jtcy_0`">
						<span>家庭成员</span>
						<span class="bit-hidden">{{initTabFn(`tab_jtcy_0`)}}</span>
					</v-tab>
					<v-tab-item :value="`tab_jtcy_0`">
						<homedataxf :addmember="ywdy.hddy.hdwzh == '首活动'" :ref="`tab_jtcy_0`" :data="modulesData" :hddy="ywdy.hddy"></homedataxf>
					</v-tab-item>
				</template>
			</template> -->
			
			<!-- 将登人 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'jd_gr'&&modulesData.jd_gr.length>0">
						<v-tab :href="`#tab_jd_gr_${index}`" :key="'index_jd_gr' + index">
							<span>{{configName.group_jd_gr_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_jd_gr_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_jd_gr_${index}`" :key="'index_jd_gr' + index">
							<jdGr2 notitle :ref="`tab_jd_gr_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdGr2>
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
							<jdQl2 notitle :ref="`tab_jd_ql_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdQl2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 合同维护 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template>
					<template v-for="(ht, index) in htwh">
						<v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
							<span>{{ht.mc}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_htwh_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
							<template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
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
			
			<!-- 合同预览 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template>
					<template v-for="(ht, index) in htyl">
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
			
			<!-- 水电气 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="$bitconfig.showGH(ywdy.hddy)">
					<template>
						<v-tab :href="`#tab_gh_0`">
							<span>水电气</span>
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
							<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :data="modulesData" :confirm="confirmData" :hddy="ywdy.hddy"></up-load>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- ems -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="$bitconfig.showEMS(ywdy.hddy,confirmData)&&modulesData.kdxx.length>0">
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
		
		<!-- 意见内容 -->
		<template>
			<v-dialog v-model="yjData.show">
				<v-card outlined>
					<v-card-text class="pa-2">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2 pt-2" cols="12" sm="12" md="12" lg="12">
								<v-textarea class="mb-1" auto-grow hide-details outlined rows="5" placeholder="请输入不同意的原因!" v-model="yjData.yjnr"></v-textarea>
							</v-col>
							<v-col class="pa-0 px-0 pt-3" cols="12" sm="12" md="12" lg="12" style="display: flex;justify-content: center;align-items: center;">
								<v-btn class="px-5 mx-2" large min-width="100" color="error" @click="yjData.show = false">取消</v-btn>
								<v-btn class="px-5 mx-2" large min-width="100" color="primary" @click="ywDisagree">提交意见></v-btn>
							</v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</v-dialog>
		</template>
		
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
import scan from '@/components/modules/scan.vue';
import { updateContractContentTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import { updateContractContent } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import notice from '@/components/notice/notice.vue';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { hd2,jdGr2,jdQl2,jdF2,ydF2,ydGr2,ydQl2,btn,htwh,htcol,htyl,upLoad,ems,scan },
	data() {
		return {
			tabArr:[],
			tab:'',
			updateContractContent,
			updateContractContentTb,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad: true,
			pageConfig: null,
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
			autofill:'',
			yjData: {
				show: false,
				yjnr: ''
			},
			//新增
			qianZiScan:false,
			grType:null,
			signType:null,
			isXingTai: window.baseConfig.versionType.indexOf('邢台') != -1,
		};
	},
	async created() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		this.grInfo = grInfo;
		this.qianZiScan=false
		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			this.autofill = this.$route.query.autofill?this.$route.query.autofill:'';
			await this.init();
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
			this.ywxlChangeFn(nVal);
		}
	},
	methods: {
		//新增
		close(data){
			this.qianZiScan=data;
			this.$bit.router.replace('/list_history');
		},
		//初始化tab
		initTabFn(refTab){
			if(this.tabArr.indexOf(refTab)==-1){
				this.tabArr.push(refTab);
			}
			return '';
		},
		//初始化
		async init() {
			if (this.ywxh&&this.ywbh) {
				await this.$loading.show();
				this.hiddenLoadFn(true);
				this.isLoad = true;
				this.tabArr = [];
				this.yjData = {
					show: false,
					yjnr: ''
				};
				await this.getYwdyFn(async () => {
					await this.getPageConfigFn(async () => {
						await this.$bit.scanValidateFn(this.ywdy.hddy,this.autofill).then(async res=>{
							await this.getDetailDataFn(async ()=>{
								await this.getRightHolderConfirmData(async ()=>{
									await this.getHtFn(async ()=>{
										await this.getZjlbFn(async ()=>{
											this.btnTypeFn();
										});
									})
								});
							})
						})
					});
				});
			} else {
				await this.$loading.hide();
				await this.$confirm('参数错误,缺少ywxh!', [
					{
						text: '知道了'
					}
				]);
			}
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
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
						this.confirmData = this.$bit.confirmDataFn(res,this.modulesData,this.ywdy.hddy);
						this.confirmData.isValidatecode = true;
						if(callback){
							callback();
						}
					}).catch(async err => {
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
				let indexModulesData = await this.$bit.modulesDataFn(res,this.ywdy.hddy);
				indexModulesData.sfsmjrjd = '是';
				//获取联系信息
				await this.$bit.getLxxxFn(indexModulesData,this.ywdy.hddy).then(async(resModulesData)=>{
					this.modulesData = this.autofillFn(resModulesData);
					this.modulesData = this.$bit.initKDXXFn(this.modulesData);
					//银行扫码后先自动保存一次
					if(this.autofill=='jd_dyq'&&this.ywdy.hddy.hdczqllb=='抵押权'){
						await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res1=>{
							this.ywbh = res1;
							await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res2=>{
								this.modulesData = await this.$bit.modulesDataFn(res2,this.ywdy.hddy);
								if (callback) {
									callback();
								}
							})
						})
					}else{
						if (callback) {
							callback();
						}
					}
				})
				
			})
		},
		//根据ywbh获取合同
		async getHtFn(callback) {
			let fillGR = this.autofill.split('_')[0];
			let fillQL = this.autofill.split('_')[1];
			this.htwh = [];
			this.htyl = [];
			let dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '';
			let sfkbj = '';
			if(fillGR == 'yd'){
				ydjd = '已登';
				sfkbj = 0;
			}
			if(fillGR == 'jd'){
				ydjd = '将登';
				sfkbj = 1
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
		//按钮判断
		async btnTypeFn(){			
			this.btnType = {};
			let shareConfigzl = '' 
			try {
				shareConfigzl = this.modulesData.yd_f.zhlist[0].hlist[0].zl
			} catch (error) {
				shareConfigzl = this.modulesData.yd_f.zl
			}
			let shareConfig1={
				config1: '坐落:',
				config2: shareConfigzl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请共有人使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
			}
			let shareConfig2={
				config1: '坐落:',
				config2: shareConfigzl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.jdStr}使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
			}
			let shareConfig3={
				config1: '坐落:',
				config2: shareConfigzl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.ydStr}使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
			}
			console.log('同意状态:',this.confirmData,this.modulesData)
			
			// 商品期房
			if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1||this.ywdy.hddy.ywdyxh=='92300'||this.ywdy.hddy.ywdyxh=='82055'){
				//判断当前业务是否可扫码
				if(this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动'){
					if (this.autofill && this.autofill.indexOf('_') != -1){
						let fillGR = this.autofill.split('_')[0];
						let fillQL = this.autofill.split('_')[1];
						let canValidateCode = false;
						let sfyd,qllb,grlb;
						if (this.ywdy.hddy.hdczqllb == '所有权') {
							if (fillQL.indexOf('syq') != -1) {
								canValidateCode = true;
								qllb = '所有权';
								sfyd = fillGR=='jd'?'将登':fillGR=='yd'?'已登':'';
								grlb = fillGR=='jd'?'受让方':fillGR=='yd'?'出让方':'';
							}
						} else if (this.ywdy.hddy.hdczqllb == '抵押权') {
							if (fillQL.indexOf('dyq') != -1) {
								canValidateCode = true;
								qllb = '抵押权';
								sfyd = fillGR=='jd'?'将登':fillGR=='yd'?'已登':'';
								grlb = fillGR=='jd'?'抵押权人':fillGR=='yd'?'抵押人':'';
							}
						} else if (this.ywdy.hddy.hdczqllb == '用益权') {
							if (fillQL.indexOf('yyq') != -1) {
								canValidateCode = true;
								qllb = '用益权';
								sfyd = fillGR=='jd'?'将登':fillGR=='yd'?'已登':'';
								grlb = fillGR=='jd'?'承租方':fillGR=='yd'?'出租方':'';
							}
						} else if (this.ywdy.hddy.hdczqllb == '限制权') {
							if (fillQL.indexOf('xzq') != -1) {
								canValidateCode = true;
								qllb = '用益权';
								sfyd = fillGR=='jd'?'将登':fillGR=='yd'?'已登':'';
								grlb = fillGR=='jd'?'限制方':fillGR=='yd'?'被限制方':'';
							}
						}
						if(canValidateCode){
							if(fillGR=='yd'&&this.$bit.isYDFn(this.modulesData,this.ywdy.hddy)=='是'){
								this.btnType = {
									tip: '请确认以上信息,如实无误!',
									btns: [
										{
											str: '不同意',
											color: 'error',
											fn: async () => {
												await this.disagreeDialogShow('yd');
											}
										},
										{
											str: `同意`,
											color: 'primary',
											fn: async () => {
												if(this.formValidateFn()){
												//pc下签字
													if(this.$bit.deviceType=='PC'&&!this.isXingTai){
														await this.$loading.show();
														this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
															await this.$loading.hide();
															this.qianZiScan=true
															this.signType=0
															this.grType={sfyd,qllb,grlb}
														})
													}
													else{
														await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
															await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																await this.$bit.ywConfirm(this.ywbh,{sfyd,qllb,grlb}).then(async res4=>{
																	updateContractContent(this.ywbh);//异步更新合同 
																	await this.$loading.hide();
																	await this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
																		await this.$bit.router.replace('/list_history');
																	}}])
																})
															})
														})
													}
												}	
											}
										}
									]
								}; 
							}
							if(fillGR=='jd'){
								if(fillQL=='dyq'){
									if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
										this.btnType = {
											tip: '请确认以上信息,如实无误!',
											btns: [
												{
													str: '不同意',
													color: 'error',
													fn: async () => {
														await this.disagreeDialogShow('jd');
													}
												},
												{
													str: '同意',
													color: 'primary',
													fn: async () => {
														if(this.formValidateFn()){
															//pc下签字
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																await this.$loading.show();
																this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	await this.$loading.hide();
																	this.qianZiScan=true
																	this.signType=0
																	this.grType={sfyd,qllb,grlb}
																})
															}
															else{
																await this.saveDataFn();
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$bit.ywConfirm(this.ywbh,{sfyd,qllb,grlb}).then(async res4=>{
																			updateContractContent(this.ywbh);//异步更新合同
																			await this.$loading.hide();
																			await this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
																				await this.$bit.router.replace('/list_history');
																			}}])
																		})
																	})
																})
															}
														}		
													}
												}
											]
										};
									}else if(this.confirmData.isJDXgr=='是'){
										this.btnType = {
											tip: '请确认以上信息,如实无误!',
											btns: [
												{
													str: '保存',
													color: '#FF9652',
													fn: async () => {
														await this.$loading.show();
														await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
															await this.$loading.hide();
															await this.$confirm('保存成功!',[{text:'知道了',onPress:async ()=>{
																await this.$bit.router.replace('/list_history');
															}}])
														})
													}
												},
												{
													str: `分享二维码给${this.configName.ydStr}`,
													color: '#FF9652',
													fn: async () => {
															if(this.formValidateFn()){
															//pc下签字
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																await this.$loading.show();
																this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	await this.$loading.hide();
																	this.qianZiScan=true
																	this.signType=0
																	this.grType={sfyd,qllb,grlb}
																})
															}
															else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$bit.ywConfirm(this.ywbh,{sfyd,qllb,grlb}).then(async res4=>{
																			updateContractContent(this.ywbh);//异步更新合同
																			await this.$loading.hide();
																			await this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
																				this.$bit.shareCodeFn(shareConfig3, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`,false);
																			}}])
																		})
																	})
																})
															}
														}	
													}
												}
											]
										}; 
									}else{
										this.btnType = {
											tip: '请确认以上信息,如实无误!',
											btns: [
												{
													str: '保存',
													color: '#FF9652',
													fn: async () => {
														await this.$loading.show();
														await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
															await this.$loading.hide();
															await this.$confirm('保存成功!',[{text:'知道了',onPress:async ()=>{
																await this.$bit.router.replace('/list_history');
															}}])
														})
													}
												}
											]
										}; 
									}
									
								}else{
									if(window.baseConfig.versionType.indexOf('铜陵')!=-1&&this.ywxh=='92300'){
										if(this.confirmData.isJD=='是'){
											this.btnType = {
												tip: '请确认以上信息,如实无误!',
												btns: [
																										{
														str: '不同意',
														color: 'error',
														fn: async () => {
															await this.disagreeDialogShow('jd');
														}
													},
													{
														str: '同意',
														color: 'primary',
														fn: async () => {
															await this.saveDataFn();
															if(this.formValidateFn()){
																this.kyFn(()=>{
																	this.popNoticeFn(async()=>{
																		//pc下签字
																		//20240924 zls让添加康养操作
																		if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																			await this.$loading.show();
																			this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																				await this.$loading.hide();
																				this.qianZiScan=true
																				this.signType=0
																				this.grType={sfyd,qllb,grlb}
																			})
																		}else{
																			await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																				await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																					await this.$loading.show();
																					await updateContractContentTb(this.ywbh);
																					await this.$bit.ywConfirm(this.ywbh,{sfyd,qllb,grlb}).then(async res4=>{
																						await this.$loading.hide();
																						await this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
																							await this.$bit.router.replace('/list_history');
																						}}])
																					})
																				})
																			})
																		}
																	})
																})
															}		
														}
													}
												]
											}; 
										}
									}else{
										this.btnType = {
											tip: '请确认以上信息,如实无误!',
											btns: [
												{
													str: '不同意',
													color: 'error',
													fn: async () => {
														await this.disagreeDialogShow('jd');
													}
												},
												{
													str: '同意',
													color: 'primary',
													fn: async () => {
														await this.saveDataFn();
														if(this.formValidateFn()){
															this.kyFn(()=>{
																this.popNoticeFn(async()=>{
																	//pc下签字
																	//20240924 zls让添加康养操作
																	if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																		await this.$loading.show();
																		this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																			await this.$loading.hide();
																			this.qianZiScan=true
																			this.signType=0
																			this.grType={sfyd,qllb,grlb}
																		})
																	}else{
																		await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																			await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																				await this.$loading.show();
																				await updateContractContentTb(this.ywbh);
																				await this.$bit.ywConfirm(this.ywbh,{sfyd,qllb,grlb}).then(async res4=>{
																					await this.$loading.hide();
																					await this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
																						await this.$bit.router.replace('/list_history');
																					}}])
																				})
																			})
																		})
																	}
																})
															})
														}		
													}
												}
											]
										}; 
									}
								}
							}
						}else{
							await this.$loading.hide();
							await this.$confirm('二维码无效!', [
								{
									text: '知道了',
									onPress: () => {
										this.$bit.router.back();
									}
								}
							]);
						}	
					}
				}else{
					await this.$loading.hide();
					await this.$confirm('二维码已失效!', [
						{
							text: '知道了',
							onPress: () => {
								this.$bit.router.back();
							}
						}
					]);
				}
			}
			
			if(this.versionType.indexOf('北海')>=0&&(this.$route.query.cancel&&this.$route.query.cancel==='cancel')){
				let sfyd = ''
				let qllb = '所有权'
				let grlb= ''
				let shouwbtn = false
				this.modulesData.jd_gr.forEach(item=>{
					if(item.zjhm==this.grInfo.zjhm){
						sfyd = '将登'
						grlb = '受让方'
						shouwbtn = true
					}
				})
				this.modulesData.yd_gr.forEach(item=>{
					if(item.zjhm==this.grInfo.zjhm){
						sfyd = '已登'
						grlb = '出让方'
						shouwbtn = true
					}
				})
                this.btnType = {
					tip:'确认同意删除该笔存量房买卖业务!',
					btns:[
						{
							str: `同意删除`,
							color: '#FF9652',
							fn: async () => {
								if(this.$bit.deviceType=='PC'){
									this.cancel= 'cancel'
                                    this.qianZiScan=true
									this.signType=0
									this.grType={sfyd,qllb:'所有权',grlb}
								}else{
									this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res=>{
										let sfyd = ''
										let qllb = '所有权'
										let grlb= ''
										this.modulesData.jd_gr.forEach(item=>{
											if(item.zjhm==this.grInfo.zjhm){
												sfyd = '将登'
												grlb = '受让方'
											}
										})
										this.modulesData.yd_gr.forEach(item=>{
											if(item.zjhm==this.grInfo.zjhm){
												sfyd = '已登'
												grlb = '出让方'
											}
										})
										await this.$loading.show();
										await this.$bit.ywConfirm(this.ywbh,{sfty:'撤件同意',sfyd,qllb,grlb}).then(async res1=>{
												this.$loading.show()
												let sfty = await this.$http.get('/validate/validate/is/agree?ywbh='+this.ywbh)
												if(sfty&&!sfty.isPass){
													this.$message.success('同意成功')
                                                    this.$bit.router.replace('/list_history')
												}else{
													await this.$api.ywCancel({ ywbh: this.ywbh, hddyxh: this.hddyxh })
													this.$message.success('业务已删除完成')
													this.$bit.router.replace('/index')
												}
												
											
										})
									})
									
								}
								
							}
						},
					]
				}
				if(!shouwbtn){
					this.btnType.btns = []
				}
			}
			this.confirmData.isFQR = '是'
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.pageValidatecode.style.height = `calc(100% - ${btnHeight+60}px)`;
				this.loadOnceFn();
			},0)
			this.$loading.hide();
		},
		//20230201 邢台期房康养添加弹框
		kyFn(callbac){
			if(this.versionType.indexOf('邢台')!=-1){
				let showky = 1
				let addressIsTrue = false
                //判断地点
				
				if(this.grInfo.zjhm.substr(0, 2) == '11'||this.grInfo.zjhm.substr(0, 2) == '44'||this.grInfo.zjhm.substr(0, 2) == '13'){
					addressIsTrue = true
				}
				//判断性别
				const sexInfo = parseInt(this.grInfo.zjhm.charAt(16), 10);
				let sex =''
				if (sexInfo % 2 === 0) {
					sex = 1; // 女性
				} else {
					sex = 2; // 男性
				}

				//计算年龄
				const today = new Date();
				const birthDateString = this.grInfo.zjhm.substring(6, 14); // 提取出生日期字符串
				const birthDate = new Date(
					birthDateString.substring(0, 4), // 年
					parseInt(birthDateString.substring(4, 6)) - 1, // 月（月份从0开始计数）
					birthDateString.substring(6, 8) // 日
				);
				let age = today.getFullYear() - birthDate.getFullYear();
				// 获取今年的“生日”
				const thisYearBirthday = new Date(
					today.getFullYear(),
					birthDate.getMonth(),
					birthDate.getDate()
				);
				// 如果今天的日期还没过今年的生日，则年龄减1
				if (today < thisYearBirthday) {
					age--;
				}

				if(sex == 1 && age>55&&addressIsTrue){
					showky = 2
				}
				if(sex == 2 && age>60&&addressIsTrue){
					showky = 2
				}
				if(sex == 1 && age<=55&&addressIsTrue){
					showky = 3
				}
				if(sex == 2 && age<=60&&addressIsTrue){
					showky = 3
				}
				
				if(this.modulesData.hd.gfmd!=''&&this.modulesData.hd.gfmd!=null&&this.modulesData.hd.gfmd!=undefined){
					showky = 1
				}
				
                if(this.ywdy.hddy.sjywmc.indexOf('注销')==-1&&this.ywdy.hddy.sjywmc.indexOf('期房')!=-1&&this.ywdy.hddy.hdczqllb=='所有权'){
					if(showky == 1){
						if(callbac){callbac()}
					}
					if(showky == 2){
                        this.$confirm('购房目的是否为康养!', [
						    {
								text: '否',
								onPress: async () => {
									try {
										this.modulesData.hd.gfmd = 2
										if(callbac){callbac()}
									} catch (error) {
										if(callbac){callbac()}
									}
								}
							},
							{
								text: '是',
								onPress: async () => {
									try {
										this.modulesData.hd.gfmd = 1
										if(callbac){callbac()}
									} catch (error) {
										if(callbac){callbac()}
									}
								
								}
							}
						])
					}
					if(showky==3){
						this.$confirm('购房目的是否为父母康养!', [
						    {
								text: '否',
								onPress: async () => {
									try {
										this.modulesData.hd.gfmd = 2
										if(callbac){callbac()}
									} catch (error) {
										if(callbac){callbac()}
									}
								}
							},
							{
								text: '是',
								onPress: async () => {
									try {
										this.modulesData.hd.gfmd = 1
										if(callbac){callbac()}
									} catch (error) {
										if(callbac){callbac()}
									}
								}
							}
						])
					}
                
				}else{
					if(callbac){callbac()}
				}
			}else{
				if(callbac){callbac()}
			}
		},
		//20230201 邢台期房买卖 需要弹出提示
		popNoticeFn(callbac){
			if(this.versionType.indexOf('邢台')!=-1){
				if(this.ywdy.hddy.sjywmc.indexOf('注销')==-1&&this.ywdy.hddy.sjywmc.indexOf('期房')!=-1&&this.ywdy.hddy.hdczqllb=='所有权'){
					this.$popNotice({title:'重 要 提 示',type:'xtqfmm'},async()=>{
						if(callbac){callbac()}
					})
				}else{
					if(callbac){callbac()}
				}
			}else{
				if(callbac){callbac()}
			}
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
				await this.$loading.show();
				let count = 1;
				this.hiddenLoadFn(true);
				let timer = setInterval(async ()=>{
					await this.$loading.show();
					count++;
					this.tab = `${this.tabArr[count-1]}`;
					if(count==this.tabArr.length){
						this.tab = `${this.tabArr[0]}`;
					}
					if(count>this.tabArr.length+2){
						clearInterval(timer);
						this.hiddenLoadFn(false);
						await this.$loading.hide();
					}
				},150)
			}else{
				this.hiddenLoadFn(false);
			}
		},
		
		//添加当前人
		autofillFn(modulesData,hddy){
			let returnData = modulesData;
			if (this.autofill && this.autofill.indexOf('_') != -1){
				let fillGR = this.autofill.split('_')[0];
				let fillQL = this.autofill.split('_')[1];
				if(fillGR == 'jd'){
					//注销 更内容业务不能添加人
					if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1||this.ywdy.hddy.sjywmc.indexOf('更内容')!=-1){
						console.log('注销 更内容不添加将登')
					}else{
						if(this.$bit.isJDFn(returnData,this.ywdy.hddy)=='否'){
							console.log('添加将登')
							returnData = this.$bit.addJDGRFn(returnData,this.ywdy.hddy);
							returnData = this.$bit.addJDQLFn(returnData,this.ywdy.hddy,this.grInfo);
						}
					}	
					if(this.$bit.isJDFn(returnData,this.ywdy.hddy)=='是'&&this.grInfo.dwinfo.dwlb.indexOf('有房家庭')==-1){
						console.log('添加将登代理人')
						returnData = this.$bit.addDLRFn(returnData,this.ywdy.hddy,'jd');
					}
				}else if(fillGR == 'yd'){
					if(this.$bit.isYDFn(returnData,this.ywdy.hddy)=='是'&&this.grInfo.dwinfo.dwlb.indexOf('有房家庭')==-1){
						console.log('添加已登代理人')
						returnData = this.$bit.addDLRFn(returnData,this.ywdy.hddy,'yd');
					}	
				}
			}
			return returnData;
		},
		//不同意弹框
		async disagreeDialogShow(type) {
			await document.activeElement.blur();
			this.yjData.type = type;
			this.yjData.show = true;
		},
		//不同意
		async ywDisagree(){
			await document.activeElement.blur();
			if(this.yjData.yjnr != '' && this.yjData.yjnr != ' ' && this.yjData.yjnr != null && this.yjData.yjnr != undefined){
				await this.$loading.show();
				this.yjData.type = null;
				this.yjData.show = false;
				await this.$loading.show();
				let sfyd,qllb,grlb;
				if (this.autofill == 'jd_syq') {
					sfyd = '将登';
					qllb = '所有权';
					grlb = '受让方';
				} else if (this.autofill == 'jd_dyq') {
					sfyd = '将登';
					qllb = '抵押权';
					grlb = '抵押权人';
				} else if (this.autofill == 'jd_yyq') {
					sfyd = '将登';
					qllb = '用益权';
					grlb = '承租方';
				} else if (this.autofill == 'jd_xzq') {
					sfyd = '将登';
					qllb = '限制权';
					grlb = '被限制方';
				} else if (this.autofill == 'yd_syq') {
					sfyd = '已登';
					qllb = '所有权';
					grlb = '出让方';
				} else if (this.autofill == 'yd_dyq') {
					sfyd = '已登';
					qllb = '抵押权';
					grlb = '抵押人';
				} else if (this.autofill == 'yd_yyq') {
					sfyd = '已登';
					qllb = '用益权';
					grlb = '出租方';
				} else if (this.autofill == 'yd_xzq') {
					sfyd = '已登';
					qllb = '限制权';
					grlb = '限制方';
				}
				await this.$api.ywDisagree({ 
					ywbh: this.ywbh, 
					sfty: '不同意', 
					yjnr: this.yjData.yjnr, 
					...{ sfyd, qllb, grlb } 
					}).then(async res=>{
						await this.$loading.hide();
						await this.$confirm('提交成功', [
							{
								text: '知道了',
								onPress: async () => {
									await this.$bit.router.back();
								}
							}
						]);
				})
			}else{
				await this.$message.warning('请输入不同意的原因!');
			}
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
		}
		
		
		
	}
};
</script>
<style lang="scss" scoped>
.page-validatecode{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
</style>
