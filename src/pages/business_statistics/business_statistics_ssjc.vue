<template>
  <v-container>
    <v-row>
      <v-col cols="12" sm="12" md="6" lg="4" v-if="isXingtai">
        <bit-date label="开始时间" v-model="startTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4" v-if="isXingtai">
        <bit-date label="结束时间" v-model="endTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4" v-if="!isXingtai">
        <bit-select label="类别" v-model="classification" :items="classificationArr" item-text="name" item-value="value"></bit-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-select label="统计方式" v-model="type" :items="typeArr" item-text="name" item-value="value"></bit-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="drawChart" v-if="!isXingtai">
          查询
        </v-btn>
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="drawXingTaiChart" v-if="isXingtai">
          查询
        </v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <div id="chart" class="mychart"></div>
      </v-col>
    </v-row>
    <v-row v-if="isXingtai">
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-select label="年份" v-model="year" :items="yearArr" item-text="name" item-value="value"></bit-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="drawXingTaiChart1">
          查询
        </v-btn>
      </v-col>
    </v-row>
    <v-row v-if="isXingtai">
      <v-col cols="12">
        <div id="chart1" class="mychart"></div>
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
      startTime: '',
      endTime: '',
      charts: '',
      yearDate: '',
      monthDate: '',
      currentDate: '',
      classification: '',
      classificationArr: [{
        name: '存量房',
        value: '存量房'
      }, {
        name: '商品房',
        value: '商品房'
      }],
      type: '',
      typeArr: [],
      year: '',
      yearArr: []
    }
  },
  watch: {
    startTime(val, oldVal) {
      if (this.endTime) {
        if (new Date(val).getTime() > new Date(this.endTime).getTime()) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$message.error(`开始时间不能晚于结束时间!`);
          })
        }
      }
    },
    endTime(val, oldVal) {
      if (this.startTime) {
        if (new Date(val).getTime() < new Date(this.startTime).getTime()) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$message.error(`结束时间不能早于开始时间!`);
          })
        }
      }
    }
  },
  mounted() {
    document.documentElement.scrollTop = document.body.scrollTop = 0
    if (this.isXingtai) {
      this.initYear()
      this.typeArr = [
        {
          name: '日',
          value: 'day'
        }, {
          name: '月',
          value: 'month'
        }, {
          name: '年',
          value: 'year'
        }]
    } else {
      this.typeArr = [{
        name: '月',
        value: '月'
      }, {
        name: '年',
        value: '年'
      }]
    }
    this.getCurrentDate()
  },
  methods: {
    initYear() {
      let now_year = new Date().getFullYear();
      let arr = []
      for (let i = 2000; i <= now_year; i++) {
        arr.push({
          name: i,
          value: i
        })
      }
      this.yearArr = arr.reverse()
    },
    async getCurrentDate() {
      this.now_year = new Date().getFullYear();
      this.now_month = new Date().getMonth() + 1;
      this.now_day = new Date().getDate();
      //now_time 当前日期
      let now_time = "";
      let year_time = "";
      let month_time = "";
      now_time += this.now_year;
      if (this.now_month < 10) {
        now_time += '-0' + this.now_month;
        if (this.now_day < 10) {
          now_time += '-0' + this.now_day;
        } else {
          now_time += '-' + this.now_day;
        }
      } else {
        now_time += '-' + this.now_month;
        if (this.now_day < 10) {
          now_time += '-0' + this.now_day;
        } else {
          now_time += '-' + this.now_day;
        }
      }
      this.currentDate = now_time
      year_time += this.now_year - 1
      if (this.now_month < 10) {
        year_time += '-0' + this.now_month;
        if (this.now_day < 10) {
          year_time += '-0' + this.now_day;
        } else {
          year_time += '-' + this.now_day;
        }
      } else {
        year_time += '-' + this.now_month;
        if (this.now_day < 10) {
          year_time += '-0' + this.now_day;
        } else {
          year_time += '-' + this.now_day;
        }
      }
      this.yearDate = year_time
      month_time += this.now_year
      if (this.now_month < 10) {
        month_time += '-0' + (this.now_month - 1);
        if (this.now_day < 10) {
          month_time += '-0' + this.now_day;
        } else {
          month_time += '-' + this.now_day;
        }
      } else {
        month_time += '-' + (this.now_month - 1);
        if (this.now_day < 10) {
          month_time += '-0' + this.now_day;
        } else {
          month_time += '-' + this.now_day;
        }
      }
      this.monthDate = month_time
    },
    drawChart() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('chart'))
      this.$http.post(this.type == '月' ? '/bms/bigData/querySsDayCountByFwType' : '/bms/bigData/querySsMonthCountByFwType', {
        "type": this.classification,
        "beginTime": this.type == '月' ? this.monthDate : this.yearDate,
        "endTime": this.currentDate
      }).then(async res => {
        this.$loading.hide()
        if (this.classification == '存量房') {
          chart.setOption({
            title: {
              text: '存量房上市套数面积均价走势图'
            },
            tooltip: {
              trigger: 'axis'
            },
            legend: {
              data: ['均价', '套数', '面积']
            },
            xAxis: {
              data: res.map(item => item.wcsj)
            },
            yAxis: [
              {
                type: 'value',
                name: '套数',
                position: 'left',
                offset: 80, // y轴位置的偏移量
              },
              {
                type: 'value',
                name: '面积',
                position: 'right',
              },
            ],
            series: [
              {
                name: '套数',
                type: 'bar',
                data: res.map(item => item.ts),
                yAxisIndex: 0,
                color: '#1976D2'
              },
              {
                name: '面积',
                type: 'bar',
                data: res.map(item => item.mj),
                yAxisIndex: 1,
                color: 'rgb(63,218,213)'
              },
              {
                name: '均价',
                type: 'line',
                data: res.map(item => item.jj),
                yAxisIndex: 1,
                color: 'red'
              },
            ]
          })
        } else {
          chart.setOption({
            title: {
              text: '商品房上市套数面积走势图'
            },
            tooltip: {
              trigger: 'axis'
            },
            legend: {
              data: ['套数', '面积']
            },
            xAxis: {
              data: res.map(item => item.wcsj)
            },
            yAxis: [
              {
                type: 'value',
                name: '套数',
                position: 'left',
                offset: 80, // y轴位置的偏移量
              },
              {
                type: 'value',
                name: '面积',
                position: 'right',
              },
            ],
            series: [
              {
                name: '套数',
                type: 'bar',
                data: res.map(item => item.ts),
                yAxisIndex: 0,
                color: '#1976D2'
              },
              {
                name: '面积',
                type: 'bar',
                data: res.map(item => item.mj),
                yAxisIndex: 1,
                color: 'rgb(63,218,213)'
              },
            ]
          })
        }
        window.addEventListener('resize', () => {
          chart.resize()
        })
      })

    },
    drawXingTaiChart() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('chart'))
      this.$http.post('/bms/bigData/queryClfSsCountBySjType', {
        "type": this.type,
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        this.$loading.hide()
        chart.setOption({
          title: {
            text: '邢台市存量房挂牌上市面积、套数、均价走势'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.map(item => item.sj)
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
              name: '均价',
              position: 'left',
              offset: 80
            },
          ],
          series: [
            {
              name: '存量房挂牌上市总面积',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.zmj),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
              yAxisIndex: 1,
            },
            {
              name: '存量房挂牌上市住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总面积',
              data: res.map(item => item.zzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 1,
            },
            {
              name: '存量房挂牌上市非住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总面积',
              data: res.map(item => item.fzzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 1,
            },
            {
              name: '存量房挂牌上市总套数',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.zts),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
              yAxisIndex: 0,
            },
            {
              name: '存量房挂牌上市住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总套数',
              data: res.map(item => item.zzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 0,
            },
            {
              name: '存量房挂牌上市非住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总套数',
              data: res.map(item => item.fzzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 0,
            },
            {
              name: '存量房挂牌上市总均价',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => Number(item.fzzjj) + Number(item.zzjj)),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
              yAxisIndex: 2,
            },
            {
              name: '存量房挂牌上市住宅均价',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总均价',
              data: res.map(item => item.zzjj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 2,
            },
            {
              name: '存量房挂牌上市非住宅均价',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总均价',
              data: res.map(item => item.fzzjj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 2,
            },
          ]
        });
        window.addEventListener('resize', () => {
          chart.resize()
        })
      })
    },
    drawXingTaiChart1() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('chart1'))
      this.$http.post('/bms/bigData/queryClfSsTbHbByYear', {
        "year": this.year
      }).then(async res => {
        this.$loading.hide()
        chart.setOption({
          title: {
            text: '邢台市存量房挂牌上市面积、套数、均价同、环比'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.list.map(item => item.sj)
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
              name: '存量房挂牌上市总面积同比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.list.map(item => item.zmjTb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '存量房挂牌上市住宅面积同比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总面积同比',
              data: res.list.map(item => item.zzmjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '存量房挂牌上市非住宅面积同比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总面积同比',
              data: res.list.map(item => item.fzzmjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '存量房挂牌上市总面积环比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.list.map(item => item.zmjHb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '存量房挂牌上市住宅面积环比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总面积环比',
              data: res.list.map(item => item.zzmjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '存量房挂牌上市非住宅面积环比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总面积环比',
              data: res.list.map(item => item.fzzmjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '存量房挂牌上市总套数同比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.list.map(item => item.ztsTb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '存量房挂牌上市住宅套数同比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总套数同比',
              data: res.list.map(item => item.zztsTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '存量房挂牌上市非住宅套数同比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总套数同比',
              data: res.list.map(item => item.fzztsTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '存量房挂牌上市总套数环比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.list.map(item => item.ztsHb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '存量房挂牌上市住宅套数环比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总套数环比',
              data: res.list.map(item => item.zztsHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '存量房挂牌上市非住宅套数环比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总套数环比',
              data: res.list.map(item => item.fzztsHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '存量房挂牌上市总均价同比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.list.map(item => item.zzjjTb == '-' || item.fzzjjTb == '-' ? '-' : Number(item.zzjjTb) + Number(item.fzzjjTb)),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '存量房挂牌上市住宅均价同比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总均价同比',
              data: res.list.map(item => item.zzjjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '存量房挂牌上市非住宅均价同比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总均价同比',
              data: res.list.map(item => item.fzzjjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '存量房挂牌上市总均价环比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.list.map(item => item.zzjjHb == '-' || item.fzzjjHb == '-' ? '-' : Number(item.zzjjHb) + Number(item.fzzjjHb)),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '存量房挂牌上市住宅均价环比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总均价环比',
              data: res.list.map(item => item.zzjjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '存量房挂牌上市非住宅均价同比',
              type: 'bar',
              barWidth: 30,
              stack: '存量房挂牌上市总均价环比',
              data: res.list.map(item => item.fzzjjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
          ]
        });
        window.addEventListener('resize', () => {
          chart.resize()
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
  height: 400px;
}
</style>
