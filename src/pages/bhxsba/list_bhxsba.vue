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
                        发起冲正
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
                { text: '房屋坐落', align: 'center', value: 'fwzl' },
                { text: '监管账户 ', align: 'center', value: 'xnzzh' },
                { text: '银行流水号', align: 'center', value: 'jylsh' },
                { text: '交易金额', align: 'center', value: 'jyje' },
                { text: '业务编号', align: 'center', value: 'ywbh' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },
            listLoad:false,
            showLIstMore:false,
            data:{},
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
            pullLoadingFn(){
			
            },
            //初始化
			async searchFn(){
                this.listData = []
                this.$http.post('/spfzjjg/loadXnzzhDzls',{}).then(res=>{
                    this.listData =res
                    console.log(this.listData)
                })
			},
            apply(item){
                this.$confirm(`是否发起冲正?`,
                    [
                        { text: '取消'},
                        { text: '确定' ,onPress:()=>{
                        this.$loading.show()
                            this.$loading.show()
                            this.$api.queryDetailData({ ywbh: item.ywbh }).then(res=>{
                                let data = {
                                    hd:{
                                        ywxlxh:18661,
                                        jylsh:item.jylsh
                                    }
                                }
                                data.ssywbh = item.ywbh
                                data.ywxh = '18665'
                                data.jd_gr  =  res.jd_gr
                                data.jd_f  =  res.jd_f
                                data.jd_ql  =  res.jd_ql

                                data.yd_gr  =  res.yd_gr
                                data.yd_f  =  res.yd_f
                                data.yd_ql  =  res.yd_ql

                                this.$loading.show()
                                this.$api.saveData(data).then(res=>{
                                    this.$bit.router.push('/detail_zjjgcz', { ywbh: res, ywxh: 18665 });
                                })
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
