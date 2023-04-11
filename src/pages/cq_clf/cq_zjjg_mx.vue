<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef">
            <v-form ref="form_dtyq" lazy-validation >
                <v-row >
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date :rules="formRules.NOEmpty" label="开始时间" auto-grow v-model="searchInfo.kssj" :today="false"></bit-date>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date :rules="formRules.NOEmpty" label="结束时间" auto-grow v-model="searchInfo.jssj" :today="false"></bit-date>
                    </v-col>
                    <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select :rules="formRules.NOEmpty" label="明细类型" :noDefault='true'  v-model="searchInfo.lx" :items="mxlx" item-text="dickey" item-value="dicvalue"></bit-select>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select auto-grow label="监管类型" :noDefault='true' :items="jgyhData" itemText="dwqch" itemValue="dwqch" v-model="searchInfo.yhmc" ></bit-select>
                    </v-col>
                    <v-col class="pa-0 px-2 search-btn" cols="12" sm="12" md="6" lg="4">
                        <v-btn @click='searchFn'  color="primary">搜索</v-btn>
                        <v-btn  @click='searchFndata'  style="margin-left:5px"  color="primary">重置</v-btn>
                        <v-btn @click='exportfile' style="margin-left:5px"  color="primary">导出</v-btn>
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
        name:'list_spf_shqk',
		components: {
		},
		data(){
            return {
            formRules:formRules,
			versionType:window.baseConfig.versionType,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            resultRefH:0,
            searchInfo:{},
            html:'',
            showhtml:true,
            mxlx:[{dickey:'收款',dicvalue:'01'},
                  {dickey:'用款',dicvalue:'02'},
                  {dickey:'退款',dicvalue:'03'},
                  {dickey:'利息支出',dicvalue:'04'},
                  {dickey:'利息收入',dicvalue:'05'},
                  {dickey:'全部明细',dicvalue:'06'}],
            fileInfo:{},
            jgyhData:[],
            }
		},
		async created() {
            
		   this.searchFndata()
		},
        async mounted(){
            this.jgyhData = await this.$api.getDwListByDwlb({dwlb:'监管银行'})
            // this.searchFn()
        },
       
		
		methods: {
            searchFndata(){
                this.showhtml = false
                this.html = ''
                this.fileInfo = {}
                this.searchInfo = {}
            },
            searchFn(){
                if(!this.$refs.form_dtyq.validate()){
                    this.$message.error('请先选择查询信息')
                }else{
                    this.$loading.show()
                    let url = '/clfzjjg/getClfZjjgMxResult'
                    this.showhtml = false
                    http_no_response.post(url,{...this.searchInfo}).then(res=>{
                        this.html = ''
                        this.showhtml = true
                        this.html = res.data.htmlStr
                        this.fileInfo ={fileuuid:res.data.fileuuid} 
                        this.$loading.hide()
                    })
                }
                
            },
            
            exportfile(){
                if(this.fileInfo.fileuuid!=''&&this.fileInfo.fileuuid!=null&&this.fileInfo.fileuuid!=undefined){
                    this.$loading.show()
                    let filename = '资金明细导出'
                    let filetype = 'xlsx'
                    http_no_response.get(`/export/downloadExcelExportAfterPreview?fileuuid=${this.fileInfo.fileuuid}&filename=${this.fileInfo.fileuuid}`,{responseType: 'arraybuffer'}).then(res=>{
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
