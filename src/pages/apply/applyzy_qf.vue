<template>
	<div class="page-applyzy" ref="pageApplyzy" v-if="!isLoad">
		<!-- 滚动提示 -->
		<!-- <template v-if="ywdy.hddy.hdwzh=='首活动'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1">
			<notice ref="notice" text="温馨提示：提交管理部门受理后，请购房人再交款。"></notice>
			<div style="width:0;height: 21px;"></div>
		</template> -->
		<div  ref="steper"  v-if="versionType.indexOf('铜陵')>=0&&(ywdy.hddy.sjywmc == '存量房转移（买卖）'||ywdy.hddy.sjywmc == '存量房抵押'||ywdy.hddy.sjywmc == '存量房最高额抵押'||ywdy.hddy.sjywmc == '存量房抵押变更'||ywdy.hddy.sjywmc == '预购商品房预告登记注销')" class='steper'>
			<bitstepper :ywdy="ywdy" :tlqzzt='tlqzzt' :stepperIndex="1"></bitstepper>
		</div>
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
						<homedataxf :addmember="ywdy.hddy.hdwzh == '首活动'" :ref="`tab_jtcy_0`"></homedataxf>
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
								<htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htwh>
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
		<scan :ywbh="this.ywbh" :ywxh="this.ywxh" v-if="qianZiScan" @closeSan="close" :grType="grType" :signType="signType" :confirm="confirmData"></scan>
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
import bitstepper from '@/components/stepper/bitstepper';
import scan from '@/components/modules/scan.vue';

import { updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import notice from '@/components/notice/notice.vue';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { hd2,jdGr2,jdQl2,jdF2,ydF2,ydGr2,ydQl2,btn,htcol,htwh,htyl,upLoad,ems,scan ,bitstepper},
	data() {
		return {
			tabTimer:null,
			firstLoad:true,
			tabArr:[],
			tab:'',
			updateWdTb,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			paramId:null,
			paramData:null,
			isLoad: true,
			pageConfig: null,
			configName:{},
			ywbh: '',
			ywxh: '',
			fkfs:'',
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
			tlqzzt:'否',
			qianZhangObj:{},
            QianZiZhuangTai:{},
      		stepperIndex:1,
			isXingTai: window.baseConfig.versionType.indexOf('邢台') != -1,
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		if(this.versionType.indexOf('铜陵')>=0){
			this.$eventBus.$on("dzqzqz", this.changeDzqz)
		}
		this.grInfo = grInfo;
		this.qianZiScan=false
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
		},
		tab(nVal,oVal){
			//modulesData, hddy, ywxh, ywbh
			if(!this.firstLoad&&this.ywdy.hddy.hdmc=='申请'){
				this.tabTimer = setTimeout(async ()=>{
					if(this.tabTimer){
						clearTimeout(this.tabTimer);
					}
					// await this.$loading.show();
					// await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
					// 	this.modulesData = this.$bit.initKDXXFn(this.modulesData);
					// 	await this.$loading.hide();
					// }).catch(async err=>{
					// 	this.modulesData = this.$bit.initKDXXFn(this.modulesData);
					// 	await this.$loading.hide();
					// })
				},0)
			}	
		}
	},
	methods: {
		//新增
		async close(data){
			this.qianZiScan=data
			//this.$bit.router.replace('/list_history');
			await this.refreshFn();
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
						if(this.paramData.ywbh){
							this.ywbh = this.paramData.ywbh;
							await this.newQianZiZhang(async ()=>{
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
							})
						}else{
							await this.getHouseDetail();
						}	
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
		async newQianZiZhang(callback){
			//铜陵签字状态
			if(this.versionType.indexOf('铜陵')>=0){
				let qzqz = await this.$http.post('/jgdzqz/hqywqzzt', { ywbh: this.ywbh })
				if(qzqz&&(qzqz.ywsfxyqz=='是'||qzqz.ywsfxyqz=='远程签名')){
				this.tlqzzt = '是'
				}
			}
			if(this.versionType.indexOf('铜陵')<0||this.tlqzzt != '是'){
				if(callback){
					callback()
				}
				return false
			}
			let qianzhang =  await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
			let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
			if(qianzhang.isExist&&qianzhangdata.type=='fail'){
				if(qianzhang.signData.isFinish){ 
					await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.ywbh},{bitload:false})
					await this.$http.post('/jgdzqz/update/data',{ywbh:this.ywbh})
				}
			}
			this.qianZhangObj = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
			if(this.qianZhangObj.status=='2'){
				let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}),
				this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})])
				if(resArr[0].isExist&&resArr[1].type=='fail'){
					if(resArr[0].signData.isFinish){ 
						await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.ywbh},{bitload:false})
						await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.ywbh})
					}
				}
				this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
			}
			if(callback){
				callback()
			}
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					if(this.ywdy.hddy.hdczqllb=='限制权'){
						if(this.grInfo.dwinfo.dwlb.indexOf('法院')!=-1){
							this.ywdy.ywxl =  this.ywdy.ywxl.filter(val=> val.hdmc==='司法限制');
						}else if(this.grInfo.dwinfo.dwlb.indexOf('住建')!=-1||this.grInfo.dwinfo.dwlb.indexOf('资规')!=-1){
							this.ywdy.ywxl =  this.ywdy.ywxl.filter(val=> val.hdmc==='行政限制');
						}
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
		//电子签章状态
		changeDzqz(e){
			console.log(88988,e)
			if(e == '是'||e == '远程签名'){
				this.$loading.show()
				this.newQianZiZhang(()=>{
					this.tlqzzt = '是'
					this.btnTypeFn();
				})
			}
			if(e == '否'){
				this.tlqzzt = '否'
				this.btnTypeFn();
			}
		},
		//获取房屋信息
		async getHouseDetail() {
			for (var index = 0; index < this.paramData.houseArr.length; index++) {
				let val = this.paramData.houseArr[index];
				let data = {...this.paramData,ywxh: this.ywxh,...val,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc,sjywmc:this.ywdy.hddy.sjywmc}};
				let url;
				if(this.ywdy.hddy.llywmc.indexOf('注销')!=-1){
					if(this.ywdy.hddy.hdczqllb=='抵押权'){
						url = '/zxyw/business/dyzx/info';
					}else{
						url = '/zxyw/business/house/info'; 
					}
				}else if(val.ywxl&&(val.ywxl.indexOf('已认购')!=-1||val.ywxl.indexOf('已网签')!=-1||val.ywxl.indexOf('已备案')!=-1)){
					//半路上车
					url = '/businesslpb/getblscqyxx';
				}else if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
					//中途上车 购房人发起
					url = '/businesslpb/getblscqyxx';
				}else if(this.ywdy.hddy.llywmc.indexOf('更内容')!=-1){
					url = '/businesswqba/getwqba';
				}else{
					url = '/businesslpb/getHouseDetail';
				}
				await this.$loading.hide();
				await this.$bit.inputDataPopFn(this.ywdy.hddy).then(async inputData=>{
					await this.$loading.show();
					await this.$http.post(url,{...data,...inputData},{bitload:false}).then(async res => {
							let indexModulesData = await this.$bit.modulesDataFn(res);
							indexModulesData.ywxh = this.ywxh;
							indexModulesData.businessinfo.wqxtywzt = val.ywxl?val.ywxl:'';
							if(this.$route.query.ywxlxh){
								indexModulesData.hd.ywxlxh = this.$route.query.ywxlxh;
								indexModulesData.hd.ywxlxhAbled = false;
							}else{
								indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;					
							}
							//不动产单元号为空或不为28位可修改
							// if(!indexModulesData.yd_f.zhlist[0].hlist[0].hdjdydm||indexModulesData.yd_f.zhlist[0].hlist[0].hdjdydm.length!=28){
							// 	indexModulesData.hd.hdjdydmAbled = true;
							// }
							//户列表增加拟售单价nsdj
							if(data.nsdj){
								indexModulesData.yd_f.zhlist[0].hlist[0].nsdj = data.nsdj;
							}
							//20220424户列表增加最低限价zdxj
							if(data.zdxj){
								indexModulesData.yd_f.zhlist[0].hlist[0].zdxj = data.zdxj;
							}
							
							indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
							indexModulesData.sfcjdyyw = val.sfcjdyyw;
							//获取联系信息
							console.log(111231323,indexModulesData)
							await this.$bit.getLxxxFn(indexModulesData,this.ywdy.hddy).then(async (resModulesData) => {
								indexModulesData = resModulesData;
								console.log(741,this.$bit.isKFQYFn())
								console.log(742,indexModulesData)
								if(this.$bit.isKFQYFn()=='否'){
									if(indexModulesData.hd.sfygdj=='否'&&indexModulesData.hd.sfjyba=='否'){
										indexModulesData = this.$bit.addJDGRFn(indexModulesData,this.ywdy.hddy);
										indexModulesData = this.$bit.addJDQLFn(indexModulesData,this.ywdy.hddy,this.grInfo);
									}else{
										if(this.ywdy.hddy.sjywmc!='预购商品房预告登记注销'){
											indexModulesData = this.$bit.addDLRFn(indexModulesData,this.ywdy.hddy,'jd');
											console.log(743,indexModulesData)
										}
									}
								}else if(this.$bit.isKFQYFn()=='是'){
									indexModulesData = this.$bit.addDLRFn(indexModulesData,this.ywdy.hddy,'yd');
								}
								//初始化快递信息
								indexModulesData = this.$bit.initKDXXFn(indexModulesData);
								//获取房屋信息之后先保存一次,即先生成业务编号
								console.log('初次保存的数据:',indexModulesData)
								if (index == 0) {
									this.modulesData = indexModulesData;
								} else {
									indexModulesData.glywbh = this.ywbh;
								}
								await this.$bit.saveFn(indexModulesData,this.ywdy.hddy,this.ywxh,'').then(async res1=>{
									if (index == 0) {
										this.ywbh = res1;			
										//将业务编号存到session 刷新的判断有业务编号说明已生成了业务不再生成
										this.$bit.session.setItem(`${this.paramId}`,JSON.stringify({...this.paramData,...{ywbh:this.ywbh}}))
									}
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
				})	
			}
		},
		//根据业务编号获取资金监管子账户
		//目前只有开发企业发起的时候才判断
		//期房买卖   期房买卖抵（买卖）
		async getzjjgzzhData(ywbh,ywxh,handle,callback) {
			if(handle == void 0){
				handle = false;
			}
			if(ywbh && ywxh && (ywxh==15791 || ywxh==17554)){
				let getZzhData = {
					"ywbh": ywbh,
					"hjVersion":window.baseConfig.versionType
					//"hjVersion":"盐城"
				};
				await this.$http.post(window.baseConfig.baseUrl+'/spfzjjg/getXnzzh', getZzhData,{ bitload: false,errorHandle: false }).then(async (res) => {
					if(handle){
						await this.$message.success('同步监管信息成功!');
						if(callback){
							callback(); 
						}
					}else{
						if(callback){
							callback(); 
						}
					}	
				}).catch(async (error) => {
					if(handle){
						this.$confirm(error.msg, [
							{
								text: "知道了",
							},
						]); 
					}else{
						await this.$loading.show();
						if(callback){
							callback(); 
						}
					}
				});
			}else{
				if(callback){
					callback(); 
				}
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
				if(this.versionType.indexOf('盐城')>=0&&window.baseConfig.lb.indexOf('测试')!=-1){
                    this.modulesData.zjjg.needXnzzh = 0
				}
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
		async btnTypeFn(){
			//期房买卖
			//开发企业发起  开发企业->买方确认->开发企业提交
			//流程图请参考 《期房买卖流程图v20201209-1.pdf》
			this.btnType = {};
			let shareConfig1={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请共有人使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
			}
			let shareConfig2={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.jdStr}使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
			}
			let shareConfig3={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.ydStr}使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
			}
			let isCA = (this.ywdy.hddy.hdjgx && this.ywdy.hddy.hdjgx == '串案'&&this.modulesData.sfcjdyyw=='是')?true:false;
			console.log('同意状态:',this.confirmData)
			
			// 商品期房 
			if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1||this.ywdy.hddy.ywdyxh=='92300'){
				//所有权转移
				if(this.ywdy.hddy.hdczqllb=='所有权'&&(this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1||this.ywdy.hddy.hdbgdnr.indexOf('更内容')!=-1)&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
					//注销
					if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
						console.log('注销 已登');
						if(this.confirmData.isYD=='是'){
							if(this.confirmData.isFQR=='是'){
								if(this.confirmData.yd_qlrsfty=='同意'){
									if(this.confirmData.jd_qlrsfty=='同意'){
										console.log('0-0-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `提交管理部门审核`,
													color: '#FF9652',
													fn: async () => {
														await this.$loading.show();
														await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
															await this.$loading.hide();
															await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
																await this.$bit.router.replace('/list_history');
															}}])
														})
													}
												}
											]
										}
									}else{
										console.log('0-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
													}
												}
											]
										}
									}	
								}else{
									if(this.confirmData.ydQlrLen==1){
										console.log('1-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														if(this.formValidateFn()){
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
																})
															}else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
																		this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
																	})
																})
																
															}
														}	
													}
												}
											]
										}
									}else{
										if(this.confirmData.yd_brsfty=='同意'){
											console.log('2-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给共有人`,
														color: '#FF9652',
														fn: async () => {
															this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
														}
													}
												]
											}
										}else{
											console.log('3-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给共有人`,
														color: '#FF9652',
														fn: async () => {
															if(this.$bit.deviceType=='PC'){
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
																})
															}else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
																		this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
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
						}else{
							//预购商品房注销登记 由将登发起 且不需要已登同意
							if(this.ywxh=='92300'){
								if(this.confirmData.isFQR=='是'){
									if(this.confirmData.jd_qlrsfty=='同意'){
										console.log('0-0-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `提交管理部门审核`,
													color: '#FF9652',
													fn: async () => {
														await this.$loading.show();
														await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
															await this.$loading.hide();
															await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
																await this.$bit.router.replace('/list_history');
															}}])
														})
													}
												}
											]
										}
									}else{
										if(this.confirmData.jdQlrLen==1){
												this.btnType = {
													tip: `请确认以上信息,如实无误!`,
													btns:[
														{
															str: `提交管理部门审核`,
															color: '#FF9652',
															fn: async () => {
																await this.$loading.show();
																await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																	await this.$loading.hide();
																	await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
																		await this.$bit.router.replace('/list_history');
																	}}])
																})
															}
														}
													]
												}
											}else{
												console.log('0-9')
													this.btnType = {
														tip: `请确认以上信息,如实无误!`,
														btns:[
															{
																str: `分享二维码给共有人`,
																color: '#FF9652',
																fn: async () => {
																	if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																			await this.$loading.show();
																			await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																				await this.$loading.hide();
																				this.qianZiScan=true
																				this.signType=0
																				this.grType={sfyd:'将登', qllb:'所有权', grlb:'受让方'}
																		})
																	}else{
																		await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																			await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																				await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'所有权', grlb:'受让方'}).then(async res4=>{
																					this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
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
					}else if(this.confirmData.isYD=='是'){
						//期房开发商发起 即已登发起
						if(this.confirmData.isFQR=='是'){
							//开发企业发起
							if(this.confirmData.yd_qlrsfty=='同意'){
								if(this.confirmData.jd_qlrsfty=='同意'){
									if(isCA){
										//目前串案 就只有买卖抵
										console.log('3')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
													}
												},
												{
													str: `分享二维码给抵押权人`,
													color: '#FF9652',
													fn: async () => {
														if(this.formValidateFn()){
															await this.$loading.show();
															if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
																await updateWdTb(this.ywbh); //更新輸出
															}
															await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																await this.$api.getXSYWBH({ ywbh: this.ywbh }).then(async res => {
																	console.log('下手信息:',res);
																	await this.$loading.hide();
																	this.$bit.shareCodeFn({
																		config1: '坐落:',
																		config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
																		config11: '业务编号:',
																		config22: res.ywbh,
																		config3: `请抵押权人使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
																	}, '/validatecode_qf', `ywbh=${res.ywbh}&ywxh=${res.ywxh}&autofill=jd_dyq`);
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
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
													}
												},
												{
													str: `提交管理部门审核`,
													color: '#FF9652',
													fn: async () => {
														if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){	
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																this.qianZiScan=true
																this.signType=1
															}
															else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$loading.show();
																	if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
																		await updateWdTb(this.ywbh); //更新輸出
																	}
																	await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																		await this.$loading.hide();
																		await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
																					await this.$bit.router.replace('/list_history');
																				}
																			}
																		]);
																	})
																})
															}
														}
													}
												}
											]
										}
									}
								}else{
									console.log('4')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `分享二维码给${this.configName.jdStr}`,
												color: '#FF9652',
												fn: async () => {
													this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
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
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
													}
												}
											]
										}
									}else{
										console.log('6')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														if(this.formValidateFn()){
															this.saveHtcol();//保存合同字段
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
																})
															}
															else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
																			this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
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
								}else if(this.confirmData.ydQlrLen>1){
									if(this.confirmData.yd_brsfty=='同意'){
										console.log('7')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给共有人`,
													color: '#FF9652',
													fn: async () => {
														this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`,false);
													}
												}
											]
										}
									}else{
										console.log('8')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给共有人`,
													color: '#FF9652',
													fn: async () => {
														if(this.formValidateFn()){
															this.saveHtcol();//保存合同字段
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
																})
															}
															else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
																			this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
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
						}
					}else{
						//购房人发起 半路上车  买卖  不需要开发企业和共有人同意
						if(this.confirmData.isFQR=='是'){
							if(isCA){
								//目前串案 就只有买卖抵
								console.log('33')
								this.btnType = {
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{
											str: `分享二维码给抵押权人`,
											color: '#FF9652',
											fn: async () => {
												if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){
													if(this.$bit.deviceType=='PC'&&!this.isXingTai){
														this.qianZiScan=true
														this.signType=1
													}
													else{
														await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
															await this.$loading.show();
															if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
																await updateWdTb(this.ywbh); //更新輸出
															}
															await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																await this.$api.getXSYWBH({ ywbh: this.ywbh }).then(async res => {
																	console.log('下手信息:',res);
																	await this.$loading.hide();
																	this.$bit.shareCodeFn({
																		config1: '坐落:',
																		config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
																		config11: '业务编号:',
																		config22: res.ywbh,
																		config3: `请抵押权人使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
																	}, '/validatecode_qf', `ywbh=${res.ywbh}&ywxh=${res.ywxh}&autofill=jd_dyq`);
																});
															})
														})
													}
												}
											}
										}
									]
								}
							}else{
								console.log('33-1')
								this.btnType = {
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{
											str: `提交管理部门审核`,
											color: '#FF9652',
											fn: async () => {
												if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){	
													if(this.$bit.deviceType=='PC'&&!this.isXingTai){
														this.qianZiScan=true
														this.signType=1
													}
													else{
														await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
															await this.$loading.show();
															if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
																await updateWdTb(this.ywbh); //更新輸出
															}
															await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																await this.$loading.hide();
																await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
																			await this.$bit.router.replace('/list_history');
																		}
																	}
																]);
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
					
				}
				//抵押权转移 目前已登发起
				if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
					//20210117 第一次分享的时候 抵押人都可以分享给抵押权人 且不需要抵押人同意
					if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
						if(this.confirmData.isYD=='是'){
							if(this.confirmData.isFQR=='是'){
								if(this.confirmData.yd_qlrsfty=='同意'){
									if(this.confirmData.jd_qlrsfty=='同意'){
										console.log('0-0-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `提交管理部门审核`,
													color: '#FF9652',
													fn: async () => {
														await this.$loading.show();
														await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
															await this.$loading.hide();
															await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
																await this.$bit.router.replace('/list_history');
															}}])
														})
													}
												}
											]
										}
									}else{
										console.log('0-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
													}
												}
											]
										}
									}	
								}else{
									if(this.confirmData.ydQlrLen==1){
										console.log('1-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	this.qianZiScan=true
																	this.signType=0
																	this.grType={sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}
															})
														}else{
															await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res4=>{
																	this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
																})
															})
															
														}
													}
												}
											]
										}
									}else{
										if(this.confirmData.yd_brsfty=='同意'){
											console.log('2-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给共有人`,
														color: '#FF9652',
														fn: async () => {
															this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
														}
													}
												]
											}
										}else{
											console.log('3-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给共有人`,
														color: '#FF9652',
														fn: async () => {
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}
																})
															}else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res4=>{
																		this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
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
						}else{
							if(this.confirmData.isFQR=='是'){
								if(this.confirmData.yd_qlrsfty=='同意'&&this.confirmData.jd_qlrsfty=='同意'){
									console.log('1-1-9')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `提交管理部门审核`,
												color: '#FF9652',
												fn: async () => {
													await this.$loading.show();
													if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
														await updateWdTb(this.ywbh); //更新輸出
													}
													await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
														await this.$loading.hide();
														await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
															await this.$bit.router.replace('/list_history');
														}}])
													})
												}
											}
										]
									}
								}else{
									if(this.confirmData.isYD=='是'){
										if(this.confirmData.yd_qlrsfty=='同意'){
											console.log('1-2-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给${this.configName.jdStr}`,
														color: '#FF9652',
														fn: async () => {
															this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
														}
													}
												]
											}
										}else{
											if(this.confirmData.yd_brsfty=='同意'){
												console.log('1-3-9')
												this.btnType = {
													tip: `请确认以上信息,如实无误!`,
													btns:[
														{
															str: `分享二维码给共有人`,
															color: '#FF9652',
															fn: async () => {
																this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
															}
														}
													]
												}
											}else{
												if(this.confirmData.ydQlrLen==1){
													console.log('1-4-9')
													this.btnType = {
														tip: `请确认以上信息,如实无误!`,
														btns:[
															{
																str: `分享二维码给${this.configName.jdStr}`,
																color: '#FF9652',
																fn: async () => {
																	if(this.formValidateFn()){
																		if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																				await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																					this.qianZiScan=true
																					this.signType=0
																					this.grType={sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}
																			})
																		}else{
																			await this.$loading.show();
																			await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																				await this.$loading.hide();
																				await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																					await this.$loading.show();
																					await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res4=>{
																						await this.$loading.hide();
																						this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
																					})
																				})
																			})
																		}
																	}	
																}
															}
														]
													}
												}else{
													console.log('1-5-9')
													this.btnType = {
														tip: `请确认以上信息,如实无误!`,
														btns:[
															{
																str: `分享二维码给共有人`,
																color: '#FF9652',
																fn: async () => {
																	if(this.formValidateFn()){
																		if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																				await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																					this.qianZiScan=true
																					this.signType=0
																					this.grType={sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}
																			})
																		}else{
																			await this.$loading.show();
																			await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																				await this.$loading.hide();
																				await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																					await this.$loading.show();
																					await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res4=>{
																						await this.$loading.hide();
																						this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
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
									}else if(this.confirmData.isJD=='是'){
										if(this.confirmData.jd_qlrsfty=='同意'){
											console.log('1-6-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给${this.configName.ydStr}`,
														color: '#FF9652',
														fn: async () => {
															this.$bit.shareCodeFn(shareConfig3, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
														}
													}
												]
											}
										}else{
											if(this.confirmData.jd_brsfty=='同意'){
												console.log('1-7-9')
												this.btnType = {
													tip: `请确认以上信息,如实无误!`,
													btns:[
														{
															str: `分享二维码给共有人`,
															color: '#FF9652',
															fn: async () => {
																this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
															}
														}
													]
												}
											}
											else{
												if(this.confirmData.jdQlrLen==1){
													console.log('1-8-9')
													this.btnType = {
														tip: `请确认以上信息,如实无误!`,
														btns:[
															{
																str: `分享二维码给${this.configName.ydStr}`,
																color: '#FF9652',
																fn: async () => {
																	if(this.formValidateFn()){
																		if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																				await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																					this.qianZiScan=true
																					this.signType=0
																					this.grType={sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}
																			})
																		}else{
																			await this.$loading.show();
																			await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																				await this.$loading.hide();
																				await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																					await this.$loading.show();
																					await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res4=>{
																						await this.$loading.hide();
																						this.$bit.shareCodeFn(shareConfig3, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
																					})
																				})
																			})	
																		}
																	}	
																}
															}
														]
													}
												}else{
													console.log('1-9-9')
													this.btnType = {
														tip: `请确认以上信息,如实无误!`,
														btns:[
															{
																str: `分享二维码给共有人`,
																color: '#FF9652',
																fn: async () => {
																	this.btnType = {
																		tip: `请确认以上信息,如实无误!`,
																		btns:[
																			{
																				str: `分享二维码给${this.configName.ydStr}`,
																				color: '#FF9652',
																				fn: async () => {
																					if(this.formValidateFn()){
																						if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																								await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																									this.qianZiScan=true
																									this.signType=0
																									this.grType={sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}
																							})
																						}else{
																							await this.$loading.show();
																							await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																								await this.$loading.hide();
																								await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																									await this.$loading.show();
																									await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res4=>{
																										await this.$loading.hide();
																										this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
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
														]
													}
												}
											}
										}
									}
								}
								
							}
						}
					}else if(this.confirmData.isYD=='是'&&(this.confirmData.jdQlrLen==0||this.confirmData.jd_hasty!='是')){
						console.log('9')
						this.btnType = {
							tip: `请确认以上信息,如实无误!`,
							btns:[
								{
									str: `分享二维码给${this.configName.jdStr}`,
									color: '#FF9652',
									fn: async () => {
										this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
									}
								}
							]
						}
					}else if(this.confirmData.isJD=='是'){
						if(this.confirmData.yd_qlrsfty=='同意'){
							if(this.confirmData.jd_qlrsfty=='同意'){
								if(this.confirmData.isJDXgr=='是'){
									console.log('14')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `提交管理部门审核`,
												color: '#FF9652',
												fn: async () => {
													if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){
														if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																this.qianZiScan=true
																this.signType=1
														}
														else{
															await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																await this.$loading.show();
																if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
																	await updateWdTb(this.ywbh); //更新輸出
																}
																await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																	await this.$loading.hide();
																	await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
																				await this.$bit.router.replace('/list_history');
																			}
																		}
																	]);
																})
															})	
														}
													}
												}
											}
										]
									}
								}								
							}else{
								console.log('15')
								this.btnType = {
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{
											str: `保存`,
											color: '#FF9652',
											fn: async () => {
												//console.log(this.modulesData)
												await this.$loading.show();
												await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
													await this.$loading.hide();
													await this.$confirm('保存成功!',[{text:'知道了'}]);
												}).catch(async err=>{
													await this.$loading.hide();
													await this.$confirm('保存失败!',[{text:'知道了'}])
												})
											}
										}	
									]
								}
								if(this.confirmData.isJDXgr=='是'){
									this.btnType.btns.push({
										str: `分享二维码给${this.configName.ydStr}`,
										color: '#FF9652',
										fn: async () => {
											if(this.formValidateFn()){
												if(this.$bit.deviceType=='PC'&&!this.isXingTai){
													await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
															this.qianZiScan=true
															this.signType=0
															this.grType={sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}
													})
												}
												else{
													await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
														await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
															await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res4=>{
																this.$bit.shareCodeFn(shareConfig3, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
															})
														})
													})	
												}
											}	
										}
									})
								}
							}
						}else{
							if(this.confirmData.jd_qlrsfty=='同意'){
								if(this.confirmData.isJDXgr=='是'){
									console.log('16')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `分享二维码给${this.configName.ydStr}`,
												color: '#FF9652',
												fn: async () => {
													this.$bit.shareCodeFn(shareConfig3, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
												}
											}
										]
									}	
								}
							}else{
								console.log('17')
								this.btnType = {
									tip: `请确认以上信息,如实无误!`,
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
										}
									]
								}
								if(this.confirmData.isJDXgr=='是'){
									this.btnType.btns.push({
										str: `分享二维码给${this.configName.ydStr}`,
										color: '#FF9652',
										fn: async () => {
											if(this.formValidateFn()){
												if(this.$bit.deviceType=='PC'&&!this.isXingTai){
													await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
															this.qianZiScan=true
															this.signType=0
															this.grType={sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}
													})
												}
												else{
													await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
														await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
															await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res4=>{
																this.$bit.shareCodeFn(shareConfig3, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
															})
														})
													})	
												}
											}	
										}
									})
								}
							}
						}
					}else if(this.confirmData.isFQR=='是'&&this.$bit.isKFQYFn()=='是'){
						//开发企业 
						console.log('17-1')
						if(this.confirmData.jd_qlrsfty!='同意'){
							this.btnType = {
								tip: `请确认以上信息,如实无误!`,
								btns:[
									{
										str: `分享二维码给抵押权人`,
										color: '#FF9652',
										fn: async () => {
											this.$bit.shareCodeFn({
												config1: '坐落:',
												config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
												config11: '业务编号:',
												config22: this.ywbh,
												config3: `请抵押权人使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
											}, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
										}
									}
								]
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
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{
											str: `分享二维码给${this.configName.jdStr}`,
											color: '#FF9652',
											fn: async () => {
												this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`,false);
											}
										},
										{
											str: `提交管理部门审核`,
											color: '#FF9652',
											fn: async () => {
												if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){
													if(this.$bit.deviceType=='PC'&&!this.isXingTai){
														this.qianZiScan=true
														this.signType=1
													}
													else{
														await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
															await this.$loading.show();
															await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																await this.$loading.hide();
																await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
																			await this.$bit.router.replace('/list_history');
																		}
																	}
																]);
															})
														})
													}
												}
											}
										}
									]
								}
							}else{
								console.log('19')
								this.btnType = {
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{
											str: `分享二维码给${this.configName.jdStr}`,
											color: '#FF9652',
											fn: async () => {
												this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`,false);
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
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `分享二维码给${this.configName.jdStr}`,
												color: '#FF9652',
												fn: async () => {
													this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`,false);
												}
											}
										]
									}
								}else{
									console.log('21')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `分享二维码给${this.configName.jdStr}`,
												color: '#FF9652',
												fn: async () => {
													if(this.formValidateFn()){
														if(this.$bit.deviceType=='PC'&&!this.isXingTai){
															await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	this.qianZiScan=true
																	this.signType=0
																	this.grType={sfyd:'已登', qllb:'用益权', grlb:'出租方'}
															})
														}
														else{
															await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'用益权', grlb:'出租方'}).then(async res4=>{
																		this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`);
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
							}else if(this.confirmData.ydQlrLen>1){
								if(this.confirmData.yd_brsfty=='同意'){
									console.log('22')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `分享二维码给共有人`,
												color: '#FF9652',
												fn: async () => {
													this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`,false);
												}
											}
										]
									}
								}else{
									console.log('23')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `分享二维码给共有人`,
												color: '#FF9652',
												fn: async () => {
													if(this.formValidateFn()){
													if(this.$bit.deviceType=='PC'&&!this.isXingTai){
															await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	this.qianZiScan=true
																	this.signType=0
																	this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
															})
														}
														else{
															await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
																		this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`);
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
					}
				}
				//限制权。。。暂无
				if(this.ywdy.hddy.hdczqllb=='限制权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
					
				}
				
				//串案提示
				if(isCA &&this.ywdy.hddy.hdwzh == '首活动'&& this.modulesData.hd.hdwzh != '首活动'){
					this.btnType = {
						tip:'请继续完成抵押业务!',
						btns:[]
					}
				}
				//铜陵电子签名签章流程
				if(this.versionType.indexOf('铜陵')>=0&&this.tlqzzt == '是'&&this.ywdy.hddy.sjywmc == '预购商品房预告登记注销'){
					let showSign = false
					if(this.btnType&&this.btnType.btns){
						this.btnType.btns.forEach(item=>{
							if(item.str == '下一步'||item.str.indexOf('提交管理部门')>=0 ){
								showSign = true
							}
						})
					}else{
						showSign = true
					}
					console.log(89545,this.qianZhangObj,showSign)
					if(this.btnType&&this.btnType.btns&&this.qianZhangObj&&this.qianZhangObj.status == 0&&showSign){
						this.btnType.btns =  this.btnType.btns.filter(item=>{
							return item.str!='下一步'&&item.str.indexOf('提交管理部门')<0
						})
						this.btnType.btns.push(
						{
							str: `电子签名(章)`,
							color: '#FF9652',
							fn: async () => {
							await this.$api.queryhtpage({ ywbh:this.ywbh})
							await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
							await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh}).then(res=>{
								this.$loading.show()
								if(res.type=='fail'){
									this.$loading.hide()
									this.$confirm(res.message, [{ text: '知道了' ,onPress:()=>{this.$router.replace('/index');}},]);
								}
							})
							}
						}
						)
						this.stepperIndex = 3
						if(this.ywdy.hddy.sjywmc == '预购商品房预告登记注销'){
							this.stepperIndex = 2
						}
					}else if(this.qianZhangObj&&this.qianZhangObj.status == 1&&showSign){
						this.stepperIndex = 3
						if(this.ywdy.hddy.sjywmc == '预购商品房预告登记注销'){
							this.stepperIndex = 2
						}
						this.btnType.btns = [
							{
							str: `刷新`,
							color: '#FF9652',
							fn: async () => {
								this.init()
							}
							},
							{
							str: `分享电子签名(章)二维码`,
							color: '#FF9652',
							fn: async () => {
								let shareConfig = {
								config1: `前往签字确认页面:`,
								config2: '有待签署的文件',
								config11: '业务编号:',
								config22: this.ywbh,
								config3: `请使用皖事通(铜陵市)内的不动产服务一体化平台的扫一扫`
								}
								this.$bit.shareCodeFn( shareConfig, '/qianziiframe', `ywbh=${this.ywbh}&signusertype=1`, false )
							}
							}
						]
					}else if(this.btnType&&this.btnType.btns&&this.QianZiZhuangTai.status&&this.QianZiZhuangTai.status==0&&showSign){
					this.btnType.btns = [
						{
						str: `电子签名(章)1`,
						color: '#FF9652',
						fn: async () => {
							this.$loading.show()
							await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
							this.$loading.show()
							let qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
							this.$loading.show()
							await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:qianziobj.flowId})
							this.$loading.show()
							await this.$http.post('/jgdzqz/saveGrKey',{ywbh:this.$route.query.ywbh})
							this.$loading.show()
							await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
							this.$confirm(`请注意查收E签宝的手机短信，通过短信链接完成电子签署!`, [{
							text: '知道了', onPress: async () => {
								this.init()
							}
							}])

						}
						}
					]
					this.stepperIndex = 4
					}else if(this.QianZiZhuangTai.status&&this.QianZiZhuangTai.status==1&&showSign){
						this.stepperIndex = 4
						this.btnType.btns = [
							{
							str: `分享电子签名(章)链接`,
							color: '#FF9652',
							fn: async () => {
								let res = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
								this.qzxx = res.signUrlData
								this.showQzlj = false
								this.showQzlj = true
							}
							},
							{
							str: `下一步`,
							color: '#FF9652',
							fn: async () => {
								this.$loading.show()
								let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}),
													this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})])
								if(resArr[0].isExist&&resArr[1].type=='fail'){
									if(resArr[0].signData.isFinish){ 
										await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
										await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
									}
								}
								this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
								if(this.QianZiZhuangTai.status==2){
								this.$loading.hide()
								this.init()
								}else{
								this.$loading.hide()
								this.$confirm(`电子签名(章)未完成，请等待!`, [{
									text: '知道了', onPress: async () => {
									this.init()
									}
								}])
								}
								
							}
							}
						]
					}
			}
				
			}
			
			//20220811 买卖抵 买卖不在申请步骤时，查询是否有抵押业务 若无则显示按钮“生成抵押业务”
			if(this.ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1&&this.ywdy.hddy.hdmc!='申请'&&this.modulesData.hd.hdmc!='申请'){
				await this.$http.post('/v1/business/queryCanCreateDyywByMmywbh',{ywbh:this.ywbh},{bitload: false,errorHandle: false}).then(async res=>{
					if(res.canCreateDy&&res.canCreateDy===true){
						this.btnType = {
							tip: `请确认以上信息,如实无误!`,
							btns: [
								{
									str: `生成抵押业务`,
									color: '#FF9652',
									fn: async () => {
										await this.$loading.show();
										await this.$http.post('/v1/business/createDyywByMmywbh',{ywbh:this.ywbh},{bitload: false}).then(async res=>{
											this.btnType = {tip:'',btns:[]}
											await this.$loading.hide();
											await this.$message.success('抵押业务创建成功');
											if (res.ywbh && res.ywxh) {
												await this.$bit.router.replace('/detail_qf',{ywbh:res.ywbh,ywxh:res.ywxh});
											} else {
												await this.$bit.router.replace('/list_history');
											}
										})
									}
								}]
						};
					}
				})
			}
			
			//20220908 未获取到监管子账号的 显示“保存”“重新获取”只有开发企业
			if(this.ywbh && this.ywxh && (this.ywxh==15791 || this.ywxh==17554)&&this.modulesData.zjjg&&this.modulesData.zjjg.needXnzzh==1){
				if(this.confirmData.isFQR=='是'&&this.confirmData.isYD=='是'){
					this.btnType = {
						tip: `请先同步监管信息`,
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
								str: `同步监管信息`,
								color: '#FF9652',
								fn: async () => {
									await this.$loading.show();
									await this.getzjjgzzhData(this.ywbh,this.ywxh,true,async()=>{
										this.firstLoad = true;
										await this.refreshFn();
									})
								}
							}
						]
					}
				}
			}
			

			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				let noticeHeight = this.$refs.notice&&this.$refs.notice.$el.scrollHeight?this.$refs.notice.$el.scrollHeight:0;
				this.$refs.pageApplyzy.style.height = `calc(100% - ${btnHeight+60+noticeHeight}px)`;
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
						//2022-03-08 邢台电子签名签章调用
						if(this.versionType.indexOf('邢台')>=0||this.versionType.indexOf('铜陵')>=0){
                            this.$bit.kaiqiDianZi(this.ywbh,this.ywdy)
						}
						await this.$loading.hide();
						this.firstLoad = false;
					}
				},150)
			}else{
				this.hiddenLoadFn(false);
				this.firstLoad = false;
			}
		},
		async saveHtcol(){
			try {
				if(this.$refs['tab_htwh_0']){
					this.$refs['tab_htwh_0'][0].saveHtNolog()
				}
			}catch (err){

			}
		},
		//刷新
		async refreshFn(){
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.isLoad = true;
			await this.getDetailDataFn(async ()=>{
				await this.getRightHolderConfirmData(async ()=>{
					await this.getHtFn(async ()=>{
						await this.getZjlbFn(async ()=>{
							this.btnTypeFn();
						})
					})
				})
			})
		}
	}
};
</script>
<style lang="scss" scoped>
.page-applyzy{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
</style>
