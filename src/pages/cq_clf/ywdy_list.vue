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
            <template v-slot:item.cjsj="{ item }">
                <span>{{$bit.bitDateFormat(item.cjsj)}}</span>
            </template>
            <template v-slot:item.btns="{item}">
                <div style="text-align:right">
                <v-btn @click='apply(item)'  class="ml-1 l0"  color="primary" >
                    详情
                </v-btn>
                <!-- 按业务发起调账 -->
             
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
	
	</div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
	export default {
        name:'list_spf_cz',
		components: {
		    
		},
		data(){
            return {
                
			versionType:window.baseConfig.versionType,
            formRules,
			ywbh: "",
			zt: 0,
			listData: [],
	        resultRefH:0,
			headers:[
              
                { text: '创建时间', align: 'center', value: 'cjsj' },
                { text: '创建人 ', align: 'center', value: 'cjrmc' },
                { text: '业务编号', align: 'center', value: 'dh' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
            
        
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                pageNo : 1,
				pageSize : 20,
            },
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            lsShow:false,
            showLIstMore:false,
            data:{},
            hth:'',
            jianguan:false,
            zzlbinfo:[{text:'自有款',value:0},{text:'公积金',value:1},{text:'商业贷款',value:2}],
            zzlb:null
            }
		},
  
		async created() {
		    this.searchFndata()
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${60}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
            searchFndata(){
                this.searchFn()
            },
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
                this.searchFn()
            },
       
            //滚动时列表查询
             //滚动时列表查询
             pullLoadingFn(){
                if(this.showLIstMore){
                    this.$message.error('已无更多数据')
					return false
				}
               
                this.$loading.show()
                if(!this.listLoad){
                    this.listLoad= true
                    this.pageInfo.pageNo =  this.pageInfo.pageNo + 1
					let url='/ywdy/queryYwdyInfo'
					this.$http.post(url,{...this.pageInfo}).then(res=>{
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
                this.pageInfo = {
                    pageNo : 1,
				    pageSize : 20,
                }
                this.listData = []
                this.$http.post('/ywdy/queryYwdyList',{...this.pageInfo}).then(res=>{
                    this.listData =res.rows
                })
			},
            apply(item){
                this.$router.push({path:'/detail_update_ywdy',query:{ywbh :item.dh}})
                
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
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:60px ;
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
