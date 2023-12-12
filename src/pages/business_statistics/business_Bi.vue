<template>
  <div class="page">
  <v-row >
    <v-col cols="12" sm="12" md="6" lg="4">
      <bit-date label="开始时间" required v-model="startTime" :today="false"></bit-date>
    </v-col>
    <v-col cols="12" sm="12" md="6" lg="4">
      <bit-date label="结束时间" required v-model="endTime" :today="false"></bit-date>
    </v-col>
    <v-col cols="12" sm="12" md="6" lg="4">
      <bit-select label="类别" v-model="jzwzt"  :noDefault='true' :items="jzwztArr" item-text="name" item-value="value"></bit-select>
    </v-col>
      <!-- <v-col cols="12" sm="12" md="6" lg="4">
          <bit-autocomplete   label="开发企业"  select :items="dwQuery"  @change='autocompleteChange' item-text="dwqch" item-value="dwxh"  auto-grow></bit-autocomplete>
      </v-col> -->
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
  </v-row>
</div>
        
 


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
      jzwzt:'',
      jzwztArr: [
      {
        name: '期房',
        value: '期房'
      } ,{
        name: '现房',
        value: '现房'
      },{
        name: '存量房',
        value: '存量房'
      }
    ],
    kfqy:null,
    autocompleteList:[],
    selectInfo:[],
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
    dwQuery(v) {
			this.autocompleteList = this.$http.post("/organization/query", {dwqch: v})
      return  this.autocompleteList
		},
    autocompleteChange(e){
        this.autocompleteList.then(res=>{
            res.forEach(item=>{
                if(item.dwxh == e) {
                  if(this.selectInfo.indexOf(item.dwqch)<0){
                    this.selectInfo.push(item.dwqch)
                  }
                }
            })
        })
    },
    getData() {
      this.$http.post('/bms/bigData/queryCLCountByCondition',{beginTime:this.startTime,endTime:this.endTime,jzwzt:this.jzwzt,qymc:this.kfqy}).then(res=>{
        const tstj =  echarts.init(document.getElementById('tstj'))
        const optionje = {
                title: {
                    text:'交易信息报表'
                },
                tooltip: {
                    trigger: 'axis'
                },
                legend: {
                    data: ['总面积','套数']
                },
                xAxis: {
                    type: 'category',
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
                ],
                series: [
                    {
                        data: res.map(item => item.zmj),
                        type: 'line',
                        name: '总面积',
                        color: 'red',
                        yAxisIndex: 0,
                    },
                    {
                      name: '套数',
                      type: 'line',
                      data: res.map(item => item.ts),
                      color: 'rgb(63,218,213)',
                      yAxisIndex: 1,
                    },
                ]
        };
        tstj.setOption(optionje);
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