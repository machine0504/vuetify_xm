<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input  class="search-input"  auto-grow  ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                </div>    
            </div>
        </div>
        <div class="result-area" ref="resultRef">
        <v-data-table
            class="bit-table-2"
            :headers="headers"
            :items="listData"
            hide-default-footer
            fixed-header
            disable-pagination
            :height="resultRefH-1"
            v-tablePullLoading:[listLoad]="pullLoadingFn"
            disable-filtering
            disable-sort
            v-if='zt==0'
            >
            <template v-slot:item.cjsj="{ item }">
                <span>{{$bit.bitDateFormat(item.cjsj)}}</span>
            </template>
            <template v-slot:item.btns="{ item}">
                <span style="width: 0 !important;"></span>
                <v-btn @click="fbshenqing(item)"    class="ml-1 l0"  color="primary" >
					申请房源发布
                </v-btn>
                 <v-btn @click='detail(item)'  class="ml-1 l0"  color="primary" >
                    详情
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
        <v-data-table
            class="bit-table-2"
            :headers="headerswq"
            :items="listData"
            hide-default-footer
            fixed-header
            disable-pagination
            :height="resultRefH-1"
            v-tablePullLoading:[listLoad]="pullLoadingFn"
            disable-filtering
            disable-sort
            v-if='zt==1'
            >
             <template v-slot:item.cjsj="{ item }">
                <span>{{$bit.bitDateFormat(item.cjsj)}}</span>
            </template>
            <template v-slot:item.btns="{ item}">
                <div style="text-align:right">
                <v-btn @click="fbbiangeng"    class="ml-1 l0"  color="primary" >
					房源发布变更
                </v-btn>
                <v-btn @click="fbshenqing"    class="ml-1 l0"  color="primary" >
					房源发布注销
                </v-btn>
                 <v-btn @click='detail(item)'  class="ml-1 l0"  color="primary" >
                    详情
                </v-btn>
                </div>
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
	    <v-bottom-navigation  v-model="zt" @change="searchFndata()" fixed color="blue lighten-1">
            <v-btn>
                <span>进行中</span>
                <v-icon>mdi-clipboard-arrow-right</v-icon>
            </v-btn>
            <v-btn>
                <span>已完成</span>
                <v-icon>mdi-clipboard-check</v-icon>
            </v-btn>
		</v-bottom-navigation>
	  

       
		
	</div>
</template>

<script>
	export default {
        name:'list_clf_zjfb',
		components: {
		    
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			ywbh: "",
			zt: 0,
			listData: [],
	        resultRefH:0,
			headers:[
                { text: '业务编号 ', align: 'center', value: 'ywbh' },
                { text: '业务创建时间', align: 'center', value: 'cjsj' },
                { text: '房屋坐落', align: 'center', value: 'zl' },
                { text: '成交价格', align: 'center', value: 'cjjg' },
                { text: '当前步骤', align: 'center', value: 'hdmc' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
            headerswq:[
                { text: '业务编号', align: 'center', value: 'ywbh' },
                { text: '业务创建时间', align: 'center', value: 'cjsj' },
                { text: '房屋坐落', align: 'center', value: 'zl' },
                { text: '成交价格', align: 'center', value: 'cjjg' },
                { text: '当前步骤', align: 'center', value: 'hdmc' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
        
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            lsShow:false,
            showLIstMore:false,
            }
		},
		async created() {
		    this.searchFn()
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${120}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
            searchFndata(){
                this.listData = []
                this.pageInfo = {
                    currPageNo : 1,
                    pageSize : 20,
                }
                this.searchFn()
            },
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
			    this.pageInfo={
                    currPageNo : 1,
				    pageSize : 20,
                }
                this.searchFn()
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
					let url = ''
                    if(this.zt==0){
                        url='/bms/search/pageQueryCQWeituoList'
                    }else if(this.zt==1){
                        url='/bms/search/pageQueryCQFyfbList'
                    }
					this.$http.post(url,{...this.pageInfo,non:'true'}).then(res=>{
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
                this.listData = []
                if(this.zt==0){
                    this.$http.post('/bms/search/pageQueryCQWeituoList',{... this.pageInfo,non:'true'}).then(res=>{
                        this.listData = res.rows
                    })
                }else if(this.zt==1){
                    this.$http.post('/bms/search/pageQueryCQFyfbList',{... this.pageInfo}).then(res=>{
                        this.listData = res.rows
                    })
                }
              
				this.listData = []
			},
            async fbshenqing(item){
				this.$loading.show()
                let weituo =  await this.$api.queryDetailData({ywbh:item.ywbh})
				let data = {}
				data.hd = {}
				data.ywxh = '80033';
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
					//房源发布的梯户比例 上次交易 
					let hunacundata = this.huancun()
					hunacundata.forEach(data=>{data.ywbh = res})
					this.$loading.show()
					await this.$http.post('/v2/business/save/pre/store',[...hunacundata])
					this.$loading.show()
					this.$router.push({path:'/fwfb_xq',query:{ywbh:res,ywxh:this.$route.query.ywxh}})
				})
            },
              //缓存数据保存
			huancun(){
				let key = ['fb_scjy','fb_thbi','fb_cqnx','fb_xqmc']
				let huancunArr = []
				key.forEach(key=>{
					let obj = {
						ywbh:'',
						type:'房源发布',
						name:key,
						data:'',
						id:'',
						sm:"房源发布",
					}
					huancunArr.push(obj)
				})
				return huancunArr
			},
			
            async fbbiangeng(item){
              this.$loading.show()
                let weituo =  await this.$api.queryDetailData({ywbh:item.ywbh})
				let data = {}
				data.hd = {}
                data.hd.ywxlxh =  '80120'
				data.ywxh = '80130'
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
                     this.$router.push({path:'/fwfb_xq',query:{ywbh:res,ywxh:this.$route.query.ywxh}})
                    
				})  
            },
		    detail(item){
                this.$router.push({path:'fwmm_xq',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
            },
		    goYSFAPdfViewFn(item){
                let url =''
                let str= ''
                if(item.sjywmc.indexOf('存量房资金监管')>=0){
                    str='交易服务协议'
                }else{
                    str='买卖合同'
                }
                console.log(item)
                console.log(str)
                this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: item.ywbh }).then(async res => {
                    let processHtData = res;
                    if(processHtData.length>0){
                        for(let i = 0; processHtData.length > i; i++) {
                            for (let j = 0; processHtData[i].wj.length > j; j++) {
                                if(processHtData[i].wj[j].mc.indexOf(str)!=-1){
                                    url=processHtData[i].wj[j].lj;
                                }
                            }
                        }
                        console.log(url)
                        this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(window.baseConfig.baseUrl + url)});
                    }
                });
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
.search {

    background: white;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
   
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
.button-area{
    height: 60px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
</style>
