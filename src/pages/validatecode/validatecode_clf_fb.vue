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
										<bit-title title="权利人信息"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="角色" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="姓名" ></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="身份证号码" ></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="地址" ></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="电话号码" ></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>

							
						</v-form>
					</div>
				</v-tab-item>
			</template>
            <!-- 不动产 -->
            <template>
				<v-tab href="#tab_bdc_1" key="tab_bdc_1" title="不动产">
					<span>不动产</span>
					<span class="bit-hidden">{{initTabFn(`tab_bdc_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_bdc_1" key="tab_bdc_1">
					<div class="modules-div">
					  <div class="modules-div">
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="不动产权证号" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="坐落" ></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="登记时间" ></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="登记用途" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="权利人姓名" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="权利人身份证号码" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="建筑面积" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="土地取得方式" ></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
					</div>
					</div>
				</v-tab-item>
			</template>
              <!-- 物权 -->
            <template>
				<v-tab href="#index_wq_1" key="index_wq_1" title="物权">
					<span>物权</span>
					<span class="bit-hidden">{{initTabFn(`index_wq_1`)}}</span>
				</v-tab>
				<v-tab-item value="index_wq_1" key="index_wq_1">
					<div class="modules-div">
					  <div class="modules-div">
						    <div class="bit-title">
								<bit-title title="所有权"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="权证号" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="权利类型" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="权利性质" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="全称" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="共有情况" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="土地使用起始日期" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="土地使用结束日期" ></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>

							<div class="bit-title">
								<bit-title title="抵押权"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="权证号" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="权利类型" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="抵押权人" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="抵押面积" ></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>

                            <div class="bit-title">
								<bit-title title="用益权"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="用益权人" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="用益期限" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="登记时间" ></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>

							<div class="bit-title">
								<bit-title title="限制权"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="限制权人" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="查封文号" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="查封期限" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="查封时间" ></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
					</div>
					</div>
				</v-tab-item>
			</template>
			<!-- 委托协议 -->
			<template>
				<v-tab href="#tab_xy_1" key="tab_xy_1" title="委托协议">
					<span>委托协议</span>
					<span class="bit-hidden">{{initTabFn(`tab_xy_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_xy_1" key="tab_xy_1">
					<div class="modules-div">
						<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											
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
    name:'validatecode_clf_fb',
    data(){
        return {
			    formRules,

            	tabArr:[],
                tab:'',
				btnType:{},
				isLoad:true,

				ywbh:"",
				ywxh:'',
				qianZiScan:false,
				grType:null,
				signType:null,
				confirmData:{},
        }
    },
	mounted(){
			this.btnTypeFn()
		},
	methods:{
        async close(data){
			this.qianZiScan=data
			//this.$bit.router.replace('/list_lsjl');
			await this.refreshFn();
		},
        async refreshFn(){
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.isLoad = true;
			
		},
        initTabFn(refTab){
			if(this.tabArr.indexOf(refTab)==-1){
				this.tabArr.push(refTab);
			}
			return '';
		},
		
		//按钮判断
		btnTypeFn(){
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
                                 if(this.$bit.deviceType=='PC'){
										this.qianZiScan=true
										this.signType=1
                                        this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
									}
                                    
							}
						}
					]
			}
           this.isLoad = false;
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight+60}px)`;
			},0)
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
