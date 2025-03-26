<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef">
            <v-form ref="form_dtyq" lazy-validation >
				<div class="bit-title">
				  <bit-title title="项目查询统计"></bit-title>
				</div>
                <v-row >
					<v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="3">
					    <bit-input label="开发企业" auto-grow v-model="searchInfo.kfqy"></bit-input>
					</v-col>
					<v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="3">
					    <bit-input label="项目名称" auto-grow v-model="searchInfo.xmmc"></bit-input>
					</v-col>
					<v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="3">
					    <bit-input label="楼幢号" auto-grow v-model="searchInfo.lzh"></bit-input>
					</v-col>
                    <v-col class="pa-0 px-2 search-btn" cols="12" sm="12" md="6" lg="3">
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
        name:'bh_xm_query_statistics',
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
            showhtml:true,
            fileInfo:{},
			isShow:false,
			isShowJd:false
            }
		},
		async created() {
		   this.searchFndata()
		},
		methods: {
            searchFndata(){
                this.showhtml = false
                this.html = ''
                this.fileInfo = {}
                this.searchInfo = {}
            },
            searchFn(){
				// 判断 searchInfo 中是否至少有一个字段有值
				const hasValue = Object.values(this.searchInfo).some(value => {
					return value && value.toString().trim()!== '';
				});
				
				if(hasValue){
					this.$loading.show();
					this.progressBarVisible = true;
					let url = '/export/preExcel'
					this.showhtml = false
					http_no_response.post(url,{ tempid:'118',kfqy: this.searchInfo.kfqy,xmmc:this.searchInfo.xmmc,lzh:this.searchInfo.lzh }).then(res=>{
						this.html = ''
						this.showhtml = true
						this.html = res.data.htmlStr
						this.fileInfo ={fileuuid:res.data.fileuuid} 
						this.$loading.hide();
						this.progressBarVisible = false;
					})
				}else{
					this.$message.error('请至少输入一个查询条件！')
				}
            },
            
            exportfile(){
                if(this.fileInfo.fileuuid!=''&&this.fileInfo.fileuuid!=null&&this.fileInfo.fileuuid!=undefined){
					this.$loading.show();
                    this.progressBarVisible = true;
					this.searchInfo.bblx='118';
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
