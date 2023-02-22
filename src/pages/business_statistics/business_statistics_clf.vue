<template>
  <v-container>
    <v-row v-if="!isXingtai">
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-date label="开始时间" v-model="startTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-date label="结束时间" v-model="endTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-select label="类别" v-model="classification" :items="classificationArr" item-text="name" item-value="value"></bit-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getData">
          查询
        </v-btn>
      </v-col>
    </v-row>
    <v-row v-if="!isXingtai">
      <v-col cols="12" sm="12" md="12" lg="12" style="position:relative">
        <div id="tsmjjjchart" class="mychart"></div>
               <v-btn icon class="btn" v-if="isShowAllData" @click="dialog=true">
          <v-icon>mdi-eye</v-icon>查看所有数据
        </v-btn>
      </v-col>
      <v-col cols="12" sm="12" md="12" lg="12">
        <div id="zongjiachart" class="mychart"></div>
      </v-col>
      <v-col cols="12" sm="12" md="12" lg="12">
        <div id="mianjijunjiachart" class="mychart"></div>
      </v-col>
    </v-row>
    <v-row v-if="isXingtai">
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-date label="开始时间" v-model="startTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-date label="结束时间" v-model="endTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-select label="统计方式" v-model="type" :items="typeArr" item-text="name" item-value="value"></bit-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="drawXingTaiChartByTime">
          查询
        </v-btn>
      </v-col>
    </v-row>
    <v-row v-if="isXingtai">
      <v-col cols="12" sm="12" md="6" lg="4">
        <div id="eswqchart" class="mychart"></div>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <div id="spfpzyschart" class="mychart"></div>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <div id="spfwqchart" class="mychart"></div>
      </v-col>
    </v-row>
    <v-row v-if="isXingtai">
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-select label="年份" v-model="year" :items="yearArr" item-text="name" item-value="value"></bit-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="drawXingTaieswqthbChart">
          查询
        </v-btn>
      </v-col>
    </v-row>
    <v-row v-if="isXingtai">
      <v-col cols="12">
        <div id="eswqthbchart" class="mychart"></div>
      </v-col>
    </v-row>
    <v-row v-if="isXingtai">
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-select noDefault label="统计方式" v-model="tjfs" :items="tjfsArr" item-text="name" item-value="value"></bit-select>
      </v-col>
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
            <v-btn text color="primary" @click="drawXingtaiByType">
              查询
            </v-btn>
          </v-date-picker>
        </v-menu>
      </v-col>
    </v-row>
    <v-row v-if="isXingtai">
      <v-col cols="12">
        <div id="spfpzysthbchart" class="mychart"></div>
      </v-col>
      <v-col cols="12">
        <div id="spfpzysxmqxchart" class="mychart"></div>
      </v-col>
      <v-col cols="12">
        <div id="spfwqxmqxchart" class="mychart"></div>
      </v-col>
      <v-col cols="12">
        <div id="spfwqthbchart" class="mychart"></div>
      </v-col>
    </v-row>
      <v-dialog v-model="dialog" max-width="90%" min-height="65%">
      <v-card>
        <v-container>
                         <v-data-table
                    :headers="headers"
                    :items="allData"
                 hide-default-footer 
					fixed-header 
					disable-pagination 
                ></v-data-table>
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
      isXingtai: window.baseConfig.versionType.indexOf('邢台') != -1,
      charts: '',
      startTime: '',
      endTime: '',
      classification: '',
      classificationArr: [{
        name: '存量房',
        value: '存量房转移：网签资管备案|收款|登记新建'
      }, {
        name: '商品房',
        value: '商品期房转移：网签资管备案|收款|预告登记新建'
      }],
      tjfs: '',
      tjfsArr: [{
        name: '区县',
        value: 'qxmc'
      }, {
        name: '项目',
        value: 'xmmc'
      }],
      type: '',
      typeArr: [
        {
          name: '日',
          value: 'day'
        }, {
          name: '月',
          value: 'month'
        }, {
          name: '年',
          value: 'year'
        }
      ],
      year: '',
      yearArr: [],
      date: '',
      menu: false,
           headers : [
          { text: '日期', align: 'center', sortable: false, class: 'bit-table-header', value: 'wcsj' },
          { text: '套数', align: 'center', sortable: false, class: 'bit-table-header', value: 'ts' },
          { text: '面积', align: 'center', sortable: false, class: 'bit-table-header', value: 'zmj' },
          { text: '均价', align: 'center', sortable: false, class: 'bit-table-header', value: 'pjdj' },
        ],
      isShowAllData:false,
      allData:[],
      dialog:false
      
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
    this.initYear()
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
    getData() {
      if (!this.startTime) {
        this.$message.error("请选择开始时间!")
        return
      }
      if (!this.endTime) {
        this.$message.error("请选择结束时间!")
        return
      }
      this.drawZhuzhuangtu()
      this.drawZhexianzhuzhuangtu()
    },
    drawZhuzhuangtu() {
      var tsmjjjchart = echarts.init(document.getElementById('tsmjjjchart'))
      var zongjiachart = echarts.init(document.getElementById('zongjiachart'))
      this.$http.post('/bms/bigData/querySumTsCjjgJzmjByDay', {
        "llywmc": this.classification,
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        this.allData = res
        this.isShowAllData = true
        tsmjjjchart.setOption({
          title: {
            text: this.classification.indexOf('期房') != -1 ? '商品房套数面积均价走势图' : '存量房套数面积均价走势图'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['面积', '套数', '均价']
          },
          xAxis: {
            data: res.map(item => item.wcsj)
          },
          yAxis: [
            {
              type: 'value',
              name: '面积',
              position: 'left',
              offset: 50
            },
            {
              type: 'value',
              name: '套数',
              position: 'left',
            },
            {
              type: 'value',
              name: '均价',
              position: 'right',
            },
          ],
          series: [
            {
              name: '套数',
              type: 'line',
              data: res.map(item => item.ts),
              color: 'rgb(25,118,210)',
              yAxisIndex: 1,
            },
            {
              name: '面积',
              type: 'line',
              data: res.map(item => item.zmj),
              color: 'red',
              yAxisIndex: 0,
            },
            {
              name: '均价',
              type: 'line',
              data: res.map(item => item.pjdj),
              color: 'rgb(63,218,213)',
              yAxisIndex: 2,
            },
          ]
        })
        window.addEventListener('resize', () => {
          tsmjjjchart.resize()
        })
        if (this.classification) {
          //总价格
          zongjiachart.setOption({
            title: {
              text: this.classification.indexOf('期房') != -1 ? '商品房价格走势图' : '存量房价格走势图'
            },
            tooltip: {
              trigger: 'axis'
            },
            xAxis: {
              data: res.map(item => item.wcsj)
            },
            yAxis: {
              type: 'value',
              axisLabel: {
                formatter: function (value, index) {
                  // value大于10000时除以10000并拼接万
                  if (value >= 10000) {
                    value = value / 10000 + "万";
                  } else if (value < 10000) {
                    value;
                  }
                  return value;
                }
              }
            },
            series: [
              {
                name: '价格',
                type: 'line',
                data: res.map(item => item.zjg),
                color: 'rgb(25,118,210)'
              },
            ]
          })
          window.addEventListener('resize', () => {
            zongjiachart.resize()
          })
        }
      })
    },
    drawZhexianzhuzhuangtu() {
      var mianjijunjiachart = echarts.init(document.getElementById('mianjijunjiachart'))
      this.$http.post('/bms/bigData/queryCountMjAvgJgByMounthXzqh', {
        "llywmc": this.classification.indexOf('期房') != -1 ? "商品期房转移：网签资管备案|收款|预告登记新建" : "存量房买卖抵(买卖)",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        //均价面积
        mianjijunjiachart.setOption({
          title: {
            text: '各区划均价面积对比图'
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
              name: '均价',
              axisLabel: {
                formatter: function (value, index) {
                  // value大于10000时除以10000并拼接万
                  if (value >= 10000) {
                    value = value / 10000 + "万";
                  } else if (value < 10000) {
                    value;
                  }
                  return value;
                }
              }
            },
            {
              type: 'value',
              name: '面积',
            },
          ],

          series: [
            {
              name: '均价',
              type: 'line',
              data: res.map(item => item.pjdj),
              yAxisIndex: 0,
              color: 'rgb(63,218,213)'
            },
            {
              name: '面积',
              type: 'bar',
              barWidth:50,
              data: res.map(item => item.zmj),
              yAxisIndex: 1,
              color: 'rgb(25,118,210)'
            },
          ]
        })
        window.addEventListener('resize', () => {
          mianjijunjiachart.resize()
        })
      })

    },
    drawXingTaiChartByTime() {
      this.drawXingTaieswqChart()
      this.drawXingTaispfpzysChart()
      this.drawXingTaispfwqChart()
    },
    drawXingTaieswqChart() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('eswqchart'))
      this.$http.post('/bms/bigData/queryClfWqCountBySjType', {
        "type": this.type,
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        this.$loading.hide()
        chart.setOption({
          title: {
            text: '邢台市二手房网签面积、套数、均价走势'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.map(item => item.wcsj)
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
              name: '二手房网签总面积',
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
              name: '二手房网签住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总面积',
              data: res.map(item => item.zzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 1,
            },
            {
              name: '二手房网签非住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总面积',
              data: res.map(item => item.fzzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 1,
            },
            {
              name: '二手房网签总套数',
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
              name: '二手房网签住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总套数',
              data: res.map(item => item.zzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 0,
            },
            {
              name: '二手房网签非住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总套数',
              data: res.map(item => item.fzzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 0,
            },
            {
              name: '二手房网签总均价',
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
              name: '二手房网签住宅均价',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总均价',
              data: res.map(item => item.zzjj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 2,
            },
            {
              name: '二手房网签非住宅均价',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总均价',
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
    drawXingTaieswqthbChart() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('eswqthbchart'))
      this.$http.post('/bms/bigData/queryClfWqTbHbByYear', {
        "year": this.year
      }).then(async res => {
        this.$loading.hide()
        chart.setOption({
          title: {
            text: '邢台市二手房网签面积、套数、均价同、环比'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.list.map(item => item.wcsj)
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
              name: '二手房网签总面积同比',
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
              name: '二手房网签住宅面积同比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总面积同比',
              data: res.list.map(item => item.zzmjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '二手房网签非住宅面积同比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总面积同比',
              data: res.list.map(item => item.fzzmjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '二手房网签总面积环比',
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
              name: '二手房网签住宅面积环比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总面积环比',
              data: res.list.map(item => item.zzmjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '二手房网签非住宅面积环比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总面积环比',
              data: res.list.map(item => item.fzzmjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '二手房网签总套数同比',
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
              name: '二手房网签住宅套数同比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总套数同比',
              data: res.list.map(item => item.zztsTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '二手房网签非住宅套数同比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总套数同比',
              data: res.list.map(item => item.fzztsTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '二手房网签总套数环比',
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
              name: '二手房网签住宅套数环比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总套数环比',
              data: res.list.map(item => item.zztsHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '二手房网签非住宅套数环比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总套数环比',
              data: res.list.map(item => item.fzztsHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '二手房网签总均价同比',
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
              name: '二手房网签住宅均价同比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总均价同比',
              data: res.list.map(item => item.zzjjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '二手房网签非住宅均价同比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总均价同比',
              data: res.list.map(item => item.fzzjjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '二手房网签总均价环比',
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
              name: '二手房网签住宅均价环比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总均价环比',
              data: res.list.map(item => item.zzjjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '二手房网签非住宅均价同比',
              type: 'bar',
              barWidth: 30,
              stack: '二手房网签总均价环比',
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
    drawXingTaispfpzysChart() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('spfpzyschart'))
      this.$http.post('/bms/bigData/querySpfYsCountBySjType', {
        "type": this.type,
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        this.$loading.hide()
        chart.setOption({
          title: {
            text: '邢台市商品房批准预售面积、套数走势'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.map(item => item.wcsj)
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
          ],
          series: [
            {
              name: '商品房批准总面积',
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
              name: '商品房批准住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准总面积',
              data: res.map(item => item.zzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 1,
            },
            {
              name: '商品房批准非住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准总面积',
              data: res.map(item => item.fzzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 1,
            },
            {
              name: '商品房批准总套数',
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
              name: '商品房批准住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准总套数',
              data: res.map(item => item.zzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 0,
            },
            {
              name: '商品房批准非住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准总套数',
              data: res.map(item => item.fzzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 0,
            },
          ]
        });
        window.addEventListener('resize', () => {
          chart.resize()
        })
      })
    },
    drawXingTaispfwqChart() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('spfwqchart'))
      this.$http.post('/bms/bigData/querySpfWqCountBySjType', {
        "type": this.type,
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        this.$loading.hide()
        chart.setOption({
          title: {
            text: '邢台市商品房网签面积、套数、均价、金额走势'
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            data: res.map(item => item.wcsj)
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
              name: '金额',
              position: 'left',
              offset: 80
            },
          ],
          series: [
            {
              name: '商品房网签总面积',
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
              name: '商品房网签住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总面积',
              data: res.map(item => item.zzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 1,
            },
            {
              name: '商品房网签非住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总面积',
              data: res.map(item => item.fzzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 1,
            },
            {
              name: '商品房网签总套数',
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
              name: '商品房网签住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总套数',
              data: res.map(item => item.zzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 0,
            },
            {
              name: '商品房网签非住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总套数',
              data: res.map(item => item.fzzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 0,
            },
            {
              name: '商品房网签总均价',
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
              name: '商品房网签住宅均价',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总均价',
              data: res.map(item => item.zzjj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房网签非住宅均价',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总均价',
              data: res.map(item => item.fzzjj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房网签总金额',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.zje),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房网签住宅金额',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总金额',
              data: res.map(item => item.zzje),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房网签非住宅金额',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总金额',
              data: res.map(item => item.fzzje),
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
    drawXingtaiByType() {
      if (!this.tjfs) {
        this.$message.error('请选择统计方式!')
        return
      }
      this.drawXingTaispfpzysChartByType()
      this.drawXingTaispfwqChartByType()
      this.drawXingTaispfpzysThbChartByType()
      this.drawXingTaispfwqThbChartByType()
    },
    drawXingTaispfpzysChartByType() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('spfpzysxmqxchart'))
      this.$http.post('/bms/bigData/querySpfYsCountByType', {
        "type": this.tjfs,
        "month": this.date
      }).then(async res => {
        this.$loading.hide()
        chart.setOption({
          title: {
            text: `邢台市各${this.tjfs == 'xmmc' ? '项目' : '区县'}商品房批准预售面积、套数`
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
          ],
          series: [
            {
              name: '商品房批准总面积',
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
              name: '商品房批准住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准总面积',
              data: res.map(item => item.zzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 1,
            },
            {
              name: '商品房批准非住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准总面积',
              data: res.map(item => item.fzzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 1,
            },
            {
              name: '商品房批准总套数',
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
              name: '商品房批准住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准总套数',
              data: res.map(item => item.zzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 0,
            },
            {
              name: '商品房批准非住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准总套数',
              data: res.map(item => item.fzzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 0,
            },
          ]
        });
        window.addEventListener('resize', () => {
          chart.resize()
        })
      })
    },
    drawXingTaispfwqChartByType() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('spfwqxmqxchart'))
      this.$http.post('/bms/bigData/querySpfWqCountByType', {
        "type": this.tjfs,
        "month": this.date
      }).then(async res => {
        this.$loading.hide()
        chart.setOption({
          title: {
            text: `邢台市各${this.tjfs == 'xmmc' ? '项目' : '区县'}商品房网签面积、套数、均价、金额`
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
              name: '金额',
              position: 'left',
              offset: 80
            },
          ],
          series: [
            {
              name: '商品房网签总面积',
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
              name: '商品房网签住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总面积',
              data: res.map(item => item.zzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 1,
            },
            {
              name: '商品房网签非住宅面积',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总面积',
              data: res.map(item => item.fzzmj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 1,
            },
            {
              name: '商品房网签总套数',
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
              name: '商品房网签住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总套数',
              data: res.map(item => item.zzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 0,
            },
            {
              name: '商品房网签非住宅套数',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总套数',
              data: res.map(item => item.fzzts),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 0,
            },
            {
              name: '商品房网签总均价',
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
              name: '商品房网签住宅均价',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总均价',
              data: res.map(item => item.zzjj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房网签非住宅均价',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总均价',
              data: res.map(item => item.fzzjj),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房网签总金额',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.zje),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房网签住宅金额',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总金额',
              data: res.map(item => item.zzje),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
              yAxisIndex: 2,
            },
            {
              name: '商品房网签非住宅金额',
              type: 'bar',
              barWidth: 30,
              stack: '商品房网签总金额',
              data: res.map(item => item.fzzje),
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
    drawXingTaispfpzysThbChartByType() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('spfpzysthbchart'))
      this.$http.post('/bms/bigData/querySpfYsMonthTbHbByType', {
        "type": this.tjfs,
        "month": this.date
      }).then(async res => {
        this.$loading.hide()
        res = res.list
        chart.setOption({
          title: {
            text: `邢台市各${this.tjfs == 'xmmc' ? '项目' : '区县'}商品房批准预售面积、套数同、环比`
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
              name: '商品房批准预售总面积同比',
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
              name: '商品房批准预售住宅面积同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总面积同比',
              data: res.map(item => item.zzmjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房批准预售非住宅面积同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总面积同比',
              data: res.map(item => item.fzzmjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房批准预售总面积环比',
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
              name: '商品房批准预售住宅面积环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总面积环比',
              data: res.map(item => item.zzmjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房批准预售非住宅面积环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总面积环比',
              data: res.map(item => item.fzzmjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房批准预售总套数同比',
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
              name: '商品房批准预售住宅套数同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总套数同比',
              data: res.map(item => item.zztsTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房批准预售非住宅套数同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总套数同比',
              data: res.map(item => item.fzztsTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房批准预售总套数环比',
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
              name: '商品房批准预售住宅套数环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总套数环比',
              data: res.map(item => item.zztsHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房批准预售非住宅套数环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总套数环比',
              data: res.map(item => item.fzztsHb),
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
    drawXingTaispfwqThbChartByType() {
      this.$loading.show()
      var chart = echarts.init(document.getElementById('spfwqthbchart'))
      this.$http.post('/bms/bigData/querySpfWqMonthTbHbByType', {
        "type": this.tjfs,
        "month": this.date
      }).then(async res => {
        this.$loading.hide()
        res = res.list
        chart.setOption({
          title: {
            text: `邢台市各${this.tjfs == 'xmmc' ? '项目' : '区县'}商品房网签面积、套数、均价、金额同、环比`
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
              name: '商品房批准预售总面积同比',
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
              name: '商品房批准预售住宅面积同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总面积同比',
              data: res.map(item => item.zzmjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房批准预售非住宅面积同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总面积同比',
              data: res.map(item => item.fzzmjTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房批准预售总面积环比',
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
              name: '商品房批准预售住宅面积环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总面积环比',
              data: res.map(item => item.zzmjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房批准预售非住宅面积环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总面积环比',
              data: res.map(item => item.fzzmjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房批准预售总套数同比',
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
              name: '商品房批准预售住宅套数同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总套数同比',
              data: res.map(item => item.zztsTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房批准预售非住宅套数同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总套数同比',
              data: res.map(item => item.fzztsTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房批准预售总套数环比',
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
              name: '商品房批准预售住宅套数环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总套数环比',
              data: res.map(item => item.zztsHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房批准预售非住宅套数环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总套数环比',
              data: res.map(item => item.fzztsHb),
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
              data: res.map(item => item.zzjjTb == '-' || item.fzzjjTb == '-' ? '-' : Number(item.zzjjTb) + Number(item.fzzjjTb)),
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
              data: res.map(item => item.zzjjTb),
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
              data: res.map(item => item.fzzjjTb),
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
              data: res.map(item => item.zzjjHb == '-' || item.fzzjjHb == '-' ? '-' : Number(item.zzjjHb) + Number(item.fzzjjHb)),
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
              data: res.map(item => item.zzjjHb),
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
              data: res.map(item => item.fzzjjHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房批准预售总金额同比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.zjeTb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '商品房批准预售住宅金额同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总金额同比',
              data: res.map(item => item.zzjeTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房批准预售非住宅金额同比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总金额同比',
              data: res.map(item => item.fzzjeTb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: '#1976D2'
              },
            },
            {
              name: '商品房批准预售总金额环比',
              type: 'line',
              lineStyle: {
                opacity: 0,
              },
              data: res.map(item => item.zjeHb),
              symbolSize: 0,
              label: {
                show: true,
                position: 'top'
              },
            },
            {
              name: '商品房批准预售住宅金额环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总金额环比',
              data: res.map(item => item.zzjeHb),
              itemStyle: {
                borderRadius: [4, 4, 4, 4],
                color: 'rgb(63,218,213)'
              },
            },
            {
              name: '商品房批准预售非住宅金额环比',
              type: 'bar',
              barWidth: 30,
              stack: '商品房批准预售总金额环比',
              data: res.map(item => item.fzzjeHb),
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
.btn {
  position: absolute;
  right: 20%;
  top: 0;
}
</style>
