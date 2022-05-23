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
        <bit-select noDefault label="类别" v-model="classification" :items="classificationArr" item-text="name" item-value="value"></bit-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getData">
          查询
        </v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" sm="12" md="6" lg="4">
        <div id="taoshuchart" class="mychart"></div>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <div id="mianjichart" class="mychart"></div>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <div id="jiagechart" class="mychart"></div>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="6">
        <div id="junjiachart" class="mychart"></div>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="6">
        <div id="mianjijunjiachart" class="mychart"></div>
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
      charts: '',
      startTime: '',
      endTime: '',
      classification: '',
      classificationArr: [{
        name: '存量房',
        value: '存量房转移：网签资管备案|收款|登记新建'
      }, {
        name: '商品房',
        value: '商品期房转移：网签资管备案|收款|预告登记新建'
      }],
      qxList: []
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
    // this.qxList = JSON.parse(localStorage.getItem('allXZQH'))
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
      this.drawZhuzhuangtu()
      if (this.classification) {
        this.drawZhexiantu()
      }
      this.drawZhexianzhuzhuangtu()
    },
    drawZhuzhuangtu() {
      var taoshuchart = echarts.init(document.getElementById('taoshuchart'))
      var mianjichart = echarts.init(document.getElementById('mianjichart'))
      var jiagechart = echarts.init(document.getElementById('jiagechart'))
      this.$http.post('/bms/bigData/querySumTsCjjgJzmjByDay', {
        "llywmc": this.classification,
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        //套数
        taoshuchart.setOption({
          title: {
            text: this.classification.indexOf('期房') != -1 ? '商品房套数走势图' : '存量房套数走势图'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.map(item => item.wcsj)
          },
          yAxis: {
            type: 'value'
          },
          series: [
            {
              name: '套数',
              type: 'bar',
              data: res.map(item => item.ts),
              color: 'rgb(25,118,210)'
            },
          ]
        })
        window.addEventListener('resize', () => {
          taoshuchart.resize()
        })
        //面积
        mianjichart.setOption({
          title: {
            text: this.classification.indexOf('期房') != -1 ? '商品房面积走势图' : '存量房面积走势图'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.map(item => item.wcsj)
          },
          yAxis: {
            type: 'value'
          },
          series: [
            {
              name: '面积',
              type: 'bar',
              data: res.map(item => item.mj),
              color: 'rgb(25,118,210)'
            },
          ]
        })
        window.addEventListener('resize', () => {
          mianjichart.resize()
        })
        //价格
        jiagechart.setOption({
          title: {
            text: this.classification.indexOf('期房') != -1 ? '商品房价格走势图' : '存量房价格走势图'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.map(item => item.wcsj)
          },
          yAxis: {
            type: 'value',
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
          series: [
            {
              name: '价格',
              type: 'bar',
              data: res.map(item => item.jg),
              color: 'rgb(25,118,210)'
            },
          ]
        })
        window.addEventListener('resize', () => {
          jiagechart.resize()
        })
      })

    },
    drawZhexiantu() {
      var junjiachart = echarts.init(document.getElementById('junjiachart'))
      this.$http.post('/bms/bigData/queryAvgByMounth', {
        "llywmc": this.classification,
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        //均价
        junjiachart.setOption({
          title: {
            text: this.classification.indexOf('期房') != -1 ? '商品房均价走势图' : '存量房均价走势图'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.map(item => item.wcsj)
          },
          yAxis: {
            type: 'value',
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
          series: [
            {
              name: '均价',
              type: 'line',
              data: res.map(item => item.cjjj),
              color: 'rgb(25,118,210)'
            },
          ]
        })
        window.addEventListener('resize', () => {
          junjiachart.resize()
        })
      })

    },
    drawZhexianzhuzhuangtu() {
      var mianjijunjiachart = echarts.init(document.getElementById('mianjijunjiachart'))
      this.$http.post('/bms/bigData/queryCountMjAvgJgByMounthXzqh', {
        "llywmc": "存量房买卖抵(买卖)",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        //均价面积
        mianjijunjiachart.setOption({
          title: {
            text: '各区划均价面积对比图'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.map(item => item.qxmc)
          },
          yAxis: [
            {
              type: 'value',
              name: '均价',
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
            },
          ],

          series: [
            {
              name: '均价',
              type: 'line',
              data: res.map(item => item.mpjj),
              yAxisIndex: 0,
              color: 'rgb(63,218,213)'
            },
            {
              name: '面积',
              type: 'bar',
              data: res.map(item => item.cjmj),
              yAxisIndex: 1,
              color: 'rgb(25,118,210)'
            },
          ]
        })
        window.addEventListener('resize', () => {
          mianjijunjiachart.resize()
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
}
</style>
