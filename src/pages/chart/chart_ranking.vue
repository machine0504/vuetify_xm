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
    console.log(this.$route.query.title)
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
      this.timer = setInterval(async () => {
        await this.$http
          .post(
            'flinkStream/restKfqyCount',
            {},
            { errorHandle: false, bitload: false }
          )
          .then((res) => {
            //排序 大的放在后面
            res.sort((a, b) => {
              return a.count - b.count
            })
            let companyData = {
              name: [],
              value: [],
            }
            res.forEach((v) => {
              companyData.name.push(v.dwqch)
              companyData.value.push(v.count)
            })
            this.option = {
              color: '#5470C6',
              title: {
                text: '开发企业排行',
                top: 16,
              },
              tooltip: {
                trigger: 'axis',
                axisPointer: {
                  type: 'shadow',
                },
              },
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
              legend: {
                top: 16,
                data: ['成交套数'],
                textStyle: {
                  color: '#fff',
                },
              },
              grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true,
              },
              xAxis: {
                type: 'value',
                boundaryGap: [0, 0.01],
              },
              yAxis: {
                type: 'category',
                data: companyData.name,
              },
              series: [
                {
                  name: '成交套数',
                  type: 'bar',
                  data: companyData.value,
                },
              ],
            }
            this.option && this.charts.setOption(this.option)
          })
      }, 5000)
    },
  },
  destroyed(){
    clearInterval(this.timer)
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