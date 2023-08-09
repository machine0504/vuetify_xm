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
      let data = [
        {
          name: '射阳县',
          value: 25,
        },
        {
          name: '亭湖区',
          value: 56,
        },
        {
          name: '盐都区',
          value: 78,
        },
        {
          name: '大丰区',
          value: 34,
        },
        {
          name: '东台市',
          value: 26,
        },
      ]
      //数组排序
      data.sort((a, b) => {
        return b.value - a.value
      })
      const dataList = data.map(function (item) {
        return item.name
      })
      this.option = {
        title: {
          text: '区县交易占比环图',
          top: 16,
        },
        toolbox: {
          show: true,
          feature: {
            mark: { show: true },
            dataView: { show: true, readOnly: false },
            myTool1: {
              show: true,
              title: '点击还原',
              icon: 'image://https://echarts.apache.org/zh/images/favicon.png',
              onclick: () => {
                this.$router.push('/chart')
              },
            },
          },
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b}: {c}万元 ({d}%)',
        },
        legend: {
          top: 16,
          data: dataList,
        },
        series: [
          {
            name: '区县交易占比',
            type: 'pie',
            selectedMode: 'single',
            radius: [0, '30%'],
            label: {
              position: 'inner',
              fontSize: 14,
            },
            labelLine: {
              show: false,
            },
          },
          {
            name: '区县交易占比',
            type: 'pie',
            radius: ['45%', '60%'],
            labelLine: {
              length: 30,
            },
            label: {
              formatter: '{a|{a}}{abg|}\n{hr|}\n  {b|{b}：}{c}  {per|{d}%}  ',
              backgroundColor: '#F6F8FC',
              borderColor: '#8C8D8E',
              borderWidth: 1,
              borderRadius: 4,
              rich: {
                a: {
                  color: '#6E7079',
                  lineHeight: 22,
                  align: 'center',
                },
                hr: {
                  borderColor: '#8C8D8E',
                  width: '100%',
                  borderWidth: 1,
                  height: 0,
                },
                b: {
                  color: '#4C5058',
                  fontSize: 14,
                  fontWeight: 'bold',
                  lineHeight: 33,
                },
                per: {
                  color: '#fff',
                  backgroundColor: '#4C5058',
                  padding: [3, 4],
                  borderRadius: 4,
                },
              },
            },
            data: data,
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