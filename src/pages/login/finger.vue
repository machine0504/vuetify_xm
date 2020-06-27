<template>
  <v-container>
    <v-row justify="center">
      <v-dialog v-model="dialog" persistent max-width="290">
        <v-card elevation="12" class="mx-auto" max-width="290">
          <v-img src="../../assets/finger.png" width="100" height="100"></v-img>
          <v-card-title>{{fingertext ||'请扫描指纹'}}</v-card-title>
          <v-card-text>验证身份已完成登录</v-card-text>
          <v-card-actions>
            <v-btn color="green darken-1" text @click="loginIndex" large>取消</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>
<script>
/*eslint-disable*/
export default {
  data() {
    return {
      dialog: true,
      //   zhiwen: false,
      //   showFinger: false,
      fingertext: "请扫描指纹"
    };
  },
  methods: {
    loginIndex() {
      this.dialog = false;
      this.$router.push("login");
    }
  },
  created() {
    // let _this = this;
    // if (this.zhiwen) {
    //   this.zhiwen = false;
    //   return;
    // }
    if (!window.plus) {
      return;
    }
    // 检查是否支持指纹识别
    if (plus.fingerprint) {
      if (!plus.fingerprint.isSupport()) {
        plus.nativeUI.alert("此设备不支持指纹识别");
        return;
      }
      if (!plus.fingerprint.isKeyguardSecure()) {
        plus.nativeUI.alert("此设备未设置密码锁屏，无法使用指纹识别");
        return;
      }
      if (!plus.fingerprint.isEnrolledFingerprints()) {
        plus.nativeUI.alert("此设备未录入指纹，请到设置中开启");
        return;
      }
      var waiting = null;
      plus.fingerprint.authenticate(
        v => {
          // plus.nativeUI.alert("指纹识别成功");
          // plus.nativeUI.alert("1", JSON.stringify(v));
          plus.device.getInfo({
            success: function(e) {
              plus.nativeUI.alert("getDeviceInfo success: " + JSON.stringify(e));
            },
            fail: function(e) {
              plus.nativeUI.alert("getDeviceInfo failed: " + JSON.stringify(e));
            }
          });
        },
        e => {
          switch (e.code) {
            case e.AUTHENTICATE_MISMATCH:
              plus.nativeUI.toast("指纹匹配失败，请重新输入");
              this.fingertext = "指纹匹配失败，请重试";
              break;
            case e.AUTHENTICATE_OVERLIMIT:
              plus.nativeUI.alert(
                "指纹识别失败次数超出限制，请使用其它方式进行认证"
              );
              this.dialog = false;
              this.$router.push("login");
              break;
            default:
              plus.nativeUI.alert("指纹识别失败(" + e.code + ")，请重试");
              this.fingertext = "指纹识别失败(" + e.code + ")，请重试";
              break;
          }
        }
      );
    } else {
      plus.nativeUI.alert("当前环境不支持指纹识别API，请更新到最新版本");
    }
  }
};
</script>
<style scoped>
</style>