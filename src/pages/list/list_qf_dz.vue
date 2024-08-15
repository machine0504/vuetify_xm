<template>
	<div class='yewu-box'>
        <div class="search-area"  ref="searchRef">
            <v-row>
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
                    <v-btn @click='changeInfo'  color="primary">搜索</v-btn>
                    <v-btn @click='searchFndata' style="margin-left:5px"  color="primary">重置</v-btn>
                </v-col>
            </v-row>
        </div>
        <div class='table-div'  ref='resultRef'>
            <el-table
                :data="listData"
                style="width: 100%">
                <el-table-column prop="jyfqsj" align='center' label="对账时间" ></el-table-column>
                <el-table-column prop="dwqc" align='center' label="监管银行" ></el-table-column>
                <el-table-column prop="lzh" align='center' label="银行账号" ></el-table-column>
                <el-table-column align='center' label="入金合计(收款+利息)" >
                    <el-table-column prop="xzhbqfs" align='center' label="收款" ></el-table-column>
                    <el-table-column prop="" align='center' label="利息" ></el-table-column>
                </el-table-column>
                <el-table-column  align='center' label="出金合计（出款+退款+利息）" >
                    <el-table-column prop="lzhbqfs" align='center' label="出款" ></el-table-column>
                    <el-table-column prop="jmje" align='center' label="退款" ></el-table-column>
                    <el-table-column prop="" align='center' label="利息" ></el-table-column>
                </el-table-column>
                <el-table-column prop="lzhye" align='center' label="银行余额" ></el-table-column>
                <el-table-column  align='center' label="系统余额" >
                    <el-table-column prop="xzhye" align='center' label="本金" ></el-table-column>
                    <el-table-column prop="jsje" align='center' label="利息" ></el-table-column>
                    <el-table-column  align='center' label="合计" >
                        <template slot-scope="scope">
                          <span  v-if="scope.row.xzhye==null||scope.row.jsje==null"></span>
                          <span  v-else>{{scope.row.xzhye+scope.row.jsje}}</span>
                        </template>
                    </el-table-column>
                </el-table-column>
                <el-table-column prop="ywbh" align='center' label="核对结果" >
                    <template slot-scope="scope">
                        <span  v-if='scope.row.sfzzt==1' @click='showDio(scope.row)' color="primary" >核对一致</span>
                        <v-btn v-if='scope.row.sfzzt!=1&&scope.row.mx&&scope.row.mx.length>0' @click='showDio(scope.row)' color="primary" >不一致</v-btn>
                        <v-btn style="margin-top: 5px;" v-if='scope.row.sfzzt!=1&&scope.row.mx&&scope.row.mx.length>0' @click='validate(scope.row)' color="primary" >再次核对</v-btn>
                        <span  v-if="scope.row.sfzzt!=1&&(scope.row.mx==''||scope.row.mx==null)" @click='showDio(scope.row)' color="primary" >{{scope.row.sm}}</span>
                    </template>
                </el-table-column>
            </el-table>
        </div>
        <div  class="text-center pt-2" >
            <v-pagination  @input='paginationFn' v-model="pageInfo.currPageNo" :length="pageCount"></v-pagination>
        </div>
       
        <v-dialog v-model="lsShow" persistent max-width="800px" ref="lsDialog">
            <v-card >
                <v-card-title style='text-align:center' class="headline">
					流水明细
				</v-card-title>
            <v-card-text  v-for='(mx,index) in mxsz' :key="index+'i'"  style="padding: 0 10px;">
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">银行名称</v-col>
                    <v-col cols="7" class="text-right">{{mx.dwqc}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易流水号 ：</v-col>
                    <v-col cols="7" class="text-right">{{mx.jylsh}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">银行账号：</v-col>
                    <v-col cols="7" class="text-right">{{mx.lzh}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">说明 ：</v-col>
                    <v-col cols="7" class="text-right">{{mx.sm}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">入金合计:</v-col>
                    <v-col cols="7" class="text-right">{{mx.xzhbqfs}}</v-col>
                </v-row>
               
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions style="display: flex;justify-content: center;">
                <v-btn color="red darken-1" large dark @click="lsShow = false" style="min-width: 40%;"> 关 闭 </v-btn>
            </v-card-actions>
            </v-card>
    </v-dialog>
	</div>
</template>

<script>
	export default {
        name:'clf_dz',
		components: {
		    
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			ywbh: "",
			zt: 0,
			listData: [],
            lsShow:false,
            mxsz:[],
		    allData:[],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            resultRefH:0,
            xzqharr:[],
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
           // this.changeInfo()
           
		},
        mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${140}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
       
		
		methods: {
            searchFndata(){
                let jyfqsj = this.$bit.bitDateFormat().substring(0,7)
                jyfqsj = jyfqsj+'-01'
                let pagesearch = {
                    kssj:jyfqsj,
                    jssj:this.$bit.bitDateFormat().substring(0,10),
                }
                this.pageInfo.currPageNo = 1
                this.searchInfo = {}
                this.$http.post('/spfzjjg/checkDzResult',{...pagesearch}).then(res=>{
                    this.allData = res
                    this.pageCount =Math.ceil( this.allData.length/10)
                    this.paginationFn()
                })
               
            },
            searchFn(){
                let searchInfoFn = {
                    kssj:'2022-07-01',
                    jssj:this.$bit.bitDateFormat().substring(0,10),
                }
                this.pageInfo.currPageNo = 1
                if(this.searchInfo.kssj!=''&&this.searchInfo.kssj!=null&&this.searchInfo.kssj!=undefined){
                    let kssj = this.searchInfo.kssj.toString()
                    searchInfoFn.kssj = kssj.substring(0,10)
                }
                 if(this.searchInfo.jssj!=''&&this.searchInfo.jssj!=null&&this.searchInfo.jssj!=undefined){
                    let jyfqsj = this.searchInfo.jssj.toString()
                    searchInfoFn.jssj = jyfqsj.substring(0,10)
                }
                this.$http.post('/spfzjjg/checkDzResult',{...searchInfoFn}).then(res=>{
                    this.allData = res
                    this.pageCount =Math.ceil( this.allData.length/10)
                    this.paginationFn()
                })
            },
            paginationFn(){
                this.listData = this.allData.slice((this.pageInfo.currPageNo*10-9),this.pageInfo.currPageNo*10+1)
                console.log( this.listData)
            },
            //写数据接口
            async changeInfo(){
                let jyfqsj = this.$bit.bitDateFormat().substring(0,7)
                if(this.searchInfo.kssj!=''&&this.searchInfo.kssj!=null&&this.searchInfo.kssj!=undefined){
                    let jssj = this.searchInfo.kssj.toString()
                    jyfqsj = jssj.substring(0,10)
                }
                jyfqsj = jyfqsj+'-01'
                let pagesearch = {
                    kssj:jyfqsj,
                    jssj:this.$bit.bitDateFormat().substring(0,10),
                }
                // await this.$http.post('/clfzjjg/checkClfzjjgAccount',{...pagesearch})
                this.searchFn()
            },

            showDio(row){
                this.lsShow =true
                this.mxsz = row.mx
            },
            validate(row){
                this.$http.post('/spfzjjg/checkSpfzjjgAccount',{dwqc:row.dwqc,jgzzh :row.jgzzh,kssj:row.jyfqsj,jssj :row.jyfqsj}).then(res=>{
                  this.$message.success('核对成功')
                  this.searchFn()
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
	overflow-y: auto;
    padding-bottom:10px ;
    height: calc(100% - 60px);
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
