<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input v-if="zt==0" v-model='query' placeholder="请输入业务编号/坐落/卖方姓名/买方姓名查询"  class="search-input"  auto-grow  ></bit-input>
                    <bit-input v-else class="search-input" v-model="keyword" required auto-grow label="关键词" placeholder="请输入全称、证件号码、项目名称"></bit-input>
                    <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                </div>    
            </div>
        </div>
        <div class="result-area" ref="resultRef">
        <v-data-table
            class="bit-table-2"
            :headers="headers"
            :items="listData"
            hide-default-footer
            fixed-header
            disable-pagination
            :height="resultRefH-1"
            v-tablePullLoading:[listLoad]="pullLoadingFn"
            disable-filtering
            disable-sort
            item-key="uuid"
            :expanded.sync="expanded"
            >
            <template v-slot:item.cjsj="{ item }">
                <span>{{$bit.bitDateFormat(item.cjsj)}}</span>
            </template>
             <template v-slot:item.tuikuan="{ item }">
                <span>{{item.zzhye-item.jgzjzje}}</span>
            </template>
            <template v-slot:item.btns="{ item}">
                <div style="text-align:right">
                    <div  v-if='zt==0'>
                        <v-btn v-if="item.htscZt&&item.htscZt==1" @click="deletePersonCollectFn(item)" class="ml-1 l0" color="warning">取消收藏</v-btn>
                        <v-btn v-else @click="savePersonCollectFn(item)" class="ml-1 l0" color="primary">收藏</v-btn>
                        
                        <v-btn @click="goDetail(item)" class="ml-1 l0" color="primary">详情</v-btn>
                    </div>
                    <div  v-if='zt==1'>
                        <v-btn  class="ml-1 l0" color="warning" @click="switchExpandFn(item)">楼盘表</v-btn>
                       
                    </div>
                    <div  v-if='zt==2'>
                        <v-btn  class="ml-1 l0" color="warning" @click="switchExpandFn(item)">楼盘表</v-btn>
                    </div>
                </div>
               
            </template>
            <template v-slot:expanded-item="{ headers, item }">
            <td :colspan="headers.length" class="py-3 px-3 pt-2">
              <lpb  :zl="item.zl" :showinfo="false" :data="item.lpb" :height="+resultRefH - 150" ref="lpb"></lpb>
            </td>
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
	    <v-bottom-navigation  v-model="zt" @change="initData()" fixed color="blue lighten-1">
				<v-btn>
					<span>存量房</span>
					<v-icon>mdi-home-lock</v-icon>
				</v-btn>
				<v-btn>
					<span>期房与现房</span>
					<v-icon>mdi-home-lock-open</v-icon>
				</v-btn>
                <!-- <v-btn v-if="grInfo.dwinfo.dwlb!='经纪企业'">
					<span>现房</span>
					<v-icon>mdi-cash-multiple</v-icon>
				</v-btn> -->
		</v-bottom-navigation>



	</div>
</template>

<script>
	
	import lpb from "@/components/modules/lpb.vue";
	export default {
        name:'list_clf_zjjg',
		components: {
            lpb
        },
		data(){
            return {
			versionType:window.baseConfig.versionType,
		
			ywbh: "",
			zt: 0,
			
			listData: [],
           
			searchData:"",
	        resultRefH:0,
            isPC :this.$bit.deviceType=='PC',
			headers:[
                { text: '业务编号 ', align: 'center', value: 'ywbh' },
                { text: '业务创建时间', align: 'center', value: 'cjsj' },
                { text: '监管银行', align: 'center', value: 'jgyhqc' },
                { text: '监管金额', align: 'center', value: 'jgzjzje' },
                { text: '入金金额', align: 'center', value: 'zzhye' },
                { text: '当前步骤', align: 'center', value: 'hdmc' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
            headerszjjg:[
                { text: '业务编号', align: 'center', value: 'ywbh' },
                { text: '项目名称', align: 'center', value: 'cjjg' },
                { text: '幢坐落', align: 'center', value: 'cjjg' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
            headerstk:[
                { text: '业务编号', align: 'center', value: 'ywbh' },
                { text: '项目名称', align: 'center', value: 'cjjg' },
                { text: '幢坐落', align: 'center', value: 'cjjg' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 30,
            },

           
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
			

			showbtn:false,
            lsShow:false,
            jyzjls:[],
            jiesuan:false,
            jiaoyaoywbh:'',
            showLIstMore:false,
            jianguan:false,
            datainfo:null,
            zjjgywbh:'',
            query:'',
            keyword:'',
            grqch:'',
            xmmc:'',
            expanded: [],
            }
		},
        watch: {
			
		},
		async created() {
		    this.initData()
          
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${120}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
            //初始化
            initData(){
                this.query = ''
                if(this.zt==0){
                    this.headers=[
                    { text: '座落 ', align: 'center', value: 'zl' },
                    { text: '户型', align: 'center', value: 'hx' },
                    { text: '建筑面积', align: 'center', value: 'jzmj' },
                    { text: '楼层', align: 'center', value: 'lc' },
                    { text: '朝向', align: 'center', value: 'cx' },
                    { text: '装修', align: 'center', value: 'zx' },
                    { text: '售价', align: 'center', value: 'cjjg' },
                    { text: '联系人电话', align: 'center', value: 'yddhhm' },
                    { text: '经纪企业名称', align: 'center', value: 'xgrdwqc' },
                    { text: '操作', align: 'center nowrap', value: 'btns', width: '255px' }
                    ]
                }else if(this.zt==1||this.zt==2){
                    this.headers=[
                   
                    { text: '项目名称', align: 'center', value: 'JYZQC' },
                    { text: '房屋状态', align: 'center', value: 'FWZT' },
                    { text: '幢号', align: 'center', value: 'LH' },
                    { text: '开发企业名称', align: 'center', value: 'JYZQC' },
                    { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }
                this.showLIstMore = false
                this.listData = []
                this.pageInfo = {
                    currPageNo : 1,
                    pageSize : 30,
                }
                if(this.zt==0){
                    this.$http.post('/bms/search/pageQueryCQFyfbAllList',{... this.pageInfo}).then(res=>{
                        this.listData = res.rows
                    })
                }else {
                    this.getDwListByESFn(()=>{
                        this.$http.post('/adiAllPost/fyxxfb-get',{ ...this.pageInfo,grqch:this.grqch,xmmc:this.xmmc,cxsj:'zh'}).then(res=>{
                            this.listData = [...this.listData,... res.LPBJCSJ.filter((val) => {val.uuid = this.$bit.uuid();return val;}),];
                        })
                    })
                }
            },
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
			    this.pageInfo={
                    currPageNo : 1,
				    pageSize : 30,
                }
                this.listData = []
                if(this.zt==0){
                    this.$http.post('/bms/search/pageQueryCQFyfbAllList', { ...this.pageInfo }).then(res => {
                        this.listData = res.rows;
                    });
                }
                if(this.zt==1||this.zt==2){
                    this.getDwListByESFn(()=>{
                        this.$http.post('/adiAllPost/fyxxfb-get',{ ...this.pageInfo,grqch:this.grqch,xmmc:this.xmmc,cxsj:'zh'}).then(res=>{
                            this.listData = [...this.listData,... res.LPBJCSJ.filter((val) => {val.uuid = this.$bit.uuid();return val;}),];
                        })
                    })
                }
                
            },
            pullLoadingFn() {
                if (this.showLIstMore) {
                    this.$message.error('已无更多数据');
                    return false;
                }
                if(this.zt == 0){
                    if (!this.listLoad) {
                        this.listLoad = true;
                        this.pageInfo.currPageNo = this.pageInfo.currPageNo + 1;
                        this.$http.post('/bms/search/pageQueryCQFyfbAllList', { ...this.pageInfo }).then(res => {
                            this.$loading.hide();
                            this.listLoad = false;

                            if (res.rows.length < 20) {
                                this.showLIstMore = true;
                            }
                            if (this.pageInfo.currPageNo == 1) {
                                this.yewuItems = res.rows;
                            } else {
                                this.yewuItems = [...this.yewuItems, ...res];
                            }
                        });
                    }
                }else{
                    if (!this.listLoad){
                        this.listLoad = true;
                        this.pageInfo.currPageNo = this.pageInfo.currPageNo + 1;
                        this.$http.post('/adiAllPost/fyxxfb-get',{ ...this.pageInfo,grqch:this.grqch,xmmc:this.xmmc,cxsj:'zh'}).then(res=>{
                            this.listLoad = false;
                            this.listData = [...this.listData,... res.LPBJCSJ.filter((val) => {val.uuid = this.$bit.uuid();return val;}),];
                        })
                    }
                }
		    },
		
            async goProcessFn(item) {
			    this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
		    },
            async savePersonCollectFn(item){
                await this.$loading.show();
                await this.$http.post('/bussinfo/savePersonCollect',{ywbh:item.ywbh},{ bitload: false }).then(async res=>{
                    item.htscZt = 1;
                    await this.$loading.hide();
                    await this.$message.success('收藏成功!');
                })
            },
            getDwListByESFn(callback) {
                this.grqch = ''
                this.xmmc = ''
                // this.$http.post("bms/search/queryDwListInEs", {dwqchXmmc: this.keyword,currPageNo: 1,pageSize: 10000,}).then( (response) => {
                //     this.xmmc = "";
                //     if (response && response.rows && response.rows.length > 0) {
                //         let res = [];
                //         response.rows.forEach((val) => {
                //             res.push({
                //                 dwlb: val.dwlb,
                //                 grqch: val.dwqch ? val.dwqch : val.grqch ? val.grqch : "",
                //                 zjhm: val.dwzjhm ? val.dwzjhm : val.zjhm ? val.zjhm : "",
                //             });
                //         });
                //         //this.grqch =  res[0].grqch
                //     }else{
                //         this.xmmc = this.keyword
                //     } 
                //     if(callback){
                //         callback()
                //     }
                // });
                this.xmmc = this.keyword
                if(callback){
                    callback()
                }
            },
            switchExpandFn(item){
                if(this.expanded.lenght>0&&item.uuid == this.expanded[0].uuid){
                    this.expanded = [] 
                    return false
                }
                this.expanded = []
                if (item.lpb){
                    this.expanded.push(item)
                }else{
                    let zhdjdym = item.XQ+item.LH
                    this.$http.post("/adiAllPost/fyxxfb-get",{grqch:item.JYZQC,fbm:-10000,zhdjdydm:zhdjdym,zjhm:item.JYZZJHM,cxsj:'',jzhwzht:item.FWZT}).then(res=>{
                        res.LPBJCSJ.forEach(item=>{
                            item.qsc = item.myc
                        })
                        if (res.LPBJCSJ&&res.LPBJCSJ.length>0) {
                            item.lpb = this.$bit.housesGroupFn(
                                res.LPBJCSJ, {},
                                this.resultRefW - 24
                            );
                            this.expanded.push(item)
                            this.$loading.hide();
                        } else {
                            this.$loading.hide();
                            this.$confirm("未查询到该幢下户信息!", [{
                                text: "知道了"
                            },]);
                        }
                    })
                }
            },
            //取消收藏
            async deletePersonCollectFn(item){
                await this.$loading.show();
                await this.$http.post('/bussinfo/deletePersonCollect',{ywbh:item.ywbh},{ bitload: false }).then(async res=>{
                    item.htscZt = 0;
                    await this.$loading.hide();
                    await this.$message.success('取消成功!');
                })
            }

        }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    display: flex;
    flex-direction:column;
    height: 100%;
    box-sizing: border-box;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:40px ;
    padding-left: 10px;
    padding-right: 10px;
}
.table-div::-webkit-scrollbar {
  display: none;
}
.search {

    background: white;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
   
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
.button-area{
    height: 60px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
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
th{
    text-align: center !important;
}
.huanhang{
    flex-wrap: wrap;
}
</style>
