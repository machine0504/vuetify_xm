<!-- [Element-UI] 使用了 el-table、el-table-column 组件 -->
<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef">
        </div>
        <div class='table-div'  ref='resultRef'>
            <el-table
                :data="listData"
                style="width: 100%">
                <el-table-column prop="cjsj" align='center' label="创建时间" ></el-table-column>
                <el-table-column prop="ywbh" align='center' label="业务编号" ></el-table-column>
                <el-table-column prop="llywmc" align='center' label="业务名称" ></el-table-column>
               
                <el-table-column prop="zl" align='center' label="坐落" ></el-table-column>
                <el-table-column prop="hdmc" align='center' label="业务步骤" ></el-table-column>

                <el-table-column  align='center' label="操作" >
                    <template slot-scope="scope">
                        <v-btn  color="primary" >进度</v-btn>
                        <v-btn style="margin-right: 5px;" @click='detail(scope.row)' color="primary" >详情</v-btn>
                    
                    </template>
                </el-table-column>
            </el-table>
        </div>
        
        <div  class="text-center pt-2" >
            <v-pagination  @input='paginationFn'  v-model="pageInfo.pageNo" :length="15"></v-pagination>
        </div>
       
	</div>
</template>

<script>
	export default {
        name:'list_tldatatest',
		components: {
		    
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			listData: [],
            resultRefH:0,
            pageInfo:{
                pageNo : 1,
                pageSize:20,
            },
            searchInfo:{},
            pageCount: 0,
            }
		},
		async created() {
		},
        mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${140}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
            this.search()
        },
       
		
		methods: {
            paginationFn(){
               this.search()
            },
            //写数据接口
            search(){
                this.$http.post('/query/business/bmsdrDataList',{...this.pageInfo}).then(res=>{
                    this.pageCount = res.total
                    this.listData = res.rows
                })
            },
            detail(item){
                this.$bit.router.push("/detail_tldtatest", {ywbh: item.ywbh,})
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
	overflow-y: auto;
    padding-bottom:10px ;
    height: calc(100% - 60px);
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
