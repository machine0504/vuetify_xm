<template>
	<div class="page-zjjg" ref="pageZjjg" v-if='!isLoad'>
		<v-tabs
			v-model="tab"
			class="bit-tabs"
			:class="{ vertical: $bit.deviceType == 'PC' }"
			dark
			center-active
			:centered="false"
			:vertical="$bit.deviceType == 'PC' ? true : false"
			:grow="$bit.deviceType == 'PC' ? false : true"
			:prev-icon="undefined"
			:next-icon="undefined"
		>
			<!-- 业务 -->
			<template>
				<v-tab href="#tab_hd_1" key="index_hd_1" title="业务">
					<span>业务</span>
					<span class="bit-hidden">{{ initTabFn(`tab_hd_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_hd_1" key="index_hd_1">
					<div class="modules-div">
						<v-form lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
											</v-col>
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
				<v-tab href="#tab_gr_1" key="tab_gr_1" title="企业">
					<span>开发企业</span>
					<span class="bit-hidden">{{ initTabFn(`tab_gr_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_gr_1" key="tab_gr_1">
					<div class="modules-div">
						<v-form lazy-validation>
							<div class="modules-content">
								<kaifaqiye :ywbh="ywbh" :canEdit='canEdit' :ywdy="ywdy"  :data="kaifaqiye"  :fr='fr' :dlr='dlr' :fzr='fzr'></kaifaqiye>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 项目 -->
			<template>
				<v-tab href="#tab_xm_1" key="tab_xm_1" title="项目">
					<span>项目</span>
					<span class="bit-hidden">{{ initTabFn(`tab_xm_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_xm_1" key="tab_xm_1">
					<div class="modules-div">
						<v-form lazy-validation>
							<div class="modules-content">
									<xiangmu :ywbh="ywbh" :canEdit='canEdit' :ywdy="ywdy" :data="data"></xiangmu>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
            <!-- 幢 -->
            <template>
				<v-tab href="#tab_zhuang_1" key="tab_zhuang_1" title="幢">
					<span>幢</span>
					<span class="bit-hidden">{{ initTabFn(`tab_zhuang_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_zhuang_1" key="tab_zhuang_1">
					<div class="modules-div">
						<v-form lazy-validation>
							<div class="modules-content">
								<zhuang :ywbh="ywbh" :ywdy="ywdy" :showadd='showadd' :data="data" :canEdit='canEdit'></zhuang>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
				<template>
				<v-tab href="#tab_fj_1" key="tab_fj_1" title="业务">
					<span>附件</span>
					<span class="bit-hidden">{{ initTabFn(`tab_fj_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
					<div class="modules-div">
						<v-form lazy-validation>
							<div class="modules-content" v-if='zjlbData.length>0'>
								 <up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
							</div>
							<div v-else>
								请先生成业务编号
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			
		</v-tabs>

	
		<!-- 按钮 -->
		<btn v-if='showbutton' ref="btn" :btnType="btnType"></btn>
	</div>
</template>

<script>
import upLoad from '@/components/uploads/zjdata';
import { nameExit } from '@/pages/apply/name';

import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import kaifaqiye from '@/components/yushou/kaifaqiye.vue';
import zhuang from '@/components/yushou/zhuang.vue';
import xiangmu from '@/components/yushou/xiangmu.vue';
export default {
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
	components: { btn,upLoad,kaifaqiye,xiangmu,zhuang},
	name:'detail_xmgl',
	data() {
		return {
			nameExit,
			 validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
			formRules,
			isLoad: true,
			tabArr: [],
			jslbOpts:[
				{ text:'独建',value:'独建' },
				{ text:'联建',value:'联建' },
				{ text:'主建',value:'主建' },
				{ text:'从建',value:'从建' },
			],
			tab: '',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			btnType: {},
			ywxh: '',
			hddy: {},
			
		
            data:{
                zhlist:[]
				
			},
			showadd:true,
		   

			ywdy: null,
			ywbh:'保存之后自动生成业务编号',
			selectYwxl:null,
            
			//字典值
			
           
            shilist:[],

            shi:'重庆市',
            
			//开发企业页签数据
			fr:{
				grlb: "法定代表人"
			},
			dlr:{
				grlb: "法定代理人"
			},
			fzr:{
				grlb:"项目负责人",
			},
			kaifaqiye:{},

			zjlbData:[],

			showbutton:true,

			canEdit:true,

			jdrData:[],
	
		};
	},
	async mounted() {
		
		this.ywxh = this.$route.query.ywxh
		
		await this.getYwdy()
		if(this.$route.query.ywbh){
			localStorage.setItem("xmgl_ywbh",this.$route.query.ywbh)
		}
		//await this.getRightHolderConfirmData()
		  if(localStorage.getItem("xmgl_ywbh")){
			  this.ywbh = localStorage.getItem("xmgl_ywbh")
              await this.queryDetail()
			  this.getfujian()
			  this.btnTypeFn()
		  }else{
			  this.init(()=>{
				  this.btnTypeFn()
			  })
		  }
		
		
		
		
	},
	watch: {},
	methods: {

        //有了ywbh之后根据ywbh来获取数据
		queryDetail(){
			//先获取业务定义
			return new Promise((reslove,reject)=>{
				this.$loading.show()
				//再获取详情
				this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
					this.ifShow = true
					this.ywxh = res.ywxh;
					this.ywbh = res.ywbh;
					this.data  =  res
                  
					//开发企业页签数据处理
					let showfzr = false
					let showfr = false
					let showdlr = false
					this.data.jd_gr.forEach(item=>{
						if(item.qllb=='所有权'&&item.js=='出让方'){
							this.kaifaqiye = item
                            item.grxx.forEach(itemt=>{
								if(itemt.grlb == '法定代表人'){
									this.fr = itemt
									showfr = true
								}
								if(itemt.grlb=='法定代理人'){
									this.dlr = itemt
									showdlr = true
								}
								if(itemt.grlb == '项目负责人'){
									
									this.fzr = itemt
									showfzr = true}
							})
							
							
						}
					})
					
					//判断是否存在 项目负责人 法定代理人  法定代表人
					if(!showfzr){
						this.kaifaqiye.grxx.push(this.fzr)
					}
					if(!showfr){
						this.kaifaqiye.grxx.push(this.fr)
					}
					if(!showdlr){
						this.kaifaqiye.grxx.push(this.dlr)
					}
					
				
					
					this.$loading.hide()
					reslove()
				})
			})
			
		},

		async init(callback){
			this.data.jd_gr = []
			this.data.ywxh = this.ywxh
			this.data.hd = {};
			this.data.hd.ywxlxh = this.ywdy.ywdy.ywdyxh
			let kfqyInfo = {}
			await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
					kfqyInfo = {...res}
					kfqyInfo.fddbr.grxh = null;
					kfqyInfo.fddbr.dwxh = null;
					kfqyInfo.dwlb = '开发企业'
					kfqyInfo.grxx = [kfqyInfo.fddbr]
					kfqyInfo.dwxh = null
					kfqyInfo.grqch = this.grInfo.dwinfo.dwqch
					kfqyInfo.grlb = '出让方'
					
					delete kfqyInfo.fddbr
					delete kfqyInfo.js
					let ss = JSON.parse(JSON.stringify(this.grInfo))
					delete ss.dwinfo
					ss.grlb = '法定代理人'
					ss.grxh = null
					ss.dwxh = null
					kfqyInfo.grxx.push(ss)
					kfqyInfo.qllb = '所有权'
				});	
				this.data.jd_gr.push(kfqyInfo)

				if(this.jdrData.length == 0){
				 await this.$http.get("/v1/user/getSession").then(res => {
						
						let aaa = {};
						if(res.dwinfo){
							aaa.grlb = "出让方";
							aaa.grqch = res.dwinfo.dwqch;
							aaa.zjhm = res.dwinfo.zjhm;
							aaa.zjlb = res.dwinfo.zjlb;
							aaa.lxdh = res.dwinfo.lxdh;
							aaa.wxno = res.userinfo.wxno;
						}else{
							aaa.grlb = "出让方";
							aaa.grqch = res.userinfo.grqch;
							aaa.zjhm = res.userinfo.zjhm;
							aaa.zjlb = res.userinfo.zjlb;
							aaa.lxdh = res.userinfo.lxdh;
							aaa.wxno = res.userinfo.wxno;
						}
						this.jdrData.push(aaa);
						console.log(this.jdrData)
					}).catch(err=>{
						console.log(err);
					});
				}
				this.data.jd_ql = {};
				this.data.jd_ql.syq = [];
				this.data.jd_ql.dyq = [];
				this.data.jd_ql.xzq = [];
				this.data.jd_ql.yyq = [];
				for(let i = 0; this.jdrData.length > i; i++){
					if(this.jdrData[i].grlb == "出让方"){//出让方
						let syq = {...this.jdrData[i],qllb:"所有权",gyqk:"单独所有"};
						this.data.jd_ql.syq.push(syq);
						syq.qllb = "抵押权"
						this.data.jd_ql.dyq.push(syq);
						syq.qllb = "限制权"
						this.data.jd_ql.xzq.push(syq);
						syq.qllb = "用益权"
						this.data.jd_ql.yyq.push(syq);
					}
				}
                
				this.data.jd_f = {}
				this.data.jd_f.zhlist = []
				this.data.jd_f.zhlist.push({})
				this.data.jd_f.zhlist[0].hlist= []
				this.data.jd_f.zhlist[0].hlist.push({zl:'房屋虚拟坐落',hdjdydm:'999999'})
				this.kaifaqiye = this.data.jd_gr[0]
				this.kaifaqiye.grxx.forEach(itemt=>{
					if(itemt.grlb == '法定代表人'){
						this.fr = itemt
					}
					if(itemt.grlb=='法定代理人'){
						this.dlr = itemt
					}
						
				})
				this.kaifaqiye.grxx.push(this.fzr)
				console.log(this.data)
				if(callback){
					callback()
				}
		},
		
        //保存数据
		 saveFn(callback){
			
			if(this.data.jd_f.zhlist.length>0){
				this.$loading.show()
				this.isLoad = true
				this.$api.saveData(this.data).then(async res => {
				localStorage.setItem("xmgl_ywbh",res)
				this.ywbh = res
				if(callback){
					callback()
				}else{
				   if(localStorage.getItem("xmgl_ywbh")){}
                   await this.queryDetail()

				   this.isLoad = false
				   this.btnTypeFn()
				}
			    })
			}else{
				this.$message.error('至少需要填写一个幢')
			}
			
		    
		},
		//初始化tab
		initTabFn(refTab) {
			if (this.tabArr.indexOf(refTab) == -1) {
				this.tabArr.push(refTab);
			}
			return '';
		},
		async getRightHolderConfirmData() {
			return new Promise((resolve, reject)=>{
				this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res=>{
					res.items.forEach(item=>{
						if(item.qllb=='所有权'){
                          if(item.qlrsfty=='同意'){
							  this.showbutton = false
							  this.canEdit = false
						  }
						  if(item.zjhm!=this.grInfo.zjhm){
                              this.showbutton = false
							   this.canEdit = false
						  } 
						}
					})
					resolve()
				})
			})
		},
		//按钮判断
		btnTypeFn() {
			//动态设置高度
			this.btnType = {
							tip: '请确认以上信息,如实无误!',
							btns: [
								{
									str: `保存`,
									color: '#FF9652',
									fn: async () => {
										this.saveFn()
									}
								},
								{
									str: `提交管理部门`,
									color: '#FF9652',
									fn: async () => {
										this.saveFn(()=>{
                                          this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res4 => {
												await this.$message.success('提交成功!');
												this.$bit.router.replace('/index');
											})
										})
									}
								}
							]
						};
			this.isLoad = false;
			setTimeout(() => {
				let btnHeight = 0
				if(this.$refs.btn){
					 btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
				}
				this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight + 60}px)`;
				this.loadOnceFn();
			}, 0);
			
		},
		//初始化将tab标签展示一遍防止元素未渲染
		async loadOnceFn() {
			if (this.tabArr.length > 0) {
				let count = 1;
				let timer = setInterval(async () => {
					await this.$loading.show();
					count++;
					this.tab = `${this.tabArr[count - 1]}`;
					if (count == this.tabArr.length) {
						this.tab = `${this.tabArr[0]}`;
					}
					if (count > this.tabArr.length + 2) {
						clearInterval(timer);
						await this.$loading.hide();
					}
					this.$nextTick(() => {});
				}, 150);
			} else {
				
			}
		},
		//获取ywdy
		getYwdy(){
			return new Promise((reslove,reject)=>{
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
						this.ywdy = res;
						if (this.ywdy.ywxl.length == 0) {
							this.ywdy.ywxl.push(this.ywdy.ywdy);
						}
						this.selectYwxl = this.ywdy.ywdy.ywdyxh;
						if(this.ywdy.hddy.hdwzh=='首活动' && this.ywdy.hddy.xtmc == '一体化' ){
							
						}else{
							this.canEdit = false
						}
						reslove()
				})
			})
		},
		

		

		//获取附件列表
		getfujian(){
			this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
					this.zjlbData = res.total;
				})
		},
	}
};
</script>
<style lang="scss" scoped>
::v-deep .v-window__container{
	overflow-y: auto;
}
.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
.modules-content {
	width: 100%;
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
	overflow-y: auto;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.del-btn-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -12px;
}
.del-btn {
	position: relative;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
.select-title {
	height: 44px;
	width: 100%;
	padding-left: 13px;
	box-sizing: border-box;
	position: relative;
	.select-text {
		font-size: 17px;
		letter-spacing: 1px;
		line-height: 44px;
		text-align: left;
	}
	.select-icon {
		width: 6px;
		height: 13px;
		background-color: #ffb25a;
		position: absolute;
		top: 50%;
		left: 0px;
		transform: translate(0, -50%);
	}
}
::v-deep .v-list-item__action {
	display: none !important;
}
</style>
