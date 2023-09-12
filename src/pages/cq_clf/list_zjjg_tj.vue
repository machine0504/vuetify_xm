<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef">
            <v-row>
               
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select auto-grow label="监管银行" :noDefault='true' :items="jgyhData" itemText="dwqch" itemValue="dwqch" v-model="searchInfo.dwqc" ></bit-select>
                </v-col>
                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select auto-grow label="监管区域" :noDefault='true' :items="xzqharr" itemText="dickey" itemValue="dicvalue" v-model="searchInfo.ssqx" ></bit-select>
                </v-col> -->
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date label="开始时间" auto-grow v-model="searchInfo.kssj" :today="false"></bit-date>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date label="结束时间" auto-grow v-model="searchInfo.jssj" :today="false"></bit-date>
                </v-col>
                 <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select auto-grow label="监管类型" :noDefault='true' :items="jglx" itemText="dickey" itemValue="dicvalue" v-model="searchInfo.ssqx" ></bit-select>
                </v-col> -->
              
                <v-col class="pa-0 px-2 search-btn" cols="12" sm="12" md="6" lg="4">
                    <v-btn @click='searchFn'  color="primary">搜索</v-btn>
                    <v-btn @click='searchFndata' style="margin-left:5px"  color="primary">重置</v-btn>
                    <v-btn @click='exportExcel' style="margin-left:5px"  color="primary">导出</v-btn>
                </v-col>
            </v-row>
        </div>
        <!-- <div class='table-div'  ref='resultRef'>
            <el-table
                :data="listData"
                show-summary
                style="width: 100%">
                <el-table-column prop="ywbh" align='center' label="协议号" ></el-table-column>
                <el-table-column  align='center' label="入金" >
                    <el-table-column prop="bcjyje" align='center' label="收款" ></el-table-column>
                    <el-table-column prop="date" align='center' label="利息" ></el-table-column>
                </el-table-column>
                 <el-table-column prop="date" align='center' label="出金" >
                    <el-table-column prop="zcje" align='center' label="出款" ></el-table-column>
                    <el-table-column prop="tkje" align='center' label="退款" ></el-table-column>
                    <el-table-column prop="yklx" align='center' label="利息" ></el-table-column>
                </el-table-column>
                <el-table-column prop="fwmj" align='center' label="面积(㎡)" ></el-table-column>
            </el-table>
        </div>
        
        <div class="text-center pt-2" >
            <v-pagination @input='paginationFn' v-model="pageInfo.currPageNo" :length="pageCount"></v-pagination>
        </div> -->
        <div class='table-div'  v-html='html'></div>

       
	</div>
</template>

<script>
    import {http_no_response} from '@/common/http'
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
		    allData:[],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            resultRefH:0,
            xzqharr:[],
            pageInfo:{
                currPageNo : 1,
            },
            searchInfo:{},
            jgyhData:[],
            page: 1,
            pageCount: 0,
            dates:[],
            jglx:[{dickey:'全款',dicvalue:'全款'},{dickey:'首付款',dicvalue:'首付款'},{dickey:'首付款+按揭款',dicvalue:'首付款+按揭款'}],
            jgzt:[{dickey:'监管中',dicvalue:'监管中'},{dickey:'监管完成',dicvalue:'监管完成'},{dickey:'监管解除',dicvalue:'监管解除'}],
            html:"",
            fileInfo:"",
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
            this.$refs.resultRef.style.height = `calc(100% - ${160}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
       
		
		methods: {
            searchFndata(){
                this.pageInfo.currPageNo = 1
                this.searchInfo = {}
                let pagesearch = {
                    kssj:'2000-01-01',
                    jssj:this.$bit.bitDateFormat(),
                   
                }
                http_no_response.post('/clfzjjg/getClfzjjgData',{...pagesearch}).then(res=>{
                    this.html = res.data.htmlStr
                    this.fileInfo  ={ 
                        fileuuid : res.data.fileuuid
                    }
                    
                })
            },
            searchFn(){
                let searchInfoFn = {
                    kssj:'2000-01-01',
                    jssj:this.$bit.bitDateFormat(),
                    dwqc:this.searchInfo.dwqc
                }
                this.pageInfo.currPageNo = 1
                if(this.searchInfo.kssj!=''&&this.searchInfo.kssj!=null&&this.searchInfo.kssj!=undefined){
                    let kssj = this.searchInfo.kssj.toString()
                    searchInfoFn.kssj = kssj.substring(0,10)
                }
                 if(this.searchInfo.jssj!=''&&this.searchInfo.jssj!=null&&this.searchInfo.jssj!=undefined){
                    let jssj = this.searchInfo.jssj.toString()
                    searchInfoFn.jssj = jssj.substring(0,10)
                }
                http_no_response.post('/clfzjjg/getClfzjjgData',{...searchInfoFn}).then(res=>{
                    this.html = res.data.htmlStr
                    this.htmlid = res.data.htmlid
                })
            },
            paginationFn(){
                this.listData = this.allData.slice((this.pageInfo.currPageNo*10-9),this.pageInfo.currPageNo*10)
            },
            exportExcel(){
                let validate =true
                for(let key in this.searchInfo){
                    if(this.searchInfo[key]==''&&this.searchInfo[key]==null&&this.searchInfo[key]==undefined){
                        validate = false
                    }
                }
                if(validate){
                    this.$loading.show()
                    let filename = '存量房统计报表'
                    let filetype = 'xlsx'
                    http_no_response.get(`/export/downloadTableFile?parameter=${52159}&dwqc=${this.searchInfo.dwqc}&kssj=${this.searchInfo.kssj}&jssj=${this.searchInfo.jssj}`,{responseType: 'arraybuffer'}).then(res=>{
                        let blob =  new Blob([res.data],{ type: 'application/vnd.ms-excel;charset=utf-8;'})
                        let objectUrl = URL.createObjectURL(blob);
                        let aLink =  document.createElement('a');//新添加的  尝试
                        let evt = document.createEvent("HTMLEvents");
                        evt.initEvent("click",true,true);
                        aLink.download = filename+'.'+filetype;//新添加的  尝试
                        aLink.href= objectUrl;
                        aLink.click() 
                        this.$loading.hide()
                    })
                }else{
                     this.$message.error('请先查询信息')
                }
            },
        }
}
</script>

<style lang="scss" scoped>
table{width: 100% !important;}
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
    height: calc(100% - 160px);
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
::v-deep.el-table {
  display: flex;
  flex-direction: column;
}
::v-deep.el-table .el-table__body-wrapper {
    order: 1;
  }
</style>
