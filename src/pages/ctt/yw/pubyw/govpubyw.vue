<template>
	<div ref='content' class='yewu-box'>
		<template >
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
						<template>
							<bit-input class="search-input" v-model="searchData.query" auto-grow  placeholder="请输入..." clearable></bit-input>
						</template>
			                <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
			                    <v-icon  size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
			                    搜索
			                </v-btn>
					</div>
				</div>
			</div>
			
		</template>
		<!-- 业务处理 -->
		<bit-title   :title="$CT.TITLE_YWCL+'('+ pageInfoIndex+'/'+pagetotel+')'">
			<template slot="btn">
				<v-btn depressed text color="primary" @click="searchFn">
					<v-icon size="18">mdi-refresh</v-icon>
					<span style="line-height: 20px;">刷新</span>
				</v-btn>
			</template>
		</bit-title>
	
		<div ref='scroll' @scroll="watchsrcoll" class='table-div' v-pullLoading:[listLoad]="pullLoadingFn">
			<v-card class="mb-6 orange lighten-5" v-for="(item,index) in yewuItems" :key="index">
				<v-card-text class="py-0">
					<v-row>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<v-col v-if="item.zt == 0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务状态" value="进行中" disabled></bit-input>
						</v-col>
						<v-col v-if="item.zt == 1" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务状态" value="已办结" disabled></bit-input>
						</v-col>
						<v-col v-if="isYSShowHtbh" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="合同号" v-model="item.htbh" disabled></bit-input>
						</v-col>
						<v-col v-if="isYSShowHtbh" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<!-- 反馈界面时，不显示审核菜单 -->
					<v-btn v-if="zt == 0" color="primary" @click.stop="shenpi(item)">{{item.hdmc}}</v-btn>
					<v-btn color="primary" @click="detail(item)">详细</v-btn>
					<v-btn color="primary" @click="goYwrz(item)">进度</v-btn>
				</v-card-actions>
			</v-card>
			
		</div>
		<v-bottom-navigation v-model="zt" @change="searchFn()" fixed color="blue lighten-1">
			<v-btn>
				<span>待处理业务</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>

			<v-btn>
				<span>已办结业务</span>
				<v-icon>mdi-clipboard-check</v-icon>
			</v-btn>
		</v-bottom-navigation>
		<!-- 录入意见 -->
		<v-dialog v-model="dialog" max-width="90%">
			<v-card v-if="dialog">
				<v-card-title class="headline">
					{{click_item.hdmc}}
					<v-btn icon color="red" absolute :right="true" @click="dialog = !dialog">
						<v-icon>mdi-close</v-icon>
					</v-btn>
				</v-card-title>
				<v-card-text>
					<v-form ref="form" v-model="valid">
						<text-area-auto-complete :rules="validateRules.NOEmpty" label="请选择或输入意见内容" v-model="yjnr" :history.sync="yjnrList" />
					</v-form>
				</v-card-text>
				<v-card-actions>
					<v-spacer></v-spacer>
					  <v-btn v-if="click_item.zt == 0 && click_item.hdmc=='受理' " color="red lighten-8" rounded
							 @click="tuihuishenqing(click_item)">
						退回申请
					  </v-btn>
					<v-btn v-if="click_item.zt == 0 && click_item.hdmc && click_item.hdmc != '受理'" color="red lighten-4" rounded
					 @click="huitui(click_item)">
						回退
					</v-btn>
					<v-btn v-if="click_item.zt == 0" color="blue lighten-4" rounded @click="tijiao(click_item)">
						提交
					</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>
	</div>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	import {
		yw_querylist,
	} from '@/apis/ctt-yw-pubyw.js'
	import TextAreaAutoComplete from '@/components/history/TextAreaAutoComplete'
	import { http_no_response } from '@/common/http'


	export default {
		name: 'govpubyw',
		components: {
			TextAreaAutoComplete
		},
		activated() {
		  if (this.zt == 0) {
		    this.searchFn()
		  } else {
		    let el = document.getElementById('scrollbox')
		    el.scrollTo(0, this.scrollTop)
		  }
		},
		data: () => ({
			versionType:window.baseConfig.versionType,
			htbh: "",
			zl: "",
			ywbh: "",
			zt: 0,
			llywmc: "",
			yewuItems: [],
			searchData: {},
			dialog: false,
			click_item: {}, //选中某行进行处理
			yjnr: "", //意见内容
			yjnrList: [],
			valid: false,
			validateRules: {
				...validateRules
			},
			pagetotel:0,
			pageInfoIndex:0,
			dataHeight:[],
			listLoad:false,

			
			showLIstMore: false,
			scrollTop: 0,
			pageInfo: {
			  currPageNo: 1,
			  pageSize: 20,
			},
			
			grInfo: {},
			isShowHtbh:false,
			isYSShowHtbh:false,
			isXmmcShow:false,
		}),
		created() {
			this.grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
			this.ywxh = this.$route.query.ywxh;
			this.llywmc = this.$route.query.llywmc ? this.$route.query.llywmc : "";
			if(this.llywmc.indexOf('测绘') == -1 && this.llywmc.indexOf('许可') == -1 && this.llywmc.indexOf('监管协议') == -1   && this.llywmc.indexOf('监管付款') == -1 && this.llywmc.indexOf('监管节点核定') == -1  && this.llywmc.indexOf('限制') == -1 ){
				this.isShowHtbh = true
				this.isYSShowHtbh = true
			}
			if( this.llywmc.indexOf('许可') == -1 && this.llywmc.indexOf('监管协议') == -1 && this.llywmc.indexOf('监管付款')  && this.llywmc.indexOf('监管节点核定') ){
				this.isXmmcShow = false
			}
			//this.$ctt_dbdhl_init(this, "zt", "zt");
			//console.log("this.grInfo",this.grInfo)
			/* this.searchData = this.$getSearch('govpubyw')
			this.searchFn() */
		},
		mounted() {
		  this.searchData = this.$getSearch('govpubyw')
		  this.searchFn()
		
		},
		computed: {
			
		},
		methods: {
			//滚动时的方法监听
			watchsrcoll(){
				let odivArr = document.querySelectorAll('.lighten-5')
				if(odivArr.length!=this.dataHeight.length){
					this.dataHeight = []
					let showheight = 0
			        odivArr.forEach(div=>{
						showheight = div.offsetHeight +24 + showheight
						this.dataHeight.push(showheight )
					})
				}
				for(let i=0;i<this.dataHeight.length;i++ ){
					if(this.$refs.scroll.scrollTop+100<this.dataHeight[i]){
						this.pageInfoIndex = i+1
						break
					}
				}
				
			},
			//动态获取历史意见内容
			getYjnr(ywxh) {
				this.$http.post('/v1/business/getAllYjnr', {
					ywxh
				}).then(res => {
					if (res.length > 0) {
						this.yjnrList = res.map((item) => {
							return item.yjnr
						});
						if (this.yjnrList.length > 5) {
							this.yjnrList = this.yjnrList.slice(0, 5)
						}
					} else {
						this.yjnrList = []
					}
				})
			},
			//搜索时点击的方法
			searchDataFn(){
				this.$refs.scroll.scrollTop 
			    this.$loading.show()
			    this.pageInfo={
			        currPageNo : 1,
				    pageSize : 20,
			       
			    }
				this.$setSearch('govpubyw', this.searchData)
			    this.$http.post('/bms/search/pageSearch',{...this.pageInfo,query:this.searchData.query,  hddyxh:this.ywxh, zt:this.zt,xtmc:"交易",}).then(res=>{
			        this.$loading.hide()
					this.yewuItems = []
			        this.yewuItems = res.rows
					this.$refs.scroll.scrollTop  = 0
					this.pagetotel  = res.total
					if(res.rows.length>0){
						this.pageInfoIndex = 1
					}
					
			    })
			},
			//滚动时列表查询
			pullLoadingFn(){
				if(this.showLIstMore){
			        this.$message.error('已无更多数据')
					return false
				}
			    this.$loading.show()
			    if(!this.listLoad){
			        this.listLoad= true
			        this.pageInfo.currPageNo =  this.pageInfo.currPageNo + 1
			        this.$http.post('/bms/search/pageSearch',{...this.pageInfo,query:this.searchData.query, hddyxh:this.ywxh,zt:this.zt,xtmc:"交易",}).then(res=>{
			            this.$loading.hide()
			            this.listLoad= false
						this.pagetotel  = res.total
			            if(res.rows.length<20){
							this.showLIstMore = true
							this.yewuItems = [...this.yewuItems,...res.rows]
							return false
			            }
			            if(this.pageInfo.currPageNo==1){
			                this.yewuItems = res.rows
			            }else{
			                this.yewuItems = [...this.yewuItems,...res.rows]
			            }
						for (let i = 0; this.yewuItems.length > i; i++) {
							this.$http.post("/v1/business/judgeSfdyjyYw", {ywbh:this.yewuItems[i].ywbh}).then(async res => {
								if(res && res.doNextOP){
									if(res.doNextOP=="YES"){
										this.yewuItems[i].sfdyjy="已设立抵押";
									}else{
										this.yewuItems[i].sfdyjy="未设立抵押";
									} 
								}
							})
						}
						console.log('刷新业务信息',this.yewuItems);
			    })
			    }
			},
			//初始化
			async searchFn(){
				this.pageInfoIndex = 0
				let content = this.$refs.content.offsetHeight
				this.$refs.scroll.style.height = `${content - 125}px`
				this.resultRefH = this.$refs.scroll.offsetHeight
				this.$loading.show()
				this.showLIstMore = false
				this.pageInfo = {
				  currPageNo: 1,
				  pageSize: 20,
				}
				// this.searchData = ''
				let esobj = {
				  currPageNo: 1,
				  pageSize: 20,
				  hddyxh: this.ywxh,
				  zt: this.zt,
				  xtmc: "交易",
				  query: '' 
				}
				if(this.versionType.indexOf('邢台')>=0){
				  esobj.dyqr = true
				}
				this.$http.post('/bms/search/pageSearch',esobj).then(res=>{
				    this.$loading.hide()
					this.yewuItems = []
				    this.yewuItems = res.rows
					for (let i = 0; this.yewuItems.length > i; i++) {
						this.$http.post("/v1/business/judgeSfdyjyYw", {ywbh:this.yewuItems[i].ywbh}).then(async res => {
							if(res && res.doNextOP){
								if(res.doNextOP=="YES"){
									this.yewuItems[i].sfdyjy="已设立抵押";
								}else{
									this.yewuItems[i].sfdyjy="未设立抵押";
								} 
							}
						})
					}
					console.log('刷新业务信息',this.yewuItems);
					this.$refs.scroll.scrollTop  = 0
					this.pagetotel  = res.total
					if(res.rows.length>0){
				        this.pageInfoIndex = 1
					}
					
				})
			},

			//提交
			async tijiao(item) {
				console.log('提交信息',item);
				this.$refs.form.validate();
				if (this.valid) {
					if ((item.llywmc == '商品现房转移：网签资管备案|收款新建'||item.llywmc == '商品期房转移：网签资管备案|收款新建'  )&& this.versionType.indexOf('北海') != -1) {
						let sendData = {};
						sendData.ywxh = this.ywxh;
						sendData.ywbh = item.ywbh;
						sendData.fwxx = [];
						await this.$http.post('/v2/business/validate/validateCheckFwDyzt',{isSubmit:true,ywbh:item.ywbh})
						this.$http.post("/v2/business/validate/checkFwlzzt", sendData).then(res => {//校验房屋状态
							if(res && res.indexOf('请确认是否继续提交业务') != -1){
								  this.$confirm(res, [
									  {
										text: '取消'
									  },
									  {
										text: '确认',
										onPress: async () => {
											this.tiTiaoData(item);
										}
									  }
								  ])
							}else{
								this.tiTiaoData(item);
							}
						}).catch(async err => {
						  console.log("err",err);
						  await this.$loading.hide();
						});
					}else{
						this.tiTiaoData(item);
					}
				} else {
					this.$message.error(this.$CT.ERR_NULL_SPYJ);
				}
			},
			async tiTiaoData(item){
				//北海 存量房 带押交易
				if(item.sfdyjy=='已设立抵押'){
					  this.$confirm(`【${item.zl}】已设立抵押权，是否继续提交业务?`,[{
					    text:'否',
					  },{
					    text:'是',
						onPress: async () => {
							this.$ctt_workflow_submit(this.ywxh, item.ywbh, this.yjnr).then(resp => {
								this.dialog = false;
								setTimeout(() => {
									this.ywPdfPushTrigger(item);
									this.searchFn();
								}, 500);
								this.$message.success(this.$CT.OPER_SUCCESS)
							});
						}
					  }
					  ])
				}else{
					this.$ctt_workflow_submit(this.ywxh, item.ywbh, this.yjnr).then(resp => {
						this.dialog = false;
						setTimeout(() => {
							this.ywPdfPushTrigger(item);
							this.searchFn();
						}, 500);
						this.$message.success(this.$CT.OPER_SUCCESS)
					});
				}
			},
			//根据ywbh获取输出信息
			ywPdfPushTrigger(item) {
			  if (this.versionType.indexOf('宁晋') != -1 && this.ywxh == 11275) {
			    //根据ywbh获取输出信息
			    this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: item.ywbh }).then(res => {
			      let processHtData = res;
			      if (processHtData.length > 0) {
			        for (let i = 0; processHtData.length > i; i++) {
			          for (let j = 0; processHtData[i].wj.length > j; j++) {
			            if (processHtData[i].wj[j].mc == '备案证明') {
			              let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=74&id=1801&ywbh=${item.ywbh}&mustupload=true`;
			              http_no_response.post(pdfUrl);
			            }
			          }
			        }
			      }
			    });
			  }/* else if(this.versionType.indexOf('北海') != -1 && (this.ywxh == 10990 || this.ywxh == 9710 || this.ywxh == 11310)){
				  this.$http.post("/export/bhmmBazm", { ywbh: item.ywbh}).then( res => {
					 console.log('备案证明调用成功！');
				  }) 
			  } */
			},
			//回退
			huitui(item) {
				this.$refs.form.validate();
				if (this.valid) {
					this.$ctt_workflow_back(this.ywxh, item.ywbh, this.yjnr).then(resp => {
						this.dialog = false;
						setTimeout(() => {
							this.searchFn()
						}, 500);
						this.$message.success(this.$CT.OPER_SUCCESS)
					});
				} else {
					this.$message.error(this.$CT.ERR_NULL_SPYJ);
				}
			},
			  //退回申请
			  tuihuishenqing(item) {
				this.$refs.form.validate();
				if (this.valid) {
					let sfkxg='否'
					if(window.baseConfig.versionType.indexOf('北海') !== -1){
						sfkxg='是'
					}
				  this.$ctt_workflow_backtoshenqing(this.ywxh, item.ywbh, this.yjnr,sfkxg).then(resp => {
					this.dialog = false;
					setTimeout(() => {
						this.searchFn()
					}, 500);
					this.$message.success(this.$CT.OPER_SUCCESS)
				  });
				} else {
				  this.$message.error(this.$CT.ERR_NULL_SPYJ);
				}
			  },
			// 详情
			detail(item) {
				console.log('详细信息',item);
				try { this.scrollTop = document.getElementById('scrollbox').scrollTop } catch (e) { }
				this.$ctt_dbdhl_forBack(this, "zt", "zt");
				if (item.llywmc.indexOf("预售许可") > -1) {
					this.$bit.router.push('/detailYuShou', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				} else if(item.llywmc.indexOf("现售许可") > -1){
					this.$bit.router.push('/detailXianShou', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("建设进度查勘") > -1){
					this.$bit.router.push('/detailys_jsjd', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("幢价格会商") > -1){
					this.$bit.router.push('/detailys_zjghs', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("资金监管节点核定") > -1){
					this.$bit.router.push('/zjjg_audit', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("资金监管协议备案") > -1){
					this.$bit.router.push('/zjjg_create', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("资金监管付款") > -1){
					this.$bit.router.push('/zjjg_pay', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("存量房转移") > -1){
					this.$bit.router.push('/detail_clf', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("存量房租赁") > -1){
					this.$bit.router.push('/detail_clf', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("期房转移") > -1 || item.llywmc.indexOf("期房抵押") > -1){
					this.$bit.router.push('/detail_qf', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("现房转移") > -1 || item.llywmc.indexOf("现房抵押") > -1){
					this.$bit.router.push('/detail_xf', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else{
					this.$bit.router.push('/detail', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}
			},

			//业务日志
			goYwrz(item) {
				item.ywxh=this.ywxh;
				this.$ctt_dbdhl_forBack(this, "zt", "zt");
				this.$ctt_goYwrz(this.$router,item)
			},

			//打开审批对话框，数据预处理
			shenpi(item) {
				this.yjnr = null;
				this.click_item = item;
				this.getYjnr(this.ywxh)
				this.dialog = true;
			}
		}
	}
</script>

<style lang="scss" scoped>
.yewu-box {
  height: calc(100% - 60px);
  overflow: hidden;
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
}
.table-div{
    width: 100%;
	
	overflow-y: auto;
    padding-bottom:40px ;
	padding-top:20px ;
}
.table-div::-webkit-scrollbar {
  display: none;
}
@media screen and (min-width: 960px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
		margin-top: 6px;
		.r {
			width: 80%;
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: nowrap;
			padding: 0 8px;
			margin-bottom: 10px;
			.search-input {
				flex: 2;
				margin-right: 20px;
			}
		}
	}
}
@media screen and (max-width: 959px) {
	.search-div {
		margin-top: 6px;
		.r {
			text-align: right;
		}
	}
}



.isactive::before {
  position: absolute;
  top: 0px;
  left: 0px;
  width: 5px;
  height: 100%;
  
  background: #FFB25A;
  content: "";
}
.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
</style>
