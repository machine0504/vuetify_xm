<template>
  <v-container fluid>
    <v-container>
      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-tablet-android"
              label="原手机号"
              color="#9575cd"
              :rules="Mobilerules"
              v-model="olxdh"
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-tablet-android"
              label="新手机号"
              color="#9575cd"
              :rules="Mobilerules"
              v-model="nlxdh"
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" style="display: flex">
            <v-text-field
              dense
              prepend-icon="mdi-whatsapp"
              label="验证码"
              color="#9575cd"
              style="width: 60%"
              v-model="code"
              :rules="Cardrules"
            ></v-text-field>
            <v-btn
              depressed
              style="color: #fff"
              color="#64B5F6"
              ripple
              @click="sendCode"
              >{{ noteCodeText }}</v-btn
            >
          </v-col>
        </v-row>
      </v-form>
      <v-row justify="center">
        <v-btn
          class="ma-2"
          color="#64b5f6"
          dark
          ripple
          large
          min-width="250"
          @click="reset"
          elevation="12"
        >
          修改
        </v-btn>
      </v-row>
    </v-container>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      valid: true,
      olxdh: "",
      nlxdh: "",
      code: "",
      uuid: "",
      Mobilerules: [
        (v) => !!v || "手机号不能为空",
        (v) => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确",
      ],
      Cardrules: [(v) => !!v || "验证码不能为空"],
      noteCodeText: "点击获取", //获取验证码按钮的文字,
      timer: null, //短信验证码的定时器
      ywdy: null,
    };
  },
  computed: {
    //检查手机号是否输入正确或后台验证手机号是否能够注册
    check_phone() {
      return /^1[3456789]\d{9}$/.test(this.lxdh);
    },
    //检查能否发送短信验证码
    canSendCode() {
      return this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取";
    },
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
    sendCode() {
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
          .post("/v1/user/updatePhone/sendCode", {
            type: "phone", //验证方式：idcard
            lxdh: this.olxdh, //旧手机号
            target: this.nlxdh, //用于接收短信的手机号码（需要绑定的手机号），
            token: localStorage["isToken"],
          })
          .then((res) => {
            this.uuid = res;
          });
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