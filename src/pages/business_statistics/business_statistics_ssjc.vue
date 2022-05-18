<template>
  <v-container>
    <v-row>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-select label="类别" v-model="classification" :items="classificationArr" item-text="name" item-value="value"></bit-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <bit-select label="统计方式" v-model="type" :items="typeArr" item-text="name" item-value="value"></bit-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getData">
          查询
        </v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <div id="chart" class="mychart"></div>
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
      typeArr: [{
        name: '月',
        value: '月'
      }, {
        name: '年',
        value: '年'
      }],
    }
  },
  mounted() {
    this.getCurrentDate()
  },
  methods: {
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
    getData() {
      this.drawChart()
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
