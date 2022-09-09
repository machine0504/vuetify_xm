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
      <v-col cols="12" style="position:relative">
        <div id="bmchart" class="mychart"></div>
        <v-btn icon class="btn" v-if="isShowAllSjData" @click="showAllData('bm')">
          <v-icon>mdi-eye</v-icon>查看所有数据
        </v-btn>
      </v-col>
      <v-col cols="12" style="position:relative">
        <div id="rychart" class="mychart"></div>
        <v-btn icon class="btn" v-if="isShowAllRyData" @click="showAllData('ry')">
          <v-icon>mdi-eye</v-icon>查看所有数据
        </v-btn>
      </v-col>
      <v-col cols="12" style="position:relative">
        <div id="datechart" class="mychart"></div>
        <v-btn icon class="btn" v-if="isShowAllBmData" @click="showAllData('sj')">
          <v-icon>mdi-eye</v-icon>查看所有数据
        </v-btn>
      </v-col>
    </v-row>
    <v-dialog v-model="dialog" max-width="90%" min-height="65%">
      <v-card>
        <v-container>
          <p v-for="(item,index) in allData" :key="index">{{item.x}}：办件量：{{item.count?item.count:item.bjl}}&nbsp;&nbsp;退件量：{{item.tjl}}&nbsp;&nbsp;超期件数：{{item.cqjs? item.cqjs:0}}&nbsp;&nbsp;平均办件时间：{{item.pjsj}}</p>
        </v-container>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red darken-1" text @click="()=>{dialog = false}" style="font-size: 20px">
            关闭
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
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
      isShowAllSjData: false,
      isShowAllBmData: false,
      isShowAllRyData: false,
      allData: '',
      allSjData: '',
      allBmData: '',
      allRyData: '',
      dialog: false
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
    showAllData(type) {
      this.allData = type == 'bm' ? this.allBmData : type == 'sj' ? this.allSjData : this.allRyData
      this.dialog = true
    },
    drawDate() {
      var datechart = echarts.init(document.getElementById('datechart'))
      this.$http.post('/bms/bigData/queryJxCountByType', {
        "type": "sj",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        let arr = res
        res = JSON.parse(JSON.stringify(arr)).slice(0, 10)
        this.allSjData = JSON.parse(JSON.stringify(arr)).map(item=>{
          item.x = item.wcsj
          return item
        })
        this.isShowAllSjData = true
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
            data: res.map(item => item.wcsj)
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
            // {
            //   name: '超期件数',
            //   type: 'bar',
            //   data: res.map(item => item.cqjs),
            //   yAxisIndex: 0,
            //   color: 'rgb(25,118,210)'
            // },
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
        let arr = res
        res = JSON.parse(JSON.stringify(arr)).slice(0, 10)
        this.allBmData = JSON.parse(JSON.stringify(arr)).map(item=>{
          item.x = item.wcrdwmc
          return item
        })
        this.isShowAllBmData = true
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
            data: res.map(item => item.wcrdwmc),
            axisLabel: {
              rotate: -60
            }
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
              data: res.map(item => item.count),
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
        let arr = res
        res = JSON.parse(JSON.stringify(arr)).slice(0, 10)
        this.allRyData = JSON.parse(JSON.stringify(arr)).map(item=>{
          item.x = item.wcrmc
          return item
        })
        this.isShowAllRyData = true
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
            data: res.map(item => item.wcrmc)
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
              data: res.map(item => item.count),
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
.btn {
  position: absolute;
  right: 20%;
  top: 0;
}
</style>
