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
												<bit-input disabled auto-grow label="业务名称" v-model='infoObj.ywbh'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务编号" v-model='infoObj.hd.llywmc'></bit-input>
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
												<bit-input disabled auto-grow label="角色" v-model='geren.js'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="姓名" v-model='geren.grqch'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="身份证号码" v-model='geren.zjhm'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="地址" v-model='geren.dz'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="电话号码" v-model='geren.lxdh'></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
                             <div class="bit-title">
										<bit-title title="经纪企业信息"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="企业名称" v-model='qiye.dwqch'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
												<bit-input disabled auto-grow label="企业信用代码" v-model='qiye.zjhm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="备案证书编号" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="企业地址" v-model='qiye.dz'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="企业电话号码" v-model='qiye.lxdh'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表全称"  v-model='faren.grqch'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表身份证号码" v-model='faren.zjhm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表地址" v-model='faren.dz'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表电话号码" v-model='faren.lxdh'></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>

                            <div class="bit-title">
										<bit-title title="经纪人信息"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="经纪人全称" v-model='jingjiren.grqch'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input   disabled auto-grow label="经纪人身份证号码" v-model='jingjiren.zjhm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="经纪人资格证书编号" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input  disabled auto-grow label="经纪人地址" v-model='jingjiren.dz'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input  disabled auto-grow label="经纪人电话号码" v-model='jingjiren.lxdh'></bit-input>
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
					<span>不动产信息</span>
					<span class="bit-hidden">{{initTabFn(`tab_bdc_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_bdc_1" key="tab_bdc_1">
					<div class="modules-div">
					  <div class="modules-div">
						   <div class="bit-title">
										<bit-title title="所有权信息"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="不动产权证号"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="坐落" v-model='budongchan.zl'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="登记时间" v-model='budongchan.zl'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="登记用途" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="不动产单元号" v-model='budongchan'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="不动产类型"  v-model='budongchan.fwlx'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="不动产面积" v-model='budongchan.jzmj'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="不动产用途" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="土地使用期限" ></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>

							<div class="bit-title">
										<bit-title title="其他物权信息"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="有无抵押" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="有无限制" ></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="有无存量房预告" ></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="有无租赁" ></bit-input>
											</v-col>
											 <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="有无网签" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="有无网签" ></bit-input>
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
					<div id='pdf' class='pdf-box'></div>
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
import {http_noLoadingAndErrorMsg} from '../../common/http'
import scan from '@/components/modules/scan.vue';
import btn from '@/components/modules/btn';
import Pdfh5 from 'pdfh5';
import axios from 'axios';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {btn,scan},
    name:'detail_clf_fb',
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

				pdfData:null,

				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),

				infoObj:{},
                //回显对象信息
				qiye:{},
				geren:{},
				faren:{},
				jingjiren:{},

				//房产信息
				budongchan:{},
        }
    },
	watch:{
        tab:function(){
			if(this.tab=='tab_xy_1'){
				setTimeout(()=>{
				this.pdfh5 = new Pdfh5('#pdf', {
			       data: this.pdfData
			    });
				},100)
			}
		}
	},
	async mounted(){
	        await this.initInfo()
			this.btnTypeFn()
			this.initpdf()
	
		},
	methods:{
        async close(data){
			this.qianZiScan=data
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
		initInfo(){
			return new Promise((resolve,reject)=>{
				 this.$api.queryDetailData({ywbh:this.$route.query.ywbh+''}).then(res=>{
					 this.infoObj = res
					 try{
                         this.infoObj.yd_gr.forEach(item=>{
						  if(item.js== '经纪企业'){
							  this.qiye = item
						  }
						  if(item.dwlb== '有房家庭'){
                               this.geren = item.grxx[0]
						  }
					  })

					    this.qiye.grxx.forEach(item=>{
						  if(item.js =='法定代表人'){
							  this.faren = item
							  console.log(item)
						  }
						  if(item.js=='代理人'){
                              this.jingjiren = item
						  }
					  })
					  this.budongchan =  this.infoObj.yd_f.zhlist[0].hlist[0]
					  }catch(e){

					  }
                      resolve()
				 })
			})
		},
		//pdf文件预览
		initpdf(){
			let url =''
			if(window.location.href.indexOf('localhost')!=-1){
				 url = window.baseConfig.baseUrl+'/export/file/download?id=52104&ywbh='+this.$route.query.ywbh
			}else{
				 url =  '/export/file/download?id=52104&ywbh='+this.$route.query.ywbh
			}
			//将获取到的文件流信息进行保存
			axios.get(url, { responseType: 'arraybuffer'}).then(res => {
				  this.pdfData = res.data
			});
		},
		//按钮判断
		btnTypeFn(){
			    if(this.grInfo.dqdwlb=='经纪企业'){
                   this.btnType = {
					btns:[
						{
							str: `提交管理部门`,
							color: '#FF9652',
							fn: async () => {
								this.$api.submitData({
										ywbh: this.$route.query.ywbh,
										yijian: '同意'
									}).then(res=>{
									this.$router.push('/index')
								})
							}
						}
					]
			        }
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

//pdfh5样式展示
@import '../pdfView/pdfh5.css';
::v-deep .viewerContainer{
	height: auto !important;
	overflow: visible !important;
}
::v-deep .pdfjs{
	height: auto !important;
	overflow: visible !important;
}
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
