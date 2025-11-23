<template>
  <div class="progress-bar-container">
    <div class="progress-bar" :style="{ width: progress + '%' }">
      {{ progress }}%
    </div>
    <div class="progress-status" style="color: #888888;" v-if="progress < 50">
      <div class="scrolling-text">正在查询数据...</div>
    </div>
    <div class="progress-status" style="color: #888888;" v-else-if="progress < 80 && progress >= 50">
      <div class="scrolling-text">正在解析数据...</div>
    </div>
	<div class="progress-status" style="color: #888888;" v-else-if="progress < 90 && progress >= 80">
	  <div class="scrolling-text">努力加载中...</div>
	</div>
    <div class="progress-status" style="color: #888888;" v-else-if="progress < 98 && progress >= 90">
      <div class="scrolling-text">即将完成，请稍候...</div>
    </div>
	<div class="progress-status" style="color: #888888;" v-else-if="progress == 98 ">
	  <div class="scrolling-text">数据处理中，即将显示...</div>
	</div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      progress: 1,
      timeout: null
    };
  },
  mounted() {
    this.startProgress();
  },
  methods: {
    startProgress() {
      if (this.timeout) {
        clearInterval(this.timeout);
      }
      this.progress = 1;
      this.timeout = setInterval(() => {
        if (this.progress < 99) { // 检查是否已经达到或超过100%
          if (this.progress < 50) {
            this.progress += 25; // 这里简化了进度增加的逻辑，使其更直观
          } else if (this.progress < 80) {
            let increment = Math.round(Math.random() * 10) + 1; // 随机增加1到10的进度
            this.progress += increment;
            // 不需要再单独设置 this.progress = 80; 因为下面的检查会处理
          } else {
            let increment = Math.round(Math.random() * 5) + 1; // 随机增加1到5的进度，因为接近完成所以增加得更慢
            this.progress += increment;
          }
          // 在每次增加后检查是否超过100%
          if (this.progress > 98) {
            this.progress = 98; // 确保不会超过100%
          }
        } else {
          clearInterval(this.timeout);
          // 这里可以添加完成后的逻辑，比如显示一个“完成”消息（如果需要的话）
        }
      }, 2000);
    },
  },
};
</script>

<style scoped>
.progress-bar-container {
  width: 100%;
  background-color: #f3f3f3;
  margin-top: 20px;
  position: relative; /* 添加这个以便绝对定位状态消息 */
}

.progress-bar {
  height: 30px;
  background-color: #4caf50;
  text-align: center;
  line-height: 30px;
  color: white;
}

.progress-status {
  position: absolute; 
  width: 100%;
  text-align: center;
  top: 30px; 
}

</style>