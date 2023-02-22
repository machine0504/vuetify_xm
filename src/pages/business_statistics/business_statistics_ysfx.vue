<template>
  <v-container>
    <v-row>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-date label="开始时间" v-model="startTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-date label="结束时间" v-model="endTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-select label="类别" v-model="classification" :items="classificationArr" item-text="name" item-value="value"></bit-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getData">
          查询
        </v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <div class="text" v-if="isShow">总套数：{{sumData.sumTs}}&nbsp;&nbsp;&nbsp;总面积：{{sumData.sumMj}}&nbsp;&nbsp;&nbsp;总价格：{{sumData.sumJg}}&nbsp;&nbsp;&nbsp;总办件量：{{sumData.sumBjl}}</div>
        <div id="datechart" class="mychart"></div>
      </v-col>
      <v-col cols="12" style="position:relative">
        <div id="bmchart" class="mychart"></div>
        <v-btn icon class="btn" v-if="isShowAllData" @click="showAllData">
          <v-icon>mdi-eye</v-icon>查看所有数据
        </v-btn>
      </v-col>
      <v-col cols="12">
        <div id="ywlbchart" class="mychart"></div>
      </v-col>
      <v-col cols="12">
        <div id="bdclbchart" class="mychart"></div>
      </v-col>
      <v-col cols="12">
        <div id="ytchart" class="mychart"></div>
      </v-col>
    </v-row>
  </v-container>

</template>
<script>
import echarts from 'echarts'
export default {
  name: '',
  data() {
    return {
      classificationArr: [{
        name: '上市',
        value: '存量房转移：网签资管备案|收款|登记新建'
      }, {
        name: '成交',
        value: '商品期房转移：网签资管备案|收款|预告登记新建'
      }],
      classification:'',
      beginTimeStr: '',
      endTimeStr: '',
      ywData: [],
      charts: '',
      startTime: '',
      endTime: '',
      isShow: false,
      sumData: '',
      allData: '',
      isShowAllData: false,
      dialog: false
    }
  },
  watch: {
    startTime(val, oldVal) {
      if (this.endTime) {
        if (new Date(val).getTime() > new Date(this.endTime).getTime()) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$message.error(`开始时间不能晚于结束时间!`);
          })
        }
      }
    },
    endTime(val, oldVal) {
      if (this.startTime) {
        if (new Date(val).getTime() < new Date(this.startTime).getTime()) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$message.error(`结束时间不能早于开始时间!`);
          })
        }
      }
    }
  },
  mounted() {
    document.documentElement.scrollTop = document.body.scrollTop = 0

  },
  methods: {
    getData() {
      if (!this.startTime) {
        this.$message.error("请选择开始时间!")
        return
      }
      if (!this.endTime) {
        this.$message.error("请选择结束时间!")
        return
      }
      this.drawDate()
      this.drawBm()
      this.drawYwlb()
      this.drawBdclb()
      this.drawYt()
    },
    drawDate() {
      var datechart = echarts.init(document.getElementById('datechart'))
      this.$http.post('/bms/bigData/queryYwCountByType', {
        "type": "rq",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        this.sumData = res.sumData
        this.isShow = true
        datechart.setOption({
          title: {
            text: '业务统计(日期)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['价格', '面积', '办件量', '套数']
          },
          xAxis: {
            data: res.listData.map(item => item.wcsj)
          },
          yAxis: [
            {
              type: 'value',
              name: '金额',
              position: 'left',
              axisLabel: {
                formatter: function (value, index) {
                  // value大于10000时除以10000并拼接万
                  if (value >= 10000) {
                    value = value / 10000 + "万";
                  } else if (value < 10000) {
                    value;
                  }
                  return value;
                }
              }
            },
            {
              type: 'value',
              name: '面积',
              position: 'right',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '办件量/套数',
              position: 'right',
            },
          ],

          series: [
            {
              name: '价格',
              type: 'line',
              data: res.listData.map(item => item.zjg),
              yAxisIndex: 0,
              color: 'red'
            },
            {
              name: '面积',
              type: 'line',
              data: res.listData.map(item => item.zmj),
              yAxisIndex: 1,
              color: 'rgb(63,218,213)'
            },
            {
              name: '套数',
              type: 'line',
              data: res.listData.map(item => item.ts),
              yAxisIndex: 2,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'line',
              data: res.listData.map(item => item.bjl),
              yAxisIndex: 2,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          datechart.resize()
        })
      })

    },
    drawBm() {
      var bmchart = echarts.init(document.getElementById('bmchart'))
      this.$http.post('/bms/bigData/queryYwCountByType', {
        "type": "bm",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        let arr = res.listData
        res.listData = JSON.parse(JSON.stringify(arr)).slice(0, 20)
        this.allData = JSON.parse(JSON.stringify(arr))
        this.isShowAllData = true
        bmchart.setOption({
          title: {
            text: '业务统计(部门)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['价格', '面积', '办件量', '套数']
          },
          xAxis: {
            data: res.listData.map(item => item.dwqch),
            axisLabel: {
              rotate: -60
            }
          },
          yAxis: [
            {
              type: 'value',
              name: '金额',
              position: 'left',
              axisLabel: {
                formatter: function (value, index) {
                  // value大于10000时除以10000并拼接万
                  if (value >= 10000) {
                    value = value / 10000 + "万";
                  } else if (value < 10000) {
                    value;
                  }
                  return value;
                }
              }
            },
            {
              type: 'value',
              name: '面积',
              position: 'right',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '办件量/套数',
              position: 'right',
            },
          ],

          series: [
            {
              name: '价格',
              type: 'bar',
              data: res.listData.map(item => item.zjg),
              yAxisIndex: 0,
              color: 'red'
            },
            {
              name: '面积',
              type: 'bar',
              data: res.listData.map(item => item.zmj),
              yAxisIndex: 1,
              color: 'rgb(63,218,213)'
            },
            {
              name: '套数',
              type: 'bar',
              data: res.listData.map(item => item.ts),
              yAxisIndex: 2,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'bar',
              data: res.listData.map(item => item.ywl),
              yAxisIndex: 2,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          bmchart.resize()
        })
      })

    },
    showAllData() {
      this.dialog = true
    },
    drawYwlb() {
      var ywlbchart = echarts.init(document.getElementById('ywlbchart'))
      this.$http.post('/bms/bigData/queryYwCountByType', {
        "type": "ywlb",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        ywlbchart.setOption({
          title: {
            text: '业务统计(业务类别)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['价格', '面积', '办件量', '套数']
          },
          xAxis: {
            data: res.listData.map(item => item.ywlb),
            axisLabel: {
              rotate: -60
            }
          },
          yAxis: [
            {
              type: 'value',
              name: '金额',
              position: 'left',
              axisLabel: {
                formatter: function (value, index) {
                  // value大于10000时除以10000并拼接万
                  if (value >= 10000) {
                    value = value / 10000 + "万";
                  } else if (value < 10000) {
                    value;
                  }
                  return value;
                }
              }
            },
            {
              type: 'value',
              name: '面积',
              position: 'right',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '办件量/套数',
              position: 'right',
            },
          ],

          series: [
            {
              name: '价格',
              type: 'bar',
              data: res.listData.map(item => item.zjg),
              yAxisIndex: 0,
              color: 'red'
            },
            {
              name: '面积',
              type: 'bar',
              data: res.listData.map(item => item.zmj),
              yAxisIndex: 1,
              color: 'rgb(63,218,213)'
            },
            {
              name: '套数',
              type: 'bar',
              data: res.listData.map(item => item.ts),
              yAxisIndex: 2,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'bar',
              data: res.listData.map(item => item.bjl),
              yAxisIndex: 2,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          ywlbchart.resize()
        })
      })

    },
    drawBdclb() {
      var bdclbchart = echarts.init(document.getElementById('bdclbchart'))
      this.$http.post('/bms/bigData/queryYwCountByType', {
        "type": "bdclb",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        bdclbchart.setOption({
          title: {
            text: '业务统计((不动产类别)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['价格', '面积', '办件量', '套数']
          },
          xAxis: {
            data: res.listData.map(item => item.bdclb),
            axisLabel: {
              rotate: -60
            }
          },
          yAxis: [
            {
              type: 'value',
              name: '金额',
              position: 'left',
              axisLabel: {
                formatter: function (value, index) {
                  // value大于10000时除以10000并拼接万
                  if (value >= 10000) {
                    value = value / 10000 + "万";
                  } else if (value < 10000) {
                    value;
                  }
                  return value;
                }
              }
            },
            {
              type: 'value',
              name: '面积',
              position: 'right',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '办件量/套数',
              position: 'right',
            },
          ],

          series: [
            {
              name: '价格',
              type: 'bar',
              data: res.listData.map(item => item.zjg),
              yAxisIndex: 0,
              color: 'red'
            },
            {
              name: '面积',
              type: 'bar',
              data: res.listData.map(item => item.zmj),
              yAxisIndex: 1,
              color: 'rgb(63,218,213)'
            },
            {
              name: '套数',
              type: 'bar',
              data: res.listData.map(item => item.ts),
              yAxisIndex: 2,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'bar',
              data: res.listData.map(item => item.bjl),
              yAxisIndex: 2,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          bdclbchart.resize()
        })
      })

    },
    drawYt() {
      var ytchart = echarts.init(document.getElementById('ytchart'))
      this.$http.post('/bms/bigData/queryYwCountByType', {
        "type": "yt",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        ytchart.setOption({
          title: {
            text: '业务统计(房屋用途)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['价格', '面积', '办件量', '套数']
          },
          xAxis: {
            data: res.listData.map(item => item.yt),
            axisLabel: {
              rotate: -60
            }
          },
          yAxis: [
            {
              type: 'value',
              name: '金额',
              position: 'left',
              axisLabel: {
                formatter: function (value, index) {
                  // value大于10000时除以10000并拼接万
                  if (value >= 10000) {
                    value = value / 10000 + "万";
                  } else if (value < 10000) {
                    value;
                  }
                  return value;
                }
              }
            },
            {
              type: 'value',
              name: '面积',
              position: 'right',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '办件量/套数',
              position: 'right',
            },
          ],

          series: [
            {
              name: '价格',
              type: 'bar',
              data: res.listData.map(item => item.zjg),
              yAxisIndex: 0,
              color: 'red'
            },
            {
              name: '面积',
              type: 'bar',
              data: res.listData.map(item => item.zmj),
              yAxisIndex: 1,
              color: 'rgb(63,218,213)'
            },
            {
              name: '套数',
              type: 'bar',
              data: res.listData.map(item => item.ts),
              yAxisIndex: 2,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'bar',
              data: res.listData.map(item => item.bjl),
              yAxisIndex: 2,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          ytchart.resize()
        })
      })

    },
  },

}
</script>
<style scoped>
.flex {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
}
.mychart {
  width: 100%;
  height: 400px;
  position: relative;
}
.text {
  text-align: center;
}
.btn {
  position: absolute;
  right: 20%;
  top: 0;
}
.head {
  text-align: center;
  height: 50px;
  line-height: 50px;
  border: 1px solid rgba(0, 0, 0, 0.6);
}
.content {
  width: 400px;
  padding: 10px 20px;
  border: 1px solid rgba(0, 0, 0, 0.6);
}
</style>
