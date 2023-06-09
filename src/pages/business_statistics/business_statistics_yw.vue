<template>
  <v-container>
    <v-switch class="bit-list-switch" :label="searchMode? '业务量查询':'业务统计'" v-model="searchMode"></v-switch>
    <v-row v-show="searchMode">
      <v-col cols="12" sm="12" md="12" lg="12">
        <div class="head">今日已办业务量：{{headerObj.ywCount||'0'}} 用户注册量：{{headerObj.yhzcCount||'0'}} 成交金额：{{headerObj.cjjgSum||'0'}} <span v-if="!isTongling">新建项目：{{headerObj.xjxmCount||'0'}} 监管资金入账：{{headerObj.jgzjrz||'0'}}</span></div>
      </v-col>
      <v-col cols="12" sm="12" md="12" lg="12">
        业务办理量统计：
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-select item-text="key" item-value="value" v-model="selectedYwList" :items="llywmcArr" :multiple='true' no-data-text='搜索不到相关数据' label="请选择业务类别"></v-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-select item-text="key" item-value="value" v-model="zt" :items="ztArr" label="请选择状态"></v-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-select item-text="qxmc" item-value="qxdm" v-model="qx" :items="qxList" label="请选择区县"></v-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-date label="开始时间" v-model="beginTimeStr" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-date label="结束时间" v-model="endTimeStr" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getTime('week')">
          本周
        </v-btn>
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getTime('mounth')">
          本月
        </v-btn>
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getYwData">
          查询
        </v-btn>
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="exportRes">
          导出结果
        </v-btn>
      </v-col>
      <v-col cols="12" sm="12" md="12" lg="12" v-if="ywData.length!=0">
        <v-data-table class="bit-table" :headers="headers" :items="ywData" :mobile-breakpoint="959" no-data-text="未查询到任何数据" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
        </v-data-table>
      </v-col>
    </v-row>
    <v-row v-show="!searchMode">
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
    <v-row v-show="!searchMode">
      <v-col cols="12">
        <div class="text" v-if="isShow">总套数：{{sumData.sumTs}}&nbsp;&nbsp;&nbsp;总面积：{{sumData.sumMj}}&nbsp;&nbsp;&nbsp;总价格：{{sumData.sumJg}}&nbsp;&nbsp;&nbsp;总办件量：{{sumData.sumBjl}}</div>
        <div id="datechart" class="mychart"></div>
      </v-col>
      <v-col cols="12" style="position:relative">
        <div id="bmchart" class="mychart"></div>
        <v-btn icon class="btn" v-if="isShowAllData" @click="showAllData">
          <v-icon>mdi-eye</v-icon>查看所有数据
        </v-btn>
      </v-col>
      <v-col cols="12">
        <div id="ywlbchart" class="mychart"></div>
      </v-col>
      <v-col cols="12">
        <div id="bdclbchart" class="mychart"></div>
      </v-col>
      <v-col cols="12">
        <div id="ytchart" class="mychart"></div>
      </v-col>
    </v-row>
    <v-dialog v-model="dialog" max-width="90%" min-height="65%">
      <v-card>
        <v-container>
          <p v-for="(item,index) in allData" :key="index">{{item.dwqch}}：套数：{{item.ts}}&nbsp;&nbsp;面积：{{item.zmj}}&nbsp;&nbsp;均价：{{item.zjg}}&nbsp;&nbsp;办件量：{{item.ywl}}</p>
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
      isTongling: window.baseConfig.versionType.indexOf('铜陵') != -1,
      searchMode: true,
      headerObj: {},
      llywmcArr: [],
      headers: [
        { text: '业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywmc' },
        { text: '业务量', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywl', },
        { text: '窗口业务量', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ckywl', },
      ],
      ztArr: [{
        key: '请选择',
        value: null
      }, {
        key: '进行中',
        value: '0'
      }, {
        key: '已完成',
        value: '1'
      }],
      qxList: [],
      selectedYwList: '',
      zt: '',
      qx: '',
      beginTimeStr: '',
      endTimeStr: '',
      ywData: [],
      charts: '',
      startTime: '',
      endTime: '',
      isShow: false,
      sumData: '',
      allData: '',
      isShowAllData: false,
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
    this.getHeaderInfo()
    this.getYwlbMap()
    this.getQxList()
  },
  methods: {
    getHeaderInfo() {
      this.$http.post('/bms/tjreport/queryYwtjHeader', {}).then(async res => {
        this.headerObj = res
      })
    },
    getYwlbMap() {
      //使用业务名称查询
      this.$http.get('/bms/search/getLlywmcMap').then(res => {
        let keyobj = JSON.parse(res)
        for (let i in keyobj) {
          let obj = {
            key: i,
            value: keyobj[i]
          }
          this.llywmcArr.push(obj)
        }
      })
    },
    getQxList() {
      this.$http.post('/bms/search/queryUserVisuableXzqh', {}).then(async res => {
        this.qxList = res
      })
    },
    getTime(str) {
      this.$http.post('/bms/search/getTimeStrRange', {
        "rqType": str
      }).then(async res => {
        this.beginTimeStr = res.startTimeStr
        this.endTimeStr = res.endTimeStr
      })
    },
    getYwData() {
      let arr = []
      this.selectedYwList.forEach(item => {
        this.llywmcArr.forEach(item1 => {
          if (item1.value == item) {
            arr.push({
              [item1.key]: item
            })
          }
        })
      })
      this.$http.post('/bms/tjreport/queryYwCountReport', {
        "ywmap": arr,
        "beginTimeStr": this.beginTimeStr,
        "endTimeStr": this.endTimeStr,
        "ssxzqhdm": this.qx,
        "zt": this.zt
      }).then(async res => {
        this.ywData = res.map(item => {
          return {
            ywmc: item[0],
            ywl: item[1],
            ckywl: item[2],
          }
        })
      })
    },
    exportRes() {
      if (this.ywData.length == 0) {
        this.$message.error('没有数据可以导出！')
        return
      }
      this.$http.post('/bms/tjreport/exportYwCountReport', {
        "data": this.ywData,
        "beginTimeStr": this.beginTimeStr,
        "endTimeStr": this.endTimeStr,
      }).then(async res => {
        let blob = this.dataURLtoBlob(res.file, 'xlsx')
        let downloadElement = document.createElement('a');
        let href = blob;
        if (typeof blob == 'string') {
          downloadElement.target = '_blank';
        } else {
          href = window.URL.createObjectURL(blob); //创建下载的链接
        }
        downloadElement.href = href;
        downloadElement.download = res.fileuuid; //下载后文件名
        document.body.appendChild(downloadElement);
        downloadElement.click(); //触发点击下载
        document.body.removeChild(downloadElement); //下载完成移除元素
        if (typeof blob != 'string') {
          window.URL.revokeObjectURL(href); //释放掉blob对象
        }
      })
    },
    dataURLtoBlob(dataurl, name) {
      var mime = name.substring(name.lastIndexOf('.') + 1)
      var bstr = atob(dataurl), n = bstr.length, u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      return new Blob([u8arr], { type: mime });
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
      this.drawDate()
      this.drawBm()
      this.drawYwlb()
      this.drawBdclb()
      this.drawYt()
    },
    drawDate() {
      var datechart = echarts.init(document.getElementById('datechart'))
      this.$http.post('/bms/bigData/queryYwCountByType', {
        "type": "rq",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        this.sumData = res.sumData
        this.isShow = true
        datechart.setOption({
          title: {
            text: '业务统计(日期)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['价格', '面积', '办件量', '套数']
          },
          xAxis: {
            data: res.listData.map(item => item.wcsj)
          },
          yAxis: [
            {
              type: 'value',
              name: '金额',
              position: 'left',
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
              position: 'right',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '办件量/套数',
              position: 'right',
            },
          ],

          series: [
            {
              name: '价格',
              type: 'line',
              data: res.listData.map(item => item.zjg),
              yAxisIndex: 0,
              color: 'red'
            },
            {
              name: '面积',
              type: 'line',
              data: res.listData.map(item => item.zmj),
              yAxisIndex: 1,
              color: 'rgb(63,218,213)'
            },
            {
              name: '套数',
              type: 'line',
              data: res.listData.map(item => item.ts),
              yAxisIndex: 2,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'line',
              data: res.listData.map(item => item.bjl),
              yAxisIndex: 2,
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
      this.$http.post('/bms/bigData/queryYwCountByType', {
        "type": "bm",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        let arr = res.listData
        res.listData = JSON.parse(JSON.stringify(arr)).slice(0, 20)
        this.allData = JSON.parse(JSON.stringify(arr))
        this.isShowAllData = true
        bmchart.setOption({
          title: {
            text: '业务统计(部门)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['价格', '面积', '办件量', '套数']
          },
          xAxis: {
            data: res.listData.map(item => item.dwqch),
            axisLabel: {
              rotate: -60
            }
          },
          yAxis: [
            {
              type: 'value',
              name: '金额',
              position: 'left',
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
              position: 'right',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '办件量/套数',
              position: 'right',
            },
          ],

          series: [
            {
              name: '价格',
              type: 'bar',
              data: res.listData.map(item => item.zjg),
              yAxisIndex: 0,
              color: 'red'
            },
            {
              name: '面积',
              type: 'bar',
              data: res.listData.map(item => item.zmj),
              yAxisIndex: 1,
              color: 'rgb(63,218,213)'
            },
            {
              name: '套数',
              type: 'bar',
              data: res.listData.map(item => item.ts),
              yAxisIndex: 2,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'bar',
              data: res.listData.map(item => item.ywl),
              yAxisIndex: 2,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          bmchart.resize()
        })
      })

    },
    showAllData() {
      this.dialog = true
    },
    drawYwlb() {
      var ywlbchart = echarts.init(document.getElementById('ywlbchart'))
      this.$http.post('/bms/bigData/queryYwCountByType', {
        "type": "ywlb",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        ywlbchart.setOption({
          title: {
            text: '业务统计(业务类别)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['价格', '面积', '办件量', '套数']
          },
          xAxis: {
            data: res.listData.map(item => item.ywlb),
            axisLabel: {
              rotate: -60
            }
          },
          yAxis: [
            {
              type: 'value',
              name: '金额',
              position: 'left',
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
              position: 'right',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '办件量/套数',
              position: 'right',
            },
          ],

          series: [
            {
              name: '价格',
              type: 'bar',
              data: res.listData.map(item => item.zjg),
              yAxisIndex: 0,
              color: 'red'
            },
            {
              name: '面积',
              type: 'bar',
              data: res.listData.map(item => item.zmj),
              yAxisIndex: 1,
              color: 'rgb(63,218,213)'
            },
            {
              name: '套数',
              type: 'bar',
              data: res.listData.map(item => item.ts),
              yAxisIndex: 2,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'bar',
              data: res.listData.map(item => item.bjl),
              yAxisIndex: 2,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          ywlbchart.resize()
        })
      })

    },
    drawBdclb() {
      var bdclbchart = echarts.init(document.getElementById('bdclbchart'))
      this.$http.post('/bms/bigData/queryYwCountByType', {
        "type": "bdclb",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        bdclbchart.setOption({
          title: {
            text: '业务统计((不动产类别)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['价格', '面积', '办件量', '套数']
          },
          xAxis: {
            data: res.listData.map(item => item.bdclb),
            axisLabel: {
              rotate: -60
            }
          },
          yAxis: [
            {
              type: 'value',
              name: '金额',
              position: 'left',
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
              position: 'right',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '办件量/套数',
              position: 'right',
            },
          ],

          series: [
            {
              name: '价格',
              type: 'bar',
              data: res.listData.map(item => item.zjg),
              yAxisIndex: 0,
              color: 'red'
            },
            {
              name: '面积',
              type: 'bar',
              data: res.listData.map(item => item.zmj),
              yAxisIndex: 1,
              color: 'rgb(63,218,213)'
            },
            {
              name: '套数',
              type: 'bar',
              data: res.listData.map(item => item.ts),
              yAxisIndex: 2,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'bar',
              data: res.listData.map(item => item.bjl),
              yAxisIndex: 2,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          bdclbchart.resize()
        })
      })

    },
    drawYt() {
      var ytchart = echarts.init(document.getElementById('ytchart'))
      this.$http.post('/bms/bigData/queryYwCountByType', {
        "type": "yt",
        "beginTime": this.startTime,
        "endTime": this.endTime
      }).then(async res => {
        ytchart.setOption({
          title: {
            text: '业务统计(房屋用途)'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['价格', '面积', '办件量', '套数']
          },
          xAxis: {
            data: res.listData.map(item => item.yt),
            axisLabel: {
              rotate: -60
            }
          },
          yAxis: [
            {
              type: 'value',
              name: '金额',
              position: 'left',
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
              position: 'right',
              offset: 80, // y轴位置的偏移量
            },
            {
              type: 'value',
              name: '办件量/套数',
              position: 'right',
            },
          ],

          series: [
            {
              name: '价格',
              type: 'bar',
              data: res.listData.map(item => item.zjg),
              yAxisIndex: 0,
              color: 'red'
            },
            {
              name: '面积',
              type: 'bar',
              data: res.listData.map(item => item.zmj),
              yAxisIndex: 1,
              color: 'rgb(63,218,213)'
            },
            {
              name: '套数',
              type: 'bar',
              data: res.listData.map(item => item.ts),
              yAxisIndex: 2,
              color: 'rgb(25,118,210)'
            },
            {
              name: '办件量',
              type: 'bar',
              data: res.listData.map(item => item.bjl),
              yAxisIndex: 2,
              color: '#299E58'
            },
          ]
        })
        window.addEventListener('resize', () => {
          ytchart.resize()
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
  position: relative;
}
.text {
  text-align: center;
}
.btn {
  position: absolute;
  right: 20%;
  top: 0;
}
.head {
  text-align: center;
  height: 50px;
  line-height: 50px;
  border: 1px solid rgba(0, 0, 0, 0.6);
}
.content {
  width: 400px;
  padding: 10px 20px;
  border: 1px solid rgba(0, 0, 0, 0.6);
}
</style>
