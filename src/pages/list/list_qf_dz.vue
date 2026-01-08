<!-- [Element-UI] 使用了 el-table、el-table-column 组件 -->
<template>
    <div class='yewu-box'>
        <div class="search-area" ref="searchRef">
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
                    <v-btn @click='changeInfo' color="primary">搜索</v-btn>
                    <v-btn @click='searchFndata' style="margin-left:5px" color="primary">重置</v-btn>
                    <v-btn @click='exportExcel' style="margin-left:5px" color="primary">导出Excel</v-btn>
                </v-col>
            </v-row>
        </div>
        <div class='table-div' ref='resultRef'>
            <div class="table-title">商品房预售资金监管自动对账结果</div>
            <el-table :data="listData" border
                :header-cell-style="{ background: '#f5f7fa', color: '#606266', borderRight: '1px solid #EBEEF5', borderBottom: '1px solid #EBEEF5' }"
                :cell-style="{ textAlign: 'center', borderRight: '1px solid #EBEEF5', borderBottom: '1px solid #EBEEF5' }"
                style="width: 100%; min-width: 1200px;">
                <el-table-column type="index" align='center' label="序号" width="60"
                    :index="indexMethod"></el-table-column>
                <el-table-column prop="jyfqsj" align='center' label="对账时间" width="120"></el-table-column>
                <el-table-column prop="kfqymc" align='center' label="开发企业名称" width="150"></el-table-column>
                <el-table-column prop="jgyh" align='center' label="监管银行" width="120"></el-table-column>
                <el-table-column prop="yhzh" align='center' label="监管账号" width="150"></el-table-column>
                <el-table-column align='center' label="系统进账合计">
                    <el-table-column prop="zzhrz" align='center' label="子账户入账" width="100"></el-table-column>
                    <el-table-column prop="bmkrz" align='center' label="不明入账" width="100"></el-table-column>
                    <el-table-column prop="jzhj" align='center' label="合计" width="100">
                        <!-- <template slot-scope="scope">
                          <span  v-if="scope.row.zfdrk==null||scope.row.brjl==null"></span>
                          <span  v-else>{{scope.row.zfdrk+scope.row.brjl}}</span>
                        </template> -->
                    </el-table-column>
                </el-table-column>
                <el-table-column align='center' label="系统支付合计">
                    <el-table-column prop="yk" align='center' label="用款" width="80"></el-table-column>
                    <el-table-column prop="tk" align='center' label="退款" width="80"></el-table-column>
                    <el-table-column prop="cz" align='center' label="冲正" width="80"></el-table-column>
                    <el-table-column prop="cjhj" align='center' label="合计" width="80">
                        <!-- <template slot-scope="scope">
                          <span  v-if="scope.row.yfzf==null||scope.row.tyzf==null||scope.row.tzlx==null"></span>
                          <span  v-else>{{scope.row.yfzf+scope.row.tyzf+scope.row.tzlx}}</span>
                        </template> -->
                    </el-table-column>
                </el-table-column>
                <el-table-column align='center' label="银行出入账信息">
                    <el-table-column prop="yhrzje" align='center' label="入账金额" width="100"></el-table-column>
                    <el-table-column prop="yhzfje" align='center' label="支付金额" width="100"></el-table-column>
                </el-table-column>
                <el-table-column prop="sm" align='center' label="对账结果" width="120">

                    <template slot-scope="scope">
                        <span class="result-text" v-if='scope.row.sfzzt == 1' @click='showDio(scope.row)'>核对一致</span>
                        <v-btn small v-if='scope.row.sfzzt != 1 && scope.row.mx && scope.row.mx.length > 0'
                            @click='showDio(scope.row)' color="error">不一致</v-btn>
                        <v-btn small style="margin-top: 5px;"
                            v-if='scope.row.sfzzt != 1 && scope.row.mx && scope.row.mx.length > 0' @click='validate(scope.row)'
                            color="primary">再次核对</v-btn>
                        <span class="result-text" v-if="scope.row.sfzzt != 1 && (scope.row.mx == '' || scope.row.mx == null)"
                            @click='showDio(scope.row)'>{{ scope.row.sm }}</span>
                    </template>
                </el-table-column>
            </el-table>
        </div>

        <ProgressBar v-if="progressBarVisible" />
        <div class="text-center pt-2">
            <v-pagination @input='paginationFn' v-model="pageInfo.currPageNo" :length="pageCount"></v-pagination>
        </div>

        <v-dialog v-model="lsShow" persistent max-width="800px" ref="lsDialog">
            <v-card>
                <v-card-title style='text-align:center' class="headline">
                    流水明细
                </v-card-title>
                <v-card-text v-for='(mx, index) in mxsz' :key="index + 'i'" style="padding: 0 10px;">
                    <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">银行名称</v-col>
                        <v-col cols="7" class="text-right">{{ mx.dwqc }}</v-col>
                    </v-row>
                    <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">交易流水号 ：</v-col>
                        <v-col cols="7" class="text-right">{{ mx.jylsh }}</v-col>
                    </v-row>
                    <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">银行账号：</v-col>
                        <v-col cols="7" class="text-right">{{ mx.lzh }}</v-col>
                    </v-row>
                    <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">说明 ：</v-col>
                        <v-col cols="7" class="text-right">{{ mx.sm }}</v-col>
                    </v-row>
                    <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                        <v-col cols="5" class="text-left">入金合计:</v-col>
                        <v-col cols="7" class="text-right">{{ mx.xzhbqfs }}</v-col>
                    </v-row>

                </v-card-text>
                <v-divider></v-divider>
                <v-card-actions style="display: flex;justify-content: center;">
                    <v-btn color="red darken-1" large dark @click="lsShow = false" style="min-width: 40%;"> 关 闭 </v-btn>
                </v-card-actions>
                <v-card-actions style="display: flex;justify-content: center;">
                    <v-btn color="primary" large dark @click="exportExcel1" style="min-width: 40%;"> 导 出 流 水</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<script>
import ProgressBar from '@/components/ExportProgress/ExportProgress.vue';
import { http_no_response } from '@/common/http';

export default {
    name: 'clf_dz',
    components: {
        ProgressBar
    },
    data() {
        return {
            versionType: window.baseConfig.versionType,
            ywbh: "",
            zt: 0,
            listData: [],
            lsShow: false,
            mxsz: [],
            allData: [],
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            resultRefH: 0,
            xzqharr: [],
            pageInfo: {
                currPageNo: 1,
            },
            searchInfo: {},
            jgyhData: [],
            page: 1,
            pageCount: 0,
            dates: [],
            jglx: [{ dickey: '全款', dicvalue: '全款' }, { dickey: '首付款', dicvalue: '首付款' }, { dickey: '首付款+按揭款', dicvalue: '首付款+按揭款' }],
            jgzt: [{ dickey: '监管中', dicvalue: '监管中' }, { dickey: '监管完成', dicvalue: '监管完成' }, { dickey: '监管解除', dicvalue: '监管解除' }],
            progressBarVisible: false,
            fileInfo: {},
        }
    },
    async created() {
        this.jgyhData = await this.$api.getDwListByDwlb({ dwlb: '监管银行' })
        let xzqh = JSON.parse(localStorage.getItem('allXZQH'))
        xzqh.forEach(item => {
            if (item.dickey == '重庆市') {
                this.xzqharr = item.shiList[0].qxList
            }
        })
        this.searchFndata()
        // this.changeInfo()

    },
    mounted() {
        this.$refs.resultRef.style.height = `calc(100% - ${140}px)`
        this.resultRefH = this.$refs.resultRef.offsetHeight
    },


    methods: {
        indexMethod(index) {
            // 当前页面每行序号：从 1 开始
            // 如果需要跨页连续序号，使用页码偏移量
            const pageSize = 10;
            return (this.pageInfo.currPageNo - 1) * pageSize + index + 1
        },
        searchFndata() {
            let jyfqsj = this.$bit.bitDateFormat().substring(0, 7)
            jyfqsj = jyfqsj + '-01'
            let pagesearch = {
                kssj: jyfqsj,
                jssj: this.$bit.bitDateFormat().substring(0, 10),
            }
            this.pageInfo.currPageNo = 1
            this.searchInfo = {}
            this.$http.post('/spfzjjg/checkDzResult', { ...pagesearch }).then(res => {
                this.allData = res
                this.pageCount = Math.ceil(this.allData.length / 10)
                this.paginationFn()
            })

        },
        searchFn() {
            let searchInfoFn = {
                kssj: '2022-07-01',
                jssj: this.$bit.bitDateFormat().substring(0, 10),
            }
            this.pageInfo.currPageNo = 1
            if (this.searchInfo.kssj != '' && this.searchInfo.kssj != null && this.searchInfo.kssj != undefined) {
                let kssj = this.searchInfo.kssj.toString()
                searchInfoFn.kssj = kssj.substring(0, 10)
            }
            if (this.searchInfo.jssj != '' && this.searchInfo.jssj != null && this.searchInfo.jssj != undefined) {
                let jyfqsj = this.searchInfo.jssj.toString()
                searchInfoFn.jssj = jyfqsj.substring(0, 10)
            }
            this.$http.post('/spfzjjg/checkDzResult', { ...searchInfoFn }).then(res => {
                this.allData = res
                this.pageCount = Math.ceil(this.allData.length / 10)
                this.paginationFn()
            })
        },
        paginationFn() {
            this.listData = this.allData.slice((this.pageInfo.currPageNo * 10 - 9), this.pageInfo.currPageNo * 10 + 1)
            console.log(this.listData)
        },
        //写数据接口
        async changeInfo() {
            let jyfqsj = this.$bit.bitDateFormat().substring(0, 7)
            if (this.searchInfo.kssj != '' && this.searchInfo.kssj != null && this.searchInfo.kssj != undefined) {
                let jssj = this.searchInfo.kssj.toString()
                jyfqsj = jssj.substring(0, 10)
            }
            jyfqsj = jyfqsj + '-01'
            let pagesearch = {
                kssj: jyfqsj,
                jssj: this.$bit.bitDateFormat().substring(0, 10),
            }
            // await this.$http.post('/clfzjjg/checkClfzjjgAccount',{...pagesearch})
            this.searchFn()
        },

        showDio(row) {
            this.lsShow = true
            this.mxsz = row.mx
        },
        validate(row) {
            this.$http.post('/spfzjjg/checkSpfzjjgAccount', { dwqc: row.dwqc, jgzzh: row.jgzzh, kssj: row.jyfqsj, jssj: row.jyfqsj }).then(res => {
                this.$message.success('核对成功')
                this.searchFn()
            })
        },

        exportExcel() {
            if (!this.searchInfo.kssj || !this.searchInfo.jssj) {
                this.$message.error('请先选择开始时间和结束时间');
                return;
            }

            if (this.searchInfo.kssj > this.searchInfo.jssj) {
                this.$message.error('开始时间不能大于结束时间');
                return;
            }

            this.progressBarVisible = true;

            // 构建导出URL
            let exportUrl = '';
            if (window.location.href.indexOf('localhost') > -1) {
                exportUrl = window.baseConfig.baseUrl.replace("ii/#", "ii-ui") + '/export/downloadTableFile?parameter=52194_kssj:' + this.searchInfo.kssj + '_jssj:' + this.searchInfo.jssj;
            } else {
                exportUrl = window.baseConfig.baseUrl.replace("ii/#", "ii-ui") + '/export/downloadTableFile?parameter=52194_kssj:' + this.searchInfo.kssj + '_jssj:' + this.searchInfo.jssj;
            }

            // 使用http_no_response获取Excel文件
            http_no_response.get(exportUrl, { responseType: 'arraybuffer' }).then(res => {
                let blob = new Blob([res.data], { type: 'application/vnd.ms-excel;charset=utf-8;' });
                let objectUrl = URL.createObjectURL(blob);
                let aLink = document.createElement('a');
                aLink.download = '商品房预售资金监管自动对账结果.xlsx';
                aLink.href = objectUrl;
                document.body.appendChild(aLink);
                aLink.click();
                document.body.removeChild(aLink);
                this.progressBarVisible = false;
            }).catch(error => {
                console.error('导出失败:', error);
                this.$message.error('导出失败，请重试');
                this.progressBarVisible = false;
            });
        },
        exportExcel1() {

            this.progressBarVisible = true;

            // 构建导出URL
            let exportUrl = '';
            if (window.location.href.indexOf('localhost') > -1) {
                exportUrl = window.baseConfig.baseUrl.replace("ii/#", "ii-ui") + '/export/downloadTableFile?parameter=52195_kssj:' + this.searchInfo.kssj + '_jssj:' + this.searchInfo.jssj;
            } else {
                exportUrl = window.baseConfig.baseUrl.replace("ii/#", "ii-ui") + '/export/downloadTableFile?parameter=52195_kssj:' + this.searchInfo.kssj + '_jssj:' + this.searchInfo.jssj;
            }

            // 使用http_no_response获取Excel文件
            http_no_response.get(exportUrl, { responseType: 'arraybuffer' }).then(res => {
                let blob = new Blob([res.data], { type: 'application/vnd.ms-excel;charset=utf-8;' });
                let objectUrl = URL.createObjectURL(blob);
                let aLink = document.createElement('a');
                aLink.download = '导出流水明细.xlsx';
                aLink.href = objectUrl;
                document.body.appendChild(aLink);
                aLink.click();
                document.body.removeChild(aLink);
                this.progressBarVisible = false;
            }).catch(error => {
                console.error('导出失败:', error);
                this.$message.error('导出失败，请重试');
                this.progressBarVisible = false;
            });
        },
    }
}
</script>

<style lang="scss" scoped>
.yewu-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    box-sizing: border-box;
    overflow: hidden;
}

.search-area {
    padding: 20px;
}

.phone-search {
    padding-bottom: 20px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.search-btn {
    display: flex;
    align-items: center;
}

.table-div {
    width: 100%;
    border: 1px solid #EBEEF5;
    overflow-x: auto;
    overflow-y: auto;
    padding-bottom: 10px;
    height: calc(100% - 60px);
    padding-left: 10px;
    padding-right: 10px;
}

.table-title {
    text-align: center;
    width: calc(100% + 108px);
    font-size: 18px;
    font-weight: bold;
    padding: 15px 0;
    background-color: #f5f7fa;
    border-bottom: 1px solid #EBEEF5;
}

.result-text {
    color: #606266;
    cursor: pointer;
}

.result-text:hover {
    color: #409EFF;
}

.table-div2 {
    width: 100%;
    height: 100%;
    padding-left: 10px;
    padding-right: 10px;

}

.table-div::-webkit-scrollbar {
    display: block;
    height: 8px;
    width: 8px;
}

.table-div::-webkit-scrollbar-thumb {
    background-color: #c0c4cc;
    border-radius: 4px;
}

.table-div::-webkit-scrollbar-track {
    background-color: #f5f7fa;
}


.tijiaoanniu {
    background: #1d87d1 !important;
    border-color: #1d87d1 !important;
    color: #fff;
    border-radius: 3px;
}

.huituianniu {
    background: #f54743 !important;
    border-color: #f54743 !important;
    color: #fff;
    border-radius: 3px;
}
</style>
