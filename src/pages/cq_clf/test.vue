<template>
    <div class="page">
        <v-row>
          <!-- 左侧布局 -->
          <v-col class="left-column" cols="2">
            <v-card>
              <v-card-title>左侧栏</v-card-title>
              <!-- 左侧栏的 ECharts 图表 -->
              <div id="echartscontainer"  class="mychart">aaaaaaa</div>
            </v-card>
          </v-col>
  
          <!-- 右侧布局 -->
          <v-col class="right-column" cols="8">
            <v-row>
              <v-col v-for="(item, index) in items" :key="index" class="drag-handle" >
                <v-card>
                  <v-card-title>{{ item }}</v-card-title>
                </v-card>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
    </div>
  </template>
  
  <script>
 import echarts from 'echarts'
  
  export default {
    data() {
      return {
        items: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']
      };
    },
    mounted() {
      // 在组件挂载后初始化 ECharts 图表
      this.initECharts();
    },
    methods: {
      initECharts() {
  
        // 使用 ECharts 初始化图表
        const myChart = echarts.init(document.getElementById('echartscontainer'));
        console.log(myChart)
  
        // 示例数据
        const data = [120, 200, 150, 80, 70, 110];
  
        // 配置项
        const option = {
            xAxis: {
                type: 'category',
                data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
            },
            yAxis: {
                type: 'value'
            },
            series: [
                {
                data: [150, 230, 224, 218, 135, 147, 260],
                type: 'line'
                }
            ]
            };
  
        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
      }
    }
  };
  </script>
  
  <style>
  .page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
   
    height: 100%;
}
  .left-column {
    background-color: #eeeeee;
    padding: 20px;
  }
  
  .right-column {
    background-color: #ffffff;
  }
  
  .drag-handle {
    cursor: grab;
  }
  .mychart {
  width: 100%;
  height: 300px;
}
  </style>
  