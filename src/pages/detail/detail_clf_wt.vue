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
												<bit-input disabled auto-grow label="角色" v-model='item.grlb'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="姓名" v-model='item.grqch'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="身份证号码" v-model='item.zjhm'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="地址" v-model='item.dz'></bit-input>
											</v-col>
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
             <!-- 房源发布 -->
			  <!-- <template>
				<v-tab href="#tab_fangyuan" key="tab_fangyuan" title="房源委托">
					<span>房源委托</span>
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
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.xq"  label="小区名称" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.djzqxh "   label="所在区域" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow      label="看房时间" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.zhlist[0].hlist[0].xq"  label="房屋户型" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.zhlist[0].hlist[0].qsc"    label="所在楼层" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.zhlist[0].hlist[0].hxjg"  label="户型结构" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.zhlist[0].jzjg1"  label="建筑类型" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.zhlist[0].hlist[0].chx"  label="房屋朝向" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.zhlist[0].hlist[0].zxsp" label="装修情况" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow      label="梯户比例" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.zhlist[0].sfydt" label="配备电梯" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow      label="交易权属" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow      label="上次交易" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.tdsynx" label="房屋年限" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow      label="房本备件" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.zhlist[0].jqrq"    label="建筑年代" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.zhlist[0].hlist[0].fh" label="楼栋门牌" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.zhlist[0].hlist[0].bkslb"    label="房屋状态" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow      label="一手房源" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model='qiye.yyzz'  label="营业执照" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="产权性质" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  label="产权年限" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="infoObj.jd_f.zhlist[0].hlist[0].wylx" label="物业类型" disabled></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
					</div>
					</div>
				</v-tab-item>
			</template> -->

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
						    <img :src='shareUrl'>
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
				qianziobj:{},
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
			this.ywdy = await this.getYwdy()
			this.$loading.show()
			await this.initInfo()
			this.$loading.show()
			await this.inttbtn()
			
			
	        if(this.ywdy.hddy.hdwzh == '首活动'&&(!this.showsubmit)){
				this.$loading.show()
                this.newQianZi(async()=>{
					this.$loading.show()
					let fareninfo = await this.$api.getDwInfo({ dwqch:this.qiye.dwqch, zjhm: this.qiye.zjhm }, { errorHandle: false })
					this.$loading.show()
					this.faren = fareninfo.fddbr
					try{
						this.btnTypeFn()
						this.initpdf()
					}catch(e){
						
					}
			    })
		    }else{
				this.$loading.show()
				let fareninfo = await this.$api.getDwInfo({ dwqch:this.qiye.dwqch, zjhm: this.qiye.zjhm }, { errorHandle: false })
				this.$loading.show()
				this.faren = fareninfo.fddbr
				try{
					this.btnTypeFn()
					this.initpdf()
				}catch(e){
					
				}
			}
		    
			this.getFileList()
			this.initHT()
			
			
		
	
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
								console.log('ttttt')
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
				
				if(this.ywdy.hddy.hdwzh == '首活动'){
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
				
					try{
					    this.qiye = this.infoObj.zjr[0].dwxx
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
				 if(window.baseConfig.versionType.indexOf('重庆测试')>=0){
                    wxtext = 'http://172.30.41.105/ii/#/queryCqHouse?ywbh=' +  this.ywbh
				}
				let codeUrl = encodeURIComponent(wxtext);
			    this.shareUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${codeUrl}`;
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
			if(this.ywdy.hddy.hdwzh == '首活动'){
                if(this.grInfo.dqdwlb=='经纪企业'){
					if(!this.showsubmit){
							if(this.qianZhangObj.status=='0'){
								this.btnType = {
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
								this.btnType = {btns:[{str: `请等待企业签章完毕`,color: '#607d8b',fn: async () => {}}]}
							}else if(this.qianZhangObj.status=='2'){
								//不需要第三方签字的情况直接给经纪企业显示提交管理部门
								if(!this.qianziobj.isJumpOther){
                                    this.btnType = {
										btns:[
											{
												str: `提交管理部门`,
												color: '#1E88E5',
												fn: async () => {
													//下载电子签章文件
													this.$loading.show()
													await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.ywbh},{bitload:false})
													this.$loading.show()
													this.$api.submitData({
													ywbh: this.$route.query.ywbh,
													yijian: '同意',
													ywxh: this.$route.query.ywxh
													}).then(res=>{
														this.$message.success('房源委托成功')
														this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
													})
												}
											}
										]
									}
								}
								//签字完成也显示提交管理部门页面
								else if(this.qianziobj.isFinish){
                                    this.btnType = {
										btns:[
											{
												str: `提交管理部门`,
												color: '#1E88E5',
												fn: async () => {
													//下载电子签章文件
													this.$loading.show()
													await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.ywbh},{bitload:false})
													this.$loading.show()
													this.$api.submitData({
													ywbh: this.$route.query.ywbh,
													yijian: '同意',
													ywxh: this.$route.query.ywxh
													}).then(res=>{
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
                        this.btnType ={btns:[{str: `请等待委托人确认信息`,color: '#FF9652',fn: async () => {}}]}
					}	
				}else if(this.grInfo.dqdwlb=='有房家庭'){
					if(!this.showAcceptBtn){
							this.btnType ={
								btns:[
									{
										str: `同意协议信息`,
										color: '#FF9652',
										fn: async () => {
											this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'将登', qllb:'所有权', grlb:'受让方'}).then(res=>{
												this.$message.success('授权房源发布成功')
												this.$router.push('/index')
											})
										}
									}
								]
						    }
					}else{
						if(this.qianZhangObj.status=='2'){
							if(!this.qianziobj.isFinish&&this.qianziobj.isJumpOther){
                                this.btnType = {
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
