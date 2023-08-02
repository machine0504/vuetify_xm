<template>
  <!--为echarts准备一个具备大小的容器dom-->
  <div id="main" class="mychart"></div>
</template>
<script>
import * as echarts from 'echarts'
export default {
  name: '',
  data() {
    return {
      charts: '',
    }
  },
  methods: {
    //折线图
    drawPie(id) {
      //console.log(id);
      var charts = echarts.init(document.getElementById(id))
      var option
      option = {
        title: {
          text: '商品房业务统计',
        },
        tooltip: {
          trigger: 'axis',
        },
        legend: {
          data: ['面积(㎡)', '均价(㎡/元)', '总价(万元)'],
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true,
        },
        toolbox: {
          feature: {
            saveAsImage: {},
          },
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: ['2013/6/1', '2013/6/2', '2013/6/3', '2013/6/4', '2013/6/5', '2013/6/6', '2013/6/7'],
        },
        yAxis: {
          type: 'value',
        },
        series: [
          {
            name: '面积(㎡)',
            type: 'line',
            stack: 'Total',
            data: [25000, 15000, 9000, 12000, 13600, 21000, 13600],
          },
          {
            name: '均价(㎡/元)',
            type: 'line',
            stack: 'Total',
            data: [13000, 14000, 15000, 16000, 14500, 13500, 15500],
          },
          {
            name: '总价(万元)',
            type: 'line',
            stack: 'Total',
            data: [32500, 21000, 13500, 19200, 19720, 28350, 21080],
          },
        ],
      }
      option && charts.setOption(option)
    },
  },
  //调用
  mounted() {
    this.$nextTick(() => {
      this.drawPie('main')
    })
  },
}
</script>
<style scoped>
* {
  margin: 0.625rem;
  padding: 0;
  list-style: none;
}

.mychart {
  width: 100%;
  height: 100%;
}
</style>
