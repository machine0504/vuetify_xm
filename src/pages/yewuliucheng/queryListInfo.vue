<template>
	<div class='yewu-box'>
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
		<!-- 业务处理 -->
		<bit-title  :title="titletext">
			<template slot="btn">
				<v-btn depressed text color="primary" @click="searchFn">
					<v-icon size="18">mdi-refresh</v-icon>
					<span style="line-height: 20px;">刷新</span>
				</v-btn>
			</template>
		</bit-title>
	
		
		<div class='table-div' v-pullLoading:[listLoad]="pullLoadingFn">
			<v-card  class="mb-6 orange lighten-5" v-for="(item,index) in yewuItems" :key="index">
				<v-card-text class="py-0">
					<v-row>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" v-model="item.sjywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<v-col v-if="zt == 1" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务状态" v-model="item.hdmc" disabled></bit-input>
						</v-col>
						<v-col  cols="12" v-if='isChongQing' sm="12" md="6" lg="4">
							<bit-input auto-grow label="企业名称" v-model="item.dwqch" disabled></bit-input>
						</v-col>
						<v-col   v-if='isChongQing' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="项目名称" v-model="item.jsydghxmmc" disabled></bit-input>
						</v-col>
						<v-col   v-if='isChongQing' cols="12" sm="12" md="6" lg="4">
							  <bit-select label="所属区域" disabled  v-model='item.hdjdydm' :items="chongqingqx" item-text="dickey" item-value="dicvalue"  clearable></bit-select>
						</v-col>
						<v-col v-if="(item.llywmc.indexOf('预售许可') > -1)|| (item.llywmc.indexOf('监管协议') > -1) || (item.llywmc.indexOf('监管付款') > -1) || (item.llywmc.indexOf('监管节点核定') > -1)" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="项目坐落" v-model="item.xmzl" disabled></bit-input>
						</v-col>

					
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn color="primary" @click="detail(item)">详细</v-btn>
					<!-- <v-btn color="primary" @click="goYwrz(item)">{{$CT.YWRZ}}</v-btn> -->
					<v-btn color="primary" @click="goYwrz(item)">进度</v-btn>
				</v-card-actions>
			</v-card>
		
		</div>
		<v-bottom-navigation v-if='false'  v-model="zt" @change="searchFn()" fixed color="blue lighten-1">
			<v-btn>
				<span>处理</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>
			<v-btn>
				<span>已办结业务</span>
				<v-icon>mdi-clipboard-check</v-icon>
			</v-btn>
		</v-bottom-navigation>
	
		
	</div>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	
	

    
	export default {
        name:'queryListInfo',
		components: {
		
		},
		data: () => ({
			versionType:window.baseConfig.versionType,
		
			ywbh: "",
			zt: 0,
			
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
	
			
		

         
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },

            titletext:'业务处理',
            listLoad:false,

			
			
			submitywbh:"",

            ysxkzh:"",
			ysxkzbz:'',

            //重庆签字签章配置数据
			qianzhangkeywordArr:[

				//价格会商
				{ywxh:21418,
				addParentFileNum:['5642'],
				keyWord:'5642_重庆市房地产交易中心价格备案表单位盖章'},
				//进度查勘
				{ywxh:21518,
				addParentFileNum:['5643'],
				keyWord:'5643_现场勘察人02'},
				{ywxh:21519,
				addParentFileNum:['5643'],
				keyWord:'5643_勘察记录表单位盖章'},
                //预售方案
				{ywxh:21132,
				addParentFileNum:['3483'],
				keyWord:'3483_审查人'},
				{ywxh:21133,
				addParentFileNum:['3483'],
				keyWord:'3483_审核人'},
				{ywxh:21134,
				addParentFileNum:['3483','5638'],
				keyWord:'3483_批准人,5638_预售方案监管部门盖章'},
			],
			
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
			chongqingqx:[],
			ShowTiJiao:true,
		}),
		created() {
			this.grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
			try{
                let allxzqh = JSON.parse(localStorage.getItem('allXZQH'))
				allxzqh.forEach(item=>{
					if(item.dicvalue == '500000'){
						this.chongqingqx = item.shiList[0].qxList
					}
				})
			}catch(e){
				this.chongqingqx = []
			}
		
			this.ywxh = this.$route.query.ywxh;
		    this.searchFn()
		},
		computed: {

		},
		methods: {
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
			    this.pageInfo={
                    currPageNo : 1,
				    pageSize : 20,
                    hddyxh:this.ywxh,
                }
                this.$http.post('/bms/search/pageSearchYwStatus',{...this.pageInfo,query:this.searchData}).then(res=>{
                    this.$loading.hide()
                    if(this.pageInfo.currPageNo==1){
                        this.yewuItems = res.rows
                    }else{
                        this.yewuItems = [...this.yewuItems,res.rows]
                    }
                })
            },
            //滚动时列表查询
            pullLoadingFn(){
                this.$loading.show()
                if(!this.listLoad){
                    this.listLoad= true
                    this.pageInfo.currPageNo =  this.pageInfo.currPageNo + 1
                    this.$http.post('/bms/search/pageSearchYwStatus',{...this.pageInfo,query:this.searchData, hddyxh:this.ywxh}).then(res=>{
                        this.$loading.hide()
                        this.listLoad= false
                        if(res.rows.length<20){
                            this.$message.error('已无更多数据')
							this.yewuItems = [...this.yewuItems,...res.rows]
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
                let esobj = {
                    currPageNo : 1,
				    pageSize : 20,
                    query:''
                }
				this.$http.post('/bms/search/pageSearchYwStatus',esobj).then(res=>{
                    this.$loading.hide()
                        this.yewuItems = res.rows
                })
			},
		
			
		
		
      
		

    //业务日志
    goYwrz(item) {
        this.$router.push(`/ctt/yw/pubyw/process?ywxh=${item.ywxh}&ywbh=${item.ywbh}`)
    },

    

		// 详情
        async detail(item) {
            if(item.llywmc.indexOf('测绘成果备案新建') != -1){
                this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh,ywxh: item.hddyxh });
            }else{
                await this.$loading.show();
                if(item.llywmc.indexOf('资金监管节点核定')!=-1){
                    this.$bit.router.push('/zjjg_audit', { ywbh: item.ywbh, ywxh: item.hddyxh });
                }else if(item.llywmc.indexOf('资金监管协议')!=-1){
                    this.$bit.router.push('/zjjg_create', { ywbh: item.ywbh, ywxh: item.hddyxh });
                }else if(item.llywmc.indexOf('资金监管收款')!=-1){
                    this.$bit.router.push('/zjjg_collect', { ywbh: item.ywbh, ywxh: item.hddyxh });
                }else if(item.llywmc.indexOf('资金监管付款')!=-1){
                    this.$bit.router.push('/zjjg_pay', { ywbh: item.ywbh, ywxh: item.hddyxh });
                }else if (item.llywmc.indexOf('预售许可') != -1) {
                    if(item.sjywmc.indexOf('单位管理')!=-1){
                            await this.$loading.hide()
                            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    }else if(item.sjywmc.indexOf('价格会商')!=-1){
                            await this.$loading.hide()
                            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    }else if(item.sjywmc.indexOf('项目管理')!=-1){
                            await this.$loading.hide()
                            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    }else if(item.sjywmc.indexOf('进度勘察')!=-1){
                            await this.$loading.hide()
                            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    }
                    else{
                            this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    }
                }else if (item.llywmc.indexOf('项目管理') != -1) {
                    await this.$loading.hide()
                    this.$bit.router.push('/detail_xmgl', { ywbh: item.ywbh, ywxh: item.hddyxh });
                }else if (item.llywmc.indexOf('预售方案') != -1) {
                    await this.$loading.hide()
                    this.$bit.router.push('/detailXiaoShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
                }else if (item.llywmc.indexOf('建设进度查勘') != -1) {
                    this.$bit.router.push('/detailys_jsjd', { ywbh: item.ywbh, ywxh: item.hddyxh });
                } else if (item.llywmc.indexOf('幢价格会商') != -1) {
                    this.$bit.router.push('/detailys_zjghs', { ywbh: item.ywbh, ywxh: item.hddyxh });
                } else if (item.llywmc.indexOf('现售许可') != -1) {
                    this.$bit.router.push('/detailXianShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
                } else if(item.llywmc.indexOf("房源发布")!=-1){
                    if(item.zl==null){
                            await this.$loading.hide();
                        this.$bit.router.push('/apply_clf_fb', { ywbh: item.ywbh});
                    }else{
                        this.$bit.router.push('/detail_clf_fb', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    }
                }else {
                    if (this.$bit.isStaffFn(item,item)==='是') {
                        this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    } else if (item.xgrqllb.split(',')[3] == '经纪企业' && item.sjywmc.indexOf('抵(抵押)') == -1 && item.jfjfz != '是') {
                        this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    } else if (item.llywmc.indexOf('现房') != -1) {
                        this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    } else if (item.llywmc.indexOf('期房') != -1) {
                        this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    } else if (item.llywmc.indexOf('存量房') != -1) {
                        this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    } else {
                        this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.hddyxh });
                    }
                }
            }
        },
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
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:40px ;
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
</style>
