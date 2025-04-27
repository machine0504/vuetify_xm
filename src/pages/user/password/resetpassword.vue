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
        <div v-if="grInfo&&grInfo.grqch == '李成洪'" class="btn_wrap">
          <button class="btn" @click="testaaa">对话框</button>
        </div>
        <div class="btn_wrap">
          <button class="btn" @click="reset">修改</button>
        </div>
      </div>
    </v-container>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      valid: true,
      oldpas: '',
      newpas: '',
      pasShow: false, //显示/隐藏密码
      oldpasrules: [(v) => !!v || '旧密码不能为空'],
      newpasrules: [
        (v) => !!v || '新密码不能为空',
        (v) =>
          (v &&
            v.length >= 8 &&
            /^(?![A-Za-z0-9]+$)(?![a-z0-9\W]+$)(?![A-Za-z\W]+$)(?![A-Z0-9\W]+$)[a-zA-Z0-9\W]{8,}$/.test(
              v
            ) &&
            v.length <= 15) ||
          '密码由8位以上15位以下数字、大小写字母、特殊字符组成',
      ],
      Cardrules: [(v) => !!v || '验证码不能为空'],
      code: '',
      noteCodeText: '点击获取', //获取验证码按钮的文字,
      suffix: false,
      codeText: '',
      timer: null,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
    }
  },
  methods: {
    //李成洪测试按钮
    testaaa(){
      this.$router.push('/iframe_test')
    },
    //修改密码
    reset() {
      this.$refs.form.validate()
      if (this.$refs.form.validate()) {
        this.$http
          .post('/v1/user/account/changePassword', {
            passwordold: this.$bit.sm2EncryptionFn(this.oldpas),
            passwordnew: this.$bit.sm2EncryptionFn(this.newpas),
            checkData: {
              userCode: this.code,
              type: 'update',
            },
          })
          .then((res1) => {
            this.$router.push('/login')
          })
      }
    },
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
      let allurl=`/v1/user/account/update/send`
      if(window.baseConfig.versionType.indexOf('宝鸡')!=-1){
          //加密处理
          let requestTime=Date.now()
          allurl=`/v1/user/account/update/send?requestTime=${requestTime}`
          let urlObj = this.$bit.transformUrlToObj(allurl);
          let paramsObj = {...urlObj};
          let requestUrl=allurl.split( '?' )[ 0 ];
          let urlParamsStr = this.$bit.transformObjToUrl(paramsObj);
          if(urlParamsStr.indexOf('?')!=-1){
              requestUrl += '?encrypt='+this.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
              allurl=requestUrl
          }
      }
      this.$http.get(allurl).then((res) => {
        console.log(res)
      })
    },
  },
}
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