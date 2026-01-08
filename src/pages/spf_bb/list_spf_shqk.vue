<!-- [Element-UI] 使用了 el-table、el-table-column 组件 -->
<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef">
            <v-row>
                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select auto-grow label="监管区域" :noDefault='true' :items="xzqharr" itemText="dickey" itemValue="dicvalue" v-model="searchInfo.ssqx" ></bit-select>
                </v-col> -->
                <v-col v-if="lb!='kc'&&lb!='kcbh'&&lb!='kcmx'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <v-menu
                        ref="menu"
                        v-model="menu"
                        :close-on-content-click="false"
                        transition="scale-transition"
                        offset-y
                        max-width="290px"
                        min-width="auto"
                    >
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="searchInfo.beginDateStr" @click:append="menu = true" label="开始时间" readonly v-bind="attrs" v-on="on"  ></v-text-field>
                        </template>
                        <v-date-picker @change="menu = false" v-model="searchInfo.beginDateStr"  type="month" no-title scrollable locale="ch">
                        </v-date-picker>
                    </v-menu>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <v-menu
                        ref="menu"
                        v-model="menu2"
                        :close-on-content-click="false"
                        transition="scale-transition"
                        offset-y
                        max-width="290px"
                        min-width="auto"
                    >
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="searchInfo.endDateStr" @click:append="menu2 = true" label="结束时间" readonly v-bind="attrs" v-on="on"  ></v-text-field>
                        </template>
                        <v-date-picker @change="menu2 = false" v-model="searchInfo.endDateStr"  type="month" no-title scrollable locale="ch">
                       
                        </v-date-picker>
                    </v-menu>
                </v-col>
                <v-col v-if="lb!='kc'&&lb!='kcmx'&&lb!='kcbh'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select  label="是否查看项目名称" :noDefault='true'  v-model="searchInfo.xmmcGroup" :items="BooleanItem" item-text="text" item-value="value"></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select  label="区县名称" :noDefault='true'  v-model="searchInfo.qxmc" :items="qxList" item-text="qxmc" item-value="qxmc"></bit-select>
                </v-col>
				<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
				    <bit-select  label="区县名称" :noDefault='true'  v-model="searchInfo.qxmc" :items="qx" item-text="dickey" item-value="dickey"></bit-select>
				</v-col> -->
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
			qxList: [],
            jglx:[{dickey:'全款',dicvalue:'全款'},{dickey:'首付款',dicvalue:'首付款'},{dickey:'首付款+按揭款',dicvalue:'首付款+按揭款'}],
            jgzt:[{dickey:'监管中',dicvalue:'监管中'},{dickey:'监管完成',dicvalue:'监管完成'},{dickey:'监管解除',dicvalue:'监管解除'}],

            fileInfo:{},
            BooleanItem:[{text:'是',value:'xmmc'},{text:'否',value:'1111'}],
            lb:'',
            qx:[],
            menu:false,
            menu2:false,
            }
		},
		async created() {
            
		   // this.searchFndata()
		},
        mounted(){
            let xzqh =  JSON.parse(this.$bit.storage.getItem('allXZQH'))
            xzqh.forEach(sheng=>{
                if(sheng.dickey=='江苏省'){
                    sheng.shiList.forEach(shi=>{
                        if(shi.dickey=='盐城市'){
                            this.qx = shi.qxList
                        }
                    })
                }
            })
            //this.$refs.resultRef.style.height = `calc(100% - ${250}px)`
            //this.resultRefH = this.$refs.resultRef.offsetHeight
            this.lb = this.$route.query.lb
            // this.searchFndata()
			this.getQxList()
        },
       
		
		methods: {
            searchFndata(){
                let url = ''
                let info = {}
                let end = this.$bit.bitDateFormat()
                end = end.substring(0,10)
                this.searchInfo = {fwType:"商品房",rqType:"mounth",qxmc:"",xmmcGroup:""}
                if(this.lb=='xs'){
                    url = '/bms/bigData/querySpfxsExcel'
                    info = {rqType:"mounth",beginDateStr:"2021-05-01",endDateStr:end,qxmc:"",xmmcGroup:""}
                }else if(this.lb=='ss'){
                    url = '/bms/bigData/querySpfssExcel'
                    info = {fwType:"商品房",rqType:"mounth",beginDateStr:"2021-05-01",endDateStr:end,qxmc:"",xmmcGroup:""}
                }else if(this.lb=='kcmx'){
                    url = '/bms/bigData/querySpfkcXq'
                    info = {fwType:"商品房",rqType:"mounth",beginDateStr:"2021-05-01",endDateStr:end,qxmc:"",xmmcGroup:""}
                }else if(this.lb=='kcbh'){
                    url = '/bms/bigData/querySpfkcBhExcel  '
                    info = {fwType:"商品房",mounthDateStr:end,}
                }else{
                    url = '/bms/bigData/querySpfkcExcel' 
                    info = {endDateStr:end,qxmc:""}
                }
                this.$loading.show()
                this.showhtml = false
                http_no_response.post(url,{...info}).then(res=>{
                    this.html = ''
                    this.showhtml = true
                    this.html = res.data.htmlStr
                    this.fileInfo = res.data
                    this.$loading.hide()
                })
                
            },
			getQxList() {
			  this.$http.post('/bms/search/queryUserVisuableXzqh', {}).then(async res => {
			    this.qxList = res
			  })
			},
            searchFn(){
                let seaechinfo = {}
                seaechinfo.qxmc = this.searchInfo.qxmc
                if(this.searchInfo.beginDateStr!=null&&this.searchInfo.beginDateStr!=undefined&&this.searchInfo.beginDateStr!=''){
                    seaechinfo.beginDateStr = this.searchInfo.beginDateStr
                }else{
                    seaechinfo.beginDateStr = '2021-05-01'
                }

                if(this.searchInfo.endDateStr!=null&&this.searchInfo.endDateStr!=undefined&&this.searchInfo.endDateStr!=''){
                    seaechinfo.endDateStr = this.searchInfo.endDateStr
                }else{
                    seaechinfo.endDateStr =  this.$bit.bitDateFormat().substring(0,10)
                }

                let url = ''
                let info = {}
                if(this.lb=='xs'){
                    url = '/bms/bigData/querySpfxsExcel'
                    info = {fwType:'商品房',rqType:"mounth",beginDateStr:seaechinfo.beginDateStr,endDateStr:seaechinfo.endDateStr,qxmc:seaechinfo.qxmc,xmmcGroup:this.searchInfo.xmmcGroup}
                }else if(this.lb=='ss'){
                    url = '/bms/bigData/querySpfssExcel'
                    info = {fwType:'商品房',rqType:"mounth",beginDateStr:seaechinfo.beginDateStr,endDateStr:seaechinfo.endDateStr,qxmc:seaechinfo.qxmc,xmmcGroup:this.searchInfo.xmmcGroup}
                }else if(this.lb=='ss'){
                    url = '/bms/bigData/querySpfkcXq'
                    info = {fwType:'商品房',rqType:"mounth",beginDateStr:seaechinfo.beginDateStr,endDateStr:seaechinfo.endDateStr,qxmc:seaechinfo.qxmc}
                }else if(this.lb=='kcbh'){
                    url = '/bms/bigData/querySpfkcBhExcel  '
                    info = {fwType:"商品房",mounthDateStr:seaechinfo.beginDateStr,qxmc:seaechinfo.qxmc}
                }else{
                   url = '/bms/bigData/querySpfkcExcel' 
                   info = {fwType:'商品房',endDateStr:seaechinfo.endDateStr,qxmc:seaechinfo.qxmc}
                }
                this.$loading.show()
                this.showhtml = false
                http_no_response.post(url,{...info}).then(res=>{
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
                let filename =''
                if(this.lb=='xs'){
                    filename ='普通商品房销售情况汇总表' 
                }else if(this.lb=='ss'){
                    filename ='普通商品房上市情况' 
                }else{
                    filename ='普通商品房库存情况'
                }
               
                http_no_response.get(`/export/downloadExcelExportAfterPreview?fileuuid=${this.fileInfo.fileuuid}&filename=${this.fileInfo.fileuuid}`,{responseType: 'arraybuffer'}).then(res=>{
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
