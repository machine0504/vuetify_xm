<template>
	<div class="page-applyzy" v-if="!isLoad">
		<notice ref="notice" v-if="ywdy.hddy.hdwzh=='首活动'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1" text="温馨提示:提交管理部门审核后,购房人再交款"></notice>
		<div v-if="ywdy.hddy.hdwzh=='首活动'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1" style="width: 100%;height: 21px;"></div>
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
		   >
			 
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
			
			<!-- 合同维护 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(ht, index) in htwh">
					<template>
						<v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
							<span>{{ht.mc}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_htwh_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
							<template v-if="ht.lj.indexOf('editContract') != -1">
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
				<template v-for="(ht, index) in htyl">
					<template>
						<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
							<span>{{ht.mc}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_htyl_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
							<template v-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
							</template>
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
							<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="modulesData.hd.ywxlxh"></up-load>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- ems -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="versionType.indexOf('连云港')==-1">
					<template>
						<v-tab :href="`#tab_ems_0`">
							<span>EMS</span>
							<span class="bit-hidden">{{initTabFn(`tab_ems_0`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_ems_0`">
							<ems notitle :ref="`tab_ems_0`" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ems>
						</v-tab-item>
					</template>
				</template>
			</template>
			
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
			
		</v-tabs>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
		<!-- 家庭成员 弹框 -->
		<addmyhomexf :dialog="isAddwcn" @cancel="resetDialog" @shareType="shareDetail" :yd_gr="modulesData.jd_gr"></addmyhomexf>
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
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import upLoad from '@/components/uploads/zjdata';
import ems from '@/components/modules/ems2.vue';

import { updateContractContent } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import notice from '@/components/notice/notice.vue';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { hd2,jdGr2,jdQl2,jdF2,ydF2,ydGr2,ydQl2,btn,htwh,htyl,upLoad,ems,notice },
	data() {
		return {
			tabArr:[],
			tab:'',
			updateContractContent,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			paramId:null,
			paramData:null,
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
            isAddwcn:false
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		this.grInfo = grInfo;
		this.paramId = this.$route.query.paramId;
		this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
		if (this.paramData.ywxh) {
			this.ywxh = this.paramData.ywxh;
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
        //重置dialog-新增
        resetDialog(data){
            this.isAddwcn=data;
        },
        //分享判断-新增
        async shareDetail(data){
            let shareConfig1={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请共有人使用APP应用扫描此二维码`
			}
			let shareConfig2={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.jdStr}使用APP应用扫描此二维码`
			}
			let shareConfig3={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.ydStr}使用APP应用扫描此二维码`
            }
            if(!data){
                if(this.confirmData.jd_qlrsfty=='同意'){
                    this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
                }else{
                    if(this.formValidateFn()){
                        await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                            await this.$bit.signature(this.ywbh).then(async res2=>{
                                await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                    await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'所有权', grlb:'受让方'}).then(async res4=>{
                                        this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
                                    })
                                })
                            })
                        })
                    }
                }
            }
            //邀请配偶,配偶不为共有人
            else{
                sessionStorage.setItem('YJshare','sure')
                let grInfo = JSON.parse(this.$bit.storage.getItem("_userinfo"));
                let shareConfig = {
                    config4: `${grInfo.grqch},邀请你加入${
                    grInfo.dwinfo.dwlb.indexOf("有房家庭") !== -1
                        ? "购房家庭和有房家庭"
                        : grInfo.dwinfo.dwlb
                    }
                    -
                    ${
                    grInfo.dwinfo.dwqch.indexOf("有房家庭") !== -1
                        ? grInfo.dwinfo.dwqch.replace("有房家庭", "")
                        : grInfo.dwinfo.dwqch
                    }`,
                    config3: `请使用APP应用扫描此二维码`,
                };
                let sessionId = "shareConfig_" + this.$bit.uuid();
                await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
                await this.$loading.hide();
                this.$router.push({
                    path:"/share",
                    query:{
                        share: encodeURIComponent(
                        `bitscan/user/joinunit?dwid=${grInfo.dwinfo.dwid}&dwqch=${grInfo.dwinfo.dwqch}`
                        ),
                        shareType: sessionId,
                    }
                });
            }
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
			if (this.ywxh) {
				await this.$loading.show();
				this.hiddenLoadFn(true);
				this.isLoad = true;
				this.tabArr = [];
				await this.getYwdyFn(async () => {
					await this.getPageConfigFn(async () => {
						await this.getHouseDetail();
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
		//获取房屋信息
		async getHouseDetail() {
			for (var index = 0; index < this.paramData.houseArr.length; index++) {
				let val = this.paramData.houseArr[index];
				let data = {...this.paramData,ywxh: this.ywxh,hdjdydm:val.hdjdydm?val.hdjdydm:'',...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}};
				await this.$http.post('/spxf/business/house/info',data,{bitload:false}).then(async res => {
						let indexModulesData = await this.$bit.modulesDataFn(res);
						indexModulesData.ywxh = this.ywxh;
						if(this.$route.query.ywxlxh){
							indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
							indexModulesData.hd.ywxlxhAbled = false;
						}else{
							indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;					
						}			
						indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
						indexModulesData.sfcjdyyw = val.sfcjdyyw;
						//获取联系信息
						console.log(111231323,indexModulesData)
						await this.$bit.getLxxxFn(indexModulesData,this.ywdy.hddy).then(async (resModulesData) => {
							indexModulesData = resModulesData;
							//添加当前人为将登
							if(this.$bit.isKFQYFn()=='否'){
								if(indexModulesData.hd.sfygdj=='否'&&indexModulesData.hd.sfjyba=='否'){
									indexModulesData = this.$bit.addJDGRFn(indexModulesData,this.ywdy.hddy);
									indexModulesData = this.$bit.addJDQLFn(indexModulesData,this.ywdy.hddy,this.grInfo);
								}else{
									indexModulesData = this.$bit.addDLRFn(indexModulesData,this.ywdy.hddy,'jd');
								}
							}else if(this.$bit.isKFQYFn()=='是'){
								indexModulesData = this.$bit.addDLRFn(indexModulesData,this.ywdy.hddy,'yd');
							}
							//获取房屋信息之后先保存一次,即先生成业务编号
							console.log('初次保存的数据:',indexModulesData)
							if (index == 0) {
								this.modulesData = indexModulesData;
							} else {
								indexModulesData.glywbh = this.ywbh;
							}
							await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,'').then(async res1=>{
								if (index == 0) {this.ywbh = res1;}
								if (index == this.paramData.houseArr.length - 1) {
									await this.getDetailDataFn(async () => {
										await this.getRightHolderConfirmData(async ()=>{
											//获取合同
											await this.getHtFn(async () => {
												await this.getZjlbFn(async () => {
														//判断房屋是否存在
														if (JSON.stringify(this.modulesData.yd_f) == '{}' || !this.modulesData.yd_f.zhlist || this.modulesData.yd_f.zhlist.length == 0) {
															await this.$loading.hide();
															await this.$confirm('无房屋信息!', [
																{
																	text: '知道了',
																	onPress: () => {
																		this.$bit.router.back();
																	}
																}
															]);
															return false;
														}
														this.btnTypeFn();
												});
											});
										})
									});
								}
							})
						});
					})
					.catch(async err => {
						await this.$loading.hide();
					});
			}
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback) {
			if (this.ywbh) {
				await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
						this.confirmData = this.$bit.confirmDataFn(res,this.modulesData,this.ywdy.hddy);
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
				this.modulesData = await this.$bit.modulesDataFn(res);
				this.modulesData = this.$bit.initKDXXFn(this.modulesData);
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
			let sfkbj = this.$bit.canEditYDFn(this.modulesData,this.confirmData)?1:0;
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
		btnTypeFn(){
			//现房买卖
			//1.非开发企业发起
			//1.1 未预告 未备案 买方提交政府 无需开发企业确认
			//1.2 其余情况 买方->开发企业确认并提交
			//2.开发企业发起  开发企业->买方确认->开发企业提交
			//流程图请参考 《现房买卖流程图v20201201-1.pdf》
			this.btnType = {};
			let shareConfig1={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请共有人使用APP应用扫描此二维码`
			}
			let shareConfig2={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.jdStr}使用APP应用扫描此二维码`
			}
			let shareConfig3={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.ydStr}使用APP应用扫描此二维码`
			}
			console.log('同意状态:',this.confirmData)
			
			// 商品现房
			if(this.ywdy.hddy.llywmc.indexOf('商品现房')!=-1){
                    //所有权转移
                    if(this.ywdy.hddy.hdczqllb=='所有权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
                        if(this.confirmData.isJD=='是'&&this.confirmData.isFQR=='是'){
                            //非开发企业 将登发起
                            if(this.modulesData.hd.sfygdj=='否'&&this.modulesData.hd.sfjyba=='否'){
                                //未预告,未备案 不需要开发企业同意 且为将登
                                if(this.confirmData.isJD=='是'){
                                    console.log('1')
                                    this.btnType = {
                                        tip: `请所有${this.configName.jdStr}录入确认后,再提交管理部门`,
                                        btns:[
                                            {
                                                str: `分享二维码给共有人`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    if(this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1&&(!sessionStorage.getItem('YJshare'))){
                                                        this.isAddwcn=true
                                                    }
                                                    else{
                                                        if(this.confirmData.jd_qlrsfty=='同意'){
                                                            this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
                                                        }else{
                                                            if(this.formValidateFn()){
                                                                await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                                    await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                        await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                                                            await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'所有权', grlb:'受让方'}).then(async res4=>{
                                                                                this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
                                                                            })
                                                                        })
                                                                    })
                                                                })
                                                            }
                                                        }
                                                    }
                                                }
                                            },
                                            {
                                                str: `提交管理部门审核`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){
                                                        await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                            await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'所有权', grlb:'受让方'}).then(async res3=>{
                                                                    await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
                                                                        await this.$loading.hide();
                                                                        await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
                                                                                    await this.$bit.router.replace('/list_lsjl');
                                                                                }
                                                                            }
                                                                        ]);
                                                                    })
                                                                })
                                                            })
                                                        })
                                                    }	
                                                }
                                            }
                                        ]
                                    }
                                }
                            }else{
                                //未预告 已备案 未赋码
                                //未预告 已备案 已赋码
                                //已预告
                                //以上情况，需要已登同意 并由开发企业提交
                                if(this.confirmData.isJD=='是'){
                                    console.log('2')
                                    this.btnType = {
                                        tip: `请所有${this.configName.jdStr}确认后,再分享给${this.configName.ydStr}`,
                                        btns:[
                                            {
                                                str: `分享二维码给共有人`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    if(this.confirmData.jd_qlrsfty=='同意'){
                                                        this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
                                                    }else{
                                                        if(this.formValidateFn()){
                                                            await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                                await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                    await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                                                        await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'所有权', grlb:'受让方'}).then(async res4=>{
                                                                            this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        }
                                                    }	
                                                }
                                            },
                                            {
                                                str: `分享二维码给${this.configName.ydStr}`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    if(this.confirmData.jd_qlrsfty=='同意'){
                                                        this.$bit.shareCodeFn(shareConfig3, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`,false);
                                                    }else{
                                                        if(this.formValidateFn()){
                                                            await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                                await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                    await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                                                        await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'所有权', grlb:'受让方'}).then(async res4=>{
                                                                            this.$bit.shareCodeFn(shareConfig3, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        }	
                                                    }	
                                                }
                                            }
                                        ]
                                    }
                                }
                            }
                            
                        }
                        else if(this.confirmData.isYD=='是'){ 
                            if(this.confirmData.isFQR=='是'){
                                //开发企业发起
                                if(this.confirmData.yd_qlrsfty=='同意'){
                                    if(this.confirmData.jd_qlrsfty=='同意'){
                                        if(this.ywdy.hddy.hdjgx && this.ywdy.hddy.hdjgx == '串案'){
                                            //目前串案 就只有买卖抵
                                            console.log('3')
                                            this.btnType = {
                                                tip: `请所有${this.configName.jdStr}确认后,再分享二维码给抵押权人`,
                                                btns:[
                                                    {
                                                        str: `分享二维码给${this.configName.jdStr}`,
                                                        color: '#FF9652',
                                                        fn: async () => {
                                                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
                                                        }
                                                    },
                                                    {
                                                        str: `分享二维码给抵押权人`,
                                                        color: '#FF9652',
                                                        fn: async () => {
                                                            if(this.formValidateFn()){
                                                                await this.$loading.show();
                                                                await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
                                                                    await this.$api.getXSYWBH({ ywbh: this.ywbh }).then(async res => {
                                                                        console.log('下手信息:',res);
                                                                        await this.$loading.hide();
                                                                        this.$bit.shareCodeFn({
                                                                            config1: '坐落:',
                                                                            config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
                                                                            config11: '业务编号:',
                                                                            config22: res.ywbh,
                                                                            config3: `请抵押权人使用APP应用扫描此二维码`
                                                                        }, '/validatecode_xf', `ywbh=${res.ywbh}&ywxh=${res.ywxh}&autofill=jd_dyq`);
                                                                    });
                                                                })
                                                            }	
                                                        }
                                                    }
                                                ]
                                            }
                                        }else{
                                            console.log('3-1')
                                            this.btnType = {
                                                tip: `请所有${this.configName.jdStr}确认后,再提交管理部门`,
                                                btns:[
                                                    {
                                                        str: `分享二维码给${this.configName.jdStr}`,
                                                        color: '#FF9652',
                                                        fn: async () => {
                                                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
                                                        }
                                                    },
                                                    {
                                                        str: `提交管理部门审核`,
                                                        color: '#FF9652',
                                                        fn: async () => {
                                                            if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){
                                                                await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                                    await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                        await this.$loading.show();
                                                                        await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
                                                                            await this.$loading.hide();
                                                                            await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
                                                                                        await this.$bit.router.replace('/list_lsjl');
                                                                                    }
                                                                                }
                                                                            ]);
                                                                        })
                                                                    })
                                                                })	
                                                            }
                                                        }
                                                    }
                                                ]
                                            }
                                        }
                                    }else{
                                        console.log('4')
                                        this.btnType = {
                                            tip: `请所有${this.configName.jdStr}确认后,再提交管理部门`,
                                            btns:[
                                                {
                                                    str: `分享二维码给${this.configName.jdStr}`,
                                                    color: '#FF9652',
                                                    fn: async () => {
                                                        this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
                                                    }
                                                }
                                            ]
                                        }
                                    }
                                }else{
                                    if(this.confirmData.ydQlrLen==1){
                                        if(this.confirmData.yd_brsfty=='同意'){
                                            console.log('5')
                                            this.btnType = {
                                                tip: `请所有${this.configName.jdStr}确认后,再提交管理部门`,
                                                btns:[
                                                    {
                                                        str: `分享二维码给${this.configName.jdStr}`,
                                                        color: '#FF9652',
                                                        fn: async () => {
                                                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
                                                        }
                                                    }
                                                ]
                                            }
                                        }else{
                                            console.log('6')
                                            this.btnType = {
                                                tip: `请所有${this.configName.jdStr}确认后,再提交管理部门`,
                                                btns:[
                                                    {
                                                        str: `分享二维码给${this.configName.jdStr}`,
                                                        color: '#FF9652',
                                                        fn: async () => {
                                                            if(this.formValidateFn()){
                                                                await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                                    await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                        await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                                                            await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
                                                                                this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
                                                                            })
                                                                        })
                                                                    })
                                                                })
                                                            }	
                                                        }
                                                    }
                                                ]
                                            }
                                        }										
                                    }else if(this.confirmData.ydQlrLen>1){
                                        if(this.confirmData.yd_brsfty=='同意'){
                                            console.log('7')
                                            this.btnType = {
                                                tip: `请所有共有人确认后,再分享给${this.configName.jdStr}`,
                                                btns:[
                                                    {
                                                        str: `分享二维码给共有人`,
                                                        color: '#FF9652',
                                                        fn: async () => {
                                                            this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`,false);
                                                        }
                                                    }
                                                ]
                                            }
                                        }else{
                                            console.log('8')
                                            this.btnType = {
                                                tip: `请所有共有人确认后,再分享给${this.configName.jdStr}`,
                                                btns:[
                                                    {
                                                        str: `分享二维码给共有人`,
                                                        color: '#FF9652',
                                                        fn: async () => {
                                                            if(this.formValidateFn()){
                                                                await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                                    await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                        await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                                                            await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
                                                                                this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
                                                                            })
                                                                        })
                                                                    })
                                                                })
                                                            }	
                                                        }
                                                    }
                                                ]
                                            }
                                        }
                                    }
                                }
                            }else{
                                //将登 买方 发起
                                if(this.confirmData.yd_qlrsfty=='同意'&&this.confirmData.jd_qlrsfty=='同意'){
                                    console.log('8--1')
                                    this.btnType = {
                                        tip: `请确认以上信息如实无误!`,
                                        btns:[
                                            {
                                                str: `提交管理部门审核`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){
                                                        await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                            await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                await this.$loading.show();
                                                                await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
                                                                    await this.$loading.hide();
                                                                    await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
                                                                                await this.$bit.router.replace('/list_lsjl');
                                                                            }
                                                                        }
                                                                    ]);
                                                                })
                                                            })
                                                        })	
                                                    }
                                                }
                                            }
                                        ]
                                    }
                                }
                            }
                        }
                    }
                    //抵押权转移 目前已登发起
                    if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
                        if(this.confirmData.isFQR=='是'&&this.confirmData.isYD=='是'){
                            if(this.confirmData.ydQlrLen==1){
                                if(this.confirmData.yd_qlrsfty=='同意'){
                                    console.log('9')
                                    this.btnType = {
                                        tip: `请确认以上信息如实无误!`,
                                        btns:[
                                            {
                                                str: `分享二维码给${this.configName.jdStr}`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`,false);
                                                }
                                            }
                                        ]
                                    }
                                }else{
                                    console.log('10')
                                    this.btnType = {
                                        tip: `请确认以上信息如实无误!`,
                                        btns:[
                                            {
                                                str: `分享二维码给${this.configName.jdStr}`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    if(this.formValidateFn()){
                                                        await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                            await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                                                    await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res4=>{
                                                                        this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
                                                                    })
                                                                })
                                                            })
                                                        })
                                                    }	
                                                }
                                            }
                                        ]
                                    }
                                }
                                
                            }else if(this.confirmData.ydQlrLen>1){
                                if(this.confirmData.yd_qlrsfty=='同意'){
                                    console.log('11')
                                    this.btnType = {
                                        tip: `请分享给${this.configName.jdStr}`,
                                        btns:[
                                            {
                                                str: `分享二维码给${this.configName.jdStr}`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`,false);
                                                }
                                            }
                                        ]
                                    }
                                }else{
                                    if(this.confirmData.yd_brsfty=='同意'){
                                        console.log('12')
                                        this.btnType = {
                                            tip: `请所有共有人确认后,再分享给${this.configName.jdStr}`,
                                            btns:[
                                                {
                                                    str: `分享二维码给共有人`,
                                                    color: '#FF9652',
                                                    fn: async () => {
                                                        this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`,false);
                                                    }
                                                }
                                            ]
                                        }
                                    }else{
                                        console.log('13')
                                        this.btnType = {
                                            tip: `请所有共有人确认后,再分享给${this.configName.jdStr}`,
                                            btns:[
                                                {
                                                    str: `分享二维码给共有人`,
                                                    color: '#FF9652',
                                                    fn: async () => {
                                                        if(this.formValidateFn()){
                                                            await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                                await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                    await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                                                        await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res4=>{
                                                                            this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        }	
                                                    }
                                                }
                                            ]
                                        }
                                    }
                                }	
                            }
                        }else if(this.confirmData.isJD=='是'){
                            if(this.confirmData.yd_qlrsfty=='同意'){
                                if(this.confirmData.jd_qlrsfty=='同意'){
                                    console.log('14')
                                    this.btnType = {
                                        tip: `请确认以上信息如实无误!`,
                                        btns:[
                                            {
                                                str: `提交管理部门审核`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){
                                                        await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                            await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                await this.$loading.show();
                                                                await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
                                                                    await this.$loading.hide();
                                                                    await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
                                                                                await this.$bit.router.replace('/list_lsjl');
                                                                            }
                                                                        }
                                                                    ]);
                                                                })
                                                            })
                                                        })	
                                                    }
                                                }
                                            }
                                        ]
                                    }
                                }else{
                                    //目前就一个抵押权人
                                    console.log('15')
                                    this.btnType = {
                                        tip: `请确认以上信息如实无误后,分享给${this.configName.ydStr}`,
                                        btns:[
                                            {
                                                str: `保存`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    await this.$loading.show();
                                                    await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
                                                        await this.$loading.hide();
                                                        await this.$confirm('保存成功!',[{text:'知道了'}]);
                                                    }).catch(async err=>{
                                                        await this.$loading.hide();
                                                        await this.$confirm('保存失败!',[{text:'知道了'}])
                                                    })
                                                }
                                            },
                                            {
                                                str: `分享二维码给${this.configName.ydStr}`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    if(this.formValidateFn()){
                                                        await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                            await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                                                    await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res4=>{
                                                                        this.$bit.shareCodeFn(shareConfig3, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                                                                    })
                                                                })
                                                            })
                                                        })
                                                    }	
                                                }
                                            }
                                        ]
                                    }	
                                }
                            }else{
                                //目前就一个抵押权人
                                if(this.confirmData.jd_qlrsfty=='同意'){
                                    console.log('16')
                                    this.btnType = {
                                        tip: `请确认以上信息如实无误后,分享给${this.configName.ydStr}`,
                                        btns:[
                                            {
                                                str: `分享二维码给${this.configName.ydStr}`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    this.$bit.shareCodeFn(shareConfig3, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                                                }
                                            }
                                        ]
                                    }	
                                }else{
                                    console.log('17')
                                    this.btnType = {
                                        tip: `请确认以上信息如实无误后,分享给${this.configName.ydStr}`,
                                        btns:[
                                            {
                                                str: `保存`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    await this.$loading.show();
                                                    await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
                                                        await this.$loading.hide();
                                                        await this.$confirm('保存成功!',[{text:'知道了'}]);
                                                    }).catch(async err=>{
                                                        await this.$loading.hide();
                                                        await this.$confirm('保存失败!',[{text:'知道了'}])
                                                    })
                                                }
                                            },
                                            {
                                                str: `分享二维码给${this.configName.ydStr}`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    if(this.formValidateFn()){
                                                        await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                            await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                                                    await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res4=>{
                                                                        this.$bit.shareCodeFn(shareConfig3, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                                                                    })
                                                                })
                                                            })
                                                        })
                                                    }
                                                }
                                            }
                                        ]
                                    }	
                                }
                            }
                        }
                    }
                    //用益权转移 目前已登发起
                    if(this.ywdy.hddy.hdczqllb=='用益权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
                        if(this.confirmData.isFQR=='是'&&this.confirmData.isYD=='是'){
                            if(this.confirmData.yd_qlrsfty=='同意'){
                                if(this.confirmData.jd_qlrsfty=='同意'){
                                    console.log('18')
                                    this.btnType = {
                                        tip: `请所有${this.configName.jdStr}确认后,再提交管理部门`,
                                        btns:[
                                            {
                                                str: `分享二维码给${this.configName.jdStr}`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`,false);
                                                }
                                            },
                                            {
                                                str: `提交管理部门审核`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){
                                                        await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                            await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                await this.$loading.show();
                                                                await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
                                                                    await this.$loading.hide();
                                                                    await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
                                                                                await this.$bit.router.replace('/list_lsjl');
                                                                            }
                                                                        }
                                                                    ]);
                                                                })
                                                            })
                                                        })	
                                                    }
                                                }
                                            }
                                        ]
                                    }
                                }else{
                                    console.log('19')
                                    this.btnType = {
                                        tip: `请所有${this.configName.jdStr}确认后,再提交管理部门`,
                                        btns:[
                                            {
                                                str: `分享二维码给${this.configName.jdStr}`,
                                                color: '#FF9652',
                                                fn: async () => {
                                                    this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`,false);
                                                }
                                            }
                                        ]
                                    }
                                }
                            }else{
                                if(this.confirmData.ydQlrLen==1){
                                    if(this.confirmData.yd_brsfty=='同意'){
                                        console.log('20')
                                        this.btnType = {
                                            tip: `请所有${this.configName.jdStr}确认后,再提交管理部门`,
                                            btns:[
                                                {
                                                    str: `分享二维码给${this.configName.jdStr}`,
                                                    color: '#FF9652',
                                                    fn: async () => {
                                                        this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`,false);
                                                    }
                                                }
                                            ]
                                        }
                                    }else{
                                        console.log('21')
                                        this.btnType = {
                                            tip: `请所有${this.configName.jdStr}确认后,再提交管理部门`,
                                            btns:[
                                                {
                                                    str: `分享二维码给${this.configName.jdStr}`,
                                                    color: '#FF9652',
                                                    fn: async () => {
                                                        if(this.formValidateFn()){
                                                            await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                                await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                    await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                                                        await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'用益权', grlb:'出租方'}).then(async res4=>{
                                                                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`);
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        }	
                                                    }
                                                }
                                            ]
                                        }
                                    }										
                                }else if(this.confirmData.ydQlrLen>1){
                                    if(this.confirmData.yd_brsfty=='同意'){
                                        console.log('22')
                                        this.btnType = {
                                            tip: `请所有共有人确认后,再分享给${this.configName.jdStr}`,
                                            btns:[
                                                {
                                                    str: `分享二维码给共有人`,
                                                    color: '#FF9652',
                                                    fn: async () => {
                                                        this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`,false);
                                                    }
                                                }
                                            ]
                                        }
                                    }else{
                                        console.log('23')
                                        this.btnType = {
                                            tip: `请所有共有人确认后,再分享给${this.configName.jdStr}`,
                                            btns:[
                                                {
                                                    str: `分享二维码给共有人`,
                                                    color: '#FF9652',
                                                    fn: async () => {
                                                        if(this.formValidateFn()){
                                                            await this.$bit.bitKycFn(this.ywdy.hddy).then(async res1=>{
                                                                await this.$bit.signature(this.ywbh).then(async res2=>{
                                                                    await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                                                        await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
                                                                            this.$bit.shareCodeFn(shareConfig1, '/validatecode_xf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`);
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        }	
                                                    }
                                                }
                                            ]
                                        }
                                    }
                                }
                            }
                        }
                    }
                    //限制权。。。暂无
                    if(this.ywdy.hddy.hdczqllb=='限制权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
                        
                    }
                    
                    //串案提示
                    if(this.ywdy.hddy.hdjgx && this.ywdy.hddy.hdjgx == '串案' && this.modulesData.hd.hdwzh != '首活动'){
                        this.btnType = {
                            tip:'请继续完成抵押业务!',
                            btns:[]
                        }
                    }
				
			}
			
			
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.bitTabs.$el.style.height = `calc(100% - ${btnHeight}px)`;
				this.loadOnceFn();
			},0)
			this.$loading.hide();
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
		}
	}
};
</script>
<style lang="scss" scoped>
.page-applyzy{
	width: 100%;
	height: 100%;
	position: relative;
}
</style>
