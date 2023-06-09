<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
					<template>
						<bit-input class="search-input" v-model="searchData.grqch" auto-grow label="姓名" placeholder="请输入姓名"></bit-input>
						<bit-input class="search-input" v-model="searchData.zjhm" auto-grow label="身份证号码" placeholder="请输入身份证号码"></bit-input>
						<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchDataFn">
							<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
							搜索
						</v-btn>
					</template>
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
        name:'list_clf_cz',
		data(){
            return {
			versionType:window.baseConfig.versionType,
			ywbh: "",
			pageFrom: 0,
			pageEnd:0,
			searchData:{
				grqch:'',
				zjhm:''
			},
			xhPos:0,
			listData: [],
            formRules,
	        resultRefH:0,
			headers:[],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },
            queryMap:{},
            listLoad:false,
            showLIstMore:false,
           
            }
		},
        watch: {
			listData: function () {
				this.listData.forEach(item=>{
					if(item.hdmc=='归档' && item.zt==1 ){
						item.htzt='已备案';
						item.htbasj = item.wcsj;
					}else{
						item.htzt='进行中';
						item.htbasj ='';
					}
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
				this.headers=[
					{ text: '序号', align: 'center', value: 'xh' },
					{ text: '网签合同号', align: 'center', value: 'jyywzmzshm' },
					{ text: '房屋坐落', align: 'center', width:'300px', value: 'zl' },
					{ text: '合同备案时间', align: 'center', value: 'htbasj' },
					{ text: '项目名称', align: 'center', value: 'xmmc' },
					{ text: '楼栋号', align: 'center', value: 'lh' },
					{ text: '房号', align: 'center', value: 'fh' },
					{ text: '建筑面积(㎡)', align: 'center', value: 'jzmj' },
					{ text: '规划用途', align: 'center', value: 'ghyt' },
					{ text: '房屋性质', align: 'center', value: 'fwxz' },
					{ text: '开发企业', align: 'center', value: 'kfdwmc' },
					{ text: '购房人', align: 'center', value: 'gfr' },
					{ text: '购房人证件号', align: 'center', value: 'gfrzjhm' },
					{ text: '合同金额', align: 'center', value: 'cjjg' },
					{ text: '合同状态', align: 'center', value: 'htzt' },
					{ text: '合同状态生成时间', align: 'center', value: 'cjsj' },
					{ text: '当前步骤', align: 'center', value: 'hdmc' },
				]
				if(this.versionType.indexOf('北海') !=-1){
					this.headers=[
						{ text: '序号', align: 'center', value: 'xh' },
						{ text: '业务编号', align: 'center', value: 'ywbh' },
						{ text: '合同编号', align: 'center', value: 'jyywzmzshm' },
						{ text: '房屋坐落', align: 'center', width:'300px', value: 'zl' },
						{ text: '出卖人', align: 'center', width:'200px',value: 'kfdwmc' },
						{ text: '买受人', align: 'center', value: 'gfr' },
						{ text: '买受人证件号', align: 'center', value: 'gfrzjhm' },
						{ text: '建筑面积(㎡)', align: 'center', value: 'jzmj' },
						{ text: '规划用途', align: 'center', value: 'ghyt' },
						{ text: '房屋性质', align: 'center', value: 'fwxz' },
						{ text: '合同总价', align: 'center', value: 'cjjg' },
						{ text: '合同网签时间', align: 'center', value: 'cjsj' },
						{ text: '合同备案时间', align: 'center', value: 'htbasj' },
						{ text: '合同状态', align: 'center', value: 'htzt' },
						{ text: '当前步骤', align: 'center', value: 'hdmc' },
					]
				}
                this.showLIstMore = false
                this.listData = []
                this.pageInfo = {
                    currPageNo : 1,
                    pageSize : 20,
                }
				this.pageFrom
                this.searchFn()
            },
	
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
			    this.pageInfo={
                    currPageNo : 1,
				    pageSize : 20,
                }
				this.pageFrom = 0,
				this.pageEnd = 0,
				this.xhPos = 0,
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
					let postData = {"pageFrom":this.pageEnd, "pageSize":20,"xhPos":this.xhPos,"queryMap":this.searchData};
					let url = '/bms/search/pageQueryMmhttj'
					this.$http.post(url,postData).then(res=>{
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
						this.pageEnd = res.pageEnd
						this.xhPos = res.xhPos
					})
                }
            },
            //初始化
			async searchFn(){
				let postData = {"pageFrom":this.pageEnd, "pageSize":20,"xhPos":this.xhPos,"queryMap":this.searchData};
                this.listData = []
				this.$http.post('/bms/search/pageQueryMmhttj',postData).then(res=>{
					this.listData = res.rows
					this.pageEnd = res.pageEnd
					this.xhPos = res.xhPos
				})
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
