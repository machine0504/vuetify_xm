<template>
  <v-container fluid>
    <!-- ipad -->
    <template>
      <span>ip:{{ ip }}</span>
    </template>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      //ipad
      wsserver: null,
      ip: null,
    };
  },
  created() {
    const that = this;
    //启动websocket服务-app
    if (window.cordova) {
      that.wsserver = window.cordova.plugins.wsserver;
      that.wsserver.start(
        1818,
        {
          // WebSocket Server handlers
          onFailure: function (addr, port, reason) {},
          onOpen: function (conn) {},
          onMessage: function (conn, msg) {
            if (JSON.parse(msg).name == "signature") {
              let ywbh = JSON.parse(msg).ywbh;
              let grInfo = JSON.parse(msg).grInfo;
              that.signature(ywbh, grInfo);
            } else if (JSON.parse(msg).name == "bitKycFn") {
              let hddy = JSON.parse(msg).ywbh;
              let grInfo = JSON.parse(msg).grInfo;
              that.bitKycFn(hddy, grInfo);
            } else if (JSON.parse(msg).name == "cardOCR") {
              that.cardOCR();
            } else if (JSON.parse(msg).name == "shareCode") {
              that.shareCode();
            }
            that.wsserver.send({ uuid: conn.uuid }, "ok");
          },
          onClose: function (conn, code, reason, wasClean) {},
          // Other options
          origins: [],
          protocols: ["pad"],
          tcpNoDelay: true,
        },
        function onStart(addr, port) {},
        function onDidNotStart(reason) {}
      );
      that.wsserver.getInterfaces(function (result) {
        /*eslint-disable*/
        for (let k in result) {
          if (result.hasOwnProperty(k)) {
            that.ip = result[k].ipv4Addresses;
            // alert("ipv4地址:" + result[k].ipv4Addresses);
          }
        }
      });
    }
  },
  methods: {
    async signature(ywbh = "", grInfo = {}) {
      if (window.cordova) {
        await this.$bit
          .signature(ywbh, grInfo)
          .then(async (res2) => {})
          .catch(async (err) => {});
      }
    },
    async bitKycFn(hddy = {}, grInfo = {}) {
      if (window.cordova) {
        await this.$bit.bitKycFn(hddy, grInfo).then(async (res1) => {
          alert(555);
        });
      }
    },
    async cardOCR() {
      if (window.cordova) {
        this.$router.replace("/cardOCR");
      }
    },
    async shareCode() {
      if (window.cordova) {
        let shareConfig = {
          config4: `购买房屋需要付款`,
          config3: `请支付购房款`,
        };
        let sessionId = "shareConfig_" + this.$bit.uuid();
        await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
        await this.$bit.router.replace("/share", {
          share: encodeURIComponent(`http://www.baidu.com`),
          shareType: sessionId,
        });
      }
    },
  },
};
</script>

