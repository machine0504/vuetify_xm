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
												<bit-input disabled auto-grow label="业务名称" v-model='saveObj.hd.llywmc'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务编号" v-model='saveObj.ywbh'></bit-input>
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
			<!-- 项目 -->
			<template>
				<v-tab href="#tab_xm_1" key="tab_xm_1" title="不动产">
					<span>委托协议</span>
					<span class="bit-hidden">{{initTabFn(`tab_xm_1`)}}</span>
				</v-tab>
				<v-tab-item value="tab_xm_1" key="tab_xm_1">
					<div class="modules-div">
						<v-form ref="submitform" lazy-validation>
						<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-date auto-grow date label="协议开始时间" :rules="formRules.NOEmpty" v-model='saveObj.businessinfo.qlqsrq'></bit-date>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-date auto-grow date label="协议结束时间" :rules="formRules.NOEmpty" v-model='saveObj.businessinfo.qljsrq'></bit-date>
											</v-col>
									        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-input
													required
													uppercase
													auto-grow
													label="委托售价"
													suffix="元"
													:rules="formRules.moneyRules"
													v-model='saveObj.businessinfo.cjjg'
													
												></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												 <bit-select
													required
													label="争议解决方式"
													:items="zhengyi" item-text="text" item-value="value"
												></bit-select>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
					
					
					</v-form>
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
					 <up-load notitle :ywbh="this.$route.query.ywbh" :zjlbData="zjlbData" :ywxlxh="18701" ></up-load>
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
import upLoad from '@/components/uploads/zjdata';
import { formRules } from '@/common/validate-rules.js';
import scan from '@/components/modules/scan.vue';
import btn from '@/components/modules/btn';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {btn,scan,upLoad},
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

				qiye:{},
				faren:{},
				jingjiren:{},

				zjlbData:[],

				zhengyi:[{
					text:'向仲裁委员会申请仲裁',
					value:'向仲裁委员会申请仲裁'
				},{
					text:'向法院提起诉讼',
					value:'向法院提起诉讼'
				}]

				
        }
    },
	async mounted(){
		this.$loading.show()
		//获取ywdy
		this.ywdy = await this.getYwdy()
		this.ywbh = this.$route.query.ywbh
		//获取回显信息
	    await this.initYw()
		await this.getFileList()
		this.btnTypeFn()
		},
	methods:{
	
         //获取业务信息
		 initYw(){
			 return new Promise((reslove,reject)=>{
               this.$api.queryDetailData({ywbh:this.$route.query.ywbh+''}).then(res=>{
                      this.saveObj = res
					  if(this.saveObj.businessinfo==null){
						  this.saveObj.businessinfo = {}
					  }
					  try{
                         this.saveObj.yd_gr.forEach(item=>{
						  if(item.js== '经纪企业'){
							  this.qiye = item
						  }
					  })

					    this.qiye.grxx.forEach(item=>{
						  if(item.js =='法定代表人'){
							  this.faren = item
						  }
						  if(item.js=='代理人'){
                              this.jingjiren = item
						  }
					  })
					  }catch(e){

					  }
					 
					  reslove()
			   })
			 })
			 return 
		 },
		 //获取上传附件的信息
		 getFileList(){
			return new Promise((resolve,reject)=>{
				this.$http.get('/file/getYwZjLb/upload?ywbh='+this.$route.query.ywbh+'').then(res=>{
					this.zjlbData = res.total;
					resolve()
				})
			})
		},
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
		//生产按钮，以及页面样式大小生成
		btnTypeFn(){
				this.btnType = {
					backFn:'否',
					btns:[
						{
							str: `保存`,
							color: '#FF9652',
							fn: async () => {
                               if(this.$refs.submitform.validate()){
								   
								   this.$http.post('/v2/business/cq/saveData',{ywbh:this.ywbh,businessV2VO:this.saveObj,ywxh:18705,ywxlxh:18701}).then(async res=>{
									   await this.initYw()  
									   this.$message.success('保存信息成功')
								   })
							   }else{
								   this.tab =  'tab_xm_1'
								    this.$message.error('必填信息未填写完整，或格式错误')
							   }
							}
						},
						{
							str: `分享二维码给权利人`,
							color: '#FF9652',
							fn: async () => {
							if(this.$refs.submitform.validate()){
							    if(this.$bit.deviceType=='PC'){
									this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
									this.qianZiScan=true
									this.signType=1

									return false
								}
                             await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(res=>{

							 })
								this.$http.post('/v2/business/cq/saveData',{ywbh:this.ywbh,businessV2VO:this.saveObj,ywxh:18705,ywxlxh:18701}).then(async res=>{
										let shareConfig={
											config1: `中介人${ this.grInfo.grqch}邀请您授权房源发布:`,
											config2: '房源发布',
											config11: '业务编号:',
											config22: this.ywbh,
											config3: `请权利人使用APP应用扫描此二维码`
							                }   
							    this.$bit.shareCodeFn(shareConfig, '/list_clf_fb', `tokenInfo=${this.$bit.storage.getItem('isToken')}&ywxh=${18705}&ywbh=${this.ywbh}`,false)
									
								})
							}else{
								this.tab =  'tab_xm_1'
								this.$message.error('必填信息未填写完整，或格式错误')
							}
						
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
				this.loadOnceFn()
			},0)
		},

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
