<template>
  <!--为echarts准备一个具备大小的容器dom-->
  <div id="main" class="mychart"></div>
  <!-- <div class="content">
    <v-app id="inspire">
      <v-card elevation="0">
        <v-tabs vertical>
          <v-tab>
            <v-icon left> mdi-poll </v-icon>
            柱状图
          </v-tab>
          <v-tab>
            <v-icon left> mdi-triangle-wave </v-icon>
            折线图
          </v-tab>
          <v-tab>
            <v-icon left> mdi-trending-up </v-icon>
            K线图
          </v-tab>
          <v-tab-item> 1 </v-tab-item>
          <v-tab-item> 2 </v-tab-item>
          <v-tab-item> 3 </v-tab-item>
        </v-tabs>
      </v-card>
    </v-app>
  </div> -->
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
    //柱状图
    drawPie(id) {
      //console.log(id);
      var charts = echarts.init(document.getElementById(id))
      window.addEventListener('resize', function () {
        charts.resize()
      })
      var option
      var app = {}
      const posList = [
        'left',
        'right',
        'top',
        'bottom',
        'inside',
        'insideTop',
        'insideLeft',
        'insideRight',
        'insideBottom',
        'insideTopLeft',
        'insideTopRight',
        'insideBottomLeft',
        'insideBottomRight',
      ]
      app.configParameters = {
        rotate: {
          min: -90,
          max: 90,
        },
        align: {
          options: {
            left: 'left',
            center: 'center',
            right: 'right',
          },
        },
        verticalAlign: {
          options: {
            top: 'top',
            middle: 'middle',
            bottom: 'bottom',
          },
        },
        position: {
          options: posList.reduce(function (map, pos) {
            map[pos] = pos
            return map
          }, {}),
        },
        distance: {
          min: 0,
          max: 100,
        },
      }
      app.config = {
        rotate: 90,
        align: 'left',
        verticalAlign: 'middle',
        position: 'insideBottom',
        distance: 15,
        onChange: function () {
          const labelOption = {
            rotate: app.config.rotate,
            align: app.config.align,
            verticalAlign: app.config.verticalAlign,
            position: app.config.position,
            distance: app.config.distance,
          }
          charts.setOption({
            series: [
              {
                label: labelOption,
              },
              {
                label: labelOption,
              },
              {
                label: labelOption,
              },
              {
                label: labelOption,
              },
            ],
          })
        },
      }
      const labelOption = {
        show: true,
        position: app.config.position,
        distance: app.config.distance,
        align: app.config.align,
        verticalAlign: app.config.verticalAlign,
        rotate: app.config.rotate,
        formatter: '{c}  {name|{a}}',
        fontSize: 16,
        rich: {
          name: {},
        },
      }
      option = {
        title: {
          text: '商品房业务统计',
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
          },
        },
        legend: {
          data: ['面积(㎡)', '均价(㎡/元)', '总价(万元)'],
        },
        toolbox: {
          show: true,
          orient: 'vertical',
          left: 'right',
          top: 'center',
          feature: {
            mark: { show: true },
            dataView: { show: true, readOnly: false },
            magicType: { show: true, type: ['line', 'bar', 'stack'] },
            restore: { show: true },
            saveAsImage: { show: true },
          },
        },
        xAxis: [
          {
            type: 'category',
            axisTick: { show: false },
            data: [
              '2013/6/1',
              '2013/6/2',
              '2013/6/3',
              '2013/6/4',
              '2013/6/5',
              '2013/6/6',
              '2013/6/7',
              '2013/6/8',
              '2013/6/9',
              '2013/6/10',
              '2013/6/11',
              '2013/6/12',
              '2013/6/13',
              '2013/6/14',
              '2013/6/15',
              '2013/6/16',
              '2013/6/17',
              '2013/6/18',
              '2013/6/19',
              '2013/6/20',
            ],
          },
        ],
        yAxis: [
          {
            type: 'value',
          },
        ],
        series: [
          {
            name: '面积(㎡)',
            type: 'bar',
            barGap: 0,
            label: labelOption,
            emphasis: {
              focus: 'series',
            },
            data: [25000, 15000, 9000, 12000, 13600, 21000, 13600,25000, 15000, 9000, 12000, 13600, 21000, 13600,25000, 15000,25000, 15000, 9000, 12000],
          },
          {
            name: '均价(㎡/元)',
            type: 'bar',
            label: labelOption,
            emphasis: {
              focus: 'series',
            },
            data: [13000, 14000, 15000, 16000, 14500, 13500, 15500,13000, 14000, 15000, 16000, 14500, 13500, 15500,13000, 14000,13000, 14000, 15000, 16000],
          },
          {
            name: '总价(万元)',
            type: 'bar',
            label: labelOption,
            emphasis: {
              focus: 'series',
            },
            data: [32500, 21000, 13500, 19200, 19720, 28350, 21080,32500, 21000, 13500, 19200, 19720, 28350, 21080,32500, 21000,32500, 21000, 13500, 19200],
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
<style lang="scss" scoped>
.mychart {
  width: 100vw;
  height: calc(100vh - 16px);
  padding: 16px 16px 24px 16px;
}
</style>
