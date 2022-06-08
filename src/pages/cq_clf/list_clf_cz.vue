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
             <template v-slot:item.tuikuan="{ item }">
                <span>{{item.zzhye-item.jgzjzje}}</span>
            </template>
            <template v-slot:item.btns="{ item}">
                <div style="text-align:right">
                    <div  v-if='zt==0'>
                    <v-btn   @click="goYSFAPdfViewFn(item)" style='margin-top:5px'   class="ml-1 l0"  color="primary" >
                        发起冲正
                    </v-btn>
                    </div>
                    <div v-if='zt==1||zt==2'>
                    <v-btn @click="xiangqing(item)"  v-if='zt==1'   class="ml-1 l0"  color="primary" >
                        详情
                    </v-btn>
                    <v-btn @click="goProcessFn(item)"  v-if='zt==1'   class="ml-1 l0"  color="primary" >
                        进度
                    </v-btn>
                    </div>
                    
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
					<span>未处理</span>
					<v-icon>mdi-checkbox-multiple-blank</v-icon>
				</v-btn>
				<v-btn>
					<span>进行中</span>
					<v-icon>mdi-checkbox-multiple-blank-circle</v-icon>
				</v-btn>
                <v-btn>
					<span>已完成</span>
					<v-icon>mdi-checkbox-multiple-marked</v-icon>
				</v-btn>
		</v-bottom-navigation>

	

  
	</div>
</template>

<script>
	
	import { formRules } from '@/common/validate-rules.js';
	export default {
        name:'list_clf_cz',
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
                { text: '业务编号 ', align: 'center', value: 'ywbh' },
                { text: '业务创建时间', align: 'center', value: 'cjsj' },
                { text: '监管银行', align: 'center', value: 'jgyhqc' },
                { text: '监管金额', align: 'center', value: 'jgzjzje' },
                { text: '入金金额', align: 'center', value: 'zzhye' },
                { text: '当前步骤', align: 'center', value: 'hdmc' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
          
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },

           
            listLoad:false,
            showLIstMore:false,
           
            }
		},
        watch: {
			listData: function () {
			    this.listData.forEach(item=>{
                    let sj  = this.$bit.bitDateFormat(item.cjsj)
                    item.cjsj2 = (sj+'').substring(0,10)
                    item.tuikuan2 = item.zzhye-item.jgzjzje
                })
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
                if(this.zt==0){
                    this.headers=[
                        { text: '监管银行 ', align: 'center', value: 'ywbh' },
                        { text: '监管账号', align: 'center', value: 'cjsj' },
                        { text: '监管业务编号', align: 'center', value: 'jgyhqc' },
                        { text: '买方户名', align: 'center', value: 'jgzjzje' },
                        { text: '买方预留卡号', align: 'center', value: 'zzhye' },
                        { text: '付款人户名', align: 'center', value: 'jgzjzje' },
                        { text: '付款人卡号', align: 'center', value: 'zzhye' },
                        { text: '银行流水号', align: 'center', value: 'hdmc' },
                        { text: '金额', align: 'center', value: 'zzhye' },
                        { text: '付款时间', align: 'center', value: 'hdmc' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }else if(this.zt==1){
                    this.headers=[
                        { text: '冲正业务编号', align: 'center', value: 'ywbh' },
                        { text: '业务创建时间', align: 'center', value: 'cjsj' },
                        { text: '监管银行', align: 'center', value: 'zl' },
                        { text: '监管账号', align: 'center', value: 'cjjg' },
                        { text: '监管业务编号', align: 'center', value: 'hdmc' },
                        { text: '买方户名', align: 'center', value: 'cjjg' },
                        { text: '买方预留卡号', align: 'center', value: 'hdmc' },
                        { text: '付款人户名', align: 'center', value: 'cjjg' },
                        { text: '付款人卡号', align: 'center', value: 'hdmc' },
                        { text: '银行流水号', align: 'center', value: 'cjjg' },
                        { text: '金额', align: 'center', value: 'hdmc' },
                        { text: '付款时间', align: 'center', value: 'cjjg' },
                        { text: '当前步骤', align: 'center', value: 'hdmc' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }else{
                    this.headers=[
                        { text: '冲正业务编号', align: 'center', value: 'ywbh' },
                        { text: '业务创建时间', align: 'center', value: 'cjsj' },
                        { text: '监管银行', align: 'center', value: 'zl' },
                        { text: '监管账号', align: 'center', value: 'cjjg' },
                        { text: '监管业务编号', align: 'center', value: 'hdmc' },
                        { text: '买方户名', align: 'center', value: 'cjjg' },
                        { text: '买方预留卡号', align: 'center', value: 'hdmc' },
                        { text: '付款人户名', align: 'center', value: 'cjjg' },
                        { text: '付款人卡号', align: 'center', value: 'hdmc' },
                        { text: '银行流水号', align: 'center', value: 'cjjg' },
                        { text: '金额', align: 'center', value: 'hdmc' },
                        { text: '付款时间', align: 'center', value: 'cjjg' },
                        { text: '当前步骤', align: 'center', value: 'hdmc' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }
                this.showLIstMore = false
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
                        url='/bms/search/pageQueryCQzjjgList'
                    }else if(this.zt==1){
                        url='/bms/search/pageQueryCQNonZjjgList'
                    }else{
                        url='/bms/search/pageQueryCQzjjgTKList'
                    }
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
                this.listData = []
                if(this.zt==0){
                    this.$http.post('/bms/search/pageQueryCQzjjgList',{... this.pageInfo}).then(res=>{
                        this.listData = res.rows
                    })
                }else if(this.zt==1){
                    this.$http.post('/bms/search/pageQueryCQNonZjjgList',{... this.pageInfo}).then(res=>{
                        this.listData = res.rows
                    })
                }
                else{
                    this.$http.post('/bms/search/pageQueryCQzjjgTKList',{... this.pageInfo}).then(res=>{
                        this.listData = res.rows
                    })
                }
			},
            
            //查看详情
            xiangqing(item){
                this.$router.push({path:'detail_clf_zijin',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
            },
          
		
            async goProcessFn(item) {
			    this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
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
th{
    text-align: center !important;
}
</style>
