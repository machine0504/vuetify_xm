<template>
  <div class="page">
    <v-container>
        <v-row >
            <v-col cols="12" sm="12" md="6" lg="4">
                <bit-date label="开始时间" v-model="startTime" :today="false"></bit-date>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
                <bit-date label="结束时间" v-model="endTime" :today="false"></bit-date>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
                <bit-select label="类别" v-model="classification" :items="typeArr" item-text="name" item-value="value"></bit-select>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
                <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getData">
                查询
                </v-btn>
            </v-col>
        </v-row>
        <v-row >
        
       
        <v-col cols="12">
          <div id="tstj" class="mychart"></div>
        </v-col>
        <v-col cols="12">
          <div id="tjje" class="mychart"></div>
        </v-col>
        <v-col cols="12">
          <div id="tjmj" class="mychart"></div>
        </v-col>
      </v-row>
   
    </v-container>
  </div>
  </template>
  <script>
  import echarts from 'echarts'
  export default {
    name: 'business_clf_qcy',
    data() {
      return {
        isXingtai: window.baseConfig.versionType.indexOf('邢台') != -1,
        charts: '',
        startTime: '',
        endTime: '',
        typeArr: [
        {
          name: '时间',
          value: 'rq'
        } ,{
          name: '用途',
          value: 'yt'
        }
      ],
     //{name: '部门',value: 'bm'}, {name: '不动产类别',value: 'bdclb'}
      classification:'rq'
  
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
        this.$http.post('/bms/bigData/queryFyfbYwCountByType',{beginTime:this.startTime,endTime:this.endTime,type:this.classification}).then(res=>{
           
            const tjje =  echarts.init(document.getElementById('tjje'))
            const tstj =  echarts.init(document.getElementById('tstj'))
            const tjmj =  echarts.init(document.getElementById('tjmj'))
            let text1 = '存量房交易金额按时间统计'
            let text2 = '存量房交易套数按时间统计'
            let text3 = '存量房交易面积按时间统计'
            if(this.classification == 'yt'){
                text1 = '存量房交易金额按用途统计'
                text2 = '存量房交易套数按用途统计'
                text3 = '存量房交易面积按用途统计'
            }
            const optionje = {
                title: {
                    text:text1
                },
                tooltip: {
                    trigger: 'axis'
                },
                legend: {
                    data: ['总金额(万元)']
                },
                xAxis: {
                    type: 'category',
                    data:this.classification == 'yt'? res.listData.map(item => item.yt): res.listData.map(item => item.wcsj)
                },
                yAxis: {
                    type: 'value'
                },
                series: [
                    {
                        data: res.listData.map(item => item.zjg/10000),
                        type: 'line',
                        name: '总金额(万元)',
                        color: 'rgb(63,218,213)',
                    },
                ]
            };
            const optionmj = {
                title: {
                    text:text3
                },
                tooltip: {
                    trigger: 'axis'
                },
                legend: {
                    data: ['总面积(㎡)']
                },
                xAxis: {
                    type: 'category',
                    data:this.classification == 'yt'? res.listData.map(item => item.yt): res.listData.map(item => item.wcsj)
                },
                yAxis: {
                    type: 'value'
                },
                series: [
                    {
                        data: res.listData.map(item => item.zmj),
                        type: 'bar',
                        name: '总面积(㎡)',
                        color: 'rgb(25,118,210)',
                    }
                ]
            };
            const optiontj = {
                title: {
                    text: text2
                },
                tooltip: {
                    trigger: 'axis'
                },
                legend: {
                    data: ['总套数']
                },
                xAxis: {
                    type: 'category',
                    data: this.classification == 'yt'? res.listData.map(item => item.yt): res.listData.map(item => item.wcsj)
                },
                yAxis: {
                    type: 'value'
                },
                series: [
                    {
                        data: res.listData.map(item => item.ts),
                        type: 'bar',
                        name: '总套数',
                        color: 'rgb(25,118,210)'
                    },
                ]
            };
            tjje.setOption(optionje);
            tjmj.setOption(optionmj);
            tstj.setOption(optiontj);
        })
      },
 
    },
  
  }
  </script>
  <style scoped>
  .page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
   
    height: 100%;
}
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
  