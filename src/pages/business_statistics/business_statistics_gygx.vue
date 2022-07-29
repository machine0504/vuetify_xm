<template>
  <v-container>
    <v-row>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-select label="年份" v-model="year" :items="yearArr" item-text="name" item-value="value"></bit-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="drawChart">
          查询
        </v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <div id="tsChart" class="mychart"></div>
      </v-col>
      <v-col cols="12">
        <div id="mjChart" class="mychart"></div>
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
      year: '',
      yearArr: []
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
      var tsChart = echarts.init(document.getElementById('tsChart'))
      var mjChart = echarts.init(document.getElementById('mjChart'))
      this.$http.post('/bms/bigData/queryGqCountByYear', {
        "year": this.year,
      }).then(async res => {
        this.$loading.hide()
        tsChart.setOption({
          title: {
            text: '商品房套数供求月走势图'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['供应套数', '成交套数']
          },
          xAxis: {
            data: res.map(item => item.sj)
          },
          yAxis: [
            {
              type: 'value',
              name: '套数',
              position: 'left',
            },
          ],
          series: [
            {
              name: '供应套数',
              type: 'bar',
              data: res.map(item => item.gyts),
              color: '#1976D2'
            },
            {
              name: '成交套数',
              type: 'bar',
              data: res.map(item => item.cjts),
              color: 'rgb(63,218,213)'
            },
          ]
        })
        mjChart.setOption({
          title: {
            text: '商品房面积供求月走势图'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['供应面积', '成交面积']
          },
          xAxis: {
            data: res.map(item => item.sj)
          },
          yAxis: [
            {
              type: 'value',
              name: '面积',
              position: 'left',
            },
          ],
          series: [
            {
              name: '供应面积',
              type: 'bar',
              data: res.map(item => item.gymj),
              color: '#1976D2'
            },
            {
              name: '成交面积',
              type: 'bar',
              data: res.map(item => item.cjmj),
              color: 'rgb(63,218,213)'
            },
          ]
        })
        window.addEventListener('resize', () => {
          tsChart.resize()
          mjChart.resize()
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
