<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef">
            <v-form ref="form_dtyq" lazy-validation >
				<div class="bit-title">
				  <bit-title title="数据统计"></bit-title>
				</div>
                <v-row >
					<v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
					    <bit-select :rules="formRules.NOEmpty" label="报表类型" :noDefault='true'  v-model="searchInfo.bblx" :items="mxlx" item-text="dickey" 
						item-value="dicvalue" @change="bblxchange"></bit-select>
					</v-col>
					<v-col v-if="isShow" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-select :rules="formRules.NOEmpty" label="区县" :noDefault='true'  v-model="searchInfo.qxmc"   item-text="dickey"
						 item-value="dickey"  :items="xzqhdmArr"></bit-select>
					</v-col>
					<v-col v-if="isShowJd" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
					    <bit-select :rules="formRules.NOEmpty" label="季度" :noDefault='true'  v-model="searchInfo.jd" :items="jdlx" item-text="dickey" 
						item-value="dicvalue"></bit-select>
					</v-col>
					<v-col v-if="searchInfo.bblx=='72'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
					  <bit-date :rules="formRules.NOEmpty" label="开始时间" auto-grow v-model="searchInfo.kssj" :today="false"></bit-date>
					  <bit-date :rules="formRules.NOEmpty" label="结束时间" auto-grow v-model="searchInfo.jssj" :today="true"></bit-date>
					</v-col>
					<v-col v-else-if="searchInfo.bblx!='72'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-date :rules="formRules.NOEmpty" label="选择日期" auto-grow v-model="searchInfo.kssj" hint="涉及月/年报表:可选择到某月/某年的任意一天,系统自动按月/年筛选" :today="false"></bit-date>
					</v-col>
                    <v-col class="pa-0 px-2 search-btn" cols="12" sm="12" md="6" lg="4">
                        <v-btn @click='searchFn'  color="primary">查询</v-btn>
                        <v-btn @click='searchFndata'  style="margin-left:5px"  color="primary">重置</v-btn>
                        <v-btn @click='exportfile' style="margin-left:5px"  color="primary">导出报表</v-btn>
                    </v-col>
                </v-row>
            </v-form>
        </div>
        
        <div class='scroll' v-if='showhtml' v-html='html'></div>
		
		<ProgressBar v-if="progressBarVisible" />
	</div>
</template>

<script>
    import {http_no_response} from '@/common/http'
    import { formRules } from "@/common/validate-rules.js";
	import ProgressBar from '@/components/ExportProgress/ExportProgress.vue';
	
	export default {
        name:'xt_zjrb_mx',
		components: { ProgressBar},
		data(){
            return {
			progressBarVisible: false,
            formRules:formRules,
			versionType:window.baseConfig.versionType,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            resultRefH:0,
            searchInfo:{},
            html:'',
			xzqhdmArr:[],
			mxlx:[],
			jdlx:[{dickey:'第1季度',dicvalue:'1'},
			      {dickey:'第2季度',dicvalue:'2'},
			      {dickey:'第3季度',dicvalue:'3'},
			      {dickey:'第4季度',dicvalue:'4'}],
            showhtml:true,
            fileInfo:{},
			isShow:false,
			isShowJd:false
            }
		},
		async created() {
			if(this.versionType.indexOf('邢台') != -1){
				this.xzqhdmArr = this.$bit.returnQXArrFn('130500');
				this.mxlx=[{dickey:'住建部日报报表',dicvalue:'120'},
				      {dickey:'住建部月报报表',dicvalue:'121'},
				      {dickey:'住建部日报月表',dicvalue:'122'},
				      {dickey:'住建部日报各区县月表',dicvalue:'123'},
				      {dickey:'住建部日报年表',dicvalue:'124'},
				      {dickey:'区县日报报表',dicvalue:'125'},
					  {dickey:'区县月报报表',dicvalue:'126'},
					  {dickey:'主城区及区县日报报表',dicvalue:'127'},
					  {dickey:'主城区及区县日报月表',dicvalue:'128'},
					  {dickey:'各区县日报报表',dicvalue:'129'},
					  {dickey:'各区县日报月表',dicvalue:'130'},
					  {dickey:'商品住房月同环比报表',dicvalue:'131'},
					  {dickey:'商品住房季同环比报表',dicvalue:'132'},
					  {dickey:'商品住房年同环比报表',dicvalue:'133'},
					  {dickey:'商品住房批准预售同环比报表',dicvalue:'134'},
					  {dickey:'商品住房网签面积月同环比报表',dicvalue:'135'},
					  {dickey:'商品住房网签价格月同环比报表',dicvalue:'136'},
					  {dickey:'商品住房1月到当前月同比报表',dicvalue:'137'},
					  {dickey:'去化周期月报表',dicvalue:'138'},
					  {dickey:'省厅月报表',dicvalue:'139'},
					  {dickey:'月31号网签统计(网签明细)',dicvalue:'140'},
					  {dickey:'月31号网签统计(面积排名)',dicvalue:'141'},
					  {dickey:'月31号网签统计(套数排名)',dicvalue:'142'},
					  {dickey:'月26号网签统计(新建住宅售价)',dicvalue:'143'},
					  {dickey:'月26号网签统计(二手住宅售价)',dicvalue:'144'},
					  {dickey:'住建厅交易数据日报表',dicvalue:'145'},
					  {dickey:'住建厅交易数据日报月表',dicvalue:'146'},
					  {dickey:'住建厅商品房库存数据月报表',dicvalue:'147'}]
			}else if(this.versionType.indexOf('北海') != -1){
				this.xzqhdmArr = this.$bit.returnQXArrFn('450500');
				this.mxlx=[{dickey:'一、新增批准销售情况',dicvalue:'111'},
				      {dickey:'二、月末累计可售情况',dicvalue:'112'},
				      {dickey:'三、新建商品房交易情况',dicvalue:'113'},
				      {dickey:'四、二手房网签情况',dicvalue:'114'}]
			}else if(this.versionType.indexOf('济源') != -1){
				this.mxlx=[{dickey:'存量房日报',dicvalue:'70'},
				      {dickey:'新建商品房日报',dicvalue:'71'},
				      {dickey:'月报数据情况表',dicvalue:'72'},
				      {dickey:'商品房上市供应情况表',dicvalue:'73'},
					  {dickey:'商品房上市供应情况同环比分析表',dicvalue:'74'},
					  {dickey:'商品房上市供应情况同环比分析表(住宅)',dicvalue:'75'},
					  {dickey:'商品房上市供应情况同环比分析表(现售)',dicvalue:'76'}]
			}
		    this.searchFndata()
		},
		methods: {
            searchFndata(){
                this.showhtml = false
                this.html = ''
                this.fileInfo = {}
                this.searchInfo = {}
            },
			bblxchange(){
				if(this.searchInfo.bblx && (this.searchInfo.bblx=='125' || this.searchInfo.bblx=='126' || this.searchInfo.bblx=='129' || this.searchInfo.bblx=='130') ){
					this.isShow=true;
					this.isShowJd=false;
				}else if(this.searchInfo.bblx=='132'){
					this.isShowJd=true;
					this.isShow=false;
				}else{
					this.isShow=false;
					this.isShowJd=false;
					if(this.versionType.indexOf('邢台') != -1){
						this.searchInfo.qxmc='130500';
					}else if (this.versionType.indexOf('北海') != -1){
						this.searchInfo.qxmc='450500';
					}else if (this.versionType.indexOf('济源') != -1){
						this.searchInfo.qxmc='419001';
					}
					this.searchInfo.jd='';
				}
			},
            searchFn(){
				if(!this.$refs.form_dtyq.validate()){
					this.$message.error('请先选择查询信息')
				}else{
					this.$loading.show();
					this.progressBarVisible = true;
					let url = '/export/preExcel'
					this.showhtml = false
					let kssj = this.searchInfo.kssj.toString();
					let dayDate=kssj.substring(0,10);//日报
					if(this.searchInfo.bblx=='121' || this.searchInfo.bblx=='122' || this.searchInfo.bblx=='123' || this.searchInfo.bblx=='124'  
					|| this.searchInfo.bblx=='126' || this.searchInfo.bblx=='128' || this.searchInfo.bblx=='130' || this.searchInfo.bblx=='131' 
					|| this.searchInfo.bblx=='134' || this.searchInfo.bblx=='135' || this.searchInfo.bblx=='136' || this.searchInfo.bblx=='137' 
					|| this.searchInfo.bblx=='138' || this.searchInfo.bblx=='139' || this.searchInfo.bblx=='140' || this.searchInfo.bblx=='141' 
					|| this.searchInfo.bblx=='142' || this.searchInfo.bblx=='143' || this.searchInfo.bblx=='144' || this.searchInfo.bblx=='111'
					|| this.searchInfo.bblx=='146' || this.searchInfo.bblx=='147' || this.searchInfo.bblx=='73' || this.searchInfo.bblx=='112'
					|| this.searchInfo.bblx=='74' || this.searchInfo.bblx=='75' || this.searchInfo.bblx=='76' || this.searchInfo.bblx=='113' || this.searchInfo.bblx=='114'){//月报
						dayDate = kssj.substring(0,7);
					}else if(this.searchInfo.bblx=='132' || this.searchInfo.bblx=='133'){//年报
						dayDate = kssj.substring(0,4);
					}
					let jssj =this.searchInfo.jssj
					if(this.searchInfo.jssj){
						jssj =this.searchInfo.jssj.toString();
					}
					console.log('结束时间2',this.searchInfo.jssj)
					http_no_response.post(url,{ dayDate: dayDate,dayEndDate: jssj,tempid:this.searchInfo.bblx,qxmc:this.searchInfo.qxmc,jd:this.searchInfo.jd }).then(res=>{
						this.html = ''
						this.showhtml = true
						this.html = res.data.htmlStr
						this.fileInfo ={fileuuid:res.data.fileuuid} 
						this.$loading.hide();
						this.progressBarVisible = false;
					})
				}
            },
            
            exportfile(){
                if(this.fileInfo.fileuuid!=''&&this.fileInfo.fileuuid!=null&&this.fileInfo.fileuuid!=undefined){
					this.$loading.show();
                    this.progressBarVisible = true;
                    http_no_response.get(`/export/downloadExcelAfterQuery?fileuuid=${this.fileInfo.fileuuid}&filename=${this.fileInfo.fileuuid}&tempid=${this.searchInfo.bblx}`,{responseType: 'arraybuffer'}).then(res=>{
                        let blob =  new Blob([res.data],{ type: 'application/vnd.ms-excel;charset=utf-8;'})
                        let objectUrl = URL.createObjectURL(blob);
                        let aLink =  document.createElement('a');//新添加的  尝试
                        let evt = document.createEvent("HTMLEvents");
                        evt.initEvent("click",true,true);
                        aLink.download = this.fileInfo.fileuuid;//新添加的  尝试
                        aLink.href= objectUrl;
                        aLink.click() 
						this.$loading.hide();
                        this.progressBarVisible = false;
                    })
                }else{
                     this.$message.error('请先查询信息')
                }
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
