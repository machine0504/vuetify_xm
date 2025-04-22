<template>
	<div class='yewu-box'>
	
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
					          <bit-input v-model="pageInfo.wjmc"   class="search-input"  label="关键字"  auto-grow  ></bit-input>
                               <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
                                <v-icon  size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                                搜索
                            </v-btn>
					</div>
					
				</div>
			</div>
			
		    <div class="result-area" ref="resultRef">
			<v-data-table
				class="bit-table-2"
				ref="bitTable2Ref"
				:headers="headers"
				:items="listData"
                :mobile-breakpoint="959"
                :server-items-length="total"
				hide-default-footer
				fixed-header
				disable-pagination
                :height="resultRefH-1"
                v-tablePullLoading:[listLoad]="pullLoadingFn"
				disable-filtering
				disable-sort
                no-data-text="未查询到任何数据"
                :footer-props="{
                    itemsPerPageText:'每页数量',
                    itemsPerPageOptions:[10,15,20,30]
                }"
                @update:items-per-page="changeItemPerPage"
                @update:page="changePageNum"
                :page.sync="pageInfo.currPageNo"
                :items-per-page.sync="pageInfo.pageSize"
				>
                <template v-slot:item.btns="{  item}">
					<span style="width: 0 !important;"></span>
                    <v-btn @click="deletefile(item)" v-if="grInfo.dwinfo.dwlb.indexOf( '法院' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '住建' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '资规' ) != -1"    class="ml-1 l0" color="error" >
					    删除
					</v-btn>
					<v-btn @click="fileExport(item)"    class="ml-1 l0" color="primary" >
					    下载
					<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
				</template>

				<!-- 未获取到或匹配到数据 -->
				<template v-slot:no-data>
					<bit-empty tip=""></bit-empty>
				</template>
				<template v-slot:no-results>
					<bit-empty tip=""></bit-empty>
				</template>
                <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
                    {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
                </template>
            </v-data-table>
		    </div>
        <div class='up-button-box'  v-if="grInfo.dwinfo.dwlb.indexOf( '法院' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '住建' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '资规' ) != -1">
            <v-btn class="mb-1 ml-2 mt-1" @click='showdio=true' color="primary">
                文件上传
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" v-if="versionType.indexOf('重庆')>=0" @click='excelExport=true' color="primary">
                数据导出
            </v-btn>
        </div>
	     <v-dialog v-model="showdio" max-width="500">
            <v-card>
            <v-card-text style='padding-top:20px'>
                <v-form ref="submit_form" >
                    <bit-input
                            auto-grow
                            label="请输入文件标题"
                            v-model="filename"
                        ></bit-input>
                        <div class='info-file' >
                            <div class='img-show' v-if="suffix!=''">
                                <img class='delete-img' src='../../assets/delete.png' @click='deletedata' />
                                <img v-if="suffix=='xls'||suffix=='xlsx'" class='show-img-item' src='../../assets/excel.jpg' />
                                <img v-if="suffix=='pdf'" class='show-img-item' src='../../assets/Pdf.png' />
                                <img v-if="suffix=='doc'||suffix=='docx'" class='show-img-item' src='../../assets/word.jpg' />
                                <img v-if="suffix=='ppt'||suffix=='pptx'" class='show-img-item' src='../../assets/ppt.png' />
                            </div>
                            <div class='input' v-else>
                                <label for='shuju'></label>
                                <input  @change="uploadFile($event)" type="file" id="shuju"/>
                            </div>
                           
                        </div>
                         <div  class='loudong-title'>{{showfilename}}</div>
                </v-form>
            </v-card-text>
            <v-card-actions>
					<v-spacer></v-spacer>
					<v-btn   class='huituianniu' rounded
					 @click='showdio=false'>
						取消
					</v-btn>
					<v-btn style='margin-left:30px' @click ='clickup'     class='tijiaoanniu' rounded >
						上传
					</v-btn>
			</v-card-actions>
            </v-card>
        </v-dialog>
        
        <v-dialog v-model="excelExport" max-width="500">
            <v-card>
            <v-card-text style='padding-top:20px'>
                <v-form ref="submit_form" >
                    <bit-date  :noDefault='true'  date :today="false" label="起始时间"  v-model="start"  clearable ></bit-date>
                    <bit-date  :noDefault='true'  date :today="false" label="终止时间"  v-model="end"  clearable ></bit-date>
                </v-form>
            </v-card-text>
            <v-card-actions>
					<v-spacer></v-spacer>
					<v-btn   class='huituianniu' rounded
					 @click='excelExport=false'>
						取消
					</v-btn>
					<v-btn style='margin-left:30px' @click ='exportExcleClick' class='tijiaoanniu' rounded >
						确定
					</v-btn>
			</v-card-actions>
            </v-card>
        </v-dialog>
        
	
		
	</div>
</template>

<script>
import axios from 'axios';
	export default {
        name:'list_fileup',
		components: {
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
		
			ywbh: "",
			zt: 0,
            grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),

			filename:'',
            suffix:'',

			listData: [],
			searchData:"",
	        resultRefH:0,
			headers:[
                { text: '文件名称 ', align: 'center', value: 'wjmc' },
                { text: '上传时间', align: 'center', value: 'sxrq' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
                wjmc:''
            },
            hdmc:'',
            ywxh:'',
            total: 0,
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            showdio:false,

            data:null,

            showfilename:"",
            excelExport:false,
            start:'',
            end:''
            }
		},
		
        watch:{
            showdio:function(){
                this.data = null
                this.filename = ''
                this.showfilename = ''
                this.suffix = ''
            }
        },
        created(){
            this.ywxh=this.$route.query.ywxh
        },
        mounted(){
            this.grInfo=JSON.parse(this.$bit.storage.getItem("_userinfo"))
            this.$refs.resultRef.style.height = `calc(100% - ${110}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
            this.$http.get(`/ywdy/getYwdy?ywmcxh=${this.ywxh}`).then(async res=>{
                this.hdmc=res.hddy.hdmc
                this.getfilelist()
            })
        },
		computed: {

		},
		methods: {
            changeItemPerPage(val){
                this.pageInfo.pageSize = val === -1 ? this.itemsTotal : val
                this.pageInfo.currPageNo = 1
                this.getList()
            },
                //跳转到页数
            changePageNum(val) {
                this.pageInfo.currPageNo = val
                this.getList()
            },
            exportExcleClick(){
                if(this.end<this.start){
                    this.$message.error('起始时间不能小于终止时间')
                    return false
                }
                let no_response_instance = axios.create();
                no_response_instance.interceptors.request.use(config => {
                    config = Object.assign({
                        baseURL: window.baseConfig.baseUrl,
                        timeout: 1800000
                    }, config);
                    config.headers = {
                        ...config.headers,
                        ...{'AITTUSERTOKEN': window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : ''}
                    }
                    return config;
                }, error => Promise.reject(error));
                no_response_instance.get(`/v2/business/down/load?start=${this.start}  00:00:00&end=${this.end} 23:59:59`).then(res=>{
                    const data = res.data;
                    const blob = new Blob([data],{type: "application/vnd.ms-excel;charset=utf-8;"});
                    const blobUrl = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.download = '重庆市存量房网签数量统计';
                    a.href = blobUrl;
                    a.click();
                    document.body.removeChild(a)
                })
            },
            deletedata(){
                this.data = null
                this.suffix = ''
                this.showfilename = ''
            },
            timeCheck(time) {
                var date = new Date(time).toJSON();
                var newDate = new Date(+new Date(date) + 8 * 3600 * 1000).toISOString().replace(/T/g, ' ').replace(/\.[\d]{3}Z/, '');
                return newDate
            },
            async getfilelist(){
                this.$http.post('/file/file/file/list',{
                    llywmc:'资料下载',
                    currpageno:this.pageInfo.currPageNo,
                    pagesize:this.pageInfo.pageSize,
                    hdmc:this.hdmc,
                    wjmc:this.pageInfo.wjmc
                }).then(res=>{
                    if(res.rows.length>0){
                        this.listData = res.rows.map(item => {
                            item.sxrq = this.timeCheck(item.sxrq)
                            return item
                        })
                    }
                    this.total = res.total
                    this.showdio = false
                    this.$loading.hide()
                })
            },
            deletefile(item){
                this.$loading.show()
                this.$http.post('/file/file/file/delete',[{id:item.wjxh,path:item.zjlj}]).then(res=>{
                    this.getfilelist()
                })
            },
            async fileExport(item){
                let filetype = item.wjbm
                let filename = item.wjmc
                let data = await this.$http.get('/file/file/file/download/path?path='+item.zjlj)
                if(filetype=='xls'||filetype=='xlsx'){
                    let byteString = atob(data.data); //base64 解码
                    let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
                    let intArray = new Uint8Array(arrayBuffer); //创建视图
                        for (let i = 0; i < byteString.length; i++) {
                            intArray[i] = byteString.charCodeAt(i);
                        }
                      
                    let blob =  new Blob([intArray],{type: "application/vnd.ms-excel;charset=utf-8;"})
                    let objectUrl = URL.createObjectURL(blob);
                    let aLink =  document.createElement('a');//新添加的  尝试
                    let evt = document.createEvent("HTMLEvents");
                    evt.initEvent("click",true,true);
                    aLink.download = filename+'.'+filetype;//新添加的  尝试
                    aLink.href= objectUrl;
                    aLink.click() 
                   // document.body.removeChild(aLink)
                }else if(filetype=='pdf'){
                    let byteString = atob(data.data);
                    let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
                    let intArray = new Uint8Array(arrayBuffer); //创建视图
                        for (let i = 0; i < byteString.length; i++) {
                            intArray[i] = byteString.charCodeAt(i);
                        }
                    let blob = new Blob([intArray],{type: 'application/pdf;charset=UTF-8'})
                    let objectUrl = URL.createObjectURL(blob);
                    let aLink =  document.createElement('a');//新添加的  尝试
                    let evt = document.createEvent("HTMLEvents");
                    evt.initEvent("click",true,true);
                    aLink.download = filename;//新添加的  尝试
                    aLink.href=objectUrl;
                    aLink.click() 
                   
                }else if(filetype=='ppt'||filetype=='pptx'){
                    let byteString = atob(data.data);
                    let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
                    let intArray = new Uint8Array(arrayBuffer); //创建视图
                        for (let i = 0; i < byteString.length; i++) {
                            intArray[i] = byteString.charCodeAt(i);
                        }
                    let blob = new Blob([intArray],{type: 'application/vnd.sealed.ppt;charset=utf-8'})
                    let objectUrl = URL.createObjectURL(blob);
                    let aLink =  document.createElement('a');//新添加的  尝试
                    let evt = document.createEvent("HTMLEvents");
                    evt.initEvent("click",true,true);
                    aLink.download = filename+'.'+filetype;//新添加的  尝试
                    aLink.href=objectUrl;
                    aLink.click() 
                   
                }else if(filetype=='doc'||filetype=='docx'){
                    let byteString = atob(data.data);
                    let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
                    let intArray = new Uint8Array(arrayBuffer); //创建视图
                        for (let i = 0; i < byteString.length; i++) {
                            intArray[i] = byteString.charCodeAt(i);
                        }
                    let blob = new Blob([intArray],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
                    let objectUrl = URL.createObjectURL(blob);
                    let aLink =  document.createElement('a');//新添加的  尝试
                    let evt = document.createEvent("HTMLEvents");
                    evt.initEvent("click",true,true);
                    aLink.download = filename;//新添加的  尝试
                    aLink.href=objectUrl;
                    aLink.click() 
                  
                }
            },
            clickup(){
                if(this.data==null){
                    this.$message.error('请先选择文件')
                    return false
                }
                if(this.filename==''){
                      this.$message.error('请先输入文件名称')
                    return false
                }
                this.$loading.show()
                
                this.$http.post('/file/file/file/save',
                    {sm:'资料下载',data:this.data,suffix:this.suffix,fileName:this.filename,name:this.grInfo.grqch,llywmc:'资料下载'})
                    .then(res=>{
                        this.$loading.show()
                        this.getfilelist()
                    })
            },
            uploadFile(e){
                let v = Array.from(e.target.files)[0];
                let type = v.type
                this.showfilename = v.name
                
                type = type + ''
                this.suffix = ''
                this.data = null
                console.log(type)
                if(type.split("/")[1]=='pdf'){
                    this.suffix = 'pdf'
                }
                if(type.indexOf('application/msword')>=0){
                    this.suffix = 'doc'
                }
                if(type.indexOf('application/vnd.openxmlformats')>=0){
                    this.suffix = 'docx'
                }

                if(type.split("/")[1].indexOf('sheet')!=-1||type.split("/")[1].indexOf('excel')!=-1){
                    if(type=='application/vnd.ms-excel'){
                        this.suffix='xls'
                    }else{
                        this.suffix='xlsx'
                    }
                }
                if(type == 'application/vnd.openxmlformats-officedocument.presentationml.presentation'){
                    this.suffix='pptx'
                }
                if(type == 'application/vnd.ms-powerpoint'){
                    this.suffix='ppt'
                }
                if( this.suffix ==''){
                    this.$message.error('上传文件格式仅支持pdf,docx,doc,xlsx,xls')
                }

                let that = this
                this.$loading.show()
                let reader = new FileReader();
                reader.readAsDataURL(v);    // 解析成base64格式
                reader.onload = function () { 
                    that.data =  this.result.split('base64,')[1]
                    that.$loading.hide()
                }
            },
            //搜索时点击的方法
            searchDataFn(){
                this.getfilelist()
            },
            //滚动时列表查询
            pullLoadingFn(){
				if(this.showLIstMore){
                    this.$message.error('已无更多数据')
					return false
				}
                this.$loading.show()
                if(!this.listLoad){
                    this.listLoad= true
                    this.pageInfo.currPageNo =  this.pageInfo.currPageNo + 1
                    
                    this.$http.get(`/query/house/price/negotiation?name=${this.grInfo.grqch}&unitName=${this.grInfo.dwinfo.dwqch}`).then(res=>{
                        this.$loading.hide()
                        this.listLoad= false
                        if(res.length<20){
                            this.$message.error('已无更多数据')
							this.listData = [...this.listData,...res]
							this.showLIstMore = true
                        }
                        if(this.pageInfo.currPageNo==1){
                            this.listData = res
                        }else{
                            this.listData = [...this.listData,...res]
                        }
                    })
                }
            },
			
            

            async shenqing(item){
                
            },
    }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    display: flex;
    padding: 10px 10px;
    flex-direction:column;
    height: 100%;
    box-sizing: border-box;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:40px ;
}
.table-div::-webkit-scrollbar {
  display: none;
}
@media screen and (min-width: 960px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
		margin-top: 6px;
		.r {
			width: 80%;
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: nowrap;
			padding: 0 8px;
			margin-bottom: 10px;
			.search-input {
				flex: 2;
				margin-right: 20px;
			}
		}
	}
}
@media screen and (max-width: 959px) {
	.search-div {
		margin-top: 6px;
		.r {
			text-align: right;
		}
	}
}
.up-button-box{
    width: 100%;
    height: 60px;
    display: flex;
    justify-content: center;
    align-items: center;
}


 .info-file{
                padding: 12px;
                min-height: 126px;
                box-sizing: border-box;
                position: relative;
                display: flex;
                flex-wrap: wrap;
                .img-show{
                    width: 102px;
                    height: 102px;
                    margin-right: 10px;
                    margin-top: 10px;
                    position: relative;
                    .show-img-item{
                        width: 100%;
                        height: 100%;
                    }
                  
                }
                .input{
            
                    width: 102px;
                    height: 102px;
                    background: none;
                    cursor: pointer;
                    background: url('../../assets/add.png');
                    background-size:100% 100% ;
                    border: 1px dashed #8a8a8a;
                    box-sizing: border-box;
                    border-radius: 10px;
                     margin-top: 10px;
                    input{
                        display: none;
                    }
                    label{
                        display: inline-block;
                        width: 100%;
                        height: 100%;
                        cursor: pointer;
                    }
                }
              
            }
.delete-img{
    position: absolute;
    top:0px;
    right: 0px;
    width: 30px;
    height: 30px;
    cursor: pointer;
}
.loudong-title{
    margin-left: 20px;
    font-size: 14px;
}

.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
</style>
