<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input v-model='query'  class="search-input"  auto-grow  ></bit-input>
                    <v-btn @click='searchFn' class="mb-1 ml-2 mt-1" color="primary">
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
                    <v-btn   @click="applycz(item)" style='margin-top:5px'   class="ml-1 l0"  color="primary" >
                        发起冲正
                    </v-btn>
                    </div>
                    <div v-if='zt==1||zt==2'>
                        <v-btn @click="goProcessFn(item)"     class="ml-1 l0"  color="primary" >
                            进度
                        </v-btn>
                        <!-- <v-btn @click="xiangqing(item)"     class="ml-1 l0"  color="primary" >
                            详情
                        </v-btn> -->
                  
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

            query:'',
           
            }
		},
        watch: {
			listData: function () {
			    this.listData.forEach(item=>{
                    let sj  = this.$bit.bitDateFormat(item.jyfqsj)
                    item.jyfqsj2 = (sj+'').substring(0,10)
                    
                })
			}
		},
		async created() {
		    this.searchFndata()
      
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${120}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
            searchFndata(){
                this.query = ''
                if(this.zt==0){
                    this.headers=[
                        { text: '监管银行 ', align: 'center', value: 'khyh' },
                        { text: '监管账号', align: 'center', value: 'xdzh' },
                        { text: '监管业务编号', align: 'center', value: 'zjjgywbh' },
                        { text: '买方户名', align: 'center', value: 'jdyhhm' },
                        { text: '买方预留卡号', align: 'center', value: 'jdyhkh' },
                        { text: '付款人户名', align: 'center', value: 'fkfyhhm' },
                        { text: '付款人卡号', align: 'center', value: 'fkfyhkh' },
                        { text: '银行流水号', align: 'center', value: 'jylsh' },
                        { text: '金额', align: 'center', value: 'xzhbqfs' },
                        { text: '付款时间', align: 'center', value: 'jyfqsj2' },
                        { text: '操作', align: 'center ', value: 'btns'}
                    ]
                }else if(this.zt==1){
                    this.headers=[
                        { text: '冲正业务编号', align: 'center', value: 'ywbh' },
                        { text: '业务创建时间', align: 'center', value: 'cjsj' },
                        { text: '监管银行', align: 'center', value: 'khyh' },
                        { text: '监管账号', align: 'center', value: 'yhzh' },
                        { text: '监管业务编号', align: 'center', value: 'ssywbh' },
                        { text: '买方户名', align: 'center', value: 'jdyhhm' },
                        { text: '买方预留卡号', align: 'center', value: 'jdyhkh' },
                        { text: '付款人户名', align: 'center', value: 'fkfyhhm' },
                        { text: '付款人卡号', align: 'center', value: 'fkfyhkh' },
                        { text: '银行流水号', align: 'center', value: 'jylsh' },
                        { text: '金额', align: 'center', value: 'xzhbqfs' },
                        { text: '付款时间', align: 'center', value: 'jyfqsj2' },
                        { text: '当前步骤', align: 'center', value: 'hdmc' },
                        { text: '操作', align: 'center ', value: 'btns' }
                    ]
                }else{
                    this.headers=[
                        { text: '冲正业务编号', align: 'center', value: 'ywbh' },
                        { text: '业务创建时间', align: 'center', value: 'cjsj' },
                        { text: '监管银行', align: 'center', value: 'khyh' },
                        { text: '监管账号', align: 'center', value: 'yhzh' },
                        { text: '监管业务编号', align: 'center', value: 'ssywbh' },
                        { text: '买方户名', align: 'center', value: 'jdyhhm' },
                        { text: '买方预留卡号', align: 'center', value: 'jdyhkh' },
                        { text: '付款人户名', align: 'center', value: 'fkfyhhm' },
                        { text: '付款人卡号', align: 'center', value: 'fkfyhkh' },
                        { text: '银行流水号', align: 'center', value: 'jylsh' },
                        { text: '金额', align: 'center', value: 'xzhbqfs' },
                        { text: '付款时间', align: 'center', value: 'jyfqsj2' },
                        { text: '当前步骤', align: 'center', value: 'hdmc' },
                        { text: '操作', align: 'center ', value: 'btns' }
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
                    let zt = 0
                    if(this.zt==0){
                        url='/bms/search/pageQueryCQLsxx'
                    }else if(this.zt==1){
                        url='/bms/search/pageQueryCQClfZjjgcz'
                        zt = 0
                    }else{
                        url='/bms/search/pageQueryCQClfZjjgcz'
                        zt = 1
                    }
					this.$http.post(url,{...this.pageInfo,zt:zt,query:this.query}).then(res=>{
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
                    this.$http.post('/bms/search/pageQueryCQLsxx',{...this.pageInfo,zt:0,query:this.query}).then(res=>{
                        this.listData = res.rows
                    })
                }else if(this.zt==1){
                    this.$http.post('/bms/search/pageQueryCQClfZjjgcz',{... this.pageInfo,zt:0,query:this.query}).then(res=>{
                        this.listData = res.rows
                    })
                }
                else{
                    this.$http.post('/bms/search/pageQueryCQClfZjjgcz',{... this.pageInfo,zt:1,query:this.query}).then(res=>{
                        this.listData = res.rows
                    })
                }
			},
            
            //查看详情
            xiangqing(item){
                this.$router.push({path:'fwcz_clf_cz',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
            },
          
		    async applycz(item){
                 //是否发起过冲正业务
                let lsh = await this.$http.get('/validate/validate/repeat/cz?lsh='+item.jylsh)
                if(lsh&&!lsh.isPass){
                    this.$message.error(`存在已经发起的房源发布注销业务:${lsh.mesg}`)
                    return false
                }
                let data =  new Date()
                let obj = {
                    createDate:this.$bit.bitDateFormat(data),
                    regulatedBankName:item.khyh,
                    regulatedBankNum:item.xdzh,
                    preYwbh:item.zjjgywbh,
                    buyerAccountName:item.jdyhhm,
                    buyerAccountNumber:item.jdyhkh,
                    payerAccountName:item.fkfyhhm,
                    payerAccountNumber:item.fkfyhkh,
                    bankSerialNumber:item.jylsh,
                    money:item.xzhbqfs,
                    paymentDate:this.$bit.bitDateFormat(item.jyfqsj )
                }
                this.$http.post('/v2/business/create/justify',{...obj}).then(res=>{
                    this.$router.push({path:'fwcz_clf_cz',query:{ywbh:res,ywxh:800700}})

                })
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

</style>
