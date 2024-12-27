<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input  class="search-input"  v-model="queryMap" auto-grow  ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                </div>    
            </div>
        </div>
        <div  class="result-area" ref="resultRef">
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
            >
            <template v-slot:item.btns="{item}">
                <v-btn v-if="ywdy&&ywdy.hddy&&ywdy.hddy.sjywmc.indexOf('注销')>=0" @click='apply(item)'  class="ml-1 l0"  color="primary" >
                    注销
                </v-btn>
                <v-btn v-if="ywdy&&ywdy.hddy&&ywdy.hddy.sjywmc.indexOf('变更')>=0" @click='apply(item)'  class="ml-1 l0"  color="primary" >
                    变更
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
	
	import { formRules } from '@/common/validate-rules.js';
	export default {
        name:'query_jjjg',
		data(){
            return {
			versionType:window.baseConfig.versionType,
		
			ywbh: "",
			zt: 0,
			
			listData: [],
            formRules,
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
            showLIstMore:false,
            queryMap:'',
            ywxh:''
            }
		},
        
		async created() {
            this.ywxh = this.$route.query.ywxh
            this.ywdy =  await this.getYwdy()
		    this.searchFndata()
      
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${80}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
            getYwdy(){
                return this.$api.getYwdy({ ywmcxh: this.ywxh })
            },
            searchFndata(){
                this.headers=[
                    { text: '业务编号', align: 'center', value: 'ywbh' },
                    { text: '创建人单位名称', align: 'center', value: 'cjrdwmc' },
                    { text: '创建人名称', align: 'center', value: 'cjrmc' },
                    { text: '业务进度', align: 'center', value: 'hdmc' },
                    { text: '操作', align: 'center', value: 'btns' },
                ]
                this.showLIstMore = false
                this.listData = []
                this.pageInfo={
                    pageNumber : 1,
				    pageSize : 20,
                }
                this.pageInfo.grxh = this.grInfo.grxh
                this.pageInfo.dwxh = this.grInfo.dwinfo.dwxh
                this.searchFn()
            },
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
			    this.pageInfo={
                    pageNumber : 1,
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
                    this.pageInfo.pageNumber =  this.pageInfo.pageNumber + 1
                    
                    let url='/v2/business/queryJjjgBaYwList'
					this.$http.post(url,{...this.pageInfo}).then(res=>{
						this.$loading.hide()
						this.listLoad= false
						if(res.dataList.length<20){
							this.$message.error('已无更多数据')
							this.listData = [...this.listData,...res.dataList]
							this.showLIstMore = true
						}
						if(this.pageInfo.pageNumber==1){
							this.listData = res.dataList
						}else{
							this.listData = [...this.listData,...res.dataList]
						}
					})
                }
            },
            //初始化
			async searchFn(){
                this.listData = []
                this.$http.post('/v2/business/queryJjjgBaYwList',{...this.pageInfo}).then(res=>{
                    this.listData = res.dataList
                })
			},
            apply(item){
                this.$loading.show()
                this.$http.post("/v2/business/queryJjjgbaData", {ywbh:item.ywbh }, { bitload: false }).then(res=>{
                    let data = res
                    data.hd.ywxh = this.ywxh
                    data.ywbh = ''
                    data.hd.llywmc = this.ywdy.hddy.llywmc
                    data.hd.sjywmc = this.ywdy.hddy.sjywmc
                    data.hd.cjrdwxh = this.grInfo.dwinfo.dwxh
                    data.hd.cjrdwmc = this.grInfo.dwinfo.dwqch
                    data.hd.cjrmc = this.grInfo.grqch
                    data.hd.cjrxh = this.grInfo.grxh
                    data.ssywbh = item.ywbh
                    data.ywxh = this.ywxh
                    this.$http.post("/v2/business/saveJjjgbaData", {...data }, { bitload: false }).then(res=>{
                        this.$bit.router.replace('/detail_jjjg',{ywbh:res,ywxh:this.ywxh})
                    })
                })
            },
		   
            
    }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    height: 100%;
    box-sizing: border-box;
    padding: 10px;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:40px ;
    padding-left: 10px;
    padding-right: 10px;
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
