<template>
	<div class="page-zjjg" ref="pageZjjg" v-if="!isLoad" >
		<v-tabs
			v-model="tab"
			class="bit-tabs"
			:class="{'vertical':$bit.deviceType=='PC'}"
			dark
			center-active
			:centered="false"
			:vertical="$bit.deviceType=='PC'?true:false"
			:grow="$bit.deviceType=='PC'?false:true"
			:prev-icon="undefined"
			:next-icon="undefined"
		  >
			<!-- 业务 -->
			<template>
				<v-tab href="#tab_hd_1" key="index_hd_1" title="业务">
					<span>业务</span>
					<span class="bit-hidden">{{initTabFn(`tab_hd_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_hd_1" key="index_hd_1">
					<div class="modules-div">
						<v-form lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务名称" v-model="ywData.hd.llywmc"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务编号" v-model="ywData.ywbh"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 单位和个人 -->
			<template>
				<v-tab href="#tab_gr_1" key="tab_gr_1" title="单位/个人">
					<span>单位/个人</span>
					<span class="bit-hidden">{{initTabFn(`tab_gr_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_gr_1" key="tab_gr_1">
					<div class="modules-div">
						<v-form  lazy-validation>
							<template  >
								<!-- 开发企业 -->
								<div >
									<div class="bit-title">
										<bit-title title="开发企业"></bit-title>
									</div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
                                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow disabled v-model='peopleInfo.kaifaqiye.mc' label="开发企业名称" ></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" v-model='peopleInfo.kaifaqiye.dlr' cols="12" sm="12" md="6" lg="4" >
															<bit-input auto-grow disabled label="代理人全称" ></bit-input>
														</v-col>
														<v-col class="pa-0 px-2"  v-model='peopleInfo.kaifaqiye.dh' cols="12" sm="12" md="6" lg="4">
															<bit-input auto-grow disabled label="代理人电话"></bit-input>
														</v-col>
														
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									
								</div>
								<!-- 监管银行 -->
								<div >
									<div class="bit-title">
										<bit-title title="监管银行"></bit-title>
									</div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow v-model='peopleInfo.yinhang.mc' disabled label="监管银行名称" ></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow v-model='peopleInfo.yinhang.dlr' disabled label="代理人全称"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow v-model='peopleInfo.yinhang.dh' disabled label="代理人电话" ></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
							
								</div>
								<!-- 监理企业 -->
								<div >
									<div class="bit-title">
										<bit-title title="监理企业"></bit-title>
									</div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow v-model='peopleInfo.jianliqiyemc' disabled label="监理企业全称" ></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</div>
								<!-- 施工企业 -->
								<div >
									<div class="bit-title">
										<bit-title title="施工企业"></bit-title>
									</div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow v-model='peopleInfo.shigongqiyemingc' label="施工企业全称" disabled ></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</div>
							</template>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 项目 -->
			<template>
				<v-tab href="#tab_xm_1" key="tab_xm_1" title="项目">
					<span>项目</span>
					<span class="bit-hidden">{{initTabFn(`tab_xm_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_xm_1" key="tab_xm_1">
					<div class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<!-- 项目数据 -->
							<div class="select-title"  >
									    <div class='select-icon'></div>
										<div class='select-text'>
											项目信息<v-icon style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
										</div>
						  </div>
							<div class="modules-content" v-if='showXiangMu'>
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="省" disabled v-model='ywData.yd_f.sh1mc'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="市" v-model='ywData.yd_f.sh2mc' disabled></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="区县" v-model='ywData.yd_f.qxmc' disabled></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目名称" disabled v-model="ywData.yd_f.xmmc"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目坐落" disabled v-model="ywData.yd_f.xmzl"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目监管协议编号" v-model="ywData.yd_f.jgxybh" disabled></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目监管资账号" v-model="ywData.yd_f.jgzjzh" disabled></bit-input>
												
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="项目上期支出结余" suffix="万元" v-model="ywData.yd_f.sqzcjy" disabled></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow  label="项目本期支出" v-model="ywData.yd_f.bqzcfs" suffix="万元" disabled></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="项目本期支出结余" v-model="ywData.yd_f.bqzcjy"  suffix="万元" disabled></bit-input-2>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							<!-- 幢数据 -->
							<template v-for="(zh,indext) in ywData.yd_f.zhlist">
								<div class="select-title" :key='zh.bqsrjy' >
									    <div class='select-icon'></div>
										<div class='select-text'>
											{{indext+1}}幢信息<v-icon style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
										</div>
							    </div>
								<div class="modules-content mt-2"  :key="indext">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow v-model="zh.zxh" label="幢号" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow v-model="zh.zl" label="幢坐落" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow v-model="zh.jgzjzzh" label="幢监管资金账号" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												    <bit-select   label="付款节点" disabled  :rules="formRules.NOEmpty"  v-model="zh.skjd"  itemText="hdmc" itemValue="ywdyxh"></bit-select>
											    </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												    <bit-select   disabled label="付款用途" v-model="zh.skjd" :rules="formRules.NOEmpty"></bit-select>
											    </v-col>												
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="收款企业全称" v-model="zh.skyt" :rules="formRules.NOEmpty"></bit-input>
												</v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												    <bit-select disabled :rules="formRules.NOEmpty" v-model="zh.skdwkhh"  label="收款企业开户行" ></bit-select>
											    </v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled :rules="formRules.NOEmpty"  v-model="zh.skdwyhzh" auto-grow label="收款企业账号"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="幢上期支出结余" v-model="zh.sqsrjy" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input-2 :disabled='isSubmit' @mouseup='watchmoney(zh)' :rules="formRules.moneyRules" auto-grow label="幢本期支出" v-model="zh.bqsrfs" suffix="万元" ></bit-input-2>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input  auto-grow label="幢本期支出结余" v-model="zh.bqzcjy" disabled></bit-input>
												</v-col>
												<!-- 户数据 楼盘表 -->
												<template>
													<div class="modules-content ma-1">
														<v-card outlined>
															<v-card-text class="pa-1 pb-3 pt-1">
																<v-row class="pa-0 ma-0">
																	<lpb type="read" :data="$bit.housesGroupFn(zh.hlist)" tip="点击房号可查看详细" :tipzd="LouPanBiaoHu"></lpb>
																</v-row>
															</v-card-text>
														</v-card>
													</div>
												</template>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</template>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 附件 -->
			<template>
				<v-tab href="#tab_fj_1" key="tab_fj_1" title="附件">
					<span>附件</span>
					<span class="bit-hidden">{{initTabFn(`tab_fj_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
					<div class="modules-div">
					<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动'&&ywData.hd.hdwzh == '首活动'"></up-load>
					</div>
				</v-tab-item>
			</template>
		</v-tabs>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>

	</div>
</template>

<script>
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';

import upLoad from '@/components/uploads/zjdata';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {btn,lpb,upLoad},
	data() {
		return {
			nameExit,
			formRules,
			isLoad:true,
			tabArr:[],
			tab:'',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			btnType:{},
			ywxh:'',
			hddy:{},
			ywbh:'',
			ywData:{
				hd:{},
				jd_gr:[],
				yd_f:{}
			},

			showXiangMu:true,
			showDong:[],

			LouPanBiaoHu:[
				{zd:'fh',text:'户号'},
				{zd:'zl',text:'户座落'},
				{zd:'jgzjzzh',text:'户监管资金账号'},
				{zd:'sqsrjy',text:'户上期支出结余（万元）',dw:'万元'},
				{zd:'bqsrfs',text:'户本期支出（万元）',dw:'万元'},
				{zd:'bqzcjy',text:'户本期支出结余（万元）',dw:'万元'},
			],

			

			isSubmit:false,

			peopleInfo:{
				kaifaqiye:{
					mc:"",
					dlr:"",
					dh:""
				},
				yinhang:{
					mc:"",
					dlr:"",
					dh:""
				},
				jianliqiyemc:"",
				shigongqiyemingc:"",

				//资料上传列表数组
				zjlbData:[]
			}
		};
	},
	
	async mounted() {
		if (this.$route.query.ywbh) {
			this.ywbh = this.$route.query.ywbh;
			await this.init();
		}else{
			await this.$confirm('参数错误!', [
				{
					text: '知道了'
				}
			]);
		}
	},
	methods: {
       
	    watchmoney(item){
			console.log(item)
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
			await this.$loading.show();
			this.hiddenLoadFn(true);
				await this.getDetailDataFn(async()=>{
					await this.getYwdyFn(async()=>{
						await this.getZjlbFn(async()=>{
                           await this.btnTypeFn()
						})
                          
					})
				})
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
			});
		},
		//获取业务详情
		async getDetailDataFn(callback){
			this.$http.get('/v2/business/queryDetailData?ywbh='+this.ywbh).then(res=>{
				console.log(res)
				this.ywData = res
				this.ywxh = res.ywxh
				//将项目/个人信息取出来进行展示
				if(this.ywData.jd_gr!=null){
					this.ywData.jd_gr.forEach(item=>{
					if(item.js=='开发企业'){
						this.peopleInfo.kaifaqiye.mc = item.dwqch
						if(item.grxx){
                            item.grxx.forEach(itemt=>{
							if(itemt.grlb == '代理人'){
								this.peopleInfo.kaifaqiye.dlr = itemt.grqch
								this.peopleInfo.kaifaqiye.dh = itemt.lxdh
							}
						     })
						}
					}
					if(item.js=='监管银行'){
						this.peopleInfo.yinhang.mc = item.dwqch
						if(item.grxx){
                             item.grxx.forEach(itemt=>{
							if(itemt.grlb == '代理人'){
								this.peopleInfo.yinhang.dlr = itemt.grqch
								this.peopleInfo.yinhang.dh = itemt.lxdh
							}
						 })
						}
						
					}
					if(item.js =='监理企业'){
						this.peopleInfo.jianliqiyemc = item.dwqch
					}
					if(item.js=='施工企业'){
						this.peopleInfo.shigongqiyemingc = item.dwqch}
				})
				}
				this.ywData.yd_f.zhlist.map(item=>{
                    if(item.sqsrjy == null||item.sqsrjy==''){
						return item.sqsrjy =0
					}
				})
				if(this.ywData.yd_f.sqzcjy==null||this.ywData.yd_f.sqzcjy==''){
					this.ywData.yd_f.sqzcjy = 0
				}
				if (callback) {
				callback();
			}
			})
			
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
		
		//按钮判断
		btnTypeFn(){
				this.btnType = {
					btns:[
						{
							str: `保存`,
							color: '#FF9652',
							fn: async () => {
								console.log(JSON.stringify(this.ywData))
								this.$http.post('/v2/business/saveFkData',this.ywData).then(res=>{
									this.ywbh = res

									//再次回调显示数据
									this.getDetailDataFn()
								})
							}
						},
						{
							str: `提交管理部门`,
							color: '#FF9652',
							fn: async () => {
                                 this.$http.post('/v2/business/saveFkData',this.ywData).then(res=>{
									//再次回调显示数据
									this.$api.submitData({
										//hdxh: res.ywxh,
										ywbh: res,
										yijian: '同意'
									}).then(res=>{}).catch(err=>{

									})
								})
							}
						}
					]
				
			}
			
			//动态设置高度
			this.isLoad = false
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight+60}px)`;
				this.loadOnceFn();
			},0)
			this.$loading.hide();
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
.page-zjjg{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
.modules-content{
	width: 100%;
}
.select-title{
	height: 44px;
	width: 100%;
	padding-left: 13px;
	box-sizing: border-box;
	position: relative;
	.select-text{
      font-size: 17px;
      letter-spacing: 1px;
      line-height: 44px;
	  text-align: left;
	}
	.select-icon{
		width: 6px;
        height: 13px;
        background-color: #FFB25A;
		position: absolute;
		top:50%;
		left: 0px;
		transform: translate(0,-50%);
	}
}
</style>
