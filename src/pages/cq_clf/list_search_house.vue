<template>
	<div class='yewu-box'>
        <div class="search-area" v-if='isPC' ref="searchRef">
            <v-row>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input v-model='query' placeholder="请输入业务编号/坐落/卖方姓名/买方姓名查询"    auto-grow  ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select noDefault  label="业务类型" :items="ywlx"  v-model="searchInfo.sjywmc" item-text="hdzsmc" item-value="sjywmc"></bit-select>
                </v-col>
                <v-col class="pa-0 px-2 search-btn" cols="12" sm="12" md="6" lg="4">
                   <!-- <v-btn color="primary" @click='exportExcel'>导出</v-btn> -->
                   <v-btn @click='searchFn' style="margin-left:5px"  color="primary">搜索</v-btn>
                   <v-btn @click='searchFndata' style="margin-left:5px"  color="primary">重置</v-btn>
                </v-col>
            </v-row>
        </div>
        <div class='table-div' v-if='isPC' ref='resultRef'>
            <v-data-table
            class="bit-table-2"
            :headers="headers"
            :items="listData"
            hide-default-footer
            fixed-header
            disable-pagination
            :height="resultRefH-1"
            disable-filtering
            disable-sort
            >
                <template v-slot:item.btns="{ item}">
                    <v-btn @click='goDetailFn(item)'   class="ml-1 l0"  color="primary" >
                        详情
                    </v-btn>
                </template>
                <!-- 未获取到或匹配到数据 -->
                <template v-slot:no-data>
                    <bit-empty tip=""></bit-empty>
                </template>
                <template v-slot:no-results>
                    <bit-empty tip=""></bit-empty>
                </template>
            </v-data-table>
        </div>
        <div class='table-div2' v-if='!isPC' ref='scrollbox'>
            <v-data-table
            class="bit-table-2"
            :headers="headers"
            :items="listData"
            hide-default-footer
            fixed-header
            disable-pagination
            :height="resultRefH-1"
            disable-filtering
            disable-sort
            v-tablePullLoading:[listLoad]="pullLoadingFn"
            >   
            <template v-slot:top>
                    <v-text-field
                    label="点击搜索"
                    class="mx-4"
                    readonly
                    @click='showdio=true'
                    ></v-text-field>
                </template>
               
                <template v-slot:item.btns="{ item}">
                    <v-btn @click='detail(item)'   class="ml-1 l0"  color="primary" >
                        详情
                    </v-btn>
                </template>
                
                <!-- 未获取到或匹配到数据 -->
                <template v-slot:no-data>
                    <bit-empty tip=""></bit-empty>
                </template>
                <template v-slot:no-results>
                    <bit-empty tip=""></bit-empty>
                </template>
            </v-data-table>
        </div>
        <div class="text-center pt-2"  v-if='isPC'>
            <v-pagination @input='searchFn'  :total-visible="7" v-model="pageInfo.currPageNo" :length="pageCount"></v-pagination>
            <div>总办件数:{{totle}}</div>
            
        </div>

        <v-dialog v-model="showdio" max-width="800px">
            <v-card>
            <div class="bit-title">
                <bit-title :title="'请填写搜索条件'"></bit-title>
            </div>
            <v-card-text class="pb-0">
                <v-row>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select no label="业务类型" :items="ywlx"  v-model="searchInfo.llywmc" item-text="hdzsmc" item-value="llywmc"></bit-select>
                </v-col>
              
                </v-row>
            </v-card-text>
            <v-card-actions>
                <v-col class="pt-0 d-flex justify-space-around" cols="12">
                    <v-btn x-large color="primary" @click='searchFndata'>重置</v-btn>
                    <v-btn x-large color="primary" @click="searchFn">确认</v-btn>
                </v-col>
            </v-card-actions>
            </v-card>
        </v-dialog>
	</div>
</template>

<script>
	export default {
        name:'list_search_house',
		components: {
		    
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			ywbh: "",
			zt: 0,
			listData: [],
			headers:[
                { text: '业务编号 ', align: 'center', value: 'ywbh' },
                { text: '业务名称 ', align: 'center', value: 'sjywmc' },
                { text: '成交金额', align: 'center', value: 'cjjg' },
                { text: '小区名称', align: 'center', value: 'xmmc' },
                { text: '业务进度', align: 'center', value: 'hdmc' },
                { text: '是否办结', align: 'center', value: 'zt' },
                { text: '经纪人名称', align: 'center', value: 'dlrgrqch' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
          
            isPC :this.$bit.deviceType=='PC',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            resultRefH:0,
            xzqharr:[],
            pageInfo:{
                currPageNo : 1,
				pageSize : 10,
            },
            searchInfo:{},
            listLoad:false,
            lsShow:false,
            showLIstMore:false,
            jgyhData:[],

            page: 1,
            pageCount: 0,
            showdio:false,
            query:'',
            ywlx:[{hdzsmc: "全款买房",
                   llywmc: "存量房转移：网签资管备案|收款|登记新建",
                   sjywmc: "存量房转移（买卖）"},
                   {hdzsmc: "房源委托",
                   llywmc: "房源委托",
                   sjywmc: "房源委托"},
                   {hdzsmc: "房源发布",
                   llywmc: "房源发布",
                   sjywmc: "房源发布"},
                   {hdzsmc: "贷款买房",
                   llywmc: "存量房转移：网签资管备案|收款|登记新建",
                   sjywmc: "存量房买卖抵(买卖)"},
                ],
            totle:0,
            }
		},
		async created() {
            // this.ywlx = await this.$http.post('/qx/getDwLlywmcMap',{dwxh:this.grInfo.dwinfo.dwxh})
            let xzqh = JSON.parse(localStorage.getItem('allXZQH'))
            xzqh.forEach(item=>{
                if(item.dickey=='重庆市'){
                    this.xzqharr = item.shiList[0].qxList
                }
            })
		    this.searchFndata()
		},
        mounted(){
            if(this.isPC){
                this.$refs.resultRef.style.height = `calc(100% - ${250}px)`
                this.resultRefH = this.$refs.resultRef.offsetHeight
            }else{
                this.resultRefH = this.$refs.scrollbox.offsetHeight - 100
            }
        },
       
		watch: {
			listData: function () {
			    this.listData.forEach(item=>{
                    let sj  = this.$bit.bitDateFormat(item.cjsj)
                    item.cjsj2 = (sj+'').substring(0,10)
                    if(item.zt==1){
                        item.zt= '是'
                    }else{
                        item.zt= '否'
                    }
                   
                })
			}
		},
		methods: {
            //初始化
            searchFndata(){
                this.listData = []
                this.pageInfo = {
                    currPageNo : 1,
				   pageSize : 10,
                }
                this.query = ''
                this.searchInfo = {
                  
                }
                this.searchFn()
            },
            
            //滚动时列表查询
            pullLoadingFn(){
				if(this.showLIstMore){
                    this.$message.error('已无更多数据')
					return false
				}
                this.ywlx.forEach(item=>{
                    if(item.sjywmc==this.searchInfo.sjywmc){
                        this.searchInfo.llywmc = item.llywmc
                    }
                })
                this.$loading.show()
                if(!this.listLoad){
                    this.listLoad= true
                    this.pageInfo.currPageNo =  this.pageInfo.currPageNo + 1
					this.$http.post('/bms/search/pageSearchNew',{cxqxlb:'dw',...this.pageInfo,...this.searchInfo}).then(res=>{
						this.$loading.hide()
						this.listLoad= false
						if(res.rows.length<20){
							this.$message.error('已无更多数据')
							this.listData = [...this.listData,...res.rows]
							this.showLIstMore = true
						}
						if(this.pageInfo.currPageNo==1){
							this.listData = res.rows
						}else{
							this.listData = [...this.listData,...res.rows]
						}
					})
                }
            },
            //搜索
			async searchFn(){
                this.ywlx.forEach(item=>{
                    if(item.sjywmc==this.searchInfo.sjywmc){
                        this.searchInfo.llywmc = item.llywmc
                    }
                })
                console.log(this.pageInfo)
                this.showdio=false
                this.listData = []
                this.$http.post('/bms/search/pageSearchNew',{cxqxlb:'dw',query:this.query,...this.pageInfo,...this.searchInfo}).then(res=>{
                    this.listData = res.rows
                    this.pageCount = Math.ceil(res.total/10)
                    this.totle = res.total
                })
			},
        
		 async goDetailFn(item) {
            if (item.llywmc.indexOf('存量房资金监管') != -1) {
            this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else if (item.llywmc.indexOf('存量房资金监管退款') != -1) {
            this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else if (item.llywmc.indexOf('存量房买卖更内容') != -1) {
            this.$bit.router.push('/fwmm_clf_bg', { ywbh: item.ywbh, ywxh: item.hddyxh });
            }  else if (item.llywmc.indexOf('房源委托注销') != -1) {
            this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else if (item.llywmc.indexOf('房源发布注销') != -1) {
            this.$bit.router.push('/fwfb_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else if (item.llywmc.indexOf("房源委托") != -1) {
            this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else if (item.llywmc.indexOf('房源发布') != -1) {
            this.$bit.router.push('/fwfb_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else if (item.sjywmc.indexOf('存量房买卖合同注销') >= 0 ||item.sjywmc.indexOf('存量房买卖注销') >= 0|| item.sjywmc.indexOf('存量房买卖抵(买卖)') >= 0 || item.sjywmc.indexOf('存量房转移（买卖）') >= 0) {
                this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } 
        }
   
            // exportExcel(){
            //     this.$http.post('/bms/search/exportCQzjjgList',{query:this.query,...this.searchInfo}).then(res=>{
            //         let byteString = atob(res.file); //base64 解码
            //         let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
            //         let intArray = new Uint8Array(arrayBuffer); //创建视图
            //             for (let i = 0; i < byteString.length; i++) {
            //                 intArray[i] = byteString.charCodeAt(i);
            //             }
            //         let blob =  new Blob([intArray],{type: "application/vnd.ms-excel;charset=utf-8;"})
            //         let objectUrl = URL.createObjectURL(blob);
            //         let aLink =  document.createElement('a');//新添加的  尝试
            //         let evt = document.createEvent("HTMLEvents");
            //         evt.initEvent("click",true,true);
            //         aLink.download ='监管数据导出'+'.'+'xlsx';//新添加的  尝试
            //         aLink.href= objectUrl;
            //         aLink.click() 
            //     })
            // },
		  
		
      
		

   
      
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
.text-center{
   
}
</style>
