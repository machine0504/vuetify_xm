<template>
	<div class="page-zjjg" ref="pageZjjg"  v-if='!isLoad' >
		<v-tabs
			v-model="tab"
			class="bit-tabs"
			:class="{'vertical':$bit.deviceType=='PC'}"
			dark
			v-if="!qianZiScan"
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
												<bit-input disabled auto-grow label="业务编号" v-model='infoObj.ywbh'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务名称" v-model='infoObj.hd.llywmc'></bit-input>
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
							<div class="modules-content" >
								<v-card outlined >
									<v-card-text class="pa-1 pb-3 pt-1"  >
										<template v-for='item in userInfo' >
										<v-row class="pa-0 ma-0" :key='item.zjhm' v-if="item.dwlb=='有房家庭'">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="角色" v-model='item.grxx[0].grlb'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="姓名" v-model='item.grxx[0].grqch'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="身份证号码" v-model='item.grxx[0].zjhm'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="地址" v-model='item.grxx[0].dz'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="电话号码" v-model='item.grxx[0].lxdh'></bit-input>
											</v-col>
										</v-row>
										</template>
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
												<bit-input disabled auto-grow label="不动产单元号" v-model='budongchan.hdjdydm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="坐落" v-model='budongchan.zl'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="建筑结构" v-model='budongchan.jzjg'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="规划用途" v-model='budongchan.ghyt'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="房屋类型"  v-model='budongchan.fwlx'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="户型结构"  v-model='budongchan.hxjg'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="建筑面积" v-model='budongchan.jzmj'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="套内建筑面积" v-model='budongchan.tnjzmj'></bit-input>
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
											
										</v-row>
									</v-card-text>
								</v-card>
							</div>
					</div>
					</div>
				</v-tab-item>
			</template>
             <!-- 房源发布 -->
			  <template>
				<v-tab href="#tab_fangyuan" key="tab_fangyuan" title="房源发布">
					<span>房源发布</span>
					<span class="bit-hidden">{{initTabFn(`tab_fangyuan`)}}</span>
				</v-tab>
				<v-tab-item value="tab_fangyuan" key="tab_fangyuan">
					<div class="modules-div">
					  <div class="modules-div">
						   <div class="bit-title">
										<bit-title title="所有权信息"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="小区名称" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="所在区域" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="看房时间" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="房屋户型" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="所在楼层" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="户型结构" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="建筑类型" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="房屋朝向" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="装修情况" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="梯户比例" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="配备电梯" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="交易权属" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="上次交易" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="房屋年限" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="房本备件" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="建筑年代" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="楼栋门牌" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="房屋状态" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="一手房源" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="营业执照" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="产权性质" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="产权年限" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="物业类型" disabled></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
					</div>
					</div>
				</v-tab-item>
			</template>

			<!-- 委托协议 -->
			<template  v-for="(ht, index) in ht">
				<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
					<span>委托协议</span>
					<span class="bit-hidden">{{initTabFn(`tab_ht_1`)}}</span>
				</v-tab>
				<v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
					<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
				</v-tab-item>
			</template>
			<!-- 附件 -->
			<template>
				<v-tab href="#tab_fj_1" key="tab_fj_1" title="附件">
					<span>上传附件</span>
					<span class="bit-hidden">{{initTabFn(`tab_fj_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
					<div class="bit-title">
							<bit-title title="房源核验二维码"></bit-title>
					</div>
				  <div v-if='showcrod' class='id-box'>
					  <img :src='shareUrl'>
				  </div>
				  <up-load notitle :ywbh="this.$route.query.ywbh" :zjlbData="zjlbData" :ywxlxh="18701" ></up-load>
				</v-tab-item>
			</template>
		</v-tabs>
		
		<!-- 按钮 -->
	   <!-- 按钮 -->
	   <scan :ywbh="this.ywbh" :ywxh="this.ywxh" v-if="qianZiScan" @closeSan="close" :grType="grType" :signType="signType" :confirm="confirmData"></scan>
	   <btn ref="btn"  :btnType="btnType"></btn>

	   
       
	</div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';

import upLoad from '@/components/uploads/zjdata';
import scan from '@/components/modules/scan.vue';
import btn from '@/components/modules/btn';
import Pdfh5 from 'pdfh5';
import axios from 'axios';
import htyl from '@/pages/pdfView/pdfView.vue';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {btn,scan,
	upLoad,
	htyl
	},
    name:'detail_clf_fb',
    data(){
        return {
			    formRules,

            	tabArr:[],
                tab:'',
				btnType:{},
				isLoad:true,

				ywbh:"",
				ywxh:'18705',
				qianZiScan:false,
				grType:null,
				signType:null,
				confirmData:{},

				pdfData:null,

				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),

				infoObj:{},
                //回显对象信息
				qiye:{},
				faren:{},
				jingjiren:{},

				//房产信息
				budongchan:{},

                //当前房主是否同意
				showAcceptBtn:false,

				//所有房主是否同意
				showsubmit:true,

				//是否有多个房主
				noshare:true,

				//判断委托人是否有人同意
				weituoButton:true,

				userInfo:[],

				showcrod:false,

				shareUrl:'',

				zjlbData:[],

				//合同数组
				ht:[],

				flowId:'',

				ywdy:null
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
		   
            this.ywbh = this.$route.query.ywbh
	        await this.initInfo()
			console.log(1)
			await this.inttbtn()
			console.log(2)
		    this.ywdy = await this.getYwdy()
			await this.getFileList()
			console.log(3)
			await this.initHT()
			console.log(4)
			try{
				this.btnTypeFn()
				
			this.initpdf()
			}catch(e){
				console.log(e)
			}
			
		
	
		},
	methods:{
        async close(data){
			this.qianZiScan=data
			await this.refreshFn();
		},
		inttbtn(){
			return new Promise((resolve,reject)=>{
               this.$http.post('/v2/business/getRightHolderConfirmData',{ ywbh: this.$route.query.ywbh},{bitload:false}).then(res=>{
			    
				 //判断当前人同意
				 res.items.forEach(item=>{
					 if(item.zjhm == this.grInfo.zjhm){
						if(item.qlrsfty =='同意'){
                          this.showAcceptBtn =true
						}
					}
				 })
                 
				 //判断所有人是否同意
				 this.userInfo.forEach(item=>{
						 res.items.forEach(itemt=>{
							 if(itemt.zjhm==item.zjhm){
								 if(itemt.qlrsfty!='同意'){
									 this.showsubmit = false
								 }
								 if(itemt.qlrsfty=='同意'){
									 this.weituoButton =false
								 }
							 }
						 })
					 })
				resolve()
			   })
			})
			
		},
        async refreshFn(){
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.isLoad = true;
			
		},
		//获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({  ywmcxh: 18705})
		},
		//合同维护
		initHT(){
			this.$loading.show()
			return new Promise((resolve,reject)=>{
               this.$api.queryhtpage({ywbh:this.$route.query.ywbh}).then(res=>{
				this.ht = res.htyl
				this.$loading.hide()
				resolve()

			   })
			})
			
		},
        initTabFn(refTab){
			if(this.tabArr.indexOf(refTab)==-1){
				this.tabArr.push(refTab);
			}
			return '';
		},
		getFileList(){
			return new Promise((resolve,reject)=>{
				this.$http.get('/file/getYwZjLb/upload?ywbh='+this.$route.query.ywbh+'').then(res=>{
					this.zjlbData = res.total;
					resolve()
				})
			})
		},
		async initInfo(){
			return new Promise((resolve,reject)=>{
				 this.$api.queryDetailData({ywbh:this.$route.query.ywbh+''}).then(res=>{
					 
					 this.infoObj = res
					 this.userInfo = []
					 let churangren =[]
					 console.log(JSON.stringify(res))
					 try{
						 var ishowPage = false
                         this.infoObj.yd_gr.forEach(item=>{
							 console.log(item)
						  if(item.js== '经纪企业'){
							  this.qiye = item
						  }
						  //委托人数组
						  item.grxx.forEach(itemt=>{
							  if(itemt.grlb=='委托人'){
								  this.userInfo.push(item)
							  }

							  if(itemt.grlb=='出让方'){
                                   churangren.push(item)
							  }
						  })

						  
						  //判断是否有多个房主
						  if(churangren.length>1){
							  console.log('aaaa')
                              this.noshare = false
						  }
						  
						  //判断当前用户是否参与到此业务
						  item.grxx.forEach(itemt=>{
							  if(itemt.zjhm==this.grInfo.zjhm){
								  ishowPage =true
							  }
						  })
					    })

						if(!ishowPage){
							this.$message.error('您无相关业务信息')
							this.$router.push('/index')
						}
					    if(this.userInfo.length>1){
							 
					    }
						
					    this.qiye.grxx.forEach(item=>{
						  if(item.js =='法定代表人'){
							  this.faren = item
							  console.log(item)
						  }
						  if(item.js=='代理人'){
                              this.jingjiren = item
						  }
					  })

					  if(this.infoObj.hd.hdwzh=='尾活动'){
                         this.initerweima()
						 this.showcrod =true
					  }
					  
					  this.budongchan =  this.infoObj.yd_f.zhlist[0].hlist[0]
					  }catch(e){

					  }
                      resolve()
				 })
			})
		},
		//生成二维码的方法
		initerweima(){
				let sharePageURL = window.baseConfig.versionUrl.replace('/apk/version.json', '/html/index.html');
				let codeContent = encodeURIComponent(`${sharePageURL}?scheme_param=${encodeURIComponent('bitscan/list_clf_fb?ywxh=18705&ywbh=2021071400014')}`);
				let codeUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${encodeURIComponent(this.shareContent)}`;
				if(window.baseConfig.versionType.indexOf('铜陵')!=-1){
				this.shareUrl = codeUrl;
			     }else{
				this.shareUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${codeContent}`;
				console.log(this.shareUrl)
			     }
		},
		//生成签字后的文件
		initqianziPDF(){
			this.$http.get('/adiAllPost/dsj-dzyq-wjxz',{ywbh:this.$router.query.ywbh,flowId:this.flowId})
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
			if(this.infoObj.hd.hdwzh=='首活动'&&this.infoObj.hd.hdmc=='申请'){
                 if(this.grInfo.dqdwlb=='经纪企业'){
					 if(this.showsubmit){
                         this.btnType = {
					     btns:[
						{
							str: `发布房源`,
							color: '#FF9652',
							fn: async () => {
								this.$loading.show()
								//this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.$route.query.ywbh}).then(res=>{
									//this.flowId = res.flowId
									//if(res.isFinish||!res.isJumpOther){
                                        this.$api.submitData({
										ywbh: this.$route.query.ywbh,
										yijian: '同意',
										ywxh:'18705'
										}).then(async res=>{
											this.$message.success('房源发布成功')
											this.$loading.show()
											await this.initInfo()
											await this.inttbtn()
											this.btnTypeFn()
											//this.initqianziPDF()
											this.$loading.hide()
											this.tab = 'tab_fj_1'
									    //})
									// }else{
									// 	this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.$route.query.ywbh,flowId:this.flowId}).then(res=>{
									// 		let shareConfig={
									// 				config1: `前往签字确认页面:`,
									// 				config2: '房源发布',
									// 				config11: '业务编号:',
									// 				config22: this.$route.query.ywbh,
									// 				config3: `请权利人使用APP应用扫描此二维码`
									// 				}
									// 		this.$bit.shareCodeFn(shareConfig, '/qianziiframe', `ywbh=${this.$route.query.ywbh}`,false)
									// 	})
									// }
                                    
								})
								
							}
						}
					]
			        }
					 }else{
						this.btnType = {
							btns:[
								{
									str: `发布房源`,
									color: '#607d8b',
									fn: async () => {
										this.$message.error('请等待委托人确认此协议')
									}
								}
							]
			            }
					}
                  
				}else if(this.grInfo.dqdwlb=='有房家庭'){
					//判断是否有多个房主
					if(this.noshare){
                        if(!this.showAcceptBtn){
								this.btnType ={
								btns:[
									{
										str: `同意`,
										color: '#FF9652',
										fn: async () => {
											// if(this.$bit.deviceType=='PC'){
											// 	this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
											// 	this.qianZiScan=true
											// 	this.signType=1
											// 	return false
											// }
										await this.$bit.bitFaceSignUpload(this.$route.query.ywbh,this.ywdy.hddy)
										this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'已登', qllb:'准所有权', grlb:'出让方'}).then(res=>{
											this.$message.success('授权房源发布成功')
											this.$router.push('/index')
										})
										}
									}
								]
							}
							}
					}else{
						//如果角色为委托人的全部同意就不显示按钮
						if(this.showsubmit){

						}else{
                            //多个房主模式 用其中有人是否同意来判断 房主选择的模式
							if(this.weituoButton){
								this.btnType ={
									btns:[
										{
											str: `同意,不分享共有人`,
											color: '#FF9652',
											fn: async () => {
											this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'已登', qllb:'准所有权', grlb:'出让方'}).then(res=>{
												this.$router.push('/index')
											})
											}
										},
										{
											str: `同意,分享共有人`,
											color: '#FF9652',
											fn: async () => {
											this.$loading.show()
											let shareConfig={
															config1: `房屋共有人${this.grInfo.grqch}邀请您授权房源发布:`,
															config2: '房源发布',
															config11: '业务编号:',
															config22: this.$route.query.ywbh,
															config3: `请权利人使用APP应用扫描此二维码`
															}
											//将其他出让人改变个人类别为委托人加入jd_gr
											let arr = []
											this.infoObj.yd_gr.forEach(item=>{
												if(item.grxx[0].grlb=='出让方'){
													let weituo  = {
														grlb: '委托人',
														grqch: item.grxx[0].grqch,
														zjlb: '居民身份证',
														zjhm: item.grxx[0].zjhm,
														dwlb:'有房家庭',
														js:'委托人',
														grxx:[{
															dwlb:'有房家庭',
															grlb: '委托人',
															grqch: item.grxx[0].grqch,
															zjlb: '居民身份证',
															zjhm: item.grxx[0].zjhm,
															},
														]}
													let churang = {
														grlb: '出让方',
														grqch: item.grxx[0].grqch,
														zjlb: '居民身份证',
														zjhm: item.grxx[0].zjhm,
														dwlb:'有房家庭',
														js:'出让方',
														grxx:[{
															dwlb:'有房家庭',
															grlb: '出让方',
															grqch: item.grxx[0].grqch,
															zjlb: '居民身份证',
															zjhm: item.grxx[0].zjhm,
															},
														]
													}
													arr.push(weituo)
													arr.push(churang)
												}else{
													arr.push(item)
												}
							
											})
										    
											this.infoObj.yd_gr=arr
											this.$http.post('/v2/business/cq/saveData',{ywbh:this.$route.query.ywbh,businessV2VO: this.infoObj,ywxh:18705,ywxlxh:18701}).then(res=>{
												this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'已登', qllb:'准所有权', grlb:'出让方'}).then(res=>{
													this.$loading.hide()
													this.$bit.shareCodeFn(shareConfig, '/detail_clf_fb', `ywxh=${18705}&ywbh=${this.$route.query.ywbh}`,false)
												})
											})
											
											}
										}
									]
								}
							}else{
								if(!this.showAcceptBtn){
									this.btnType ={
									btns:[
										{
											str: `同意`,
											color: '#FF9652',
											fn: async () => {
											if(this.$bit.deviceType=='PC'){
												this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
												this.qianZiScan=true
												this.signType=1
												return false
											}
											await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy)
											this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'已登', qllb:'准所有权', grlb:'出让方'}).then(res=>{
												this.$message.success('授权房源发布成功')
												this.$router.push('/index')
											})
											}
										},
										{
											str: `分享二维码给共有人`,
											color: '#FF9652',
											fn: async () => {
											this.$loading.show()
											let shareConfig={
															config1: `房屋共有人${this.grInfo.grqch}邀请您授权房源发布:`,
															config2: '房源发布',
															config11: '业务编号:',
															config22: this.$route.query.ywbh,
															config3: `请权利人使用APP应用扫描此二维码`
															}
												this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'已登', qllb:'准所有权', grlb:'出让方'}).then(res=>{
													this.$loading.hide()
													this.$bit.shareCodeFn(shareConfig, '/detail_clf_fb', `ywxh=${18705}&ywbh=${this.$route.query.ywbh}`,false)
												})
											}
										}
									]
								}
								}else{
								this.btnType ={
									btns:[

										{
											str: `分享二维码给共有人`,
											color: '#FF9652',
											fn: async () => {
											this.$loading.show()
											let shareConfig={
															config1: `房屋共有人${this.grInfo.grqch}邀请您授权房源发布:`,
															config2: '房源发布',
															config11: '业务编号:',
															config22: this.$route.query.ywbh,
															config3: `请权利人使用APP应用扫描此二维码`
															}
												this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'已登', qllb:'准所有权', grlb:'出让方'}).then(res=>{
													this.$loading.hide()
													this.$bit.shareCodeFn(shareConfig, '/detail_clf_fb', `ywxh=${18705}&ywbh=${this.$route.query.ywbh}`,false)
												})
											}
										}
									]
								}
								}
								
							}
						}
                       
					}
					
				}
			}else{
				 this.btnType = {
					   btns:[]
				 }
			}
			   
				
            this.isLoad = false;
			this.$loading.hide()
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
.id-box{
	width:150px;
	height:150px;
	img{
		height: 100%;
		
	}
}

</style>
