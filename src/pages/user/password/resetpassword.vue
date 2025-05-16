<template>
  <v-container id="content" fluid>
    <v-container>
      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-inner-icon="mdi-lock"
              placeholder="请输入旧密码"
              color="#3B94FF"
              background-color="#F6F7F9"
              filled
              rounded
              :rules="oldpasrules"
              v-model="oldpas"
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-inner-icon="mdi-lock-check"
              placeholder="请输入新密码"
              color="#3B94FF"
              background-color="#F6F7F9"
              filled
              rounded
              :rules="newpasrules"
              v-model="newpas"
              :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'"
              :type="pasShow ? 'text' : 'password'"
              @click:append="pasShow = !pasShow"
            ></v-text-field>
          </v-col>

          <v-col cols="12" sm="6">
            <template>
              <v-text-field
                v-if="suffix"
                v-model="code"
                placeholder="请输入验证码"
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
                placeholder="请输入验证码"
                prepend-inner-icon="mdi-android-messages"
                filled
                rounded
                dense
                color="#3B94FF"
                background-color="#F6F7F9"
                :rules="Cardrules"
                append-icon="mdi-email-send-outline"
                @click:append="sendCode"
              ></v-text-field>
            </template>
          </v-col>
        </v-row>
      </v-form>
      <div class="footer_content">
        <div class="btn_wrap">
          <button class="btn" @click="reset">修改</button>
        </div>
      </div>
      <!-- 新增图形验证码弹窗 -->
      <v-dialog
        v-model="dialogVisible"
        max-width="500"
        content-class="verify-dialog"
      >
        <v-card class="verify-card">
          <v-card-title class="dialog-title">
            安全验证
            <v-icon class="ml-2" color="#2699FF">mdi-shield-check</v-icon>
          </v-card-title>

          <v-card-text class="verify-content">
            <!-- 验证码图片 -->
            <div class="image-wrapper">
              <v-img
                :src="imgUrl"
                class="verify-image"
                @click="refreshImageCode"
              >
                <template v-slot:placeholder>
                  <v-row class="fill-height" justify="center" align="center">
                    <v-progress-circular indeterminate color="#2699FF" />
                  </v-row>
                </template>
              </v-img>
              <div class="refresh-hint">
                <v-icon small color="#999">mdi-autorenew</v-icon>
                <span>点击图片刷新验证码</span>
              </div>
            </div>

            <!-- 输入框 -->
            <v-text-field
              v-model="imgCode"
              outlined
              placeholder="请输入图中的验证码"
              color="#2699FF"
              hide-details
              class="verify-input"
              @keyup.enter="handleVerifyCode"
            >
              <template v-slot:prepend-inner>
                <v-icon color="#2699FF">mdi-image-filter-center-focus</v-icon>
              </template>
            </v-text-field>
          </v-card-text>

          <v-card-actions class="dialog-actions">
            <v-btn
              depressed
              color="#2699FF"
              dark
              class="action-btn"
              @click="handleVerifyCode"
            >
              确认发送
            </v-btn>
            <v-btn
              text
              color="#999"
              class="action-btn"
              @click="dialogVisible = false"
            >
              取消
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-container>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      valid: true,
      oldpas: "",
      newpas: "",
      pasShow: false, //显示/隐藏密码
      oldpasrules: [(v) => !!v || "旧密码不能为空"],
      newpasrules: [
        (v) => !!v || "新密码不能为空",
        (v) =>
          (v &&
            v.length >= 8 &&
            /^(?![A-Za-z0-9]+$)(?![a-z0-9\W]+$)(?![A-Za-z\W]+$)(?![A-Z0-9\W]+$)[a-zA-Z0-9\W]{8,}$/.test(
              v
            ) &&
            v.length <= 15) ||
          "密码由8位以上15位以下数字、大小写字母、特殊字符组成",
      ],
      Cardrules: [(v) => !!v || "验证码不能为空"],
      code: "",
      noteCodeText: "点击获取", //获取验证码按钮的文字,
      suffix: false,
      codeText: "",
      timer: null,
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      imgUrl: "",
      dialogVisible: false,
      imgCode: "", // 用户输入的图形验证码
    };
  },
  methods: {
    //修改密码
    reset() {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        this.$http
          .post("/v1/user/account/changePassword", {
            passwordold: this.$bit.sm2EncryptionFn(this.oldpas),
            passwordnew: this.$bit.sm2EncryptionFn(this.newpas),
            checkData: {
              userCode: this.code,
              type: "update",
            },
          })
          .then((res1) => {
            this.$router.push("/login");
          });
      }
    },
    refreshImageCode() {
      this.imgUrl =
        window.baseConfig.baseUrl +
        `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(
          this.grInfo.lxdh
        )}&time=${Date.now()}`;
    },
    // 新增方法：处理验证码验证
    async handleVerifyCode() {
      if (!this.imgCode) {
        this.$message.error("请输入图形验证码");
        return;
      }
      try {
        // 这里需要根据实际情况验证图形验证码
        // 示例使用简单的非空验证，实际情况可能需要调用API验证
        if (this.imgCode) {
          this.dialogVisible = false;
          this.startCountdown();
          await this.sendSmsCode();
        }
      } catch (error) {
        console.error("验证码验证失败:", error);
        this.imgUrl += "&t=" + Date.now(); // 刷新验证码
      }
    },
    // 新增方法：获取图形验证码
    async getImageCode() {
      this.imgUrl =
        window.baseConfig.baseUrl +
        `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(
          this.grInfo.lxdh
        )}&time=${Date.now()}`;
    },
    // 新增方法：发送短信验证码（抽离原有逻辑）
    async sendSmsCode() {
      let allurl = `/v1/user/account/update/send`;
      if (window.baseConfig.versionType.indexOf("宝鸡") != -1) {
        // 添加图形验证码参数
        allurl += `&imgCode=${this.imgCode}`;
        // 原有加密逻辑
        let requestTime = Date.now();
        allurl = `/v1/user/account/update/send?imgCode=${this.imgCode}&requestTime=${requestTime}&userPhone=${this.grInfo.lxdh}`;
        let urlObj = this.$bit.transformUrlToObj(allurl);
        let paramsObj = { ...urlObj };
        let requestUrl = allurl.split("?")[0];
        let urlParamsStr = this.$bit.transformObjToUrl(paramsObj);
        if (urlParamsStr.indexOf("?") != -1) {
          requestUrl +=
            "?encrypt=" +
            this.$bit.sm2EncryptionFn(urlParamsStr.replace("?", ""));
          allurl = requestUrl;
        }
      }
      await this.$http.get(allurl).then((res) => {
        console.log(res)
      }).catch(err=>{
          clearInterval(this.timer);
          this.codeText = "";
          this.suffix=false
          this.dialogVisible=true
      });
    },
    // 新增方法：启动倒计时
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
    //发送验证码
    async sendCode() {
      try {
        // 宝鸡版本需要图形验证码
        if (window.baseConfig.versionType.indexOf("宝鸡") != -1) {
          // 先获取图形验证码
          await this.getImageCode();
          this.dialogVisible = true;
        } else {
          // 其他版本直接发送
          this.startCountdown();
          await this.sendSmsCode();
        }
      } catch (error) {
        console.error("获取验证码失败:", error);
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.verify-dialog {
  .verify-card {
    border-radius: 12px !important;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

    .dialog-title {
      font-size: 20px;
      font-weight: 600;
      color: #333;
      padding: 24px;
      border-bottom: 1px solid #eee;
      background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
    }

    .verify-content {
      padding: 24px;

      .image-wrapper {
          margin: 0 auto;
          max-width: 200px;

        .verify-image {
          height: 80px;
          width: 200px;
          border: 1px solid #eee;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s;

          &:hover {
            box-shadow: 0 2px 12px rgba(38, 153, 255, 0.2);
          }
        }

        .refresh-hint {
          font-size: 12px;
          color: #999;
          width: 100%;
          text-align: center;
          span {
            margin-left: 4px;
          }
        }
      }

      .verify-input {
          max-width: 300px;
          margin: 12px auto 0;
        ::v-deep .v-input__slot {
          fieldset {
            border-color: #ddd !important;
          }

          &:hover fieldset {
            border-color: #2699ff !important;
          }
        }

        ::v-deep input::placeholder {
          color: #999 !important;
        }
      }
    }

    .dialog-actions {
      padding: 16px 24px;
      border-top: 1px solid #eee;
      justify-content: flex-end;

      .action-btn {
        margin-left: 12px;
        min-width: 100px;
        border-radius: 6px;
        transition: all 0.3s;

        &:first-child {
          background: linear-gradient(135deg, #2699ff 0%, #1c7cd5 100%);

          &:hover {
            opacity: 0.9;
            transform: translateY(-1px);
          }
        }

        &:last-child {
          &:hover {
            color: #2699ff !important;
          }
        }
      }
    }
  }
}

@media (max-width: 600px) {
  .verify-dialog {
    margin: 16px;

    .verify-card {
      .dialog-title {
        padding: 16px;
        font-size: 18px;
      }

      .verify-content {
        padding: 16px;
      }

      .dialog-actions {
        padding: 12px 16px;
      }
    }
  }
}
.footer_content {
  width: 100%;
  height: 40vh;
  .btn_wrap {
    display: flex;
    justify-content: center;
    height: 8vh;
    .btn {
      width: 100%;
      max-width: 400px;
      height: 50px;
      background: linear-gradient(90deg, #00c6fb 0%, #005bea 100%);
      box-shadow: 0px 3px 10px 1px rgba(59, 148, 255, 0.5);
      border-radius: 12px;
      opacity: 0.8;
      color: #ffffff;
      font-size: 20px;
      font-weight: 400;
      font-family: PingFang SC-Regular, PingFang SC;
      letter-spacing: 3px;
    }
  }
}
</style>