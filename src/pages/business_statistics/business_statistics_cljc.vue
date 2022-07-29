<template>
  <v-container>
    <v-row>
      <v-row v-if="isXingtai">
        <v-col cols="12" sm="12" md="6" lg="6">
          <v-menu ref="menu" v-model="menu" :close-on-content-click="false" :return-value.sync="date" transition="scale-transition" offset-y max-width="290px" min-width="auto">
            <template v-slot:activator="{ on, attrs }">
              <v-text-field v-model="date" label="请选择日期" prepend-icon="mdi-calendar" readonly v-bind="attrs" v-on="on"></v-text-field>
            </template>
            <v-date-picker v-model="date" type="month" no-title scrollable>
              <v-spacer></v-spacer>
              <v-btn text color="primary" @click="menu = false">
                取消
              </v-btn>
              <v-btn text color="primary" @click="drawXingtai">
                查询
              </v-btn>
            </v-date-picker>
          </v-menu>
        </v-col>
      </v-row>
      <v-col cols="12" sm="12" md="6" lg="6" v-if="!isXingtai">
        <div id="tsChart" class="mychart"></div>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="6" v-if="!isXingtai">
        <div id="mjChart" class="mychart"></div>
      </v-col>
      <v-col cols="12" sm="12" md="12" lg="12" v-if="isXingtai">
        <div id="tsChart" class="mychart"></div>
      </v-col>
      <v-col cols="12" sm="12" md="12" lg="12" v-if="isXingtai">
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
      isXingtai: window.baseConfig.versionType.indexOf('邢台') != -1,
      date: '',
      menu: false,
      charts: '',
    }
  },
  mounted() {
    document.documentElement.scrollTop = document.body.scrollTop = 0
    if (!this.isXingtai) {
      this.drawChart()
    }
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
    drawXingtai() {
      this.$loading.show()
      var tsChart = echarts.init(document.getElementById('tsChart'))
      var mjChart = echarts.init(document.getElementById('mjChart'))
      this.$http.post('/bms/bigData/querySpfClCountByDate', {
        "date": this.date,
      }).then(async res => {
        this.$loading.hide()
        tsChart.setOption({
          title: {
            text: '邢台市各区县商品房库存量及商品房去化周期'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.map(item => item.qxmc)
          },
          yAxis: [
            {
              type: 'value',
              name: '套数',
              position: 'left',
            },
            {
              type: 'value',
              name: '面积',
              position: 'right',
            },
            {
              type: 'value',
              name: '去化周期',
              position: 'left',
              offset: 80
            },
          ],
          series: [
            {
              name: '商品房库存量总面积',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.clzmj),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
              yAxisIndex: 1,
            },
            {
              name: '商品房库存量住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总面积',
              data: res.map(item => item.clzzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 1,
            },
            {
              name: '商品房库存量非住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总面积',
              data: res.map(item => item.clfzzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 1,
            },
            {
              name: '商品房库存量总套数',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.clzts),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
              yAxisIndex: 0,
            },
            {
              name: '商品房库存量住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总套数',
              data: res.map(item => item.clzzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 0,
            },
            {
              name: '商品房库存量非住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总套数',
              data: res.map(item => item.clfzzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 0,
            },
            {
              name: '商品房库存量总套数去化周期',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.ztsqhzq),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房库存量住宅套数去化周期',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总套数去化周期',
              data: res.map(item => item.zztsqhzq),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房库存量非住宅套数去化周期',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总套数去化周期',
              data: res.map(item => item.fzztsqhzq),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房库存量总面积去化周期',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.zmjqhzq),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房库存量住宅面积去化周期',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总面积去化周期',
              data: res.map(item => item.zzmjqhzq),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房库存量非住宅面积去化周期',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总面积去化周期',
              data: res.map(item => item.fzzmjqhzq),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 2,
            },
          ]
        });
        window.addEventListener('resize', () => {
          tsChart.resize()
        })
      })
      this.$http.post('/bms/bigData/querySpfClTbHbCountByDate', {
        "date": this.date,
      }).then(async res => {
        this.$loading.hide()
        mjChart.setOption({
          title: {
            text: '邢台市各区县商品房库存量及商品房去化周期同、环比'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.map(item => item.qxmc)
          },
          yAxis: [
            {
              type: 'value',
              name: '比值',
              position: 'left',
            },
          ],
          series: [
            {
              name: '商品房库存量总面积同比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.zmjTb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '商品房库存量住宅面积同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总面积同比',
              data: res.map(item => item.zzmjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房库存量非住宅面积同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总面积同比',
              data: res.map(item => item.fzzmjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房库存量总面积环比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.zmjHb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '商品房库存量住宅面积环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总面积环比',
              data: res.map(item => item.zzmjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房库存量非住宅面积环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总面积环比',
              data: res.map(item => item.fzzmjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房库存量总套数同比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.ztsTb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '商品房库存量住宅套数同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总套数同比',
              data: res.map(item => item.zztsTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房库存量非住宅套数同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总套数同比',
              data: res.map(item => item.fzztsTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房库存量总套数环比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.ztsHb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '商品房库存量住宅套数环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总套数环比',
              data: res.map(item => item.zztsHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房库存量非住宅套数环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房库存量总套数环比',
              data: res.map(item => item.fzztsHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },

            {
              name: '商品房总面积去化周期同比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.zmjQhzqTb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '商品房住宅面积去化周期同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房总面积去化周期同比',
              data: res.map(item => item.zzmjQhzqTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房非住宅面积去化周期同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房总面积去化周期同比',
              data: res.map(item => item.fzzmjQhzqTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房总面积去化周期环比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.zmjQhzqHb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '商品房住宅面积去化周期环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房总面积去化周期环比',
              data: res.map(item => item.zzmjQhzqHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房非住宅面积去化周期环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房总面积去化周期环比',
              data: res.map(item => item.fzzmjQhzqHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房总套数去化周期同比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.ztsQhzqTb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '商品房住宅套数去化周期同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房总套数去化周期同比',
              data: res.map(item => item.zztsQhzqTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房非住宅套数去化周期同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房总套数去化周期同比',
              data: res.map(item => item.fzztsQhzqTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房总套数去化周期环比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.ztsQhzqHb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '商品房住宅套数去化周期环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房总套数去化周期环比',
              data: res.map(item => item.zztsQhzqHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房非住宅套数去化周期环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房总套数去化周期环比',
              data: res.map(item => item.fzztsQhzqHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
          ]
        });
        window.addEventListener('resize', () => {
          mjChart.resize()
        })
      })
    }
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
