<template>
	<div class="page-zjjg" ref="pageZjjg">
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
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy">
											    <bit-input auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)" disabled></bit-input>													
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="业务编号" disabled></bit-input>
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
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<div class="modules-content mt-2">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="法定代理人全称"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="法定代理人电话"></bit-input>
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
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<div class="modules-content mt-2">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="法定代理人全称"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="法定代理人电话"></bit-input>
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
										<add-ress :area="area" :edit="true" @areaData="getAreaData"></add-ress>
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目名称"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目坐落"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目监管协议编号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目监管资金账号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="项目上期收入结余" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="项目本期收入" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="项目本期收入结余" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="幢号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="幢座落"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="幢监管资金账号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="幢上期收入结余" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="幢本期收入" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="幢本期收入结余" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="户号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="户座落"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="户监管资金账号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="户上期收入结余" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="户本期收入" suffix="万元"></bit-input-2>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input-2 auto-grow label="户本期收入结余" suffix="万元"></bit-input-2>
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
					<bit-empty tip="未获取到数据"></bit-empty>
					<!-- <up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="modulesData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :confirm="confirmData"></up-load> -->
				</v-tab-item>
			</template>
		</v-tabs>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>

	</div>
</template>
<script>
/*eslint-disable*/
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import provinceList from '@/common/address';
import btn from '@/components/modules/btn';
import addRess from '@/components/address/index';
import upLoad from '@/components/uploads/zjdata';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {btn,addRess},
	data() {
		return {
			nameExit,
			formRules,
			tabArr:[],
			tab:'',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad: true,
			btnType:{},
			je:'',
			ywdy:null,
			zjlbData:[],
			confirmData:{},
			modulesData: {},
            provinceData: [],
			cityData: [],
			areaData: [],
            area:{
                lxs:'四川省',
                lxshi:'自贡市',
                lxqx:'大安区'
            }
		};
	},
	async mounted() {
		await this.init()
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
			await this.getYwdyFn(async ()=>{
				this.btnTypeFn()
				this.provinceData = provinceList.provinceList;
			})
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(res => {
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
		//获取地址数据
		getAreaData(data){
			console.log(520,data)
		},
		selectProvince(provinceValue) {
			this.cityData = [];
			this.zjjg.lxshi = null;
			this.areaData = [];
			this.zjjg.lxqx = null;
			for (let i = 0; this.provinceData.length > i; i++) {
				if (this.provinceData[i].name == provinceValue) {
					this.cityData = this.provinceData[i].cityList;
				}
			}
			this.zjjg.lxshi = this.cityData[0].name;
			this.selectCity(this.cityData[0].name)
		
		},
		selectCity(cityVaule) {
			this.areaData = [];
			for (let i = 0; this.cityData.length > i; i++) {
				if (this.cityData[i].name == cityVaule) {
					this.areaData = this.cityData[i].areaList;
				}
			}
			if (this.areaData.length>0) {
				if(this.areaData[0]){
					this.selectLxqx( this.areaData[0]);
				}else{
					this.selectLxqx(cityVaule)
				}
			}
		},
        selectLxqx(lxqxVaule){
			this.zjjg.lxqx = lxqxVaule;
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
