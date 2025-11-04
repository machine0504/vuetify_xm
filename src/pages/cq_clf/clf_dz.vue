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
            <div class="table-title">存量房资金监管自动对账表</div>
            <el-table
                :data="listData"
                border
                :header-cell-style="headerCellStyle"
                :cell-style="cellStyle"
                show-summary
                :summary-method="getSummaries"
                style="min-width: 1800px; width: 100%">
                <el-table-column type="index" align="center" label="序号" width="70"></el-table-column>
                <el-table-column prop="jyfqsj" align='center' label="对账时间" width="130"></el-table-column>
                <el-table-column prop="dwqc" align='center' label="监管银行" width="160"></el-table-column>
                <el-table-column prop="lzh" align='center' label="监管账号" width="200"></el-table-column>
                <el-table-column prop="jgzjzje" align='center' label="监管金额" width="140"></el-table-column>

                <el-table-column align='center' label="入账合计">
                    <el-table-column align='center' label="入账金额和息" width="160">
                        <template slot-scope="scope">
                          <span v-if="!scope.row.xzhbqfs && !scope.row.rzlx">—</span>
                          <span v-else>{{ (scope.row.xzhbqfs || 0) }} / {{ (scope.row.rzlx || 0) }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="in_total" align='center' label="合计" width="140">
                        <template slot-scope="scope">
                          <span  v-if="scope.row.xzhbqfs==null && scope.row.rzlx==null">—</span>
                          <span  v-else>{{ (Number(scope.row.xzhbqfs||0) + Number(scope.row.rzlx||0)).toFixed(2) }}</span>
                        </template>
                    </el-table-column>
                </el-table-column>

                <el-table-column  align='center' label="转出合计">
                    <el-table-column prop="lzhbqfs" align='center' label="划款金额" width="140"></el-table-column>
                    <el-table-column prop="jmje" align='center' label="退款金额" width="140"></el-table-column>
                    <el-table-column prop="czlx" align='center' label="利息" width="110"></el-table-column>
                    <el-table-column prop="out_total" align='center' label="合计" width="140">
                        <template slot-scope="scope">
                          <span  v-if="scope.row.lzhbqfs==null && scope.row.jmje==null && scope.row.czlx==null">—</span>
                          <span  v-else>{{ (Number(scope.row.lzhbqfs||0) + Number(scope.row.jmje||0) + Number(scope.row.czlx||0)).toFixed(2) }}</span>
                        </template>
                    </el-table-column>
                </el-table-column>

                <el-table-column align='center' label="银行出入账信息">
                    <el-table-column prop="yhRzje" align='center' label="入账金额" width="140"></el-table-column>
                    <el-table-column prop="yhCzje" align='center' label="转出金额" width="140"></el-table-column>
                    <el-table-column prop="zhzhjx" align='center' label="主账户结息" width="140"></el-table-column>
                </el-table-column>

                <el-table-column align='center' label="账务核对结果">
                    <el-table-column align='center' label="是否相符" width="120">
                        <template slot-scope="scope">
                          <span v-if='scope.row.sfzzt==1' class="result-text ok" @click='showDio(scope.row)'>是</span>
                          <span v-else class="result-text bad" @click='showDio(scope.row)'>否</span>
                        </template>
                    </el-table-column>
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
            exportTime: ''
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
            this.exportTime = this.$bit.bitDateFormat()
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
                this.$http.post('/clfzjjg/getClfZjjgDzResult',{...pagesearch}).then(res=>{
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
                this.$http.post('/clfzjjg/getClfZjjgDzResult',{...searchInfoFn}).then(res=>{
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
            headerCellStyle(){
                return { background: '#fff', color: '#333', fontWeight: 600, borderBottom: '1px solid #dcdfe6', borderRight: '1px solid #dcdfe6' }
            },
            cellStyle(){
                return { borderBottom: '1px solid #dcdfe6', borderRight: '1px solid #dcdfe6' }
            },
            getSummaries({ columns, data }) {
              const sums = []
              sums[0] = '合计'
              const sumMap = {
                xzhbqfs: 0,
                rzlx: 0,
                in_total: 0,
                lzhbqfs: 0,
                jmje: 0,
                czlx: 0,
                out_total: 0,
                yhRzje: 0,
                yhCzje: 0,
                zhzhjx: 0
              }
              data.forEach(row => {
                const xzhbqfs = Number(row.xzhbqfs || 0)
                const rzlx = Number(row.rzlx || 0)
                const lzhbqfs = Number(row.lzhbqfs || 0)
                const jmje = Number(row.jmje || 0)
                const czlx = Number(row.czlx || 0)
                const yhRzje = Number(row.yhRzje || 0)
                const yhCzje = Number(row.yhCzje || 0)
                const zhzhjx = Number(row.zhzhjx || 0)

                sumMap.xzhbqfs += xzhbqfs
                sumMap.rzlx += rzlx
                sumMap.in_total += xzhbqfs + rzlx
                sumMap.lzhbqfs += lzhbqfs
                sumMap.jmje += jmje
                sumMap.czlx += czlx
                sumMap.out_total += lzhbqfs + jmje + czlx
                sumMap.yhRzje += yhRzje
                sumMap.yhCzje += yhCzje
                sumMap.zhzhjx += zhzhjx
              })
              columns.forEach((col, index) => {
                const key = col.property
                if (key && sumMap.hasOwnProperty(key)) {
                  sums[index] = sumMap[key].toFixed(2)
                } else if (!sums[index]) {
                  sums[index] = ''
                }
              })
              return sums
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
	overflow-x: auto;
	overflow-y: auto;
    padding-bottom:10px ;
    height: calc(100% - 60px);
    padding-left: 10px;
    padding-right: 10px;
    border: 1px solid #dcdfe6;
    background: #fff;
}
.table-title{
  text-align: center;
  font-size: 20px;
  font-weight: 600;
  color: #333;
  padding: 8px 0;
  border-bottom: 1px solid #dcdfe6;
  background-color: #f5f7fa;
  width: calc(100% + 638px);
}
.export-time{margin-top:8px;font-size:13px;color:#666;text-align:left;}
.table-tips{margin-top:4px;font-size:12px;color:#666;text-align:left;}
.table-div2{
    width: 100%;
    height:100% ;
    padding-left: 10px;
    padding-right: 10px;

}
.table-div::-webkit-scrollbar {
  height: 8px;
  width: 8px;
}
.table-div::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}
.table-div::-webkit-scrollbar-track {
  background: #f0f0f0;
}

::v-deep .el-table th{
  background: #fff;
  color: #333;
}
::v-deep .el-table--border, ::v-deep .el-table td, ::v-deep .el-table th.is-leaf{
  border-color: #dcdfe6;
}

.result-text{
  cursor: pointer;
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid transparent;
}
.result-text.ok{
  color: #2e7d32;
  background: #e8f5e9;
  border-color: #a5d6a7;
}
.result-text.bad{
  color: #c62828;
  background: #ffebee;
  border-color: #ef9a9a;
}
.result-text:hover{
  text-decoration: underline;
}
.result-btn{
  min-width: 64px;
  height: 28px;
  line-height: 28px;
  padding: 0 10px;
  border-radius: 4px;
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
