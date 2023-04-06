<template>
	<div ref='content' class='yewu-box'>
		<template >
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
						<template>
							<bit-input class="search-input" v-model="searchData.query" auto-grow  placeholder="请输入..." clearable></bit-input>
							<bit-select :noDefault='true' label="单位类别" v-model="dwlb"  item-text="dickey" item-value="dickey"  :items="dwlbItem"></bit-select>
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
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="行政区划" v-model="item.ssxzqhmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="单位名称" v-model="item.dwqch" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<!-- <v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" class="primary" @click="shanchu(item)">{{$CT.CLEAN}}</v-btn> -->
					<v-btn v-if="item.zt == 0 && item.hdwzh != '首活动'" color="primary" @click="shenpi(item, 'back')">{{$CT.BACK}}</v-btn>
					<v-btn v-if="item.zt == 0 && ywxh !=7643" color="primary" @click="shenpi(item, 'submit')">{{$CT.SUBMIT}}</v-btn>
					<v-btn color="primary" @click="detail(item)">{{$CT.DETAIL}}</v-btn>
					<v-btn color="primary" @click="$ctt_goYwrz($router,item)">{{$CT.YWRZ}}</v-btn>
				</v-card-actions>
			</v-card>
			
		</div>
		<v-bottom-navigation v-model="zt" @change="searchFn()" fixed color="blue lighten-1" v-if="!llywmc">
			<v-btn>
				<span>待处理业务</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>

			<v-btn>
				<span>已办结业务</span>
				<v-icon>mdi-clipboard-check</v-icon>
			</v-btn>
		</v-bottom-navigation>
		<div v-if="dialog.flag">
			<bit-res-txyj :click_item="click_item" @doFresh="doFresh" :dialog="dialog" :handle="handle"></bit-res-txyj>
		</div>
	</div>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	import {
		yw_querylist,
	} from '@/apis/ctt-yw-pubyw.js'

	export default {
		name: 'dwpubyw',
		components: {},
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
			click_item: {}, //选中某行进行处理
			dialog:{
				flag:false
			},
			yjnr: "", //意见内容
			dwlb: "", //单位类别
			yjnrList: [],
			valid: false,
			validateRules: {
				...validateRules
			},
			pagetotel:0,
			pageInfoIndex:0,
			dataHeight:[],
			listLoad:false,
			dwlbItem:[],
			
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
			this.ywdl = this.$route.query.ywdl;
			this.llywmc = this.$route.query.llywmc;
			this.dwlbItem =  JSON.parse(localStorage.getItem('tempSelectList')).dwlx;
			console.log('理论业务名称',this.llywmc);
			if(this.llywmc){
				this.zt=1
			}
			//this.$ctt_dbdhl_init(this, "zt", "zt");
			//console.log("this.grInfo",this.grInfo)
			/* this.searchData = this.$getSearch('govpubyw')
			this.searchFn() */
		},
		mounted() {
		  this.searchData = this.$getSearch('dwpubyw')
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
				this.$setSearch('dwpubyw', this.searchData)
			    this.$http.post('/bms/search/pageSearchNew',{...this.pageInfo,query:this.searchData.query,dwlb:this.dwlb,  hddyxh:this.ywxh, zt:this.zt}).then(res=>{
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
			        this.$http.post('/bms/search/pageSearchNew',{...this.pageInfo,query:this.searchData.query,dwlb:this.dwlb, hddyxh:this.ywxh,zt:this.zt}).then(res=>{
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
				  dwlb:this.dwlb,
				  query: '' 
				}
				if(this.versionType.indexOf('邢台')>=0){
				  esobj.dyqr = true
				}
				this.$http.post('/bms/search/pageSearchNew',esobj).then(res=>{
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

			//提交
			tijiao(item) {
				this.$refs.form.validate();
				if (this.valid) {
					this.tiTiaoData(item);
				} else {
					this.$message.error(this.$CT.ERR_NULL_SPYJ);
				}
			},
			async tiTiaoData(item){
				this.$ctt_workflow_submit(this.ywxh, item.ywbh, this.yjnr).then(resp => {
					this.dialog = false;
					setTimeout(() => {
						this.searchFn()
					}, 500);
					this.$message.success(this.$CT.OPER_SUCCESS)
				});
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
			detail(_item) {
				if(_item){
					this.$bit.router.push('/ctt/res/ndw/yw/detail',{
						ywbh:_item.ywbh,
						ywdl:this.ywdl,
						ywxh:this.ywxh,
					},true)
				}else{
					this.$bit.router.push('/ctt/res/ndw/yw/detail',{
						ywdl: this.ywdl,
						ywxh: this.ywxh,
					},true)
				}
			},

			//业务日志
			goYwrz(item) {
				item.ywxh=this.ywxh;
				this.$ctt_dbdhl_forBack(this, "zt", "zt");
				this.$ctt_goYwrz(this.$router,item)
			},

			//打开审批对话框，数据预处理
			shenpi(item, handle) {
				this.click_item = item;
				this.click_item.handle = handle;
				this.click_item.ywxh = this.ywxh;
				this.dialog.flag = true;
			},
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
