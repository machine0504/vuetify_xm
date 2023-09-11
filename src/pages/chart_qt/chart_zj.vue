<template>
  <!--为echarts准备一个具备大小的容器dom-->
  <div>
    <dv-loading v-if="loading">加载中...</dv-loading>
    <div id="main" class="mychart"></div>
  </div>
</template>
<script>
import * as echarts from 'echarts'
const colors = ['#5470C6', '#91CC75', '#EE6666', '#5C7BD9']
export default {
  name: '',
  data() {
    return {
      loading: true,
      charts: '',
      option: null,
      timer: null,
      listArr: {
        xAxis: [],
        series1: [],
        series2: [],
        series3: [],
        series4: [],
      },
    }
  },
  created() {
    this.$emit('newpage', true)
    let timeOut = setTimeout(() => {
      clearTimeout(timeOut)
      this.loading = false
    }, 3000);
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
  destroyed() {
    clearInterval(this.timer)
  },
  methods: {
    refreshChart(obj) {
      if (obj) {
        var time = this.getNowTime()
        this.listArr.xAxis.push(time)
        this.option.xAxis.data = this.listArr.xAxis
        this.listArr.series1.push(obj.pjjg)
        this.option.series[0].data = this.listArr.series1
        this.listArr.series2.push(obj.cjjg * 10000)
        this.option.series[1].data = this.listArr.series2
        this.listArr.series3.push(obj.jzmj)
        this.option.series[2].data = this.listArr.series3
        this.charts.setOption(this.option)
        this.$forceUpdate()
      }
    },
    //数据处理
    getDataSet(res) {
      this.listArr = {
        xAxis: [],
        series1: [],
        series2: [],
        series3: [],
        series4: [],
      },
        res.forEach((v) => {
          this.listArr.xAxis.push(v.wcsj)
          this.listArr.series1.push(parseInt(Math.floor(v.pjjg)))
          this.listArr.series2.push((v.cjjg / 10000).toFixed(1))
          this.listArr.series3.push(parseInt(Math.floor(v.jzmj)))
          this.listArr.series4.push(parseInt(Math.random(10) * 10))
        })
      // this.$forceUpdate()
    },
    //时间转换
    getNowTime() {
      var date = new Date()
      //年 getFullYear()：四位数字返回年份
      var year = date.getFullYear() //getFullYear()代替getYear()
      //月 getMonth()：0 ~ 11
      var month = date.getMonth() + 1
      //日 getDate()：(1 ~ 31)
      var day = date.getDate()
      //时 getHours()：(0 ~ 23)
      var hour = date.getHours()
      //分 getMinutes()： (0 ~ 59)
      var minute = date.getMinutes()
      //秒 getSeconds()：(0 ~ 59)
      var second = date.getSeconds()
      var time =
        year +
        '-' +
        this.addZero(month) +
        '-' +
        this.addZero(day) +
        ' ' +
        this.addZero(hour) +
        ':' +
        this.addZero(minute) +
        ':' +
        this.addZero(second)
      //   return time
      return time
    },
    //小于10的拼接上0字符串
    addZero(s) {
      return s < 10 ? '0' + s : s
    },
    //柱状图
    drawPie(id) {
      //   console.log(id);
      this.charts = echarts.init(document.getElementById(id), 'dark')
      window.addEventListener('resize', () => {
        this.charts.resize()
      })
      this.timer = setInterval(async () => {
        await this.$http.post('/flinkStream/restSpfZxt', {}, { errorHandle: false, bitload: false })
          .then((res) => {
            //   this.refreshChart(res)
            this.getDataSet(res)
            this.option = {
              title: {
                text: '汇总走势图',
                textStyle: {
                  color: '#fff',
                },
              },
              color: colors,
              tooltip: {
                trigger: 'axis',
                axisPointer: {
                  type: 'cross',
                },
              },
              grid: {
                right: '20%',
              },
              toolbox: {
                feature: {
                  // dataView: { show: true, readOnly: false },
                  // restore: { show: true },
                  myTool1: {
                    show: true,
                    title: '点击还原',
                    icon: 'image://./img/pageMin.png',
                    onclick: () => {
                      this.$router.push('/chart_qt')
                    },
                  },
                  // saveAsImage: { show: true },
                },
              },
              legend: {
                data: ['成交均价', '成交总价', '成交面积', '成交套数'],
                textStyle: {
                  color: '#fff',
                },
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
                  name: '成交均价',
                  position: 'right',
                  alignTicks: true,
                  axisLine: {
                    show: true,
                    lineStyle: {
                      color: colors[0],
                    },
                  },
                  axisLabel: {
                    formatter: '{value}元/㎡',
                  },
                },
                {
                  type: 'value',
                  name: '成交总价',
                  position: 'right',
                  alignTicks: true,
                  offset: 80,
                  axisLine: {
                    show: true,
                    lineStyle: {
                      color: colors[1],
                    },
                  },
                  axisLabel: {
                    formatter: '{value}万元',
                  },
                },
                {
                  type: 'value',
                  // max:5000,
                  // splitNumber:10,
                  name: '成交面积',
                  position: 'left',
                  offset: 50,
                  alignTicks: true,
                  axisLine: {
                    show: true,
                    lineStyle: {
                      color: colors[2],
                    },
                  },
                  axisLabel: {
                    formatter: '{value}㎡',
                  },
                },
                {
                  type: 'value',
                  // max:5000,
                  // splitNumber:10,
                  name: '成交套数',
                  position: 'left',
                  alignTicks: true,
                  axisLine: {
                    show: true,
                    lineStyle: {
                      color: colors[3],
                    },
                  },
                  axisLabel: {
                    formatter: '{value}套',
                  },
                },
              ],
              dataZoom: [
                {
                  type: 'inside',
                  start: 25,
                  end: 100,
                },
                {
                  show: true,
                  type: 'slider',
                  // top: '90%',
                  start: 50,
                  end: 100,
                },
              ],
              series: [
                {
                  name: '成交均价',
                  type: 'line',
                  data: this.listArr.series1,
                  color: colors[0],
                },
                {
                  name: '成交总价',
                  type: 'line',
                  yAxisIndex: 1,
                  data: this.listArr.series2,
                  color: colors[1],
                },
                {
                  name: '成交面积',
                  type: 'bar',
                  yAxisIndex: 2,
                  data: this.listArr.series3,
                  color: colors[2],
                },
                {
                  name: '成交套数',
                  type: 'bar',
                  yAxisIndex: 3,
                  data: this.listArr.series4,
                  color: colors[3],
                },
              ],
            }
            this.option && this.charts.setOption(this.option)
          })
      }, 5000)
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
