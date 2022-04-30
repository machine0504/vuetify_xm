<template>
  <div class="flex">
    <div id="chart1" class="mychart"></div>
  </div>
</template>
<script>
import echarts from 'echarts'
export default {
  name: '',
  data() {
    return {
      charts: ''
    }
  },
  mounted() {
    this.$nextTick(function () {
      this.drawPie()
    })
  },
  methods: {
    drawPie() {
      var charts = echarts.init(document.getElementById('chart1'))
      let arr = [
        {
          'sun(jzmj)': 112.9,
          'wcsj': "2021-04-15",
          'count(jyywzmzshm)': 2,
          'sum(cjjg)': 1030000.0,
        },
        {
          'sun(jzmj)': 369.73,
          'wcsj': "2021-03-30",
          'count(jyywzmzshm)': 4,
          'sum(cjjg)': 4350000.0,
        },
        {
          'sun(jzmj)': 76.93,
          'wcsj': "2021-04-25",
          'count(jyywzmzshm)': 1,
          'sum(cjjg)': 2300000.0,
        },
      ]
      charts.setOption({
        title: {
          text: '统计'
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: ['建筑面积', '成交价格', '数量']
        },
        xAxis: {
          data: arr.map(item => item.wcsj)
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            name: '建筑面积',
            type: 'line',
            stack: '总量',
            data: arr.map(item => item['sun(jzmj)'])
          },
          {
            name: '成交价格',
            type: 'line',
            stack: '总量',
            data: arr.map(item => item['sum(cjjg)'])
          },
          {
            name: '数量',
            type: 'line',
            stack: '总量',
            data: arr.map(item => item['count(jyywzmzshm)'])
          },
        ]
      })
    }
  },

}
</script>
<style scoped>
* {
  margin: 0.625rem;
  padding: 0;
  list-style: none;
}
.flex {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
}
.mychart {
  width: 600px;
  height: 400px;
}
</style>
