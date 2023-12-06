<template>
    <v-container>
        <v-row >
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
        <v-row >
        <v-col cols="12">
          <div id="spfpzysthbchart" class="mychart"></div>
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
        this.$http.post('/bms/bigData/queryFyfbYwCountByType',{beginTime:this.startTime,endTime:this.endTime,type:'rq'}).then(res=>{
            var tsmjjjchart = echarts.init(document.getElementById('tsmjjjchart'))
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
  