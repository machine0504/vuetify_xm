<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef">
            <v-row>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select auto-grow label="监管银行" :noDefault='true' :items="jgyhData" itemText="dwqch" itemValue="dwxh" v-model="searchInfo.sjywmc" ></bit-select>
                </v-col>
                
                <v-col class="pa-0 px-2 search-btn" cols="12" sm="12" md="6" lg="4">
                    <v-btn @click='searchFn'  color="primary">搜索</v-btn>
                    <v-btn @click='searchFndata' style="margin-left:5px"  color="primary">重置</v-btn>
                </v-col>
            </v-row>
        </div>
        <div class='table-div'  ref='resultRef'>
            <el-table
                :data="listData"
                style="width: 100%">
                <el-table-column prop="date" align='center' label="户数" ></el-table-column>
                <el-table-column prop="date" align='center' label="入金" >
                    <el-table-column prop="date" align='center' label="收款" ></el-table-column>
                    <el-table-column prop="date" align='center' label="利息" ></el-table-column>
                </el-table-column>
                 <el-table-column prop="date" align='center' label="出金" >
                    <el-table-column prop="date" align='center' label="出款" ></el-table-column>
                    <el-table-column prop="date" align='center' label="退款" ></el-table-column>
                    <el-table-column prop="date" align='center' label="利息" ></el-table-column>
                </el-table-column>
                <el-table-column prop="date" align='center' label="面积" ></el-table-column>
            </el-table>
        </div>
        
        <div class="text-center pt-2"  v-if='isPC'>
            <v-pagination @input='paginationFn' v-model="pageInfo.currPageNo" :length="pageCount"></v-pagination>
        </div>

       
	</div>
</template>

<script>
	export default {
        name:'list_clf_zjwt',
		components: {
		    
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			ywbh: "",
			zt: 0,
			listData: [],
		
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            resultRefH:0,
            xzqharr:[],
            pageInfo:{
                currPageNo : 1,
				pageSize : 10,
            },
            searchInfo:{},
            jgyhData:[],
            page: 1,
            pageCount: 0,
            
            }
		},
		async created() {
            this.jgyhData = await this.$api.getDwListByDwlb({dwlb:'监管银行'})
            let xzqh = JSON.parse(localStorage.getItem('allXZQH'))
            xzqh.forEach(item=>{
                if(item.dickey=='重庆市'){
                    this.xzqharr = item.shiList[0].qxList
                }
            })
		    this.searchFndata()
		},
        mounted(){
            
            this.$refs.resultRef.style.height = `calc(100% - ${250}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
           
        },
       
		
		methods: {
            searchFndata(){
                let pagesearch = {
                    kssj:'2000-01-01',
                    jssj:'2022-06-20'
                }
                this.$http.post('/clfzjjg/getClfzjjgData',{...pagesearch}).then(res=>{
                    
                })
            },
            searchFn(){},
            paginationFn(){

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
    overflow: hidden;
}
.search-area{
    padding: 20px;
}
.phone-search{
    padding-bottom: 20px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
}
.search-btn{
    display: flex;
    align-items: center;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: hidden;
    padding-bottom:10px ;
    height: calc(100% - 120px);
    padding-left: 10px;
    padding-right: 10px;
}
.table-div2{
    width: 100%;
    height:100% ;
    padding-left: 10px;
    padding-right: 10px;

}
.table-div::-webkit-scrollbar {
  display: none;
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
