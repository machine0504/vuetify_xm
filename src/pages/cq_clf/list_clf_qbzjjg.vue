<template>
	<div class='yewu-box'>
        <div class="search-area" v-if='isPC' ref="searchRef">
            <v-row>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input auto-grow label="监管协议号" v-model="query" ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select auto-grow label="监管银行" :noDefault='true' :items="jgyhData" itemText="dwqch" itemValue="dwxh" v-model="searchInfo.jgyh" ></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select auto-grow label="区域" :noDefault='true' :items="xzqharr" itemText="dickey" itemValue="dicvalue" v-model="searchInfo.ssqx" ></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input auto-grow label="买方信息" v-model="searchInfo.buyGrInfo" ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input auto-grow label="卖方信息" v-model="searchInfo.cellGrInfo" ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input auto-grow label="中介机构名称" v-model="searchInfo.zjjg" ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date auto-grow label="签订日期" v-model="searchInfo.qdrq" date  :today="false"></bit-date>
                </v-col>
                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input auto-grow label="小区" v-model="searchInfo.zxqyh" ></bit-input>
                </v-col> -->
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input auto-grow label="监管金额" v-model="searchInfo.jgzjzje" ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select  label="监管类型" :items="jglxarr"  v-model="searchInfo.jglx" item-text="text" item-value="value"></bit-select>
                </v-col>
                <v-col class="pa-0 px-2 search-btn" cols="12" sm="12" md="6" lg="4">
                   <v-btn color="primary" @click='exportExcel'>导出</v-btn>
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
            <v-pagination @input='searchFn' v-model="pageInfo.currPageNo" :length="pageCount"></v-pagination>
        </div>

        <v-dialog v-model="showdio" max-width="800px">
            <v-card>
            <div class="bit-title">
                <bit-title :title="'请填写搜索条件'"></bit-title>
            </div>
            <v-card-text class="pb-0">
                <v-row>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select auto-grow label="监管银行" :noDefault='true' :items="jgyhData" itemText="dwqch" itemValue="dwxh" v-model="searchInfo.sjywmc" ></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select auto-grow label="区域" :noDefault='true' :items="xzqharr" itemText="dickey" itemValue="dicvalue" v-model="searchInfo.ssqx" ></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input auto-grow label="买方信息" v-model="searchInfo.buyGrInfo  " ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input auto-grow label="卖方信息" v-model="searchInfo.cellGrInfo" ></bit-input>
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
        name:'list_clf_zjwt',
		components: {
		    
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			ywbh: "",
			zt: 0,
			listData: [],
			headers:[
                { text: '协议编号 ', align: 'center', value: 'ywbh' },
                { text: '买方', align: 'center', value: '将登' },
                { text: '卖方', align: 'center', value: '已登' },
                { text: '监管银行', align: 'center', value: 'jgyhqc' },
                { text: '监管金额', align: 'center', value: 'jgzjzje' },
                { text: '账号余额', align: 'center', value: 'zzhye' },
                { text: '监管区域', align: 'center', value: 'ssxzqhmc' },
                { text: '小区名称', align: 'center', value: 'xmmc' },
                { text: '中介机构', align: 'center', value: 'cjrdwmc' },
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
            jglxarr:[{text:'一次性付款',value:'全款'},{text:"贷款付款",value:'贷款'}]
          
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
                this.searchInfo = {}
                this.searchFn()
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
					this.$http.post('/bms/search/pageQueryCQzjjgListAll',{...this.pageInfo}).then(res=>{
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
                this.showdio=false
                this.listData = []
                this.$http.post('/bms/search/pageQueryCQzjjgListAll',{query:this.query,... this.pageInfo,...this.searchInfo}).then(res=>{
                    this.listData = res.rows
                    this.pageCount = Math.ceil(res.total/10)
                })
			},
        
		    detail(item){
                this.$router.push({path:'detail_clf_zijin',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
            },
            exportExcel(){
                this.$http.post('/bms/search/exportCQzjjgList',{query:this.query,... this.pageInfo,...this.searchInfo}).then(res=>{
                    let byteString = atob(res.file); //base64 解码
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
                    aLink.download ='监管数据导出'+'.'+'xlsx';//新添加的  尝试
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
</style>
