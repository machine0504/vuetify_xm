<template>
  <div class="mask" v-if="isShow">
    <div class="idcard-wrap">
      <div class="message" style="position: relative">
        <span class="title">验证码校验:</span>
        <img
          src="../../assets/close.png"
          alt=""
          width="30"
          height="30"
          style="position: absolute; top: 16px; right: 16px"
          @click="closeYW"
        />
      </div>
      <div>
        <div class="mobile">
          <input
            type="text"
            placeholder="请输入手机号"
            class="input_mobile"
            v-model="dqgrInfo.lxdh"
            disabled
          />
        </div>
        <div class="mobile">
          <input
            type="text"
            placeholder="请输入验证码"
            class="input_mobile"
            v-model="code"
          />
          <button class="btn" @click="getCode" :disabled="!canSendCode">
            {{ noteCodeText }}
          </button>
        </div>
      </div>
      <div class="submit" v-if="submitBtn">
        <button class="btn" @click="nextStep">下一步</button>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      versionType: window.baseConfig.versionType,
      isShow: false,
      dqgrInfo: JSON.parse(localStorage.getItem("_userinfo")),
      submitBtn: true,
      noteCodeText: "点击获取",
      uuid: "",
      code: "",
    };
  },

  created() {},
  computed: {
    canSendCode() {
      return this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取";
    },
  },

  methods: {
    /*eslint-disable*/
    //点击获取验证码
    getCode() {
      if (this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取") {
        //倒计时
        let num = 60;
        this.noteCodeText = num + "秒";
        this.timer = setInterval(() => {
          --num;
          if (num > 0) {
            let numStr = num > 9 ? num + "" : "0" + num;
            this.noteCodeText = numStr + "秒";
          } else {
            clearInterval(this.timer);
            this.noteCodeText = "重新获取";
          }
        }, 1000);
        this.$http
          .post("/v1/user/sendVerificationCode", {
            phone: this.dqgrInfo.lxdh,
          })
          .then((res) => {
            console.log(res);
            this.uuid = res;
          });
      }
    },
    //关闭窗口
    closeYW() {
      this.isShow = false;
    },
    nextStep() {
      if (this.code) {
        this.$http
          .post("/v1/user/validateVerificationCode", {
            uuid: this.uuid,
            phone: this.dqgrInfo.lxdh,
            code: this.code,
          })
          .then((res) => {
            // 创建自定义事件
            var event = document.createEvent("HTMLEvents");
            // 初始化testEvent事件
            event.initEvent("code", false, true);
            event.data = { code: this.submitBtn };
            document.querySelector(".mask").remove();
            // 触发自定义事件
            window.dispatchEvent(event);
          });
      } else {
        this.$confirm("验证码为空", [
          {
            text: "知道了",
          },
        ]);
      }
    },
  },
};
</script>
<style scoped >
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
}
.idcard-wrap {
  width: 80%;
  max-width: 400px;
  height: auto;
  background-color: #ffffff;
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.idcard-wrap .message {
  display: flex;
  align-items: center;
}
.mobile {
  margin: 10px 0;
  /* display: flex;
  justify-content: center;
  align-items: center; */
}
.mobile .input_mobile {
  outline-style: none;
  border: 1px solid #ccc;
  border-radius: 3px;
  padding: 13px 14px;
  width: 284px;
  height: 40px;
  font-size: 14px;
  font-weight: 700;
  font-family: "Microsoft soft";
  margin-left: 30px;
}
.mobile .btn {
  background: #2196f3;
  color: #ffffff;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 12px;
  text-align: center;
  height: 30px;
  width: 60px;
  line-height: 30px;
  outline: none;
  border-radius: 5px;
  margin-left: 16px;
}
.idcard-wrap .message .title {
  margin-left: 10px;
  height: 40px;
  line-height: 40px;
  font-size: 18px;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
}
.idcard-wrap .message .btn {
  color: #2196f3;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 14px;
  margin-left: 5px;
  height: 40px;
  line-height: 40px;
  outline: none;
}
.upload {
  margin: 10px 0;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}
.upload .delete {
  cursor: pointer;
  position: absolute;
  top: 15px;
  left: calc(50% + 50px);
  z-index: 2;
}
.upload-file {
  width: 258px !important;
  height: 56px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
  cursor: pointer;
  position: absolute;
}
.file-wrap {
  display: flex;
  /* justify-content: space-around; */
  flex-direction: column;
  align-items: center;
  width: 40%;
  max-width: 300px;
  height: auto;
  background-color: #bdbdbd;
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.file {
  position: relative;
  display: inline-block;
  background: #ffffff;
  /* border: 1px solid #99d3f5; */
  border-radius: 6px;
  padding: 4px 12px;
  overflow: hidden;
  color: #000;
  font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
  line-height: 20px;
  margin: 10px 0;
}
.file input {
  position: absolute;
  font-size: 100px;
  right: 0;
  top: 0;
  opacity: 0;
  cursor: pointer;
}
.submit {
  display: flex;
  width: 100%;
  height: 60px;
  justify-content: center;
  align-items: center;
}
.submit .btn {
  background: #2196f3;
  color: #ffffff;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 16px;
  text-align: center;
  height: 30px;
  width: 80px;
  line-height: 30px;
  outline: none;
  border-radius: 5px;
}
</style>