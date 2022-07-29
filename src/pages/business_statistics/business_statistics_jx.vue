<template>
  <v-container>
    <v-row>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-date label="开始时间" v-model="startTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-date label="结束时间" v-model="endTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getData">
          查询
        </v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <div id="bmchart" class="mychart"></div>
      </v-col>
      <v-col cols="12">
        <div id="rychart" class="mychart"></div>
      </v-col>
      <v-col cols="12">
        <div id="datechart" class="mychart"></div>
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
      startTime: '',
      endTime: '',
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
  },
  methods: {
    getData() {
      if (!this.startTime) {
        this.$message.error("请选择开始时间!")
        return
      }
      if (!this.endTime) {
        this.$message.error("请选择结束时间!")
        return
      }
      this.drawDate()
      this.drawBm()
      this.drawRy()
    },
    drawDate() {
      var datechart = echarts.init(document.getElementById('datechart'))
      this.$http.post('/bms/bigData/queryJxCountByType', {
        "type": "sj",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        datechart.setOption({
          title: {
            text: '绩效统计(时间)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['平均办件时间', '退件量', '办件量', '超期件数']
          },
          xAxis: {
            data: res.map(item => item.sj)
          },
          yAxis: [
            {
              type: 'value',
              name: '件数',
              position: 'left',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '时间/h',
              position: 'right',
            },
          ],
          series: [
            {
              name: '平均办件时间',
              type: 'line',
              data: res.map(item => item.pjsj),
              yAxisIndex: 1,
              color: 'red'
            },
            {
              name: '退件量',
              type: 'bar',
              data: res.map(item => item.tjl),
              yAxisIndex: 0,
              color: 'rgb(63,218,213)'
            },
            {
              name: '超期件数',
              type: 'bar',
              data: res.map(item => item.cqjs),
              yAxisIndex: 0,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'bar',
              data: res.map(item => item.bjl),
              yAxisIndex: 0,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          datechart.resize()
        })
      })

    },
    drawBm() {
      var bmchart = echarts.init(document.getElementById('bmchart'))
      this.$http.post('/bms/bigData/queryJxCountByType', {
        "type": "bm",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        bmchart.setOption({
          title: {
            text: '绩效统计(部门)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['平均办件时间', '退件量', '办件量', '超期件数']
          },
          xAxis: {
            data: res.map(item => item.bm)
          },
          yAxis: [
            {
              type: 'value',
              name: '件数',
              position: 'left',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '时间/h',
              position: 'right',
            },
          ],
          series: [
            {
              name: '平均办件时间',
              type: 'line',
              data: res.map(item => item.pjsj),
              yAxisIndex: 1,
              color: 'red'
            },
            {
              name: '退件量',
              type: 'bar',
              data: res.map(item => item.tjl),
              yAxisIndex: 0,
              color: 'rgb(63,218,213)'
            },
            {
              name: '超期件数',
              type: 'bar',
              data: res.map(item => item.cqjs),
              yAxisIndex: 0,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'bar',
              data: res.map(item => item.bjl),
              yAxisIndex: 0,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          bmchart.resize()
        })
      })

    },
    drawRy() {
      var rychart = echarts.init(document.getElementById('rychart'))
      this.$http.post('/bms/bigData/queryJxCountByType', {
        "type": "ry",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        rychart.setOption({
          title: {
            text: '绩效统计(人员)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['平均办件时间', '退件量', '办件量', '超期件数']
          },
          xAxis: {
            data: res.map(item => item.ry)
          },
          yAxis: [
            {
              type: 'value',
              name: '件数',
              position: 'left',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '时间/h',
              position: 'right',
            },
          ],
          series: [
            {
              name: '平均办件时间',
              type: 'line',
              data: res.map(item => item.pjsj),
              yAxisIndex: 1,
              color: 'red'
            },
            {
              name: '退件量',
              type: 'bar',
              data: res.map(item => item.tjl),
              yAxisIndex: 0,
              color: 'rgb(63,218,213)'
            },
            {
              name: '超期件数',
              type: 'bar',
              data: res.map(item => item.cqjs),
              yAxisIndex: 0,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'bar',
              data: res.map(item => item.bjl),
              yAxisIndex: 0,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          rychart.resize()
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
