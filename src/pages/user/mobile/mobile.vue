<template>
  <v-container fluid>
    <v-container>
      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-inner-icon="mdi-cellphone"
              placeholder="请输入原手机号"
              color="#3B94FF"
              background-color="#F6F7F9"
              filled
              rounded
              :rules="Mobilerules"
              v-model="olxdh"
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-inner-icon="mdi-cellphone-android"
              placeholder="请输入新手机号"
              color="#3B94FF"
              background-color="#F6F7F9"
              filled
              rounded
              :rules="Mobilerules"
              v-model="nlxdh"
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
    </v-container>
  </v-container>
</template>
<script>
import {formRules} from '@/common/validate-rules.js';
export default {
  data() {
    return {
			formRules,
      valid: true,
      olxdh: "",
      nlxdh: "",
      code: "",
      uuid: "",
      Mobilerules: formRules.mobileRules,
      Cardrules: [(v) => !!v || "验证码不能为空"],
      ywdy: null,
      suffix: false,
      codeText: '',
      timer: null,
    };
  },
  async created() {
    await this.$api
      .getYwdy({
        ywmcxh: 16217,
      })
      .then(async (res) => {
        this.ywdy = res;
      });
  },
  methods: {
    //发送验证码
    sendCode() {
      //倒计时
      let num = 120
      this.codeText = num + '秒'
      this.suffix = true
      this.timer = setInterval(() => {
        --num
        if (num > 0) {
          let numStr = num > 9 ? num + '' : '0' + num
          this.codeText = numStr + '秒'
        } else {
          clearInterval(this.timer)
          this.codeText = ''
          this.suffix = false
        }
      }, 1000)
        let encrypt={
          type: "phone", //验证方式：idcard
          lxdh: this.olxdh, //旧手机号
          target: this.nlxdh, //用于接收短信的手机号码（需要绑定的手机号），
          token: localStorage["isToken"],
        }
        if(window.baseConfig.versionType.indexOf('宝鸡')!=-1){
          encrypt.requestTime=Date.now()
          let jsData=JSON.stringify(encrypt)
          encrypt=jsData
          //加密处理
          encrypt=this.$bit.sm2EncryptionFn(encrypt)
          this.$http.post('/v1/user/updatePhone/sendCode',{encrypt:encrypt}).then((res) => {
            this.uuid = res;
          })
        }else{
          this.$http.post('/v1/user/updatePhone/sendCode',encrypt).then((res) => {
            this.uuid = res;
          })
        }
    },
    async reset() {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        await this.$bit.bitKycFn(this.ywdy.hddy).then(async (res) => {
          this.$http
            .post("/v1/user/updatePhone", {
              target: this.nlxdh,
              code: this.code,
              uuid: this.uuid,
              token: localStorage["isToken"], //目标系统为ii后台时需要，目标系统为MITT-UI时不需要该字段。
            })
            .then((res1) => {
              this.$confirm("修改成功", [
                {
                  text: "知道了",
                  onPress: () => {
                    this.$router.push("/index");
                  },
                },
              ]);
            });
        });
      }
    },
  },
};
</script>
<style lang="scss" scoped>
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