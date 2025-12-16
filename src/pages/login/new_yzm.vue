<template>
  <div class="final_wrap">
    <div class="final_topimg">
      <img :src="topBannerImg" alt="" class="topimg" @load="resize_img">
    </div>
    <div class="final_select">
      <v-tabs v-model="tab" fixed-tabs centered color="#2699FF" height="48px" @change="login">
        <v-tab :value="0">短信登录</v-tab>
        <v-tab :value="1">密码登录</v-tab>
      </v-tabs>
    </div>
    <div class="final_form">
      <v-container style="padding:0 24px">
        <v-form ref="form" lazy-validation v-model="valid" class="nocq_main_content">
          <v-row>
            <v-col cols="12">
              <v-text-field
                v-model="mobile"
                placeholder="请输入手机号"
                prepend-inner-icon="mdi-cellphone-android"
                filled
                rounded
                dense
                color="#3B94FF"
                background-color="#F6F7F9"
                :rules="usernameRules"
              ></v-text-field>
              <template>
                <v-text-field
                  v-if="suffix"
                  v-model="code"
                  placeholder="请输入短信验证码"
                  prepend-inner-icon="mdi-android-messages"
                  filled
                  rounded
                  dense
                  color="#3B94FF"
                  background-color="#F6F7F9"
                  :suffix="codeText"
                ></v-text-field>
                <v-text-field
                  v-else
                  v-model="code"
                  placeholder="请输入短信验证码"
                  prepend-inner-icon="mdi-android-messages"
                  filled
                  rounded
                  dense
                  color="#3B94FF"
                  background-color="#F6F7F9"
                  :rules="coderules"
                  append-icon="mdi-email-send-outline"
                  @click:append="sendCode"
                ></v-text-field>
              </template>
            </v-col>
          </v-row>
        </v-form>
        <div class="footer_content">
          <div class="btn_wrap">
            <button class="btn" @click="dxlogin">登录</button>
          </div>
        </div>

        <!-- 滑块验证码弹窗 -->
        <v-dialog
          v-model="dialogVisible"
          max-width="340"
          content-class="verify-dialog"
          persistent
        >
          <v-card class="verify-card">
            <v-card-title class="dialog-title">
              安全验证
              <v-spacer></v-spacer>
              <v-icon small @click="dialogVisible = false">mdi-close</v-icon>
            </v-card-title>

            <v-card-text class="verify-content">
              <div class="slide-verify" id="slideVerify" onselectstart="return false;">
                
                <div class="canvas-area" :class="{ 'loading': isImageLoading }">
                  <v-progress-circular
                    v-if="isImageLoading"
                    indeterminate
                    color="#2699FF"
                    class="loading-icon"
                  ></v-progress-circular>
                  
                  <!-- 背景图 -->
                  <img 
                    v-if="captchaData.bgImg" 
                    :src="captchaData.bgImg" 
                    class="canvas-bg" 
                  />
                  
                  <!-- 滑块图 -->
                  <img 
                    v-if="captchaData.blockImg"
                    :src="captchaData.blockImg" 
                    class="canvas-block"
                    :style="{ 
                        left: sliderLeft + 'px', 
                        top: captchaData.blockY + 'px' 
                    }"
                  />
                  
                  <div class="refresh-icon" @click="refreshVerify">
                    <v-icon color="#fff" small>mdi-autorenew</v-icon>
                  </div>
                </div>

                <div class="slider-container">
                  <div class="slider-mask" :style="{ width: sliderLeft + 'px' }">
                    <div class="slider" 
                        :style="{ left: sliderLeft + 'px' }"
                        @mousedown="startDrag" 
                        @touchstart="startDrag"
                        :class="verifyStatus"
                    >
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
      </v-container>
    </div>
    <div class="final_footerimg">
      <v-img :src="bottomBannerImg" width="100%" height="100%"></v-img>
    </div>
  </div>
</template>

<script>
import res from '@/router/ctt/res';



export default {
  data() {
    return {
      tab: 0,
      topBannerImg: require('../../assets/cq/new_login/final_mobile_login.png'),
      bottomBannerImg: require('../../assets/cq/new_login/final_mobile_login_footer.svg'),
      valid: true,
      mobile: '',
      usernameRules: [v => !!v || '手机号不能为空'],
      coderules: [v => !!v || "验证码不能为空"],
      code: '',
      uuid: '',
      suffix: false,
      codeText: '',
      timer: null,
      isHanzhong: window.baseConfig.versionType.indexOf('汉中') != -1,
      dialogVisible: false,

      // --- 滑块验证码相关数据 ---
      isImageLoading: false,
      containerWidth: 280, 
      captchaData: {
          bgImg: '',      
          blockImg: '',   
          blockY: 0,      
          token: '',      
          originalWidth: 0 
      },
      sliderLeft: 0,
      isDragging: false,
      originX: 0,
      verifyStatus: '', 
      sliderText: '向右滑动填充拼图',
    }
  },
  created() {
    if (this.$bit.deviceType == 'Mobile') {
      this.topBannerImg = require('../../assets/cq/new_login/final_mobile_login.png')
      this.bottomBannerImg = require('../../assets/cq/new_login/final_mobile_login_footer.svg')
    } else {
      this.topBannerImg = require('../../assets/cq/new_login/final_pc_login.png')
      this.bottomBannerImg = require('../../assets/cq/new_login/final_pc_login_footer.svg')
    }
  },
  beforeDestroy() {
    this.removeMoveEvents();
  },
  methods: {
    resize_img() {
      let img = document.querySelector('.topimg')
      if(!img) return;
      let realWidth = img.width; 
      let realHeight = img.height; 
      let w = img.parentNode.offsetWidth
      let h = img.parentNode.offsetHeight
      this.$bit.resizeImg(realWidth, realHeight, w, h).then(res => {
        img.style.cssText = "position:absolute;top:" + -res.o.off_t + "px;left:" + -res.o.off_l + "px;width:" + res.n.w + "px;height:" + res.n.h + "px;";
      })
    },
    login() {
      if (this.tab == 1) {
        this.$router.push('/login')
      }
    },
    
   

    // 1. 初始化: 获取验证码
    async initSlideVerify() {
      this.isImageLoading = true;
      this.verifyStatus = '';
      this.sliderLeft = 0;
      this.sliderText = '向右滑动填充拼图';
      
      this.captchaData = { 
          bgImg: '', blockImg: '', blockY: 0, token: '', originalWidth: 0 
      };
      
      try {
        const res = await this.$http.get('/v2/captcha/get', { 
            params: { phone: this.mobile } 
        });
        console.log(res);
        // 【关键】：直接读取 res.data，绕过全局拦截器
        // 根据你之前的截图，数据结构是 { id: "...", backgroundImage: "...", ... }
        // 原生 axios 的响应结构是 { data: { ...后端返回的JSON... }, status: 200, ... }
        const backendData = res;

        if (backendData && backendData.id) {
            this.captchaData.token = backendData.id;
            this.captchaData.bgImg = backendData.backgroundImage;
            this.captchaData.blockImg = backendData.sliderImage;
            this.captchaData.blockY = backendData.y;

            // 加载图片计算比例
            const img = new Image();
            img.onload = () => {
                this.captchaData.originalWidth = img.width;
                this.isImageLoading = false;
            };
            img.onerror = () => {
                this.isImageLoading = false;
                this.sliderText = '图片加载异常';
            };
            img.src = this.captchaData.bgImg;
        } else {
            throw new Error("返回数据无效");
        }

      } catch (error) {
        console.error("验证码加载失败:", error);
        this.isImageLoading = false;
        this.sliderText = '加载失败，点击刷新';
      }
    },

    // 2. 拖拽相关逻辑 (不变)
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

    // 3. 拖拽结束: 校验验证码
    async onDragEnd(e) {
      if (!this.isDragging) return;
      this.isDragging = false;
      this.removeMoveEvents();

      // 计算真实坐标
      let realMoveX = this.sliderLeft;
      if (this.captchaData.originalWidth && this.containerWidth) {
          const ratio = this.captchaData.originalWidth / this.containerWidth;
          realMoveX = Math.round(this.sliderLeft * ratio);
      }

      try {
        this.$http.post('/v2/captcha/check', {
            id: this.captchaData.token,
            x: realMoveX,
            phone: this.mobile,
            type: "wjmm"
        }).then(res=>{
          this.uuid = res
          
          this.verifyStatus = 'success';
          this.sliderText = '验证通过';
          this.dialogVisible = false;
          this.startCountdown();
        })

    

      } catch (error) {
        console.error("校验失败:", error);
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

    refreshVerify() {
      this.initSlideVerify();
    },

    async sendCode() {
      if (this.mobile) {
        this.dialogVisible = true;
        this.$nextTick(() => {
          this.initSlideVerify();
        });
      } else {
        this.$message.error('请先输入手机号!');
      }
    },

    // 这里的发送短信仍然保持原有的逻辑（通常需要加密等复杂操作，适合保留用统一封装的请求）
    async sendSmsCode() {
      let encrypt = {
        phone: this.mobile,
        type: "wjmm"
      }
      encrypt.requestTime = Date.now()
      
      let jsData = JSON.stringify(encrypt)
      encrypt = this.$bit.sm2EncryptionFn(jsData)
      
      // 注意：这里仍然使用全局的 $http，因为短信接口通常是标准的
      this.$http.post("/v1/user/sendVerificationCode", { encrypt: encrypt }).then(res => {
        this.uuid = res;
      }).catch(err => {
        clearInterval(this.timer);
        this.codeText = "";
        this.suffix = false;
      });
    },

    dxlogin() {
      console.log(this.uuid);
      if (this.$refs.form.validate()) {
        this.$http.post('/sys/login/loginWithSMSCode', {
          "uuid": this.uuid,
          "code": this.code,
          "phone": this.mobile,
        }).then(async res => {
          localStorage["isLogin"] = true;
          localStorage["isToken"] = res;
          let isLogin = Boolean(localStorage["isLogin"]);
          this.$store.commit("isLogin", isLogin);
          this.$store.commit("isToken", res);
          
          await this.$api.getGrInfo().then(async res => {
            res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
            await this.$store.commit('userInfo/set', res);
            if (this.$route.query._id) {
              this.userid = res.userid;
              this.$router.replace(`/user/joinunit?dwid=${this.$route.query.dwid}&userid=${this.userid}&dwqch=${this.$route.query.dwqch}`);
            } else {
              this.$router.replace('/index');
            }
          });
        })
      }
    },

    startCountdown() {
      let num = 120;
      this.codeText = num + "秒";
      this.suffix = true;
      this.timer = setInterval(() => {
        --num;
        if (num > 0) {
          this.codeText = num > 9 ? `${num}秒` : `0${num}秒`;
        } else {
          clearInterval(this.timer);
          this.codeText = "";
          this.suffix = false;
        }
      }, 1000);
    },
  }
}
</script>

<style lang="scss" scoped>
.verify-dialog {
  .verify-card {
    border-radius: 12px;
    overflow: hidden;
    user-select: none;

    .dialog-title {
      font-size: 16px;
      font-weight: 600;
      padding: 12px 20px;
      background: #f8f9fa;
      border-bottom: 1px solid #eee;
    }

    .verify-content {
      padding: 20px;
      display: flex;
      justify-content: center;

      .slide-verify {
        position: relative;
        width: 280px; 
        
        .canvas-area {
          position: relative;
          width: 280px;
          height: 155px;
          background: #f2f2f2;
          border-radius: 4px;
          overflow: hidden;

          /* 背景图 */
          .canvas-bg {
            width: 100%;
            height: 100%;
            display: block;
            object-fit: cover; 
          }

          /* 滑块图 */
          .canvas-block {
            position: absolute;
            left: 0;
            top: 0;
            z-index: 2;
          }

          .loading-icon {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: 3;
          }

          .refresh-icon {
            position: absolute;
            top: 5px;
            right: 5px;
            z-index: 4;
            cursor: pointer;
            background: rgba(0,0,0,0.3);
            border-radius: 50%;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            &:hover {
              background: rgba(0,0,0,0.6);
            }
          }
        }

        .slider-container {
          position: relative;
          width: 280px;
          height: 40px;
          background: #f7f9fa;
          border: 1px solid #e4e7eb;
          border-radius: 2px;
          margin-top: 15px;

          .slider-mask {
            position: absolute;
            left: 0;
            top: 0;
            height: 38px;
            background: #D1E9FE;
            border-color: #1991FA;
            border-radius: 2px 0 0 2px;
          }

          .slider {
            position: absolute;
            top: 0;
            left: 0;
            width: 40px;
            height: 38px;
            background: #fff;
            box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);
            cursor: pointer;
            transition: background 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10;
            
            &:hover {
              background: #1991FA;
              .v-icon { color: #fff !important; }
            }

            &.success {
              background: #52CCBA;
              border-color: #52CCBA;
            }

            &.fail {
              background: #f56c6c;
              border-color: #f56c6c;
            }
          }

          .slider-text {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            line-height: 38px;
            text-align: center;
            font-size: 14px;
            color: #666;
            z-index: 1;
            user-select: none;
          }
        }
      }
    }
  }
}

.final_wrap {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  .final_topimg {
    width: 100%;
    height: 27vh;
    position: relative;
  }
  .final_select{
    width: 100%;
    height: 8vh;
    display: flex;
    align-items: center;
    justify-content: center;
    .v-tab{
        font-size: 16px !important;
    }
  }
  .final_form{
    .nocq_main_content {
        width: 100%;
        height: auto;
    }
    .footer_content{
        width: 100%;
        height: 40vh;
        .btn_wrap{
            display: flex;
            justify-content: center;
            height:8vh;
            .btn{
                width: 100%;
                max-width: 400px;
                height: 50px;
                background: linear-gradient(90deg, #00C6FB 0%, #005BEA 100%);
                box-shadow: 0px 3px 10px 1px rgba(59,148,255,0.5000);
                border-radius: 12px;
                opacity: 0.8;
                color: #FFFFFF;
                font-size: 20px;
                font-weight: 400;
                font-family: PingFang SC-Regular, PingFang SC;
                letter-spacing: 3px;
            }
        }
    }
  }
  .final_footerimg{
        width: 100%;
        height: 7vh;
        position: fixed;
        bottom: 0;
  }
}
</style>