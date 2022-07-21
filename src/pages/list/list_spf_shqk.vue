<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef">
            <v-row>
                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select auto-grow label="监管区域" :noDefault='true' :items="xzqharr" itemText="dickey" itemValue="dicvalue" v-model="searchInfo.ssqx" ></bit-select>
                </v-col> -->
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date label="开始时间" auto-grow v-model="searchInfo.beginDateStr" :today="false"></bit-date>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date label="结束时间" auto-grow v-model="searchInfo.endDateStr" :today="false"></bit-date>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="项目名称" auto-grow v-model="searchInfo.xmmcGroup" ></bit-input>
                </v-col>
              
                <v-col class="pa-0 px-2 search-btn" cols="12" sm="12" md="6" lg="4">
                    <v-btn @click='searchFn'  color="primary">搜索</v-btn>
                    <v-btn @click='searchFndata' style="margin-left:5px"  color="primary">重置</v-btn>
                    <v-btn @click='exportfile' style="margin-left:5px"  color="primary">导出</v-btn>
                </v-col>
            </v-row>
        </div>
        <div class='table-div' v-if='false'  ref='resultRef'>
            <el-table
                :data="listData"
                style="width: 100%">
                <el-table-column prop="1" align='center' label="项目区域" ></el-table-column>
                <el-table-column  align='center' label="商品房" >
                    <el-table-column prop="2" align='center' label="面积" ></el-table-column>
                    <el-table-column prop="3" align='center' label="套数" ></el-table-column>
                </el-table-column>
                 <el-table-column prop="date" align='center' label="住宅" >
                    <el-table-column prop="zcje" align='center' label="含保障房" >
                        <el-table-column prop="4" align='center' label="面积" ></el-table-column>
                        <el-table-column prop="5" align='center' label="套数" ></el-table-column>
                    </el-table-column>
                    <el-table-column prop="tkje" align='center' label="不含保障房" >
                        <el-table-column prop="6" align='center' label="面积" ></el-table-column>
                        <el-table-column prop="7" align='center' label="套数" ></el-table-column>
                    </el-table-column>
                </el-table-column>
                <el-table-column prop="fwmj" align='center' label="非住宅" >
                    <el-table-column prop="zcje" align='center' label="商业" >
                        <el-table-column prop="8" align='center' label="面积" ></el-table-column>
                        <el-table-column prop="9" align='center' label="套数" ></el-table-column>
                    </el-table-column>
                    <el-table-column prop="tkje" align='center' label="办公" >
                        <el-table-column prop="10" align='center' label="面积" ></el-table-column>
                        <el-table-column prop="11" align='center' label="套数" ></el-table-column>
                    </el-table-column>
                    <el-table-column prop="tkje" align='center' label="其他" >
                        <el-table-column prop="12" align='center' label="面积" ></el-table-column>
                        <el-table-column prop="13" align='center' label="套数" ></el-table-column>
                    </el-table-column>
                </el-table-column>
            </el-table>
        </div>
        <div class='scroll' v-if='showhtml' v-html='html'></div>
	</div>
</template>

<script>
    import {http_no_response} from '@/common/http'
    import axios from 'axios'
	export default {
        name:'list_spf_shqk',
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
            
            searchInfo:{
                fwType:"商品房",
                rqType:"mounth",
                qxmc:"",
                xmmcGroup:""
            },
            jgyhData:[],
            page: 1,
            pageCount: 0,
            html:'',
            showhtml:true,
            dates:[],
            jglx:[{dickey:'全款',dicvalue:'全款'},{dickey:'首付款',dicvalue:'首付款'},{dickey:'首付款+按揭款',dicvalue:'首付款+按揭款'}],
            jgzt:[{dickey:'监管中',dicvalue:'监管中'},{dickey:'监管完成',dicvalue:'监管完成'},{dickey:'监管解除',dicvalue:'监管解除'}],

            fileInfo:{},
            }
		},
		async created() {
            
		   // this.searchFndata()
		},
        mounted(){
            //this.$refs.resultRef.style.height = `calc(100% - ${250}px)`
            //this.resultRefH = this.$refs.resultRef.offsetHeight
            this.searchFndata()
        },
       
		
		methods: {
            searchFndata(){
                this.$loading.show()
                this.showhtml = false
                this.searchInfo = {fwType:"商品房",rqType:"mounth",qxmc:"",xmmcGroup:""}
                http_no_response.post('/bms/bigData/querySpfxs',{rqType:"mounth",beginDateStr:"2021-05-01",endDateStr:this.$bit.bitDateFormat(),qxmc:"",xmmcGroup:""}).then(res=>{
                    this.html = ''
                    this.showhtml = true
                    this.html = res.data.htmlStr
                    this.fileInfo = res.data
                     this.$loading.hide()
                })
                
            },
            searchFn(){
                let seaechinfo = {}
                if(this.searchInfo.beginDateStr!=null&&this.searchInfo.beginDateStr!=undefined&&this.searchInfo.beginDateStr!=''){
                    seaechinfo.beginDateStr = this.searchInfo.beginDateStr
                }else{
                    seaechinfo.beginDateStr = '2021-05-01'
                }
                if(this.searchInfo.endDateStr!=null&&this.searchInfo.endDateStr!=undefined&&this.searchInfo.endDateStr!=''){
                    seaechinfo.endDateStr = this.searchInfo.endDateStr
                }else{
                     seaechinfo.endDateStr =  this.$bit.bitDateFormat()
                }
                this.$loading.show()
                this.showhtml = false
                http_no_response.post('/bms/bigData/querySpfxs',{rqType:"mounth",beginDateStr:seaechinfo.beginDateStr,endDateStr:seaechinfo.endDateStr,qxmc:"",xmmcGroup:this.searchInfo.xmmcGroup}).then(res=>{
                    this.html = ''
                    this.showhtml = true
                    this.html = res.data.htmlStr
                    this.fileInfo = res.data
                    this.$loading.hide()
                })
              
            },
            paginationFn(){
                this.listData = this.allData.slice((this.pageInfo.currPageNo*10-9),this.pageInfo.currPageNo*10)
            },
            exportfile(){
                let filetype ='xlsx'
                let filename ='普通商品房销售情况汇总表'
                 let url = window.baseConfig.baseUrl + `/export/downloadExcelExportAfterPreview?fileuuid=${this.fileInfo.fileuuid}&filename=${this.fileInfo.fileuuid}`
                axios.get(url, {
                    responseType: 'arraybuffer',headers:{'AITTUSERTOKEN': window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : ''}
                }).then(res=>{
         
                    let blob =  new Blob([res.data],{ type: 'application/vnd.ms-excel;charset=utf-8;'})
                    let objectUrl = URL.createObjectURL(blob);
                    let aLink =  document.createElement('a');//新添加的  尝试
                    let evt = document.createEvent("HTMLEvents");
                    evt.initEvent("click",true,true);
                    aLink.download = filename+'.'+filetype;//新添加的  尝试
                    aLink.href= objectUrl;
                    aLink.click() 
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
.scroll{
    overflow: scroll;
}
</style>
