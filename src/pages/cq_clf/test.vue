<template>
    <div class="page">
        <v-row>
          <!-- 左侧布局 -->
          <v-col class="left-column" cols="auto" style="width: 320px; height: 100vh;">
            <v-card class="left-card-two">
              <!-- 左侧栏的 ECharts 图表 -->
              <v-card-title class="external-title">图表示例</v-card-title>
            </v-card>
            <v-card class="left-card">
              <!-- 左侧栏的 ECharts 图表 -->
              <div
              id="echarts-container"
              class="center-container"
              draggable="true"
              @mousedown="handleMouseDown"
              @mouseup="handleMouseUp"
              @mousemove="handleMouseMove"
            ></div>
            <div v-if="isDragging" class="moving-echarts-container" :style="movingEchartsStyle"></div>
            </v-card>
          </v-col>
          <v-divider vertical></v-divider>
          <!-- 右侧布局 -->
          <v-col class="right-column" style="height: 100vh;">
            <v-row>
              <v-col cols="12">
              <div id="canvas" class="canvas"></div>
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
        items: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'],
        isDragging: false,
        movingEchartsStyle: {
          left: 0,
          top: 0,
        },
      };
    },
    mounted() {
      // 在组件挂载后初始化 ECharts 图表
      this.initECharts();
    },
    methods: {
      initECharts() {
  
        // 使用 ECharts 初始化图表
        const myChart = echarts.init(document.getElementById('echarts-container'));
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
      },
      handleMouseDown() {
      // 在鼠标按下时触发，设置拖拽状态为true
      this.isDragging = true;
      },
      handleMouseUp() {
        // 在鼠标松开时触发，设置拖拽状态为false
        this.isDragging = false;
      },
      handleMouseMove(event) {
        // 在鼠标移动时触发，如果处于拖拽状态，则更新移动中的图表表示例的位置
        if (this.isDragging) {
          const containerId = 'moving-echarts-container';

          // 初始化移动中的图表表示例
          if (!document.getElementById(containerId)) {
            this.initECharts(containerId);
          }

          // 获取图表容器元素
          const movingEchartsContainer = document.getElementById(containerId);

          // 计算鼠标相对于左上角的偏移量
          const offsetX = event.clientX - movingEchartsContainer.offsetWidth / 2;
          const offsetY = event.clientY - movingEchartsContainer.offsetHeight / 2;

          // 更新移动中的图表表示例的位置
          this.movingEchartsStyle = {
            left: `${offsetX}px`,
            top: `${offsetY}px`,
          };
        }
      },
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
   
    padding: 10px;
  /* 添加凹陷效果的阴影 */
   box-shadow: 4px 0 10px rgba(0, 0, 0, 0.1);
  }
  
  .right-column {
    background-color: #ffffff;
  padding: 20px;
  }
  
  .drag-handle {
    cursor: grab;
  }
  .mychart {
  width: 200px;
  height: 200px;
}
.v-divider {
  background-color: #ccc;
  height: 100%;
}
.left-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  height: 250px;
  margin-left: 10px;
  margin-bottom: 10px;
}
.left-card-two{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  height: 50px;
  margin-left: 10px;
  margin-bottom: 10px;
}
.center-container {
  width: 100%;
  position: absolute; /* 添加绝对定位，以便于拖拽操作 */
  height: 200px;
}
.moving-echarts-container {
  width: 200px;
  height: 200px;
  position: absolute; /* 添加绝对定位，以便于拖拽操作 */
  pointer-events: none !important; /* 禁止事件触发到下方的元素 */
}
.canvas {
  width: 1200px;
  height: 800px;
  background-color: lightblue;
}
  </style>
  