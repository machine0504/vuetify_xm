<template>
  <v-container id="content" class="page-login" fluid>
    <v-container>
      <v-row class="ma-4" justify="center">
        <div style="position:relative;">
          <div id="qrCode" ref="qrCodeDiv"></div>
          <p style="text-align:center;">{{pcLoginText}}</p>
          <div class="refresh" v-if="isShowPCRefresh" @click="bindPCQRCode">
            <v-icon size="60">mdi-refresh</v-icon>
          </div>
        </div>
      </v-row>
    </v-container>
  </v-container>
</template>
<script>
import { loginApi } from '../../apis/login-login';
import QRCode from "qrcodejs2";
export default {
  data() {
    return {
      pcloginuuid: '',
      pcLoginText: '请使用一体化APP扫码登录',
      pcRefreshTime: 300000,
      pcFirstRequestTime: 10000,
      pcEveryRequestTime: 5000,
      isShowPCRefresh: false,
    };
  },
  mounted() {
    this.bindPCQRCode()
  },
  methods: {
    bindPCQRCode() {
      this.$refs.qrCodeDiv.innerHTML = ''
      this.isShowPCRefresh = false
      this.pcLoginText = '请使用一体化APP扫码登录'
      this.pcloginuuid = this.$bit.uuid();
      let codeContent = encodeURIComponent(
        `uuid=${this.pcloginuuid}&paltform=pc`
      )
      new QRCode(this.$refs.qrCodeDiv, {
        text: codeContent,
        width: 200,
        height: 200,
        colorDark: "#333333", //二维码颜色
        colorLight: "#ffffff", //二维码背景色
        correctLevel: QRCode.CorrectLevel.L, //容错率，L/M/H
      })
      this.setPCTimers()
    },
    setPCTimers() {
      var firstRequestTimer, refreshTimer, everyRequestTimer
      refreshTimer = setTimeout(() => {
        this.pcLoginText = '二维码已过期，请刷新'
        this.isShowPCRefresh = true
        clearInterval(everyRequestTimer)
      }, this.pcRefreshTime)
      firstRequestTimer = setTimeout(() => {
        console.log('first')
        if (2 == 1) {
          console.log('login')
        } else {
          everyRequestTimer = setInterval(() => {
            console.log('every')
          }, this.pcEveryRequestTime)
        }
      }, this.pcFirstRequestTime)
    }
  }
};
</script>
<style scoped>
#content {
  /* background: linear-gradient(to top, #64b5f6 10%, #b2ebf2 100%); */
  height: 100%;
}
.page-login {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  flex-wrap: nowrap;
}
#qrCode {
  margin: 100px 0 50px 0;
}
.refresh {
  position: absolute;
  top: 170px;
  left: 70px;
  z-index: 10;
  background-color: #fff;
}
</style>
