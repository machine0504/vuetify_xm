<template>
  <div id="rose-chart" @click="goPage">
    <div class="rose-chart-title">成交面积</div>
    <!-- <dv-charts :option="option" /> -->
    <div id="mj" style="width:100%;height:100%;margin-top:-20px;"></div>
    <!-- <dv-active-ring-chart :config="BtObj" style="width: 300px; height: 300px" /> -->
  </div>
</template>

<script>
import * as echarts from 'echarts'
export default {
  name: 'RoseChartMJ',
  data() {
    return {
      charts: null,
      option: {},
      timer: null,
      listArr: {
        xAxis: [],
        series1: [],
      },
    }
  },
  methods: {
    goPage() {
      this.$router.push('/chart_mj_qt')
    },
    //数据处理
    getDataSet(res) {
      this.listArr = {
        xAxis: [],
        series1: [],
      },
        res.forEach((v) => {
          this.listArr.xAxis.push(v.wcsj)
          this.listArr.series1.push(parseInt(Math.floor(v.jzmj)))
        })
    },
    drawPie(id) {
      this.charts = echarts.init(document.getElementById(id))
      window.addEventListener('resize', () => {
        this.charts.resize()
      })
      this.$http.post('/flinkStream/restSpfZxt', {}, { errorHandle: false, bitload: false })
        .then((res) => {
          this.getDataSet(res)
          this.option = {
            tooltip: {
              trigger: 'axis',
              // axisPointer: {
              //   type: 'cross',
              // },
            },
            grid: {
              containLabel: true
            },
            xAxis: [
              {
                type: 'category',
                axisLabel: {
                  textStyle: {
                    color: '#fff',
                  },
                },
                axisTick: {
                  alignWithLabel: true,
                },
                // prettier-ignore
                data: this.listArr.xAxis,
              },
            ],
            yAxis: [
              {
                type: 'value',
                position: 'left',
                alignTicks: true,
                axisLine: {
                  show: true,
                  lineStyle: {
                    color: '#EE6666',
                  },
                },
                axisLabel: {
                  formatter: '{value}㎡',
                },
              },
            ],
            series: [
              {
                name: '建筑面积',
                type: 'bar',
                data: this.listArr.series1,
                color: '#EE6666',
                barMaxWidth: 40,
              },
            ],
          }
          this.option && this.charts.setOption(this.option)
        })
    },
  },
  mounted() {
    this.drawPie('mj')
  },
}
</script>

<style lang="scss" scoped>
#rose-chart {
  width: 23%;
  height: 100%;
  // background-color: rgba(6, 30, 93, 0.5);
  border: 2px solid rgba(1, 153, 209, 0.5);
  border-radius: 15px;
  box-sizing: border-box;
  cursor: pointer;

  .rose-chart-title {
    height: 50px;
    font-weight: bold;
    text-indent: 20px;
    font-size: 20px;
    display: flex;
    align-items: center;
  }

  // .dv-charts-container {
  //   height: calc('100% - 50px');
  // }
}
</style>