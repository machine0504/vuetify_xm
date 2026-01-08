<!-- [Element-UI] 使用了 el-table、el-table-column 组件 -->
<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef" v-if="versionType.indexOf('重庆') !=-1">
            <v-row >
               
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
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
                    <v-btn v-if="versionType.indexOf('重庆') !=-1" @click='searchFn'  color="primary">搜索</v-btn>
                    <v-btn @click='searchFndata' style="margin-left:5px"  color="primary">重置</v-btn>
                    <v-btn @click='exportExcel' style="margin-left:5px"  color="primary">导出</v-btn>
                </v-col>
            </v-row>
        </div>
		<div class="search-area"  ref="searchRef" v-if="versionType.indexOf('重庆') ==-1">
			<div class="modules-content">
				<div class="bit-title">
				  <bit-title title="日|月报表"></bit-title>
				</div>
				<v-row >
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-date label="选择日期" auto-grow v-model="searchInfo.kssj" hint="月报表导出:可选择到某月的任意一天,系统自动按月筛选" :today="false"></bit-date>
					</v-col>
					<v-col class="pa-0 px-2 search-btn" cols="12" sm="12" md="6" lg="4">
						<v-btn @click='resetButton' style="margin-left:5px"  color="primary">重置</v-btn>
						<v-btn @click='exportDayandMonthExcel(0)' style="margin-left:5px"  color="primary">日报表导出</v-btn>
						<v-btn @click='exportDayandMonthExcel(1)' style="margin-left:5px"  color="primary">月报表导出</v-btn>
						<v-btn @click='testExportExcel' style="margin-left:5px"  color="primary">住建部日报报表</v-btn>
					</v-col>
				</v-row>
			</div>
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
        <div class='table-div' v-if="versionType.indexOf('重庆') !=-1"  v-html='html'></div>

       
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
			newWindow: null,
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
            //this.$refs.resultRef.style.height = `calc(100% - ${160}px)`
            //this.resultRefH = this.$refs.resultRef.offsetHeight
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
			resetButton(){
				this.searchInfo.kssj=null;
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
			exportDayandMonthExcel(value){
				if(this.searchInfo.kssj!=''&&this.searchInfo.kssj!=null&&this.searchInfo.kssj!=undefined){
					let kssj = this.searchInfo.kssj.toString();
					let dayDate=kssj.substring(0,10);
					let id='1300';
					if(value==1){
						dayDate = kssj.substring(0,7);
						id='1305';
					}
					console.log('dayDate', dayDate)
					this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=${id}_datamonth:${dayDate}`;
					console.log('allurl', this.allurl)
					this.systemJudge();
				}else{
					this.$message.error("请先选择日期!");
				}
			},
			testExportExcel(){
				if(this.searchInfo.kssj!=''&&this.searchInfo.kssj!=null&&this.searchInfo.kssj!=undefined){
					let kssj = this.searchInfo.kssj.toString();
					let dayDate=kssj.substring(0,10);
					console.log('dayDate', dayDate)
					http_no_response.post('/export/preExcel',{ dayDate: dayDate }).then(res=>{
					    this.html = res.data.htmlStr
					    this.fileInfo  ={ 
					        fileuuid : res.data.fileuuid
					    }
					    
					})
					/* this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadRbExcelFile?parameter=${dayDate}`;
					console.log('allurl', this.allurl)
					this.systemJudge(); */
				}else{
					this.$message.error("请先选择日期!");
				}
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
					http_no_response.get(`/export/downloadTableFile?parameter=${52192}&dwqc=${this.searchInfo.dwqc}&kssj=${this.searchInfo.kssj}&jssj=${this.searchInfo.jssj}`,{responseType: 'arraybuffer'}).then(res=>{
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
			async systemJudge() {
			  function checkMobile() {
			    var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
			      "Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
			      "MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
			      "Opera Mini", "Opera Mobi",
			      "Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
			      "SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
			      "Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
			    var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
			    var user_agent = navigator.userAgent.toString();
			    for (let i = 0; i < pda_user_agent_list.length; i++) {
			      if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
			        return true;
			      }
			    }
			    var appName = navigator.appName.toString();
			    for (let i = 0; i < pda_app_name_list.length; i++) {
			      if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
			        return true;
			      }
			    }
			    return false;
			  }
			  if (checkMobile()) {
			    //移动端------
			    let u = navigator.userAgent;
			    let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
			    let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
			    if (isAndroid) {
			      //这个是安卓操作系统
			      window.location.href = this.allurl;
			    }
			    if (isIOS) {
			      //这个是ios操作系统
			      this.dialog_xiazai = true;//使用复制链接的方法
			    }
			  } else {
			    //pc端------------
			      //window.open(this.allurl);
				  this.$loading.show();
				  this.newWindow = window.open(this.allurl,'_blank');
			 
				  // 使用 Promise 和 setInterval 来模拟请求完成
				  const checkWindowLoaded = new Promise((resolve) => {
					const intervalId = setInterval(() => {
					  if (this.newWindow && this.newWindow.closed ) {
						clearInterval(intervalId);
						resolve();
					  }
					}, 1000); // 每秒检查一次
				  });
			 
				  // 等待检查完成
				  await checkWindowLoaded;
				  this.$loading.hide();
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
