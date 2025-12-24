<template>
  <v-dialog v-model="visible" max-width="340" content-class="verify-dialog" persistent>
    <v-card class="verify-card">
      <v-card-title class="dialog-title">
        安全验证
        <v-spacer></v-spacer>
        <v-icon small @click="closeDialog">mdi-close</v-icon>
      </v-card-title>

      <v-card-text class="verify-content">
        <div class="slide-verify" onselectstart="return false;">
          <!-- 画布区域：去掉固定高度，由图片撑开 -->
          <div class="canvas-area" :class="{ 'loading': isImageLoading }" ref="canvasArea">
            <v-progress-circular v-if="isImageLoading" indeterminate color="#2699FF" class="loading-icon"></v-progress-circular>
            
            <!-- 背景图：改为 block 显示，宽度 100%，高度自适应 -->
            <img 
              v-if="captchaData.bgImg" 
              :src="captchaData.bgImg" 
              class="canvas-bg" 
            />
            
            <!-- 滑块图：增加缩放控制，确保与背景图比例一致 -->
            <img 
              v-if="captchaData.blockImg" 
              :src="captchaData.blockImg" 
              class="canvas-block" 
              :style="{ 
                  left: sliderLeft + 'px', 
                  top: (captchaData.blockY * scaleRatio) + 'px',
                  transform: `scale(${scaleRatio})`,
                  transformOrigin: 'left top'
              }"
            />
            
            <div class="refresh-icon" @click="refreshVerify">
              <v-icon color="#fff" small>mdi-autorenew</v-icon>
            </div>
          </div>

          <div class="slider-container">
            <div class="slider-mask" :style="{ width: sliderLeft + 'px' }">
              <div class="slider" :style="{ left: sliderLeft + 'px' }"
                   @mousedown="startDrag" @touchstart="startDrag"
                   :class="verifyStatus">
                <v-icon size="20" color="#666" v-if="verifyStatus === ''">mdi-arrow-right</v-icon>
                <v-icon size="20" color="#fff" v-if="verifyStatus === 'success'">mdi-check</v-icon>
                <v-icon size="20" color="#fff" v-if="verifyStatus === 'fail'">mdi-close</v-icon>
              </div>
            </div>
            <div class="slider-text">{{ sliderText }}</div>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "SlideVerify",
  props: {
    show: { type: Boolean, default: false },
    phone: { type: String, default: '' }
  },
  data() {
    return {
      visible: false,
      isImageLoading: false,
      containerWidth: 280,
      captchaData: { bgImg: '', blockImg: '', blockY: 0, token: '', originalWidth: 0 },
      sliderLeft: 0,
      isDragging: false,
      originX: 0,
      verifyStatus: '',
      sliderText: '向右滑动填充拼图',
      scaleRatio: 1, // 新增：缩放比例
    }
  },
  watch: {
    show(val) {
      this.visible = val;
      if (val) this.initSlideVerify();
    },
    visible(val) {
      this.$emit('update:show', val);
    }
  },
  beforeDestroy() {
    this.removeMoveEvents();
  },
  methods: {
    closeDialog() { this.visible = false; },
    async initSlideVerify() {
      this.isImageLoading = true;
      this.verifyStatus = '';
      this.sliderLeft = 0;
      this.sliderText = '向右滑动填充拼图';
      this.scaleRatio = 1; // 重置比例
      this.captchaData = { bgImg: '', blockImg: '', blockY: 0, token: '', originalWidth: 0 };
      
      try {
        const res = await this.$http.get('/v2/captcha/get', { params: { phone: this.phone } });
        const data = res.data || res;
        
        if (data && data.id) {
          this.captchaData.token = data.id;
          this.captchaData.bgImg = data.backgroundImage;
          this.captchaData.blockImg = data.sliderImage;
          this.captchaData.blockY = data.y;
          
          const img = new Image();
          img.onload = () => {
            this.captchaData.originalWidth = img.width;
            // 计算缩放比例：容器宽度 / 图片原始宽度
            if (this.captchaData.originalWidth > 0) {
                this.scaleRatio = this.containerWidth / this.captchaData.originalWidth;
            }
            this.isImageLoading = false;
          };
          img.src = this.captchaData.bgImg;
        }
      } catch (error) {
        console.error("验证码加载失败:", error);
        this.isImageLoading = false;
        this.sliderText = '加载失败，点击刷新';
      }
    },
    startDrag(e) {
      if (this.verifyStatus === 'success' || this.isImageLoading) return;
      this.isDragging = true;
      this.originX = e.clientX || e.touches[0].clientX;
      document.addEventListener('mousemove', this.onDragMove);
      document.addEventListener('mouseup', this.onDragEnd);
      document.addEventListener('touchmove', this.onDragMove);
      document.addEventListener('touchend', this.onDragEnd);
    },
    onDragMove(e) {
      if (!this.isDragging) return;
      const clientX = e.clientX || e.touches[0].clientX;
      const moveX = clientX - this.originX;
      if (moveX < 0 || moveX > this.containerWidth - 50) return;
      this.sliderLeft = moveX;
    },
    async onDragEnd(e) {
      if (!this.isDragging) return;
      this.isDragging = false;
      this.removeMoveEvents();

      // 发送给后端时，由于后端需要原始坐标，这里我们需要将当前位移还原回原始比例
      // 公式：真实X = 当前位移X / 缩放比例
      let realMoveX = this.sliderLeft;
      if (this.scaleRatio > 0) {
        realMoveX = Math.round(this.sliderLeft / this.scaleRatio);
      }

      try {
        const res = await this.$http.post('/v2/captcha/check', {
          id: this.captchaData.token, x: realMoveX, phone: this.phone, type: "wjmm"
        });
        
        this.verifyStatus = 'success';
        this.sliderText = '验证通过';
        setTimeout(() => {
          this.visible = false;
          this.$emit('success', res); 
        }, 500);
      } catch (error) {
        this.verifyStatus = 'fail';
        this.sliderText = '验证失败';
        setTimeout(() => {
          this.verifyStatus = '';
          this.sliderLeft = 0;
          this.sliderText = '向右滑动填充拼图';
          this.refreshVerify();
        }, 800);
      }
    },
    removeMoveEvents() {
      document.removeEventListener('mousemove', this.onDragMove);
      document.removeEventListener('mouseup', this.onDragEnd);
      document.removeEventListener('touchmove', this.onDragMove);
      document.removeEventListener('touchend', this.onDragEnd);
    },
    refreshVerify() { this.initSlideVerify(); }
  }
}
</script>

<style lang="scss" scoped>
.verify-dialog {
  .verify-card {
    border-radius: 12px; overflow: hidden; user-select: none;
    .dialog-title { 
      font-size: 16px; font-weight: 600; padding: 12px 20px; 
      background: #f8f9fa; border-bottom: 1px solid #eee; display: flex; align-items: center;
    }
    .verify-content {
      padding: 20px; display: flex; justify-content: center;
      .slide-verify {
        position: relative; width: 280px; 
        
        /* 核心修改：画布区域 */
        .canvas-area {
          position: relative; 
          width: 280px; 
          /* 去掉固定高度，改为最小高度，让图片自然撑开 */
          height: auto; 
          min-height: 155px; 
          background: #f2f2f2; 
          border-radius: 4px; 
          overflow: hidden;
          
          /* 核心修改：背景图片 */
          .canvas-bg { 
            width: 100%; 
            height: auto; /* 保持比例 */
            display: block; /* 清除底部间隙 */
            /* 去掉 object-fit: cover，防止裁剪 */
          }
          
          .canvas-block { position: absolute; left: 0; top: 0; z-index: 2; }
          .loading-icon { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 3; }
          .refresh-icon {
            position: absolute; top: 5px; right: 5px; z-index: 4; cursor: pointer;
            background: rgba(0,0,0,0.3); border-radius: 50%; width: 24px; height: 24px;
            display: flex; align-items: center; justify-content: center;
          }
        }

        .slider-container {
          position: relative; width: 280px; height: 40px; background: #f7f9fa;
          border: 1px solid #e4e7eb; border-radius: 2px; margin-top: 15px;
          .slider-mask { position: absolute; left: 0; top: 0; height: 38px; background: #D1E9FE; border-color: #1991FA; border-radius: 2px 0 0 2px; }
          .slider {
            position: absolute; top: 0; left: 0; width: 40px; height: 38px; background: #fff;
            box-shadow: 0 0 3px rgba(0, 0, 0, 0.3); cursor: pointer; transition: background 0.2s;
            display: flex; align-items: center; justify-content: center; z-index: 10;
            &.success { background: #52CCBA; border-color: #52CCBA; }
            &.fail { background: #f56c6c; border-color: #f56c6c; }
          }
          .slider-text { position: absolute; top: 0; left: 0; width: 100%; height: 100%; line-height: 38px; text-align: center; font-size: 14px; color: #666; z-index: 1; }
        }
      }
    }
  }
}
</style>