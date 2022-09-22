<template>
  <v-container>
    <v-row>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-date label="结束时间" v-model="endTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="drawChart">
          查询
        </v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <div id="chart" class="mychart"></div>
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
      endTime: '',
    }
  },
  mounted() {
    document.documentElement.scrollTop = document.body.scrollTop = 0
    this.initYear()
  },
  methods: {
    initYear() {
      let now_year = new Date().getFullYear();
      let arr = []
      for (let i = 2000; i <= now_year; i++) {
        arr.push({
          name: i,
          value: i
        })
      }
      this.yearArr = arr.reverse()
    },
    drawChart() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('chart'))
      this.$http.post('/bms/bigData/querySpfkcQh', {
        "endDateStr": this.endTime,
        "qxmc": ""
      }).then(async res => {
        this.$loading.hide()
        chart.setOption({
          title: {
            text: '去化能力及去化周期'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['供应套数', '成交套数']
          },
          xAxis: {
            data: res.map(item => item[0])
          },
          yAxis: [
            {
              type: 'value',
              name: '总量',
              position: 'left',
            },
            {
              type: 'value',
              name: '月平均量',
              position: 'left',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '去化周期',
              position: 'right',
            },
          ],
          series: [
            {
              name: '总量',
              type: 'bar',
              data: res.map(item => item[16].replace('qh:', '')),
              color: '#1976D2',
              yAxisIndex: 0,
            },
            {
              name: '月平均量',
              type: 'bar',
              data: res.map(item => item[15].replace('qh:', '')),
              color: 'rgb(63,218,213)',
              yAxisIndex: 1,
            },
            {
              name: '去化周期',
              type: 'bar',
              data: res.map(item => item[17]),
              color: '#299E58',
              yAxisIndex: 2,
            },
          ]
        })
        window.addEventListener('resize', () => {
          chart.resize()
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
  height: 600px;
}
</style>
