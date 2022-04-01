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
										<v-row class="pa-0 ma-0" :key='item.zjhm' >
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="角色" v-model='jsstring'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="姓名" v-model='item.grqch'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="身份证号码" v-model='item.zjhm'></bit-input>
											</v-col>
                                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="地址" v-model='item.dz'></bit-input>
											</v-col> -->
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="电话号码" v-model='item.lxdh'></bit-input>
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
												<bit-input disabled auto-grow label="法定代表人姓名"  v-model='faren.grqch'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法定代表人身份证号码" v-model='faren.zjhm'></bit-input>
											</v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表地址" v-model='faren.dz'></bit-input>
											</v-col> -->
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法定代表人电话号码" v-model='faren.lxdh'></bit-input>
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
												<bit-input disabled auto-grow label="经纪人姓名" v-model='jingjiren.grqch'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input   disabled auto-grow label="经纪人身份证号码" v-model='jingjiren.zjhm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="经纪人资格证书编号" ></bit-input>
											</v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input  disabled auto-grow label="经纪人地址" v-model='jingjiren.dz'></bit-input>
											</v-col> -->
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
												<bit-input disabled auto-grow v-model='infoObj.jd_ql.syq[0].djywzmzshm' label="不动产权证号" ></bit-input>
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
            
             <template>
				<v-tab href="#tab_xieyi" key="tab_xieyi" title="协议信息">
					<span>协议信息</span>
					<span class="bit-hidden">{{initTabFn(`tab_xieyi`)}}</span>
				</v-tab>
				<v-tab-item value="tab_xieyi" key="tab_xieyi">
					<div class="modules-div">
						<div class="bit-title">
									<bit-title title="协议信息"></bit-title>
						</div>
						<div class="modules-content">
							<v-card outlined>
								<v-card-text class="pa-1 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select
													required
													label="委托方式"
													:noDefault='true'
													:items="fangshi" :disabled="!canedit" v-model='infoObj.hd.ywxlxh'  item-text="text" item-value="value"
												></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-date :disabled="!canedit"  auto-grow date label="协议开始时间" :rules="formRules.NOEmpty" v-model='infoObj.jd_ql.syq[0].qlqsrq'></bit-date>
											</v-col>
											<v-col  v-if="infoObj.hd.ywxlxh!='80012'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-date  :disabled="!canedit" auto-grow date label="协议结束时间" :rules="formRules.NOEmpty" v-model='infoObj.jd_ql.syq[0].qljsrq'></bit-date>
											</v-col>
											<v-col v-if="infoObj.hd.ywxlxh=='80012'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-input disabled :today="false" auto-grow  label="协议结束时间" :rules="formRules.NOEmpty" v-model="showstr"></bit-input>
											</v-col>
									        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-input
												  :disabled="!canedit"
													required
													uppercase
													auto-grow
													label="委托售价"
													suffix="元"
													:rules="formRules.moneyRules"
													v-model='infoObj.jd_ql.syq[0].cjjg'
												></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-select
												   :disabled="!canedit"
													required
													label="争议解决方式"
													:items="zhengyi" v-model='yjnr'  item-text="text" item-value="value"
												></bit-select>
											</v-col>
											<v-col v-if="yjnr=='其他'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-input
												   :disabled="!canedit"
													required
													label="争议解决方式补充"
													:rules="formRules.NOEmpty"
													v-model='bcyjnr'
												></bit-input>
											</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</div>
					
				</v-tab-item>
			</template>

			<!-- 委托协议 -->
			<template  v-for="(ht, index) in ht">
				<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
					<span>{{ht.mc}}</span>
					<span class="bit-hidden">{{initTabFn(`tab_ht_1`)}}</span>
				</v-tab>
				<v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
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
            
			<!-- 房屋状况说明书 -->
			<template  v-for="(ht, index) in htwh">
				<v-tab :href="`#index_htwh${index}`" :key="'index_htwh' + index">
					<span>{{ht.mc}}</span>
					<span class="bit-hidden">{{initTabFn(`index_htwh`)}}</span>
				</v-tab>
				<v-tab-item :value="`index_htwh${index}`" :key="'index_htwh' + index">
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
			<!-- 附件 -->
			<template>
				<v-tab v-if="infoObj.hd.hdwzh=='尾活动'&&this.infoObj.hd.zt==1" href="#tab_fj_1" key="tab_fj_1" title="附件">
					<span>房源核验码</span>
					<span class="bit-hidden">{{initTabFn(`tab_fj_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
						<div class="bit-title">
								<bit-title title="房源核验二维码(微信)"></bit-title>
						</div>
						<div  ref ='qrCodeUrl' class='id-box'>
						    <img ref='qdimg' :src='shareUrl'>
						</div>
						<div class="bit-title">
								<bit-title title="房源核验码"></bit-title>
						</div>
						<div style='margin-left:20px'>FYHY{{ywbh}}</div>
				  <!-- <up-load notitle :ywbh="this.$route.query.ywbh" :zjlbData="zjlbData" :ywxlxh="18701" ></up-load> -->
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
import htwh from '@/pages/ctt/ht/edit-contract';
//import upLoad from '@/components/uploads/zjdata';
import scan from '@/components/modules/scan.vue';
import btn from '@/components/modules/btn';
import Pdfh5 from 'pdfh5';
import axios from 'axios';
import htyl from '@/pages/pdfView/pdfView.vue';
import htcol from '@/pages/ctt/ht/edit-contractcol';

export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {btn,scan,htwh,htcol,
	//upLoad,
	htyl
	},
    name:'detail_clf_wt',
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
				htwh:[],

				flowId:'',

				ywdy:null,

				qianZhangObj:{},
				qianziobj:{
					
				},

				versionType: window.baseConfig.versionType,

				jsstring:"卖方",

				zhengyi:[{
					text:'向仲裁委员会申请仲裁',
					value:'向仲裁委员会申请仲裁'
				},{
					text:'向房屋所在地人民法院提起诉讼',
					value:'向房屋所在地人民法院提起诉讼'
				},{
					text:'其他',
					value:'其他'
				}
				],
				fangshi:[{
					text:'按时间',
					value:'80011'
				},
				
					{text:'按事件',
					value:'80012'
				}
				],

				yjnr:'',
				bcyjnr:'',

				canedit:false,
				showstr:'重庆市房屋买卖合同签订之日止'
        }
    },
	watch:{
        tab:function(){
			
			if(this.tab=='tab_fj_1'){
				setTimeout(()=>{
					if(this.infoObj.hd.hdwzh=='尾活动'&&!this.showcrod&&this.infoObj.hd.zt==1){
						this.initerweima()
						this.showcrod =true
					}
				},100)
              
			}
		}
	},
	async mounted(){
            this.ywbh = this.$route.query.ywbh
			if(this.versionType.indexOf('重庆')>=0){
				this.zhengyi[0] = {
					text:'向重庆仲裁委员会申请仲裁',
					value:'向重庆仲裁委员会申请仲裁'
				}
		    }
			this.ywdy = await this.getYwdy()
			this.$loading.show()
			await this.initInfo()
			this.$loading.show()
			await this.inttbtn()
	        if(this.ywdy.hddy.hdwzh == '首活动'&&(!this.showsubmit)&&this.versionType.indexOf('重庆')>=0){
				this.$loading.show()
                this.newQianZi(async()=>{
					this.$loading.show()
					let fareninfo = await this.$api.getDwInfo({ dwqch:this.infoObj.zjr[0].dwxx.dwqch, zjhm: this.infoObj.zjr[0].dwxx.zjhm }, { errorHandle: false })
					this.$loading.show()
					this.qiye = fareninfo
					this.faren = fareninfo.fddbr
					try{
						this.btnTypeFn()
						this.initHT()
					}catch(e){
						
					}
			    })
		    }else{
				this.$loading.show()
				let fareninfo = await this.$api.getDwInfo({ dwqch:this.infoObj.zjr[0].dwxx.dwqch, zjhm: this.infoObj.zjr[0].dwxx.zjhm }, { errorHandle: false })
				this.$loading.show()
				this.qiye = fareninfo
				this.faren = fareninfo.fddbr
				//如果是不需要电子签名签章的城市直接让判断位 true
				this.qianZhangObj.status = '2' 
				this.qianziobj.isFinish = true
				try{
					this.btnTypeFn()
					this.initHT()
				}catch(e){
					
				}
			}
			this.getFileList()
		},
	methods:{
        async close(data){
			this.qianZiScan=data
			await this.refreshFn();
		},
		//判断签章状体
		async newQianZi(callback){
			let qianzhang =  await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
			let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
			if(qianzhang.isExist&&qianzhangdata.type=='fail'){
				if(qianzhang.signData.isFinish){ 
				await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
				await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
				}
			}
			this.qianZhangObj = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
			if(this.qianZhangObj.status=='2'){
				this.qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
				await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:this.qianziobj.flowId})
				
			}
			if(callback){
			    callback()
			}
		},
		inttbtn(){
			return new Promise((resolve,reject)=>{
                this.$http.post('/v2/business/getRightHolderConfirmData',{ ywbh: this.$route.query.ywbh},{bitload:false}).then(res=>{
				//判断当前人同意
				res.items.forEach(item=>{
					if(item.zjhm == this.grInfo.zjhm&&item.qllb=='所有权'){
						if(item.qlrsfty =='同意'){
							this.showAcceptBtn =true
						}
					}
				}) 
				 //判断所有人是否同意
				this.userInfo.forEach(item=>{
					res.items.forEach(itemt=>{
						if(itemt.zjhm==item.zjhm&&item.qllb=='所有权'){
							//有人同意就代表委托完成
							if(itemt.qlrsfty=='同意'){
								this.showsubmit = false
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
			return this.$api.getYwdy({  ywmcxh: this.$route.query.ywxh})
		},
		//合同维护
		initHT(){
			this.$loading.show()
			return new Promise((resolve,reject)=>{
				let dqwqlb = this.ywdy.hddy.hdczqllb;
				let jdyd = '将登'
				let sfkbj = 0
				
				if(this.ywdy.hddy.hdwzh == '首活动'&&this.qianZhangObj.status=='0'){
					sfkbj = 1
				}
                this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,jdyd,sfkbj}).then(res=>{
				this.ht = res.htyl
				if (res.htwh) {
					this.htwh = res.htwh ? res.htwh : [];
				}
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
			this.$http.get('/file/getYwZjLb/upload?ywbh='+this.$route.query.ywbh+'').then(res=>{
				this.zjlbData = res.total;
			})
		},
		async initInfo(){
			return new Promise((resolve,reject)=>{
				this.$api.queryDetailData({ywbh:this.$route.query.ywbh+''}).then(res=>{
					this.infoObj = res
					this.userInfo = []
					let yijianarr = []
					this.zhengyi.forEach(item=>{
						yijianarr.push(item.text)
					})
					if( this.infoObj.jd_ql.syq[0].sm!=''&&
						this.infoObj.jd_ql.syq[0].sm!=null&&
						this.infoObj.jd_ql.syq[0].sm!=undefined
						&&yijianarr.indexOf(this.infoObj.jd_ql.syq[0].sm)>=0){
                            this.yjnr = this.infoObj.jd_ql.syq[0].sm
						    this.bcyjnr = ''
						}else{
							this.yjnr = '其他'  
						    this.bcyjnr = this.infoObj.jd_ql.syq[0].sm
						}
				
					try{
					   
						this.jingjiren = this.infoObj.zjr[0]
                        this.budongchan =  this.infoObj.jd_f.zhlist[0].hlist[0]
                        this.infoObj.jd_gr.forEach(item=>{
						    if(item.qllb =='所有权'){
								this.userInfo.push(item)
							}
						})

						}catch(e){
                            console.log(e)
						}
						resolve()
				})
			})
		},
		//生成二维码的方法
		initerweima(){
                let wxtext = ''
				if(window.baseConfig.versionType.indexOf('重庆')>=0){
					wxtext = 'http://fwgl.zfcxjw.cq.gov.cn:6002/ii/#/queryCqHouse?ywbh='  + this.ywbh
				}
				else if(window.baseConfig.versionType.indexOf('重庆测试')>=0){
                    wxtext = 'http://172.30.41.105/ii/#/queryCqHouse?ywbh=' +  this.ywbh

				}else if(window.baseConfig.versionType.indexOf('北海')>=0){
                    wxtext = 'http://180.142.131.11:30003/ii/#/queryCqHouse?ywbh=' +  this.ywbh

				}else if(window.baseConfig.versionType.indexOf('北海测试')>=0){
                    wxtext = 'http://180.142.131.11:30003/ii/#/queryCqHouse?ywbh=' +  this.ywbh
				}
				else {
					wxtext =  'bitscan/queryCqHouse?ywbh=' +  this.ywbh
				}
                
				let codeUrl = encodeURIComponent(wxtext);
			    this.shareUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${codeUrl}`;
		},
		
		//按钮判断
		btnTypeFn(){
			if(this.ywdy.hddy.hdwzh == '首活动'&&this.showsubmit){
                this.canedit = true
			}else{
				this.canedit = false
			}
			
			if(this.ywdy.hddy.hdwzh == '首活动'){
                if(this.grInfo.dqdwlb=='经纪企业'){
					if(!this.showsubmit){
							if(this.qianZhangObj.status=='0'){
								this.btnType = {
									backFn:'否',
									btns:[{
										str: `提交业务给签章人员`,
										color: '#FF9652',
										fn: async () => {
											this.$loading.show()
											await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
											await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
											let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
											await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}).then(async qianzhang=>{
												this.$loading.show()
												if(qianzhang.isExist&&qianzhangdata.type=='fail'){
													if(qianzhang.signData.isFinish){
														await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
														await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
													}
												}
												await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh}).then(res=>{
													this.$loading.show()
													if(res.type=='fail'){
														this.$loading.hide()
														this.$confirm(res.message, [{ text: '知道了' ,onPress:()=>{this.$router.replace('/index');}},]);
													}else{
														
													}
												})
											})
											
										}
									}]
								}
							}else if(this.qianZhangObj.status=='1'){
								this.btnType = {backFn:'否',btns:[{str: `请等待经纪企业签章完毕`,color: '#607d8b',fn: async () => {}}]}
							}else if(this.qianZhangObj.status=='2'){
								//不需要第三方签字的情况直接给经纪企业显示提交管理部门
								if(this.qianziobj.isFinish){
                                    this.btnType = {
										backFn:'否',
										btns:[
											{
												str: `提交管理部门`,
												color: '#1E88E5',
												fn: async () => {
													//下载电子签章文件
													this.$loading.show()
													if(!this.isBeiHai){
														await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.ywbh},{bitload:false})
													}
													this.$loading.show()
													this.$api.submitData({
													ywbh: this.$route.query.ywbh,
													yijian: '同意',
													ywxh: this.$route.query.ywxh
													}).then(res=>{
														this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: '80030'})
														this.$message.success('房源委托成功')
														this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
													})
												}
											}
										]
									}
								}
								else{
									this.btnType = {
										backFn:'否',
										btns:[
											{
												str: `分享二维码给委托人签字`,
												color: '#FF9652',
												fn: async () => {
													let shareConfig={
															config1: `扫码前往电子签字页面:`,
															config2: '有待签署的文件',
															config11: '业务编号:',
															config22: this.ywbh,
															config3: `请您确认签字信息是否无误`
															}
													this.$bit.shareCodeFn(shareConfig, '/qianziiframe', `ywbh=${this.ywbh}`,false)
												}
											},
											{
												str: `前往电子签字页面`,
												color: '#FF9652',
												fn: async () => {
												    this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh}})
												}
											},
										]
									}
								}
								
							}
					}else{
                        this.btnType ={backFn:'否',btns:[
							{str: `修改信息`,color: '#FF9652',fn: async () => {
								if(this.yjnr=='其他'){
                                    if(this.bcyjnr==''||this.bcyjnr==null||this.bcyjnr==undefined){
										this.$message.error('请将争议解决方式补充填写完成')
										return false
									}
								}
								if(this.yjnr == '其他'){
									this.infoObj.jd_ql.syq[0].sm = this.bcyjnr
								}else{
									this.infoObj.jd_ql.syq[0].sm =  this.yjnr 
								}
								this.$loading.show()
								await this.$http.get(`/v2/business/change/ywbh/item?ywbh=${this.ywbh}&item=${this.infoObj.hd.ywxlxh}`)
                                this.$api.saveData(this.infoObj).then((res) => {
									this.$loading.hide()
									this.$message.success('保存成功')
								});
							}},
							{str: `请等待委托人确认`,color: '#FF9652',fn: async () => {}}
							]}
					}	
				}else if(this.grInfo.dqdwlb=='有房家庭'){
					if(!this.showAcceptBtn){
							this.btnType ={
								backFn:'否',
								btns:[
									{
										str: `同意协议信息`,
										color: '#FF9652',
										fn: async () => {
											this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'将登', qllb:'所有权', grlb:'受让方'}).then(res=>{
												this.$message.success('授权成功')
												this.$router.push('/index')
											})
										}
									}
								]
						    }
					}else{
						if(this.qianZhangObj.status=='2'){
							if(!this.qianziobj.isFinish){
                                this.btnType = {
									backFn:'否',
										btns:[
											{
												str: `前往电子签字页面`,
												color: '#FF9652',
												fn: async () => {
													this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh}})
												}
											}
										]
								}
							}
						}else{
                               this.btnType = {
								   backFn:'否',
										btns:[
											{
												str: `请等待经纪企业签章完成`,
												color: '#607d8b',
												fn: async () => {
													
												}
											}
										]
								}
						}
					}
			    }
			}
			
			if(this.ywdy.hddy.hdmc == "办结"&&this.infoObj.hd.zt==1&&window.baseConfig.versionType.indexOf('重庆')>=0){
                this.btnType ={
					backFn:'否',
					btns:[
						{
							str: `存量房买卖申请`,
							color: '#FF9652',
							fn: async () => {
								let issubmit =  await this.$http.get('/validate/validate/is/traded?ywbh='+this.ywbh)
								if(!issubmit){
									this.$message.error('该房源已经申请买卖业务或存在其他限制情况')
									return false
								}
								this.$confirm('确认发起存量房买卖申请', [
									{ text: '取消' ,onPress:()=>{}},
									{ text: '确定' ,onPress:async ()=>{ this.clfmmShenQing()}},
									]);
							}
						},
						{
							str: `存量房买卖+抵押申请`,
							color: '#FF9652',
							fn: async () => {
								let issubmit =  await this.$http.get('/validate/validate/is/traded?ywbh='+this.ywbh)
								if(!issubmit){
									this.$message.error('该房源已经申请买卖业务或存在其他限制情况')
									return false
								}
								this.$confirm('确认发起存量房买卖+抵押申请', [
									{ text: '取消' ,onPress:()=>{}},
									{ text: '确定' ,onPress:async ()=>{this.clfmmdyShenQing()}},
								]);
							}
						},
					]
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
		clfmmShenQing(){
			this.$loading.show()
			let data = {}
			data.hd = {
				ywxlxh:'18233'
			}
			data.businessinfo= {entrust:this.ywbh}
            data.ywxh = '15991'
			data.yd_gr  =  this.infoObj.jd_gr
			data.yd_f  =  this.infoObj.jd_f
			data.yd_ql  =  this.infoObj.jd_ql
			data.yd_gr.forEach(item=>{
				if(item.qllb=='所有权'){
					item.js='出让方'
					item.grlb = '出让方'
				}
				if(item.qllb=='抵押权'){
					item.js='抵押人'
					item.grlb = '抵押人'
				}
				if(item.qllb=='用益权'){
					item.js='出租方'
					item.grlb = '出租方'
				}
				if(item.qllb=='限制权'){
					item.js='被限制方'
					item.grlb = '被限制方'
				}
			})
			data.zjr = this.infoObj.zjr
			
			this.$api.saveData(data).then(async res=>{
				this.$loading.show()
				this.$router.push({path:'/detail_new_zjr',query:{ywbh:res,ywxh:'15991'}})
			})
		},

		clfmmdyShenQing(){
			this.$loading.show()
			let data = {}
			data.hd = {
				ywxlxh:'17789'
			}
			data.businessinfo= {entrust:this.ywbh}
            data.ywxh = '17869'
			data.yd_gr  =  this.infoObj.jd_gr
			data.yd_f  =  this.infoObj.jd_f
			data.yd_ql  =  this.infoObj.jd_ql
			data.yd_gr.forEach(item=>{
				if(item.qllb=='所有权'){
					item.js='出让方'
					item.grlb = '出让方'
				}
				if(item.qllb=='抵押权'){
					item.js='抵押人'
					item.grlb = '抵押人'
				}
				if(item.qllb=='用益权'){
					item.js='出租方'
					item.grlb = '出租方'
				}
				if(item.qllb=='限制权'){
					item.js='被限制方'
					item.grlb = '被限制方'
				}
			})
			data.zjr = this.infoObj.zjr
			this.$api.saveData(data).then(async res=>{
				this.$loading.show()
				this.$router.push({path:'/detail_new_zjr',query:{ywbh:res,ywxh:'15991'}})
			})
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
