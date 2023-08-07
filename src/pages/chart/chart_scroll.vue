<template>
  <!--为echarts准备一个具备大小的容器dom-->
  <div>
    <dv-loading v-if="loading">加载中...</dv-loading>
    <div id="main" class="mychart"></div>
  </div>
</template>
<script>
import * as echarts from 'echarts'
export default {
  data() {
    return {
      loading: true,
      charts: '',
      option: null,
      timer: null,
    }
  },
  created() {
    this.$emit('newpage', true)
    let timeOut = setTimeout(() => {
      clearTimeout(timeOut)
      this.loading = false
    }, 3000)
    //轮询去查 报错不管
    // this.timer = setInterval(async () => {
    //   await this.$http
    //     .post(
    //       '/flinkStream/restSpfZxt',
    //       {},
    //       { errorHandle: false, bitload: false }
    //     )
    //     .then((res) => {
    //       this.refreshChart(res)
    //     })
    // }, 5 * 6000)
  },
  // destroyed() {
  //   clearInterval(this.timer)
  // },
  methods: {
    //柱状图
    drawPie(id) {
      //console.log(id);
      this.charts = echarts.init(document.getElementById(id), 'dark')
      window.addEventListener('resize', () => {
        this.charts.resize()
      })
      const data = [
        ['2023070100001', 116, '07:25:00'],
        ['2023070100002', 129, '08:25:00'],
        ['2023070100003', 135, '09:25:00'],
        ['2023070100004', 86, '10:25:00'],
        ['2023070100005', 73, '11:25:00'],
        ['2023070100006', 85, '12:25:00'],
        ['2023070100007', 73, '13:25:00'],
        ['2023070100008', 68, '14:25:00'],
        ['2023070100009', 92, '14:30:00'],
        ['2023070100010', 130, '14:31:00'],
        ['2023070100011', 245, '15:25:00'],
        ['2023070100012', 139, '15:29:00'],
        ['2023070100013', 115, '15:32:00'],
        ['2023070100014', 111, '16:25:00'],
        ['2023070100015', 309, '16:26:00'],
        ['2023070100016', 206, '16:28:00'],
        ['2023070100017', 137, '16:32:00'],
        ['2023070100018', 128, '16:35:00'],
        ['2023070100019', 85, '16:42:00'],
        ['2023070100020', 94, '16:46:00'],
        ['2023070100021', 71, '17:25:00'],
        ['2023070100022', 106, '18:25:00'],
        ['2023070100023', 84, '19:25:00'],
        ['2023070100024', 93, '20:25:00'],
        ['2023070100025', 85, '21:25:00'],
        ['2023070100026', 73, '22:25:00'],
        ['2023070100027', 83, '22:30:00'],
        ['2023070100028', 125, '22:45:00'],
        ['2023070100029', 107, '23:25:00'],
        ['2023070100030', 60, '23:28:00'],
      ]
      const dateList = data.map(function (item) {
        return item[0]
      })
      const valueList = data.map(function (item) {
        return item[1]
      })
      const timeList = data.map(function (item) {
        return item[2]
      })
      this.option = {
        // Make gradient line here
        visualMap: [
          {
            show: false,
            type: 'continuous',
            seriesIndex: 0,
            min: 0,
            max: 400,
          },
          {
            show: false,
            type: 'continuous',
            seriesIndex: 1,
            dimension: 0,
            min: 0,
            max: dateList.length - 1,
          },
        ],
        title: [
          {
            left: 'center',
            text: '当日业务编号-成交价格-成交时间',
            top: 16,
          },
          //   {
          //     top: '55%',
          //     left: 'center',
          //     text: '业务编号-成交时间',
          //   },
        ],
        tooltip: {
          trigger: 'axis',
        },
        xAxis: [
          {
            data: dateList,
          },
          {
            data: timeList,
            // gridIndex: 1,
          },
        ],
        yAxis: [
          {
            axisLabel: {
              formatter: '{value} 万元',
            },
          },
          {
            axisLabel: {
              formatter: '{value} 万元',
            },
          },
        ],
        toolbox: {
          feature: {
            // dataView: { show: true, readOnly: false },
            // restore: { show: true },
            myTool1: {
              show: true,
              title: '点击还原',
              icon: 'image://https://echarts.apache.org/zh/images/favicon.png',
              onclick: () => {
                this.$router.push('/chart')
              },
            },
            // saveAsImage: { show: true },
          },
        },
        // grid: [
        //   {
        //     bottom: '60%',
        //   },
        //   {
        //     top: '60%',
        //   },
        // ],
        series: [
          {
            type: 'line',
            showSymbol: false,
            data: valueList,
          },
          {
            type: 'line',
            showSymbol: false,
            data: valueList,
            xAxisIndex: 1,
            yAxisIndex: 1,
          },
        ],
      }
      this.option && this.charts.setOption(this.option)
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
<style lang="scss" scoped>
.mychart {
  width: 100vw;
  height: 100vh;
}
</style>