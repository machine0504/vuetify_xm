<template>
	<div class="page-zjjg" ref="pageZjjg" v-if="!isLoad">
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
						<v-form ref="form_hd_1" lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select disabled label="业务名称" v-model="ywData.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务编号" v-model="ywData.hd.ywbh"></bit-input>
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
						<v-form ref="form_hd_1" lazy-validation>
							<div>
								
							</div>
							<!-- 开发企业 -->
							<template>
								<div class="bit-title">
									<bit-title title="开发企业"></bit-title>
								</div>
								<div class="modules-content">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="开发企业名称"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="开发企业信用代码"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="开发企业地址"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="开发企业电话"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="法定代表人全称"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="法定代表人身份证号码"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="法定代表人电话"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<div class="modules-content mt-2">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="代理人全称"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="代理人身份证号码"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="代理人电话"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</template>
							<!-- 监管银行 -->
							<template>
								<div class="bit-title">
									<bit-title title="监管银行"></bit-title>
								</div>
								<div class="modules-content">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="监管银行名称"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="监管银行信用代码"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="监管银行地址"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="监管银行电话"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="法定代表人全称"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="法定代表人身份证号码"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="法定代表人电话"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<div class="modules-content mt-2">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="代理人全称"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="代理人身份证号码"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="代理人电话"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</template>
							<!-- 监理企业 -->
							<template>
								<div class="bit-title">
									<bit-title title="监理企业"></bit-title>
								</div>
								<div class="modules-content">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="监理企业全称"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="监理企业信用代码"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="监理企业地址"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="监理企业电话"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</template>
							<!-- 施工企业 -->
							<template>
								<div class="bit-title">
									<bit-title title="施工企业"></bit-title>
								</div>
								<div class="modules-content">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="施工企业全称"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="施工企业信用代码"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="施工企业地址"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="施工企业电话"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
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
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="省"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="市"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="区县"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目名称"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目坐落"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="幢号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="幢坐落"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="监管资金总账号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="监管资金总金额" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="户号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="户坐落"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="监管资金子账号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="监管资子金额" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="开发贷款银行全称"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="开发贷款金额" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="开发贷款起始日期"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="开发贷款结束日期"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="按揭贷款银行全称"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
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
						附件
					</div>
				</v-tab-item>
			</template>
		</v-tabs>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>

	</div>
</template>
<script>
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {btn},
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
			}
		};
	},
	async mounted() {
		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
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
			await this.getYwdyFn(async ()=>{
				await this.getDetailDataFn(async()=>{
					this.btnTypeFn()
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
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.ywData = res;
				console.log('获取的数据:',this.ywData)
			})
			if (callback) {
				callback();
			}
		},
		
		
		//按钮判断
		btnTypeFn(){
			this.isLoad = false;
			//动态设置高度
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
</style>
