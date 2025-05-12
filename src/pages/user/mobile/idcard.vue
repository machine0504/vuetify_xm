<template>
  <v-container fluid>
  <v-container>
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-badge-account-horizontal-outline"
            label="居民身份证"
            clearable
            color="#9575cd"
            :rules="Idrules"
            v-model="Idcard"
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
        <v-col cols="12" sm="6" style="display:flex">
          <v-text-field
            dense
            prepend-icon="mdi-whatsapp"
            label="验证码"
            color="#9575cd"
            style="width:60%"
            v-model="code"
            :rules="Cardrules"
          ></v-text-field>
          <v-btn depressed color="#64B5F6" dark ripple @click="sendCode">点击获取</v-btn>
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
      Idcard: "",
      nlxdh: "",
      code: "",
      uuid: "",
      Idrules: [
        v => !!v || "居民身份证不能为空",
        v =>
          /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "居民身份证格式不正确"
      ],
      Mobilerules: [
        v => !!v || "手机号不能为空",
        v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
      ],
      Cardrules: [v => !!v || "验证码不能为空"]
    };
  },
  methods: {
    sendCode() {
        let encrypt={
          type: "idcard", //验证方式：idcard
          zjhm: this.Idcard, //身份证号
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
    reset() {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        this.$http
          .post("/v1/user/updatePhone", {
            target: this.nlxdh,
            code: this.code,
            uuid: this.uuid,
            token: localStorage["isToken"] //目标系统为ii后台时需要，目标系统为MITT-UI时不需要该字段。
          })
          .then(res => {
            console.log(res);
          });
      }
    }
  }
};
</script>