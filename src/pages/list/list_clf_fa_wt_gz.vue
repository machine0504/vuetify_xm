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
                <template v-slot:item.buyer="{  item}">
                    <span style="width: 0 !important;">{{item.buyer.toString()}}</span>
                </template>
                <template v-slot:item.seller="{  item}">
                    <span style="width: 0 !important;">{{item.seller.toString()}}</span>
                </template>
                <template v-slot:item.btns="{  item}">
					<span style="width: 0 !important;"></span>
					<v-btn @click="shenqing(item)" v-if='ywxh==80090'   class="ml-1 l0"  color="primary" >
					    申请房源委托变更
					</v-btn>
                    <v-btn @click="clfshenq(item)" v-else-if='ywxh==80290'   class="ml-1 l0"  color="primary" >
					    申请买卖业务变更
					</v-btn>
                    <v-btn @click="shenqing(item)" v-else   class="ml-1 l0"  color="primary" >
					    申请房源发布变更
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
        name:'list_clf_fa_wt_gz',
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
               
            ],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },

           
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,

            serach:{},

            ywxh:'',
            }
		},
		created() {
            this.ywxh = this.$route.query.ywxh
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
				// if(this.showLIstMore){
                //     this.$message.error('已无更多数据')
				// 	return false
				// }
               
                // this.$loading.show()
                // if(!this.listLoad){
                //     this.listLoad= true
                //     this.pageInfo.currPageNo =  this.pageInfo.currPageNo + 1
                    
                //     this.$http.post('',{}).then(res=>{
                //         this.$loading.hide()
                //         this.listLoad= false
                //         if(res.rows.length<20){
                //             this.$message.error('已无更多数据')
				// 			this.listData = [...this.listData,...res.rows]
				// 			this.showLIstMore = true
                //         }
                //         if(this.pageInfo.currPageNo==1){
                //             this.listData = res.rows
                //         }else{
                //             this.listData = [...this.listData,...res.rows]
                //         }
                //     })
                // }
            },
			headerFn(){
                if(this.$route.query.ywxh==80290){
                    this.headers = [
                        { text: '存量房买卖业务编号', align: 'center', value: 'ywbh' },
                        { text: '房屋坐落', align: 'center', value: 'location' },
                        { text: '买方', align: 'center', value: 'buyer' },
                        { text: '卖方', align: 'center', value: 'seller' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                    return false
                }
                if(this.$route.query.ywxh==80090){
                    this.headers = [
                        { text: '房源委托业务编号 ', align: 'center', value: 'ywbh' },
                        { text: '房屋坐落', align: 'center', value: 'location' },
                        { text: '委托人', align: 'center', value: 'owner' },
                        { text: '经纪人', align: 'center', value: 'agent' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }else{
                    this.headers = [
                        { text: '房源发布业务编号 ', align: 'center', value: 'ywbh' },
                        { text: '房屋坐落', align: 'center', value: 'location' },
                        { text: '委托人', align: 'center', value: 'owner' },
                        { text: '经纪人', align: 'center', value: 'agent' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }
               
            },
            //初始化
			async searchFn(){
                if(this.$route.query.ywxh==80290){
                    let serach = {
                        name: this.grInfo.grqch,
                        id:  this.grInfo.zjhm,
                    }
                    this.headerFn()
                    this.$http.post('/query/stock/room',{...serach}).then(res=>{
                            this.listData = res
                            
                    })
                }else{
                    let ywtype = ''
                    let dwunitName = '' 
                    let grtype = ''
                    if(this.$route.query.ywxh==80090){
                        ywtype = '房源委托'
                        dwunitName = this.grInfo.dwinfo.dwqch
                    }
                    else{
                        ywtype = '房源发布'
                        if( this.grInfo.dwinfo.dwlb=='经纪企业'){
                            dwunitName = this.grInfo.dwinfo.dwqch
                            grtype = '单位'
                        }else{
                            grtype = '个人'
                        }
                    }
                    let serach = {
                        name: this.grInfo.grqch,
                        id:  this.grInfo.zjhm,
                        businessName:ywtype,
                        unitName: dwunitName,
                        type:grtype
                    }
                    this.headerFn()
                    this.$http.post('/query/change/entrust/publish',{...serach}).then(res=>{
                            this.listData = res.data
                    })
                }
                
			},
            async clfshenq(item){
                this.$loading.show()
                let maimai =  await this.$api.queryDetailData({ywbh:item.ywbh})
				let data = {}
				data.hd = {}
                data.businessinfo={
                    ssywbh:item.ywbh
                }
                if(maimai.zjr.length>0&&this.grInfo.dwinfo.dwlb=='有房家庭'){
                    this.$loading.hide()
                    this.$message.error('该业务更正仅能经纪人发起')
                    return false
                }
                data.ssywbh = item.ywbh

                data.ywxh = this.$route.query.ywxh;
                data.hd.ywxlxh =  '80280';

                data.jd_gr  =  maimai.jd_gr
                data.jd_f  =  maimai.jd_f
                data.jd_ql  =  maimai.jd_ql
                
                data.yd_gr  =  maimai.yd_gr
                data.yd_f  =  maimai.yd_f
                data.yd_ql  =  maimai.yd_ql

                data.zjjg =  maimai.zjjg
                data.zjr = maimai.zjr
                this.$api.saveData(data).then(async res=>{
                    this.$http.get(`v2/business/copy/ywbh?ywbh=${item.ywbh}&newYwbh=${res}`)
					this.$loading.show()
                    this.$router.push({path:'/detail_new_zjr',query:{ywbh:res,ywxh:this.$route.query.ywxh}})
				})
            },
            async shenqing(item){
				this.$loading.show()
                let weituo =  await this.$api.queryDetailData({ywbh:item.ywbh})
				let data = {}
				data.hd = {}
                //这是房源委托更正业务的业务系类序号
                if(this.$route.query.ywxh==80090){
                    data.hd.ywxlxh =  '80080';
                }else{
                    data.hd.ywxlxh =  '80120';
                }
				data.ywxh = this.$route.query.ywxh;
                data.hd.ywxlxh =  '80032';
                if(weituo.hd.ywxlxh==80011){
                 //按时间
                 data.hd.ywxlxh = 80081
                }else if(weituo.hd.ywxlxh==80012){
                  data.hd.ywxlxh = 80082
                }
				data.ssywbh = item.ywbh
				data.jd_gr  =  weituo.jd_gr
                data.jd_f  =  weituo.jd_f
                data.jd_ql  =  weituo.jd_ql
				data.zjjg   =    weituo.zjjg
				data.zjr = weituo.zjr
				this.$loading.show()
				this.$api.saveData(data).then(async res=>{
                    this.$http.get(`v2/business/copy/ywbh?ywbh=${item.ywbh}&newYwbh=${res}`)
                    await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:res,optType:'add',yjnr:2})
					this.$loading.show()
                    if(this.$route.query.ywxh==80090){
                        this.$router.push({path:'/fwwt_xq',query:{ywbh:res,ywxh:this.$route.query.ywxh}})
                    }else{
                        this.$router.push({path:'/fwfb_xq',query:{ywbh:res,ywxh:this.$route.query.ywxh}})
                    }
				})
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
