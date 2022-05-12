<template>
	<div class='yewu-box'>
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
					          <bit-input   class="search-input"  label="请输入关键字"  auto-grow  ></bit-input>
                               <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
                                <v-icon  size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                                搜索
                            </v-btn>
					</div>
				</div>
			</div>
		    <div class="result-area" ref="resultRef">
			<v-data-table
				class="bit-table-2"
				ref="bitTable2Ref"
				:headers="headers"
				:items="listData"
				hide-default-footer
				fixed-header
				disable-pagination
                :height="resultRefH-1"
                v-tablePullLoading:[listLoad]="pullLoadingFn"
				disable-filtering
				disable-sort
				>
                <template v-slot:item.zcfmc="{  item}">
                     <span style="width: 0 !important;">{{item.zcfmc}}</span>
                    <span style="width: 0 !important;margin-left:10px">{{item.zcflxdh}}</span>
                </template>
                <template v-slot:item.zrfmc="{  item}">
                    <span style="width: 0 !important;">{{item.zrfmc}}</span>
                    <span style="width: 0 !important;margin-left:10px">{{item.zrflxdh}}</span>
                </template>
                <template v-slot:item.chae="{  item}">
                    <span style="width: 0 !important;">{{item.sjdzje  - item.ycxfkje}}</span>
                 
                </template>
                <template v-slot:item.btns="{  item}">
					<span style="width: 0 !important;"></span>
                    <v-btn @click="payinfo(item)"    class="ml-1 l0"  color="primary" >
					    进出账流水
					</v-btn>
                    <v-btn @click="goDetail(item)"    class="ml-1 l0"  color="primary" >
					    详情
					</v-btn>
                    <v-btn v-if="(item.sjdzje  - item.ycxfkje)>0&&grInfo.dqdwlb=='住建/房管'" @click='applyTk(item)'   class="ml-1 l0"  color="primary" >
					    发起退款
					</v-btn>
				</template>
				<!-- 未获取到或匹配到数据 -->
				<template v-slot:no-data>
					<bit-empty tip=""></bit-empty>
				</template>
				<template v-slot:no-results>
					<bit-empty tip=""></bit-empty>
				</template>
            </v-data-table>
		    </div>
	
	
		<template>
            <v-dialog v-model="lsShow" persistent max-width="800px" ref="lsDialog">
                <v-card>
                <v-card-title></v-card-title>
                <v-card-text style="padding: 0 10px;">
                    <div v-for="(ls,index) in jyzjls" :key="index" style="background-color: #e5f3fe !important;color: #2196f3 !important;font-size: 16px;padding: 10px;margin-bottom: 16px;border-radius: 4px;">
                    <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">交易金额：</v-col>
                        <v-col cols="7" class="text-right">{{ls.xzhbqfs}}元</v-col>
                    </v-row>
                    <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">交易时间：</v-col>
                        <v-col cols="7" class="text-right">{{ls.jyfqsj}}</v-col>
                    </v-row>
                    <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">交易类型：</v-col>
                        <v-col cols="7" class="text-right">{{ls.jylx}}</v-col>
                    </v-row>
                    <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">交易状态：</v-col>
                        <v-col cols="7" class="text-right">{{ls.jyzt}}</v-col>
                    </v-row>
                    <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">银行流水号：</v-col>
                        <v-col cols="7" class="text-right">{{ls.jylsh}}</v-col>
                    </v-row>
                    <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">资金性质：</v-col>
                        <v-col cols="7" class="text-right">{{ls.sfzjlb}}</v-col>
                    </v-row>
                    <v-row cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">交易渠道：</v-col>
                        <v-col cols="7" class="text-right">{{ls.zjly}}</v-col>
                    </v-row>
                    </div>
                </v-card-text>
                <v-divider></v-divider>
                <v-card-actions style="display: flex;justify-content: center;">
                    <v-btn color="red darken-1" large dark @click="lsShow = false" style="min-width: 40%;"> 关 闭 </v-btn>
                </v-card-actions>
                </v-card>
            </v-dialog>
        </template>
	</div>
</template>

<script>
	
	

    
	export default {
        name:'list_zijin_query',
		components: {
		
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
		
			ywbh: "",
			zt: 0,
			
			listData: [],
			searchData:"",
	        resultRefH:0,
			headers:[
                { text: '业务编号 ', align: 'center', value: 'zjjgywbh' },
                { text: '房屋坐落', align: 'center', value: 'zl' },
                { text: '约定入账金额', align: 'center', value: 'ycxfkje' },
                { text: '约定入账截止日期', align: 'center', value: 'ycxfkrq' },
                { text: '实际入账金额', align: 'center', value: 'sjdzje' },
                { text: '差额', align: 'center', value: 'chae' },
                { text: '超期天数', align: 'center', value: 'xcday' },
                { text: '卖方联系人', align: 'center', value: 'zcfmc' },
                { text: '买方联系人', align: 'center', value: 'zrfmc' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'100px' }
            ],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,

            lsShow:false,
            jyzjls:[],
            }
		},
		created() {
		    this.searchFn()
		},
        mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${70}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		computed: {

		},
		methods: {
            //搜索时点击的方法
            searchDataFn(){
				
                // this.$loading.show()
			
			    // this.pageInfo={
                //     currPageNo : 1,
				//     pageSize : 20,
                // }
            },
            //滚动时列表查询
            pullLoadingFn(){
				if(this.showLIstMore){
                    this.$message.error('已无更多数据')
					return false
				}
            },
			
            //初始化
			async searchFn(){
                 this.$http.post('/adiAllPost/clfzjjg-get-wjkxx',{a:'a'}).then(res=>{
                        this.listData = res.cqxx
                        
                })
			},
            payinfo(item){
                this.$loading.show();
                this.$http.post('/pay/queryJyzjls', { bitload: false, ywbh: item.zjjgywbh }).then(async res => {
                    if (res && res.ls && res.ls.length > 0) {
                        this.jyzjls = res.ls;
                        this.lsShow = true;
                    } else {
                            this.$loading.hide();
                            this.$message.warning('未查到进出账流水信息!')
                    }
                })
            },
         

            async applyTk(item){
                this.$loading.show()
                let tk = {
                    ywxh:'800150',
                    hd:{ywxlxh:'800140'}
                }
                let zjjg = await this.$api.queryDetailData({ ywbh: item.ywbh })
                tk.jd_gr = zjjg.jd_gr
                tk.jd_ql =zjjg.jd_ql
                tk.yd_f = zjjg.yd_f
                tk.yd_gr = zjjg.yd_gr
                tk.zjr = zjjg.zjr
                tk.zjjg = zjjg.zjjg
                tk.yd_ql = zjjg.yd_ql
                tk.ssywbh = item.ywbh
                this.$api.saveData(tk).then(async res=>{
                    this.$loading.show()
                    this.$router.push({path:'/detail_clf_zijin',query:{ywbh:res,ywxh:'800150'}})
			    })
            },
            goDetail(item){
                this.$loading.show()
                this.$router.push(`/detail_clf_zijin?ywbh=${item.zjjgywbh}&ywxh=${item.ywmcxh}`)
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
