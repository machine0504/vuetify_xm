<template>
	<div class="page-detail" ref="pageDetail" v-if="!isLoad">
		<v-tabs
			v-model="tab"
			class="bit-tabs"
			dark
			center-active
			:centered="false"
			:prev-icon="undefined"
			:next-icon="undefined"
		  >
				<!-- 业务 -->
				<template>
					<v-tab href="#tab_hd_1" key="index_hd_1" title="业务">
						<span>1.业务</span>
						<span class="bit-hidden">{{ initTabFn(`tab_hd_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_hd_1" key="index_hd_1">
						<div class="modules-div">
							<v-form ref="form_hd_1" lazy-validation>
								<div class="modules-content">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywData.hd.ywbh"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务名称" :value="nameExit(ywData.hd.sjywmc)"></bit-input></v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</v-form>
						</div>
					</v-tab-item>
				</template>
				
				<!-- 开发企业 -->
				<template>
					<v-tab href="#tab_kfqy_1" key="index_kfqy_1" title="开发企业">
						<span>2.开发企业</span>
						<span class="bit-hidden">{{ initTabFn(`tab_kfqy_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_kfqy_1" key="index_kfqy_1">
						开发企业
					</v-tab-item>
				</template>
				
				<!-- 项目 -->
				<template>
					<v-tab href="#tab_xm_1" key="index_xm_1" title="项目">
						<span>3.项目</span>
						<span class="bit-hidden">{{ initTabFn(`tab_xm_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_xm_1" key="index_xm_1">
						项目
					</v-tab-item>
				</template>
				
				<!-- 商品房 -->
				<template>
					<v-tab href="#tab_zh_1" key="index_zh_1" title="商品房">
						<span>4.商品房</span>
						<span class="bit-hidden">{{ initTabFn(`tab_zh_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_zh_1" key="index_zh_1">
						商品房
					</v-tab-item>
				</template>
				
				<!-- 进度 -->
				<template>
					<v-tab href="#tab_jd_1" key="index_jd_1" title="进度">
						<span>5.进度</span>
						<span class="bit-hidden">{{ initTabFn(`tab_jd_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_jd_1" key="index_jd_1">
						进度
					</v-tab-item>
				</template>
				
				<!-- 销售方式 -->
				<template>
					<v-tab href="#tab_xsfa_1" key="index_xsfa_1" title="销售方式">
						<span>6.销售方式</span>
						<span class="bit-hidden">{{ initTabFn(`tab_xsfa_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_xsfa_1" key="index_xsfa_1">
						<xsfa :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :dwinfoData="dwinfoData"></xsfa>
					</v-tab-item>
				</template>
				
				<!-- 抵押情况 -->
				<template>
					<v-tab href="#tab_dyqk_1" key="index_dyqk_1" title="抵押情况">
						<span>7.抵押情况</span>
						<span class="bit-hidden">{{ initTabFn(`tab_dyqk_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_dyqk_1" key="index_dyqk_1">
						<dyqk ref="dyqk" :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :dwinfoData="dwinfoData"></dyqk>
					</v-tab-item>
				</template>
				
				<!-- 价格备案情况 -->
				<template>
					<v-tab href="#tab_jg_1" key="index_jg_1" title="价格备案情况">
						<span>8.价格备案情况</span>
						<span class="bit-hidden">{{ initTabFn(`tab_jg_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_jg_1" key="index_jg_1">
						价格备案情况
					</v-tab-item>
				</template>
				
				<!-- 预售资金监管 -->
				<template>
					<v-tab href="#tab_zjjg_1" key="index_zjjg_1" title="预售资金监管">
						<span>9.预售资金监管</span>
						<span class="bit-hidden">{{ initTabFn(`tab_zjjg_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_zjjg_1" key="index_zjjg_1">
						预售资金监管
					</v-tab-item>
				</template>
				
				<!-- 物业服务 -->
				<template>
					<v-tab href="#tab_wy_1" key="index_wy_1" title="物业服务">
						<span>10.物业服务</span>
						<span class="bit-hidden">{{ initTabFn(`tab_wy_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_wy_1" key="index_wy_1">
						物业服务
					</v-tab-item>
				</template>
				
				<!-- 白蚁防治和质量责任承担 -->
				<template>
					<v-tab href="#tab_fzcd_1" key="index_fzcd_1" title="白蚁防治和质量责任承担">
						<span>11.白蚁防治和质量责任承担</span>
						<span class="bit-hidden">{{ initTabFn(`tab_fzcd_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_fzcd_1" key="index_fzcd_1">
						白蚁防治和质量责任承担
					</v-tab-item>
				</template>
				
				<!-- 预售节能环保 -->
				<template>
					<v-tab href="#tab_jnhb_1" key="index_jnhb_1" title="预售节能环保">
						<span>12.预售节能环保</span>
						<span class="bit-hidden">{{ initTabFn(`tab_jnhb_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_jnhb_1" key="index_jnhb_1">
						预售节能环保
					</v-tab-item>
				</template>
				
				<!-- 信息公开 -->
				<template>
					<v-tab href="#tab_xxgk_1" key="index_xxgk_1" title="信息公开">
						<span>13.信息公开</span>
						<span class="bit-hidden">{{ initTabFn(`tab_xxgk_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_xxgk_1" key="index_xxgk_1">
						信息公开
					</v-tab-item>
				</template>
				
				<!-- 预售行为承诺 -->
				<template>
					<v-tab href="#tab_xwcn_1" key="index_xwcn_1" title="预售行为承诺">
						<span>14.预售行为承诺</span>
						<span class="bit-hidden">{{ initTabFn(`tab_xwcn_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_xwcn_1" key="index_xwcn_1">
						预售行为承诺
					</v-tab-item>
				</template>
				
				<!-- 附件上传 -->
				<template>
					<v-tab href="#tab_fj_1" key="index_fj_1" title="附件上传">
						<span>15.附件上传</span>
						<span class="bit-hidden">{{ initTabFn(`tab_fj_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_fj_1" key="index_fj_1">
						附件上传
					</v-tab-item>
				</template>
				
				<!-- 合同 -->
				<template>
					<v-tab href="#tab_ht_1" key="index_ht_1" title="合同">
						<span>15.合同</span>
						<span class="bit-hidden">{{ initTabFn(`tab_ht_1`) }}</span>
					</v-tab>
					<v-tab-item class="px-4 py-3" value="tab_ht_1" key="index_ht_1">
						合同
					</v-tab-item>
				</template>
				
		</v-tabs>
			
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
		
	</div>
</template>
<script>
import { nameExit } from '@/pages/apply/name';
import btn from '@/components/modules/btn';

import xsfa from '@/components/yushou/xsfa.vue';
import dyqk from '@/components/yushou/dyqk.vue';


export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { btn,xsfa,dyqk },
	data() {
		return {
			nameExit,
			tabArr:[],
			tab:'',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			dwinfoData:{},
			versionType: window.baseConfig.versionType,
			isLoad: true,
			ywbh: '',
			ywxh: '',
			ywdy: null,
			btnType:{}
		};
	},
	async mounted() {
		console.log(111)
		if(this.$root.$children[0].$refs.externalDevices){
			this.externalDevices = this.$root.$children[0].$refs.externalDevices;
		}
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
	watch:{},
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
			console.log(this.ywxh,this.ywbh)
			if (this.ywxh&&this.ywbh) {
				await this.$loading.show();
				this.hiddenLoadFn(true);
				this.isLoad = true;
				this.tabArr = [];
				await this.getYwdyFn(async () => {
					await this.getDwInfo(async ()=>{
						await this.getDetailDataFn(async ()=>{
							this.btnTypeFn();
						})
					})	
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
		//获取业务详情
		async getDetailDataFn(callback){
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.ywData = res;
				console.log(this.ywData)
			})
			if (callback) {
				callback();
			}
		},
		//获取单位详细信息
		async getDwInfo(callback) {
			await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
				this.dwinfoData = res ? res : {};
			});
			if (callback) {
				callback();
			}
		},
		//按钮判断
		btnTypeFn(){
			//工作人员发起 无分享 
			this.btnType = {};
			this.btnType = {
				tip: `请确认以上信息,如实无误!`,
				btns:[
					{
						str: `提交管理部门审核`,
						color: '#FF9652',
						fn: async () => {
							await this.submitFn();
						}
					},
					{
						str: `保存`,
						color: '#FF9652',
						fn: async () => {	
							if(this.$refs.dyqk&&this.$refs.dyqk.saveYsxkdyxxFn){
								await this.$refs.dyqk.saveYsxkdyxxFn().then(async res=>{
									await this.saveFn();
								})
							}
							
						}
					},
				]
			}
			
			
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				let noticeHeight = this.$refs.notice&&this.$refs.notice.$el.scrollHeight?this.$refs.notice.$el.scrollHeight:0;
				this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight+60+noticeHeight}px)`;
				this.loadOnceFn();
			},0)
			this.$loading.hide();
		},
		//保存业务
		async saveFn(){
			console.log(this.ywData)
			await this.$loading.show();
			await this.$api.saveData(this.ywData).then(async res => {
				await this.$loading.hide();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//提交业务
		async submitFn(){
			console.log(this.ywData)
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
					console.log(`${this.tabArr[count-1]}`)
					if(count==this.tabArr.length+1){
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
.page-detail{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
</style>
