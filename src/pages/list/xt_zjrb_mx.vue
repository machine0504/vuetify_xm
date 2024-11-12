<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef">
            <v-form ref="form_dtyq" lazy-validation >
				<div class="bit-title">
				  <bit-title title="日|月报表"></bit-title>
				</div>
                <v-row >
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-date label="选择日期" auto-grow v-model="searchInfo.kssj" hint="月报表导出:可选择到某月的任意一天,系统自动按月筛选" :today="false"></bit-date>
					</v-col>
                    <v-col class="pa-0 px-2 search-btn" cols="12" sm="12" md="6" lg="4">
                        <v-btn @click='searchFn'  color="primary">查询</v-btn>
                        <v-btn @click='searchFndata'  style="margin-left:5px"  color="primary">重置</v-btn>
                        <v-btn @click='exportfile' style="margin-left:5px"  color="primary">导出住建部日报报表</v-btn>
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
        name:'xt_zjrb_mx',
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
            fileInfo:{},
            }
		},
		async created() {
            
		   this.searchFndata()
		},
        async mounted(){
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
                if(this.searchInfo.kssj!=''&&this.searchInfo.kssj!=null&&this.searchInfo.kssj!=undefined){
                    this.$loading.show()
                    let url = '/export/preExcel'
                    this.showhtml = false
					let kssj = this.searchInfo.kssj.toString();
					let dayDate=kssj.substring(0,10);
					let tempid='120';
                    http_no_response.post(url,{ dayDate: dayDate,tempid:tempid }).then(res=>{
                        this.html = ''
                        this.showhtml = true
                        this.html = res.data.htmlStr
                        this.fileInfo ={fileuuid:res.data.fileuuid} 
                        this.$loading.hide()
                    })
                }else{
					this.$message.error("请先选择日期!");
				}
            },
            
            exportfile(){
                if(this.fileInfo.fileuuid!=''&&this.fileInfo.fileuuid!=null&&this.fileInfo.fileuuid!=undefined){
                    this.$loading.show()
					let tempid='120';
                    http_no_response.get(`/export/downloadExcelAfterQuery?fileuuid=${this.fileInfo.fileuuid}&filename=${this.fileInfo.fileuuid}&tempid=${tempid}`,{responseType: 'arraybuffer'}).then(res=>{
                        let blob =  new Blob([res.data],{ type: 'application/vnd.ms-excel;charset=utf-8;'})
                        let objectUrl = URL.createObjectURL(blob);
                        let aLink =  document.createElement('a');//新添加的  尝试
                        let evt = document.createEvent("HTMLEvents");
                        evt.initEvent("click",true,true);
                        aLink.download = this.fileInfo.fileuuid;//新添加的  尝试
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
