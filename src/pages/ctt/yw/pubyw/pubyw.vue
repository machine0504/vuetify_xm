<template>
	<v-container fluid class="pt-0">
		<template >
			<!-- <div class="bit-title">
				<bit-title title="筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input label="业务编号" v-model="ywbh" placeholder="请输入业务编号" clearable></bit-input>
			</v-col>
			<v-col cols="12" class="py-2" v-if="isShowHtbh">
				<bit-input label="合同号" v-model="htbh" placeholder="请输入合同号" clearable></bit-input>
			</v-col>
			<v-col cols="12" class="py-2">
				<bit-input label="坐落" v-model="zl" placeholder="模糊查询" clearable></bit-input>
			</v-col>
			<v-card-actions class="d-flex justify-space-around">
				<v-btn color="primary" @click="resetFn">
					重置
				</v-btn>
				<v-btn color="primary" @click="doFresh">
					查询
				</v-btn>
			</v-card-actions> -->
			
			<!-- 搜索区域 -->
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
						<template>
							<bit-input class="search-input" v-model="searchData" auto-grow  placeholder="请输入..." clearable></bit-input>
						</template>
						<template>
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索
							</v-btn>
						</template>
					</div>
				</div>
			</div>
			
		</template>
		<!-- 业务处理 -->
		<bit-title v-if="zt == 0" :title="$CT.TITLE_YWCL">
			<template slot="btn">
				<v-btn depressed text color="primary" @click="doFresh">
					<v-icon size="18">mdi-refresh</v-icon>
					<span style="line-height: 20px;">刷新</span>
				</v-btn>
			</template>
		</bit-title>
		<!-- 业务反馈-筛选 -->
		<!-- <template v-if="zt == 1">
			<div class="bit-title">
				<bit-title title="筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input label="业务编号" v-model="ywbh" placeholder="请输入业务编号" clearable></bit-input>
			</v-col>
			<v-card-actions class="d-flex justify-space-around">
				<v-btn color="primary" @click="ywbh ='' ">
					重置
				</v-btn>
				<v-btn color="primary" @click="doFresh">
					查询
				</v-btn>
			</v-card-actions>
		</template> -->
		<!-- 业务反馈 -->
		<bit-title v-if="zt == 1" :title="$CT.TITLE_YWFK">
			<!-- <template slot="btn">
				<v-btn depressed text color="primary" @click="doFresh">
					<v-icon size="18">mdi-refresh</v-icon>
					<span style="line-height: 20px;">刷新</span>
				</v-btn>
			</template> -->
		</bit-title>
		<div>
			<v-card class="mb-6 orange lighten-5" v-for="(item,index) in yewuItems" :key="index">
				<v-card-text class="py-0">
					<v-row>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<v-col v-if="zt == 1" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务状态" v-model="item.ztmc" disabled></bit-input>
						</v-col>
						<!-- <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权利人" v-model="item.qlr" disabled></bit-input>
						</v-col> -->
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
					<v-btn v-if="zt == 0" color="primary" @click.stop="shenpi(item)">{{item.bzmc}}</v-btn>
					<v-btn color="primary" @click="detail(item)">详细</v-btn>
					<!-- <v-btn color="primary" @click="goYwrz(item)">{{$CT.YWRZ}}</v-btn> -->
					<v-btn color="primary" @click="goYwrz(item)">进度</v-btn>
				</v-card-actions>
			</v-card>
			<!-- 加载更多区域 -->
			<bit-loadmore :more_status="more_status" @fatherFn="loadMore()" :list="yewuItems" class_in="mb-12"></bit-loadmore>
		</div>
		<v-bottom-navigation v-model="zt" @change="doFresh()" fixed color="blue lighten-1">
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
					{{click_item.bzmc}}
					<v-btn icon color="red" absolute :right="true" @click="dialog = !dialog">
						<v-icon>mdi-close</v-icon>
					</v-btn>
				</v-card-title>
				<v-card-text v-if="(this.llywmc.indexOf('预售许可')) > -1 && (click_item.hdwzh == '首活动') && versionType.indexOf('盐城')!=-1">
					<v-form ref="form" v-model="valid" >
						<text-area-auto-complete  :rules="validateRules.NOEmpty" label="请输入预售许可证号:盐市房预字()第X号" v-model="ysxkzh" />
					</v-form>
				</v-card-text>
				<v-card-text v-if="(this.llywmc.indexOf('预售许可')) > -1 && (click_item.hdwzh == '首活动') && versionType.indexOf('盐城')!=-1">
					<v-form ref="form" >
						<text-area-auto-complete  label="请输入预售许可证备注项" v-model="bzsm" />
					</v-form>
				</v-card-text>
				<v-card-text>
					<v-form ref="form" v-model="valid">
						<text-area-auto-complete :rules="validateRules.NOEmpty" label="请选择或输入意见内容" v-model="yjnr" :history.sync="yjnrList" />
					</v-form>
				</v-card-text>
				<v-card-actions>
					<v-spacer></v-spacer>
          <v-btn v-if="click_item.zt == 0 && click_item.hdwzh " color="red lighten-8" rounded
                 @click="tuihuishenqing(click_item)">
            退回申请
          </v-btn>
					<v-btn v-if="click_item.zt == 0 && click_item.hdwzh && click_item.hdwzh != '首活动'" color="red lighten-4" rounded
					 @click="huitui(click_item)">
						回退
					</v-btn>
					<v-btn v-if="click_item.zt == 0" color="blue lighten-4" rounded @click="tijiao(click_item)">
						提交
					</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>
	</v-container>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	import {
		yw_querylist,
	} from '@/apis/ctt-yw-pubyw.js'
	import TextAreaAutoComplete from '@/components/history/TextAreaAutoComplete'
    import {http_no_response} from '@/common/http'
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
			ysxkzh: "", //预售许可证号
			bzsm:"",//备注
			yjnrList: [],
			valid: false,
			validateRules: {
				...validateRules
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
			/* if(this.llywmc.indexOf('建设进度') != -1 || this.llywmc.indexOf('幢价格') != -1 || this.llywmc.indexOf('许可') == -1){
				console.log("isYSShowHtbh",this.isYSShowHtbh)
				this.isYSShowHtbh = false
			}else{
				this.isYSShowHtbh = true
			} */
			this.$ctt_dbdhl_init(this, "zt", "zt");
			//console.log("this.grInfo",this.grInfo)
			this.doFresh();
		},
		computed: {

		},
		methods: {
			//重置
			resetFn() {
				this.ywbh = "";
				this.htbh = "";
				this.zl = "";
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
			//搜索
			async searchFn(){
				let postData = {
				    query: this.searchData,
					xtmc: "交易",
					currPageNo : 1,
					pageSize : 20
				};
				this.p_loadMore(this, "yewuItems", "/bms/search/pageSearch", postData,  null)
			},
			/**
			 * 业务查询列表
			 */
			doFresh() {
				//console.log("当前状态：",this.zt)
				this.loadMore(true);
			},
			loadMore(ifRefresh) {
				let postData = {

				};
				if (this.zt == 0) {
					postData = {
						query: {
							ywxh: this.ywxh,
							zt: 0,
							ywbh: this.ywbh,
							htbh: this.htbh,
							zl: this.zl
						}
					}
				}
				if (this.zt == 1) {
					postData = {
						query: {
							ywxh: this.ywxh,
							zt: 1,
							ywbh: this.ywbh,
							htbh: this.htbh,
							zl: this.zl
						}
					}
				}
				this.p_loadMore(this, "yewuItems", "/v1/business/getAllyw/page", postData, ifRefresh, null)
			},
			//提交
			tijiao(item) {
				this.$refs.form.validate();
				// console.log("yjnr",!!this.yjnr);
				if (this.valid) {
					if(this.versionType.indexOf('盐城') > -1){
						if(this.llywmc.indexOf('预售许可') > -1){
							if(this.click_item.hdwzh == '首活动'){
								if(this.ysxkzh){
									let sm=this.bzsm==null?"":this.bzsm;
									this.$http.post("/saveYsxkzh",{ywbh:item.ywbh,ysxkzh:this.ysxkzh,bzsm:sm}).then(async res => {
										this.tiTiaoData(item);
									}).catch(async error => {
										 await this.$loading.hide();
									});
								}else{
									this.$message.error("请输入预售许可证号！008ZYX");
								}
							}else{
								this.tiTiaoData(item);
							}
						}else{
							this.tiTiaoData(item);
						}
					}else{
						this.tiTiaoData(item);
					}
				} else {
					this.$message.error(this.$CT.ERR_NULL_SPYJ);
				}
			},
			async tiTiaoData(item){
				this.$ctt_workflow_submit(item.ywxh, item.ywbh, this.yjnr).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS);
					this.dialog = false;
					this.doFresh();
					this.ywPdfPushTrigger(item);
				});
			},
			//根据ywbh获取输出信息
			ywPdfPushTrigger(item) {
				if(this.versionType.indexOf('邢台') != -1 && item.hdwzh == '首活动' ){
					//根据ywbh获取输出信息
					this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: item.ywbh }).then(res => {
						let processHtData = res;
						if(processHtData.length>0){
							for(let i = 0; processHtData.length > i; i++) {
								for (let j = 0; processHtData[i].wj.length > j; j++) {
									if(processHtData[i].wj[j].mc=='抵押交易确认书'){
										let pdfUrl =`${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=20&id=1252&ywbh=${item.ywbh}&mustupload=true`;
										http_no_response.post(pdfUrl);
									}
								}
							}
						}
					});
				}
			},
			//回退
			huitui(item) {
				this.$refs.form.validate();
				if (this.valid) {
					this.$ctt_workflow_back(item.ywxh, item.ywbh, this.yjnr).then(resp => {
						this.$message.success(this.$CT.OPER_SUCCESS);
						this.dialog = false;
						this.doFresh();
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
          this.$ctt_workflow_backtoshenqing(item.ywxh, item.ywbh, this.yjnr,sfkxg).then(resp => {
            this.$message.success(this.$CT.OPER_SUCCESS);
            this.dialog = false;
            this.doFresh();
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
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				} else if(this.llywmc.indexOf("现售许可") > -1){
					this.$bit.router.push('/detailXianShou', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("建设进度查勘") > -1){
					this.$bit.router.push('/detailys_jsjd', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("幢价格会商") > -1){
					this.$bit.router.push('/detailys_zjghs', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("资金监管节点核定") > -1){
					this.$bit.router.push('/zjjg_audit', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("资金监管协议备案") > -1){
					this.$bit.router.push('/zjjg_create', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("资金监管付款") > -1){
					this.$bit.router.push('/zjjg_pay', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("存量房转移") > -1){
					this.$bit.router.push('/detail_clf', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("房屋租赁备案") > -1){
					this.$bit.router.push('/detail_clf', {
						ywxh: this.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("期房转移") > -1 || this.llywmc.indexOf("期房抵押") > -1){
					this.$bit.router.push('/detail_qf', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else if(this.llywmc.indexOf("现房转移") > -1 || this.llywmc.indexOf("现房抵押") > -1){
					this.$bit.router.push('/detail_xf', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else{
					this.$bit.router.push('/detail', {
						ywxh: item.ywxh,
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
				this.ysxkzh = null;
				this.click_item = item;
				this.getYjnr(item.ywxh)
				this.dialog = true;
			}
		}
	}
</script>

<style>

</style>
