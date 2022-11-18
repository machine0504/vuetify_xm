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
                <v-btn @click='apply(item)'  class="ml-1 l0"  color="primary" >
                    收款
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
        name:'hz_zjjg_lb',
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
                currPageNo : 0,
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
		    this.searchFndata()
      
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${80}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
            searchFndata(){
                this.headers=[
                    { text: '业务编号', align: 'center', value: 'ywbh' },
                    { text: '买方全称', align: 'center', value: 'cjrdwmc' },
                    { text: '卖方全称', align: 'center', value: 'grqch' },
                    { text: '房屋坐落', align: 'center', value: 'zl' },
                    { text: '资金监管子账号', align: 'center', value: '' },
                    { text: '收款金额', align: 'center', value: '' },
                    { text: '操作', align: 'center', value: 'btns' },
                ]
                this.showLIstMore = false
                this.listData = []
                this.pageInfo = {
                    currPageNo : 0,
                    pageSize : 20,
                }
                this.searchFn()
            },
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
			    this.pageInfo={
                    currPageNo : 0,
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
                    
                    let url='/bms/search/pageSearch'
					this.$http.post(url,{...this.pageInfo,xtmc:'交易',hddyxh:this.ywxh,zt:0}).then(res=>{
						this.$loading.hide()
						this.listLoad= false
						if(res.rows.length<20){
							this.$message.error('已无更多数据')
							this.listData = [...this.listData,...res.rows]
							this.showLIstMore = true
						}
						if(this.pageInfo.currPageNo==0){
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
                this.$http.post('/bms/search/pageSearch',{...this.pageInfo,xtmc:'交易',hddyxh:this.ywxh,zt:1}).then(res=>{
                    this.listData = res.rows
                })
			},
            apply(item){
                this.$confirm(`确认对${item.ywbh}进行收款`,[
                    {text:'取消'},
                    {text:'确定',onPress: ()=>{
                        this.$loading.show()
                        this.$api.submitData({ hdxh: this.ywxh, ywbh: item.ywbh, yijian: this.yjnr }).then(res=>{
                            this.$message.succcess('收款成功')
                            this.searchDataFn()
                        })
                    }},
                ])
            },
		   
            
    }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    display: flex;
    flex-direction:column;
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
