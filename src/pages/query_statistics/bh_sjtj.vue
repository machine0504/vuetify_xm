<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef">
            <v-form ref="form_dtyq" lazy-validation >
				<div class="bit-title">
				  <bit-title title="数据统计报表"></bit-title>
				</div>
                <v-row >
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
					    <bit-select :rules="formRules.NOEmpty" label="报表类型" :noDefault='true'  v-model="searchInfo.bblx" :items="mxlx" item-text="dickey" 
						item-value="dicvalue" @change="bblxchange"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
					  <bit-date :rules="formRules.NOEmpty" label="开始时间" auto-grow v-model="searchInfo.kssj" :today="false"></bit-date>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
					  <bit-date :rules="formRules.NOEmpty" label="结束时间" auto-grow v-model="searchInfo.jssj" :today="false"></bit-date>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
					</v-col>
					
					<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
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
					            <v-text-field v-model="searchInfo.kssj" @click:append="menu2 = true" label="请选择日期" readonly v-bind="attrs" v-on="on"  ></v-text-field>
					        </template>
					        <v-date-picker @change="menu2 = false" v-model="searchInfo.kssj"  type="month" no-title scrollable locale="ch">
					       
					        </v-date-picker>
					    </v-menu>
					</v-col> -->
                    <v-col class="pa-0 px-2 search-btn" cols="12" sm="12" md="6" lg="4">
                        <v-btn @click='searchFn'  color="primary">查询</v-btn>
                        <v-btn @click='searchFndata'  style="margin-left:5px"  color="primary">重置</v-btn>
                        <v-btn @click='exportfile' style="margin-left:5px"  color="primary">导出报表</v-btn>
                    </v-col>
                </v-row>
            </v-form>
        </div>
        
        <div class='scroll' v-if='showhtml' v-html='html'></div>
	</div>
</template>

<script>
    import {http_no_response} from '@/common/http'
    import { formRules } from "@/common/validate-rules.js";
	
	export default {
        name:'bh_sjtj',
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
            showhtml:true,
            fileInfo:{},
			isShow:false,
			isShowJd:false,
			menu2:false
            }
		},
		async created() {
			if(this.versionType.indexOf('北海') != -1){
				this.xzqhdmArr = this.$bit.returnQXArrFn('450500');
				this.mxlx=[{dickey:'新增批准销售情况',dicvalue:'111'},
				      {dickey:'月末累计可售情况',dicvalue:'112'},
				      {dickey:'新建商品房交易情况（期房）',dicvalue:'105'},
					  {dickey:'新建商品房交易情况（现房）',dicvalue:'106'},
					  {dickey:'新建商品房交易情况（合计）',dicvalue:'107'},
				      {dickey:'二手房网签情况',dicvalue:'114'}]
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
				}
			},
            searchFn(){
				if(!this.$refs.form_dtyq.validate()){
					this.$message.error('请先选择查询信息')
				}else{
					this.$loading.show();
					let url = '/sjtj/previewExcel'
					this.showhtml = false
					let kssj = this.searchInfo.kssj.toString();
					let jssj = this.searchInfo.jssj.toString();
					console.log('结束时间2',this.searchInfo.jssj)
					http_no_response.post(url,{ kssj: kssj,jssj: jssj,tempid:this.searchInfo.bblx }).then(res=>{
						this.html = ''
						this.showhtml = true
						this.html = res.data.htmlStr
						this.fileInfo ={fileuuid:res.data.fileuuid} 
						this.$loading.hide();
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
