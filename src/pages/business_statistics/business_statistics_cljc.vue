<template>
  <v-container>
    <v-row>
      <v-col cols="12" sm="12" md="6" lg="6">
        <div id="tsChart" class="mychart"></div>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="6">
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
    }
  },
  mounted() {
    this.drawChart()
  },
  methods: {
    drawChart() {
      this.$loading.show()
      var tsChart = echarts.init(document.getElementById('tsChart'))
      var mjChart = echarts.init(document.getElementById('mjChart'))
      this.$http.post('/bms/bigData/queryClCountByNow', {
        "type": '商品房',
      }).then(async res => {
        this.$loading.hide()
        tsChart.setOption({
          title: {
            text: '商品房交易套数占比',
            left: 'center'
          },
          tooltip: {
            trigger: 'item'
          },
          legend: {
            orient: 'vertical',
            left: 'left',
          },
          series: [
            {
              name: '套数',
              type: 'pie',
              radius: '50%',
              data: [
                { value: res[0].clts, name: '存量套数' },
                { value: res[0].jyts, name: '交易套数' },
              ],
              emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
              }
            }
          ]
        });
        mjChart.setOption({
          title: {
            text: '商品房交易面积占比',
            left: 'center'
          },
          tooltip: {
            trigger: 'item'
          },
          legend: {
            orient: 'vertical',
            left: 'left',
          },
          series: [
            {
              name: '面积',
              type: 'pie',
              radius: '50%',
              data: [
                { value: res[0].clmj, name: '存量面积' },
                { value: res[0].jymj, name: '交易面积' },
              ],
              emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
              }
            }
          ]
        });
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
