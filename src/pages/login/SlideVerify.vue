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
          <div class="canvas-area" :class="{ 'loading': isImageLoading }">
            <v-progress-circular v-if="isImageLoading" indeterminate color="#2699FF" class="loading-icon"></v-progress-circular>
            <!-- 背景图 -->
            <img v-if="captchaData.bgImg" :src="captchaData.bgImg" class="canvas-bg" />
            <!-- 滑块图 -->
            <img v-if="captchaData.blockImg" :src="captchaData.blockImg" class="canvas-block" 
                 :style="{ left: sliderLeft + 'px', top: captchaData.blockY + 'px' }"/>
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
      this.captchaData = { bgImg: '', blockImg: '', blockY: 0, token: '', originalWidth: 0 };
      
      try {
        const res = await this.$http.get('/v2/captcha/get', { params: { phone: this.phone } });
        // 兼容处理：有些项目 axios 拦截器处理过 data，有些没有，这里做个简单兼容
        const data = res.data || res;
        
        if (data && data.id) {
          this.captchaData.token = data.id;
          this.captchaData.bgImg = data.backgroundImage;
          this.captchaData.blockImg = data.sliderImage;
          this.captchaData.blockY = data.y;
          
          const img = new Image();
          img.onload = () => {
            this.captchaData.originalWidth = img.width;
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

      let realMoveX = this.sliderLeft;
      if (this.captchaData.originalWidth && this.containerWidth) {
        const ratio = this.captchaData.originalWidth / this.containerWidth;
        realMoveX = Math.round(this.sliderLeft * ratio);
      }

      try {
        const res = await this.$http.post('/v2/captcha/check', {
          id: this.captchaData.token, x: realMoveX, phone: this.phone, type: "wjmm"
        });
        
        this.verifyStatus = 'success';
        this.sliderText = '验证通过';
        setTimeout(() => {
          this.visible = false;
          this.$emit('success', res); // 这里的 res 通常是 uuid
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
    .dialog-title { font-size: 16px; font-weight: 600; padding: 12px 20px; background: #f8f9fa; border-bottom: 1px solid #eee; display: flex; align-items: center;}
    .verify-content {
      padding: 20px; display: flex; justify-content: center;
      .slide-verify {
        position: relative; width: 280px; 
        .canvas-area {
          position: relative; width: 280px; height: 155px; background: #f2f2f2; border-radius: 4px; overflow: hidden;
          .canvas-bg { width: 100%; height: 100%; display: block; object-fit: cover; }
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