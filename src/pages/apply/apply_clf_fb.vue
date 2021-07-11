<template>
	<div class="page-zjjg" ref="pageZjjg"  v-if='!isLoad' >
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
			v-if='!qianZiScan'
		  >
			<!-- 业务 -->
			<template>
				<v-tab href="#tab_hd_1" key="index_hd_1" title="业务">
					<span>业务</span>
					<span class="bit-hidden">{{initTabFn(`tab_hd_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_hd_1" key="index_hd_1">
					<div class="modules-div">
					  <div class="modules-div">
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务名称" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务编号" ></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
					</div>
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
						<v-form lazy-validation>
							<div class="bit-title">
										<bit-title title="经纪企业信息"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined >
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="企业名称" v-model='dwinfoData.dwqch' ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="企业信用代码" v-model='dwinfoData.zjhm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="备案证书编号" v-model='dwinfoData.zjhm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="企业地址" v-model='dwinfoData.dz'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="企业电话号码" v-model='dwinfoData.lxdh'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表全称"  v-model='dwinfoData.fddbr.grqch'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表身份证号码" v-model='dwinfoData.fddbr.zjhm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表地址" v-model='dwinfoData.fddbr.dz'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表电话号码" v-model='dwinfoData.fddbr.lxdh'></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>

							<div class="bit-title">
										<bit-title title="代理人信息"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="代理人全称" v-model='grInfo.grqch'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input  v-model='grInfo.zjhm' disabled auto-grow label="代理人身份证号码" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="代理人资格证书编号" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input  disabled auto-grow label="代理人地址" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input v-model='grInfo.lxdh' disabled auto-grow label="代理人电话号码" ></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 项目 -->
			<template>
				<v-tab href="#tab_xm_1" key="tab_xm_1" title="不动产">
					<span>委托协议</span>
					<span class="bit-hidden">{{initTabFn(`tab_xm_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_xm_1" key="tab_xm_1">
					<div class="modules-div">
						<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-date auto-grow date label="协议开始时间" ></bit-date>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-date auto-grow date label="协议结束时间" ></bit-date>
											</v-col>
									        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-input
													required
													uppercase
													auto-grow
													label="委托售价"
													suffix="元"
													:rules="formRules.moneyRules"
												></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-select
													required
													label="争议解决方式"
													
												></bit-select>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
					
					</div>
				</v-tab-item>
			</template>
			<!-- 附件 -->
			<template>
				<v-tab href="#tab_fj_1" key="tab_fj_1" title="附件">
					<span>上传附件</span>
					<span class="bit-hidden">{{initTabFn(`tab_fj_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
					
				</v-tab-item>
			</template>
		</v-tabs>
		
		<!-- 按钮 -->
	   <!-- 按钮 -->
	   <scan :ywbh="this.ywbh" :ywxh="this.ywxh" v-if="qianZiScan" @closeSan="close" :grType="grType" :signType="signType" :confirm="confirmData"></scan>
	   <btn ref="btn" :btnType="btnType"></btn>

	   
       
	</div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
import scan from '@/components/modules/scan.vue';
import btn from '@/components/modules/btn';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {btn,scan},
    name:'apply_clf_fb',
    data(){
        return {
			    formRules,
                //个人信息
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            	tabArr:[],
                tab:'',
				btnType:{},
				isLoad:true,

				ywbh:"2021070800010",
				ywxh:'15991',
				qianZiScan:false,
				grType:null,
				signType:null,
				confirmData:{},

				//单位信息
				dwinfoData:[],

				saveObj:{

				},
				ywdy:null,
				
        }
    },
	async mounted(){
		this.$loading.show()
		
		this.$api.queryDetailData({ywbh:this.$route.query.ywbh+''})
		this.dwinfoData = await this.getDwInfo()
		this.ywdy = await this.getYwdy()
		this.btnTypeFn()
		},
	methods:{

		//二维码关闭按钮
        async close(data){
			this.qianZiScan=data
			//this.$bit.router.replace('/list_lsjl');
			await this.refreshFn();
		},
		//页面刷新函数
        async refreshFn(){
		},
		//生产tab数组
        initTabFn(refTab){
			if(this.tabArr.indexOf(refTab)==-1){
				this.tabArr.push(refTab);
			}
			return '';
		},
		//获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: 18705 })
		},
		//生产ywbh函数
		saveDate(callback){
			let obj = {
				qymc:this.dwinfoData.dwqch,
				bazsbh:this.dwinfoData.zzzjhm,
				qyxydm:this.dwinfoData.zjhm,
				qydz:this.dwinfoData.dz,
				qydhhm:this.dwinfoData.fddbr.lxdh,
				frdbqc:this.dwinfoData.fddbr.grqch,
				frdbsfzhm:this.dwinfoData.fddbr.zjhm,
				frdbdz:this.dwinfoData.fddbr.dz,
				frdbdhhm:this.dwinfoData.fddbr.lxdh,
				dlrqc:this.grInfo.grqch,
				dlrsfzhm:this.grInfo.zjhm,
				dlrdz:'',
				dlrdhhm:this.grInfo.lxdh,
				ywbh:this.ywbh

			}
			this.$http.post('/v2/business/cq/saveData',obj).then(res=>{

			})
		},
		//生产按钮，以及页面样式大小生成
		btnTypeFn(){
			console.log('111')
				this.btnType = {
					btns:[
						{
							str: `保存`,
							color: '#FF9652',
							fn: async () => {
                               
							}
						},
						{
							str: `分享二维码给权利人`,
							color: '#FF9652',
							fn: async () => {
							let shareConfig={
								config1: '中介人邀请您授权房源发布:',
								config2: this.grInfo.grqch,
								config11: '业务编号:',
								config22: this.ywbh,
								config3: `请权利人使用APP应用扫描此二维码`
							}
                                //  if(this.$bit.deviceType=='PC'){
								// 	 this.confirmData = {
								// 		 isYD:true
								// 	 }
								// 		this.qianZiScan=true
								// 		this.signType=1
								// 		this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
								// }else{
                                //   await this.$bit.bitFaceSignUpload(this.ywbh,'11111').then(res=>{
								//    })
								// }
									
							this.$bit.shareCodeFn(shareConfig, 'list_clf_fb', `tokenInfo=${this.$bit.storage.getItem('isToken')}&ywxh=${15777}&ywbh=${this.ywbh}`)
							}
						}
					]
			}
           this.isLoad = false;
		   this.$loading.hide()
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight+60}px)`;
			},0)
		},

		//获取单位信息
		async getDwInfo(){
            return  this.$api.getDwInfo({dwqch:this.grInfo.dwinfo.dwqch,zjhm:this.grInfo.dwinfo.zjhm?this.grInfo.dwinfo.zjhm:''},{errorHandle:false})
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
