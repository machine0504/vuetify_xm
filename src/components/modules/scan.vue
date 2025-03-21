<template>
  <v-container
    class="pa-5 pa-md-6 pa-lg-10"
    style="display: flex; justify-content: center; align-items: center;"
  >
    <v-card
      max-width="375"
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
              <span style="white-space: normal; word-break: break-all;display:block;font-size:18px;text-align: center;font-weight: 400;"
                >{{scanTitle}}</span
              >
              <span style="white-space: normal; word-break: break-all;font-size:14px;color:#F0AD4E;display: block;text-align: center;">{{scanTitle1}}</span>
              <span v-if="!isFQR" style="white-space: normal; word-break: break-all;font-size:14px;color:#F0AD4E;display: block;text-align: center;">并请及时通知业务申请人,你已完成信息采集</span>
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
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 100%;
          margin-bottom: 10px;
        "
      >
        <v-btn class="px-3" large dark color="#FF9652" @click="close"
          >关闭</v-btn
        >
      </div>
    </v-card>
  </v-container>
</template>
<script>
/*eslint-disable*/
import QRCode from "qrcodejs2";
export default {
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      scanTitle:'请使用APP扫码签字',
      scanTitle1:'操作完成确认以后再关闭二维码',
      isFQR:false,
      versionType: window.baseConfig.versionType,
    };
  },
  props: {
    ywxh: {
      type: String|Number
    },
    ywbh: {
      type: String,
    },
    grType: {
      type: Object,
      default: () => {
        return {};
      },
    },
    signType: {
      type: Number,
    },
    confirm: {
      type: Object,
      default: () => {
        return {};
      },
    },
    cancel: {
      type: String,
      default: () => {
        return '';
      },
    },
    ifChangePage: {
      type: String,
      default: () => {
        return '';
      },
    },
  },
  created() {
    this.scanTitle=`请使用${this.$bit.setAppName('APP')},扫码签字`
    if(this.versionType.indexOf('铜陵')!=-1){
      this.scanTitle=`请使用${this.$bit.setAppName('APP')},扫码同意`
    }
    // this.$http.post( '/jgdzqz/hqywqzzt', {ywbh:this.ywbh}).then(res=>{
    //   if(res.ywsfxyqz=='是'){
    //     this.scanTitle=`请使用${this.$bit.setAppName('APP')}扫码录像或签字`
    //     this.scanTitle1='操作完成确认以后再关闭二维码'
    //   }
    // })
    if(this.confirm.isFQR){
      if(this.confirm.isFQR=='是'){
        this.isFQR=true
      }
    }
  },
  mounted: function () {
    this.$nextTick(function () {
      this.bindQRCode();
    });
  },
  methods: {
    bindQRCode: function () {
      let gr;
      //申请人自己操作
      if (this.confirm.isYD == "是" || this.confirm.isJD == "是") {
        gr = {
          grqch: this.grInfo.grqch,
          zjhm: this.grInfo.zjhm,
        };
      }else{
        //中介操作
        gr = {
          grqch: this.grInfo.grqch,
          zjhm: this.grInfo.zjhm,
        };
      }
      //承载页
      let shareContent = `bitscan/staff/qianzi?ywxh=${this.ywxh}&ywbh=${
        this.ywbh
      }&grInfo=${JSON.stringify(gr)}&signType=${
        this.signType
      }&grType=${JSON.stringify(this.grType)}&cancel=${this.cancel}`;
      if (this.$refs.qrCodeDiv) {
        this.$refs.qrCodeDiv.innerHTML = "";
      }
      new QRCode(this.$refs.qrCodeDiv, {
        text: encodeURIComponent(shareContent),
        width: 200,
        height: 200,
        colorDark: "#333333", //二维码颜色
        colorLight: "#ffffff", //二维码背景色
        correctLevel: QRCode.CorrectLevel.L, //容错率，L/M/H
      });
    },
    close() {
      if(this.ifChangePage == 'clf'){
        this.$router.replace({path:"/detail_clf",query:{ywbh:this.ywbh,ywxh:this.ywxh}})
        return false
      }
      this.$emit("closeSan", false);
    },
  },
};
</script>


