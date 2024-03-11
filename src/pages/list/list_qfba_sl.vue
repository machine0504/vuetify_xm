<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input class="search-input bdcdyh"  label="单位全称" placeholder="请输入单位全称" ></bit-input>
                 
                    <v-btn class="mb-1 ml-2 mt-1" @click="searchFn" color="primary">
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
                    提交业务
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

	</div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
	export default {
        name:'list_qfba_sl',
		components: {
		    
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
            formRules,
			listData: [],
	        resultRefH:0,
			headers:[
                { text: '业务编号 ', align: 'center', value: 'ywbh' },
                { text: '买方全称', align: 'center', value: 'buyNames' },
                { text: '坐落 ', align: 'center', value: 'zl' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
        
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            dwqch:null,
      
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },
            listLoad:false,
         
            lsShow:false,
          
        
         
      
       
            ywxh:null,
            ywdy:null,
            }
		},
  
		async created() {
            if(this.$route.query.ywxh){
			    this.ywxh = this.$route.query.ywxh;
                this.$api.getYwdy({ ywmcxh:this.ywxh  }).then(res=>{
                    this.ywdy = res;
                    if (this.ywdy.ywxl.length == 0) {
                        this.ywdy.ywxl.push(this.ywdy.hddy);
                    }
                })
            }
            this.dwqch =  this.grInfo.dwinfo.dwqch
            this.searchFn()
		 
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${60}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
          
       
            //滚动时列表查询
            pullLoadingFn(){
			
            },
            //初始化
			async searchFn(){
                this.listData = []
                this.$http.post('/v2/business/jybaywList',{dwqch:this.dwqch ,ywdyxh:this.ywxh}).then(res=>{
                    this.listData =res.dataList
                })
			},
            apply(item){
              
                this.$confirm(`是否提交商品房交易备案业务至管理部门?`,
                    [
                        { text: '取消'},
                        { text: '确定' ,onPress:()=>{
                        this.$loading.show()
                            this.$api.submitData({ hdxh: this.ywxh, ywbh: item.ywbh, yijian: '同意' }).then(res=>{
                                this.$loading.hide()
                                this.$message.success('受理成功')
                                this.searchFn()
                            })
                        }}
                    
                    ]
                )
                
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
