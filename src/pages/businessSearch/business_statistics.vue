<template>
  <div class="bit-page-container">
    <div class="content-area pt-1 px-4 pb-3" ref="contentRef">
      <!-- 搜索区域 -->
      <div class="search-area" ref="searchRef">
        <div class="search-div">
          <div class="r flex">
            <template>
              <bit-date label="开始时间" v-model="startTime" clearable :today="false"></bit-date>
              <bit-date label="结束时间" v-model="endTime" clearable :today="false"></bit-date>
            </template>
            <div>
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                查询
              </v-btn>
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="resetFn">
                打印
              </v-btn>
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="resetFn">
                登簿数量
              </v-btn>
            </div>
          </div>
        </div>
      </div>
      <div class="flex r pos">
        <p>当前业务总数量:<span style="color:red">495</span></p>
        <a @click="changeChartType">
          点击切换{{chartType? '饼状图':'柱状图'}}
        </a>
      </div>
      <!-- 结果区域 -->
      <div class="result-area flex" ref="resultRef">
        <div id="chart"></div>
        <table class="table">
          <thead>
            <tr>
              <th>统计日期范围</th>
              <th colspan="3">2021年09月18日至2021年09月22日</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>登记类型</td>
              <td>数量</td>
              <td>登记类型</td>
              <td>数量</td>
            </tr>
            <tr>
              <td>首次登记</td>
              <td>11</td>
              <td>变更登记</td>
              <td>2</td>
            </tr>
            <tr>
              <td>转移登记</td>
              <td>175</td>
              <td>注销登记</td>
              <td>6</td>
            </tr>
            <tr>
              <td>抵押登记</td>
              <td>111</td>
              <td>预告登记</td>
              <td>173</td>
            </tr>
            <tr>
              <td>查、解封登记</td>
              <td>8</td>
              <td>更正登记</td>
              <td>0</td>
            </tr>
            <tr>
              <td>地役权登记</td>
              <td>0</td>
              <td>异议登记</td>
              <td>0</td>
            </tr>
            <tr>
              <td>补证、换证</td>
              <td>0</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import echarts from 'echarts'
import businessProcess from './business_process.js';
export default {
  name: 'businessProcess',
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  data() {
    return {
      startTime: "",
      endTime: "",
      resultRefH: 0,
      chartType: true
    };
  },
  watch: {
    startTime(val, oldVal) {
      if (this.endTime) {
        if (new Date(val).getTime() > new Date(this.endTime).getTime()) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$confirm(`开始时间不能晚于结束时间!`, [{ text: '知道了' }]);
          })
        } else if (new Date(this.endTime).getTime() - new Date(val).getTime() > 15552000000) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$confirm(`时间跨度不能超过半年!`, [{ text: '知道了' }]);
          })
        }
      }
    },
    endTime(val, oldVal) {
      if (this.startTime) {
        if (new Date(val).getTime() < new Date(this.startTime).getTime()) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$confirm(`结束时间不能早于开始时间!`, [{ text: '知道了' }]);
          })
        } else if (new Date(val).getTime() - new Date(this.startTime).getTime() > 15552000000) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$confirm(`时间跨度不能超过半年!`, [{ text: '知道了' }]);
          })
        }
      }
    }
  },
  created() { },
  async mounted() {
    this.startTime = this.$bit.bitDateFormat(new Date()).slice(0, 10)
    this.endTime = this.$bit.bitDateFormat(new Date()).slice(0, 10)
    this.drawChart()
  },
  methods: {
    changeChartType() {
      this.chartType = !this.chartType
      this.drawChart()
    },
    drawChart() {
      const charts = echarts.init(document.getElementById('chart'))
      if (this.chartType) {
        charts.setOption({
          title: {
            text: '业务办理统计',
            left: 'center'
          },
          tooltip: {
            trigger: 'item'
          },
          xAxis: {
            type: 'category',
            data: ['首次登记', '变更登记', '转移登记', '注销登记', '抵押登记', '预告登记', '查、解封登记', '更正登记', '地役权登记', '异议登记', '补证、换证',]
          },
          yAxis: {
            type: 'value'
          },
          series: [
            {
              data: [11, 2, 175, 6, 111, 173, 8, 0, 0, 0, 0],
              type: 'bar'
            }
          ]
        })
      } else {
        charts.setOption({
          title: {
            text: '业务办理统计',
            left: 'center'
          },
          tooltip: {
            trigger: 'item'
          },
          series: [
            {
              name: 'Access From',
              type: 'pie',
              radius: '50%',
              data: [
                { value: 11, name: '首次登记' },
                { value: 2, name: '变更登记' },
                { value: 175, name: '转移登记' },
                { value: 6, name: '注销登记' },
                { value: 111, name: '抵押登记' },
                { value: 173, name: '预告登记' },
                { value: 8, name: '查、解封登记' },
                { value: 0, name: '更正登记' },
                { value: 0, name: '地役权登记' },
                { value: 0, name: '异议登记' },
                { value: 0, name: '补证、换证' },
              ],
              emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
              }
            }
          ]
        },true)
      }

    },
    //上拉加载
    async pullLoadingFn() {
      if (!this.listLoad) {
        await document.activeElement.blur();
        await this.$loading.show()
        this.listLoad = true;
        this.tablePageData.currPageNo++;
        await businessProcess.getListDataFn();
      }
    },
    //搜索
    async searchFn() {
      await document.activeElement.blur();
      console.log(this.searchData)
      await this.$loading.show()
      this.tablePageData.currPageNo = 1;
      await businessProcess.getListDataFn();
    },
    //重置
    async resetFn() {
      await document.activeElement.blur();
      console.log(this.searchData)
      await this.$loading.show()
      this.ywh = ""
      this.qlr = ""
      this.ywr = ""
      this.zl = ""
      this.zjh = ""
      this.ywlb = ""
      this.startTime = ""
      this.endTime = ""
      this.tablePageData.currPageNo = 1;
      await businessProcess.getListDataFn();
    }
  }
};
</script>

<style lang="scss" scoped>
.r {
  width: 80%;
  margin: auto;
}
.result-area {
  margin-top: 100px;
}
.flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
#chart {
  width: 50%;
  height: 300px;
}
.table {
  width: 50%;
  border-collapse: collapse;
  border: 1px solid #ccc;
}
.table tr td,
.table tr th {
  padding: 10px;
  border: 1px solid #ccc;
  text-align: center;
  font-size: 14px;
  line-height: 14px;
}
.pos {
  margin-top: 20px;
}
</style>
