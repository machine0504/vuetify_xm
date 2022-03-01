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
                <template v-slot:item.btns="{  item}">
					<span style="width: 0 !important;"></span>
                    <v-btn @click="goDetail(item)"    class="ml-1 l0"  color="primary" >
					    详情
					</v-btn>
					<v-btn @click="clickshenqing(item)"    class="ml-1 l0"  color="primary" >
					    申请房源委托注销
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
	
	
		
	</div>
</template>

<script>
	
	

    
	export default {
        name:'list_clf_wt_delete',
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
                { text: '房源委托业务编号 ', align: 'center', value: 'ywbh' },
                { text: '房屋坐落', align: 'center', value: 'location' },
                { text: '委托人', align: 'center', value: 'name' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },

           
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            }
		},
		created() {
		    this.searchFn()
		},
        mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${110}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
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
                }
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
                    
                    this.$http.get(`/query/house/entrust?entrustUserName=${this.grInfo.grqch}&unitName=${this.grInfo.dwinfo.dwqch}&size=20&currentPage=${this.pageInfo.currPageNo}`).then(res=>{
                        this.$loading.hide()
                        this.listLoad= false
                        if(res.rows.length<20){
                            this.$message.error('已无更多数据')
							this.listData = [...this.listData,...res.rows]
							this.showLIstMore = true
                        }
                        if(this.pageInfo.currPageNo==1){
                            this.listData = res.rows
                        }else{
                            this.listData = [...this.listData,...res.rows]
                        }
                    })
                }
            },
			
            //初始化
			async searchFn(){
                this.$http.get(
                    `/query/house/entrust?entrustUserName=${this.grInfo.grqch}&unitName=${this.grInfo.dwinfo.dwqch}&size=20&currentPage=1`).then(res=>{
                        this.listData = res
                })
			},
            
            clickshenqing(item){
                let obj = item
                if(this.grInfo.dwinfo.dwlb=='经纪企业'){
                    this.shenqing(obj)
                }
                if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                    this.$confirm(`是否注销业务编号为${item.ywbh}的房源委托业务`, 
                    [{ text: '确认' ,onPress:()=>{
                        this.shenqing(obj)
                    }},
                     { text: '取消' ,onPress:()=>{}}
                    ]);
                }
            },

            async shenqing(item){
				this.$loading.show()
                let weituo =  await this.$api.queryDetailData({ywbh:item.ywbh})
				let data = {}
				data.hd = {}
				data.ywxh = this.$route.query.ywxh;
                data.hd.ywxlxh =  '80032';
              
				data.ssywbh = item.ywbh
				data.jd_gr  =  weituo.jd_gr.filter(item=>{
					return item.qllb=='所有权'
				})
                data.jd_f  =  weituo.jd_f
                data.jd_ql  =  weituo.jd_ql
				data.zjjg   =    weituo.zjjg
				data.zjr = weituo.zjr
				this.$loading.show()
				this.$api.saveData(data).then(async res=>{
					this.$loading.show()
                    if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                        await this.$api.submitData({ywbh: res,yijian: '同意',ywxh: this.$route.query.ywxh})
                        this.$message.success('注销房源委托业务成功')
                    }else{
                        this.$router.push({path:'/detail_clf_fbyw',query:{ywbh:res,ywxh:this.$route.query.ywxh}})
                    }
					
				})
            },
            goDetail(item){
                this.$loading.show()
                this.$router.push(`/detail_clf_wt?ywbh='${item.ywbh}&ywxh=80030`)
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
