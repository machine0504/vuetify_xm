<template>
  <v-container
    class="pa-5 pa-md-6 pa-lg-10"
    style="display: flex; justify-content: center; align-items: center"
  >
    <v-card
      max-width="450"
      elevation="12"
      style="position: relative; width: 100%"
    >
      <v-row
        class="ma-0 px-5"
        justify="center"
        style="padding-top: 20px; flex-direction: column; align-items: center"
      >
        <template>
          <div class="t">
            <div class="l">
              <span  style="white-space: normal; word-break: break-all" v-if="grInfo.dqdwlb.indexOf('资规局')!==-1">请保存二维码,发送给申请人,使用APP扫码上传资料</span>
              <span  style="white-space: normal; word-break: break-all" v-else>请使用APP扫码上传资料</span>
            </div>
          </div>
        </template>
      </v-row>
      <v-row class="ma-4" justify="center">
        <div id="qrCode" ref="qrCodeDiv"></div>
      </v-row>
      <div
        class="mt-2"
        style="
          display: flex;
          justify-content: space-around;
          align-items: center;
          width: 100%;
          margin-bottom: 10px;
        "
      >
        <v-btn class="px-3" large dark color="#FF9652" @click="seeDetail">查看附件资料</v-btn>
      </div>
    </v-card>
  </v-container>
</template>

<script>
import QRCode from "qrcodejs2";
export default {
  name: "qrCode",
  data() {
    return {
      grInfo:JSON.parse(localStorage.getItem('_userinfo'))
    };
  },
  props:{
    ywbh: {
      type: [String, Number],
    },
  },
  created(){

  },
  mounted: function () {
    this.$nextTick(function () {
      this.bindQRCode();
    });
  },
  methods: {
    bindQRCode: function () {
      new QRCode(this.$refs.qrCodeDiv, {
        // text: window.baseConfig.baseUrl.replace('ii-ui',`ii/#/xxuploads?ywbh=${this.ywbh}`),
        text:`bitscan/xxuploads?ywbh=${this.ywbh}`,
        width: 200,
        height: 200,
        colorDark: "#333333", //二维码颜色
        colorLight: "#ffffff", //二维码背景色
        correctLevel: QRCode.CorrectLevel.L, //容错率，L/M/H
      });
    },
    seeDetail(){
        this.$emit('ZJdetail',false)
    }
  },
};
</script>
<style lang="scss" scoped>
.t {
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  line-height: 22px;
  .l {
    white-space: nowrap;
    letter-spacing: 5px;
  }
  .r {
    word-break: break-all;
    margin-bottom: 8px;
    letter-spacing: 0.5px;
  }
}
</style>