<template>
	<div class='yewu-box'>
		<template >
			<!-- 搜索区域 -->
			<template >
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
						<template>
							<bit-input class="search-input" v-model="searchData" auto-grow  placeholder="请输入..." clearable></bit-input>
						</template>
                            <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
                                <v-icon  size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                                搜索
                            </v-btn>
					</div>
				</div>
			</div>
			
		</template>
			
		</template>
		<!-- 业务处理 -->
		<bit-title :title="titletext+'('+ pageInfoIndex+'/'+pagetotel+')'">
			<template slot="btn">
				<v-btn depressed text color="primary" @click="searchFn">
					<v-icon size="18">mdi-refresh</v-icon>
					<span style="line-height: 20px;">刷新</span>
				</v-btn>
			</template>
		</bit-title>

		<div ref='scroll' @scroll="watchsrcoll" class='table-div' v-pullLoading:[listLoad]="pullLoadingFn">
			<v-card :class='{isactive:index+1==pageInfoIndex}'  class="mb-6 orange lighten-5" v-for="(item,index) in yewuItems" :key="index">
				<v-card-text class="py-0">
					<v-row>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<v-col v-if="zt == 1" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务状态" v-model="ztmc" disabled></bit-input>
						</v-col>
						<v-col v-if="isYSShowHtbh" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="合同号" v-model="item.htbh" disabled></bit-input>
						</v-col>
						<v-col v-if="isYSShowHtbh" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
						<v-col v-if="(item.llywmc.indexOf('预售许可') > -1) || (item.llywmc.indexOf('监管协议') > -1) || (item.llywmc.indexOf('监管付款') > -1) || (item.llywmc.indexOf('监管节点核定') > -1)" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="项目坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<!-- 反馈界面时，不显示审核菜单 -->
					<v-btn v-if="zt == 0" color="primary" @click.stop="shenpi(item)">{{item.hdmc}}</v-btn>
					<v-btn color="primary" @click="detail(item)">详细</v-btn>
					<!-- <v-btn color="primary" @click="goYwrz(item)">{{$CT.YWRZ}}</v-btn> -->
					<v-btn color="primary" @click="goYwrz(item)">进度</v-btn>
				</v-card-actions>
			</v-card>
			
		</div>
		<v-bottom-navigation v-model="zt" @change="searchFn()" fixed color="blue lighten-1">
			<v-btn>
				<span>处理</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>

			<v-btn>
				<span>反馈</span>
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
					<v-btn v-if="click_item.zt == 0" color="red lighten-8" rounded
						@click="tuihuishenqing(click_item)">
						退回申请
					</v-btn>
					<v-btn v-if="click_item.zt == 0 && click_item.hdmc != '受理'" color="red lighten-4" rounded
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

	export default {
		components: {
			TextAreaAutoComplete
		},
		data: () => ({
			versionType:window.baseConfig.versionType,
			htbh: "",
			zl: "",
			ywbh: "",
			zt: 0,
			llywmc: "",
			yewuItems: [],
			searchData:"",
			dialog: false,
			click_item: {}, //选中某行进行处理
			yjnr: "", //意见内容
			yjnrList: [],
			valid: false,
			validateRules: {
				...validateRules
			},
			grInfo: {},
			isShowHtbh:false,
			isYSShowHtbh:false,
			isXmmcShow:false,
			
			pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },
            ztmc:'已完成',
            titletext:'业务处理',
            listLoad:false,
			pagetotel:0,
			pageInfoIndex:0,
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
			this.$ctt_dbdhl_init(this, "zt", "zt");
			this.searchFn()
		},
		computed: {

		},
		methods: {
			//滚动时的方法监听
			watchsrcoll(){
				let oidv = document.querySelector('.lighten-5')
				this.pageInfoIndex = Math.round(this.$refs.scroll.scrollTop/oidv.offsetHeight) + 1
			    if(this.pageInfoIndex>this.pagetotel){
					this.pageInfoIndex = this.pagetotel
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
                this.$http.post('/bms/search/pageSearch',{...this.pageInfo,query:this.searchData, hddyxh:this.ywxh, zt:this.zt,xtmc:"交易",}).then(res=>{
                    this.$loading.hide()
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
                    this.$http.post('/bms/search/pageSearch',{...this.pageInfo,query:this.searchData, hddyxh:this.ywxh,zt:this.zt,xtmc:"交易",}).then(res=>{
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
                this.$loading.show()
				this.showLIstMore = false
				this.pageInfo = {
					currPageNo : 1,
				    pageSize : 20,
				}
				this.searchData = ''
                let esobj = {
                    currPageNo : 1,
				    pageSize : 20,
                    hddyxh:this.ywxh,
                    zt:this.zt,
                    xtmc:"交易",
                    query:''
                }
				this.$http.post('/bms/search/pageSearch',esobj).then(res=>{
                    this.$loading.hide()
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
					this.$ctt_workflow_submit(this.ywxh, item.ywbh, this.yjnr).then(resp => {
						this.$message.success(this.$CT.OPER_SUCCESS);
						this.dialog = false;
						this.searchFn();
					});
				} else {
					this.$message.error(this.$CT.ERR_NULL_SPYJ);
				}
			},
			//回退
			huitui(item) {
				this.$refs.form.validate();
				if (this.valid) {
					this.$ctt_workflow_back(this.ywxh, item.ywbh, this.yjnr).then(resp => {
						this.searchFn();
						this.$message.success(this.$CT.OPER_SUCCESS);
						this.dialog = false;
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
					this.$message.success(this.$CT.OPER_SUCCESS);
					this.dialog = false;
					this.searchFn();
				  });
				} else {
				  this.$message.error(this.$CT.ERR_NULL_SPYJ);
				}
			},
			// 详情
			detail(item) {
				this.$ctt_dbdhl_forBack(this, "zt", "zt");
				if (this.llywmc.indexOf("预售许可") > -1) {
					this.$bit.router.push('/detailYuShou', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				} else if(this.llywmc.indexOf("现售许可") > -1){
					this.$bit.router.push('/detailXianShou', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("建设进度查勘") > -1){
					this.$bit.router.push('/detailys_jsjd', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("幢价格会商") > -1){
					this.$bit.router.push('/detailys_zjghs', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("资金监管节点核定") > -1){
					this.$bit.router.push('/zjjg_audit', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("资金监管协议备案") > -1){
					this.$bit.router.push('/zjjg_create', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("资金监管付款") > -1){
					this.$bit.router.push('/zjjg_pay', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("存量房转移") > -1){
					this.$bit.router.push('/detail_clf', {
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
.yewu-box{
    display: flex;
    padding: 10px 10px;
    flex-direction:column;
    height: 100%;
    box-sizing: border-box;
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

</style>
