<template>
  <v-container fluid>
    <!-- ipad -->
    <template v-if="constate">
      <span>ip:{{ ip }}</span>
    </template>
    <!-- pc -->
    <template v-else>
      <!-- <template v-if="!Pconstate">
        <v-text-field v-model="writeIp" placeholder="请输入需要连接设备的IP"></v-text-field>
        <v-btn @click="connnecT">连接</v-btn>
      </template> -->
      <template>
        <v-btn @click="signature">签字</v-btn>
        <v-btn @click="bitKycFn">实名认证</v-btn>
        <v-btn @click="cardOCR">身份证读取</v-btn>
        <v-btn @click="shareCode">生成二维码</v-btn>
      </template>
    </template>
  </v-container>
</template>
<script>
// import { wsserver } from "../../common/websocket";
export default {
  data() {
    return {
      //ipad
      wsserver: null,
      ip: null,
      constate: window.cordova ? true : false,
      //pc
      websocket: null,
      writeIp: "",
      Pconstate: false,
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
    //pc端录入ip,进行websocket连接
    // connnecT() {
    //   if ("WebSocket" in window) {
    //     var websocketAddress = `ws://${this.writeIp}:1818/`;
    //     const that = this;
    //     that.websocket = new WebSocket(websocketAddress, ["pad"]);
    //     //连接发生错误的回调方法
    //     that.websocket.onerror = function () {
    //       that.$confirm("连接失败,请重试.014MDX", [
    //         {
    //           text: "知道啦",
    //         },
    //       ]);
    //     };
    //     //连接成功建立的回调方法
    //     that.websocket.onopen = function (event) {
    //       //   websocket.send("1");
    //       that.Pconstate = true;
    //     };
    //     //接收到消息的回调方法
    //     that.websocket.onmessage = function (event) {
    //       var received_msg = event.data;
    //       //   if (received_msg == "1") {
    //       //     that.test1();
    //       //   } else {
    //       //     websocket.onclose();
    //       //   }
    //     };
    //     // 连接关闭的回调方法
    //     that.websocket.onclose = function () {
    //       that.$confirm("与ipad连接断开.014MDX", [
    //         {
    //           text: "知道啦",
    //         },
    //       ]);
    //     };
    //     //监听窗口关闭事件，当窗口关闭时，主动去关闭websocket连接，防止连接还没断开就关闭窗口，server端会抛异常。
    //     window.onbeforeunload = function () {
    //       that.websocket.close();
    //     };
    //   } else {
    //     this.$confirm("本机不支持websocket服务,请更换.014MDX", [
    //       {
    //         text: "知道啦",
    //       },
    //     ]);
    //   }
    // },
    async signature(ywbh = "", grInfo = {}) {
      if (!window.cordova) {
        this.$bit.global.ws.send(
          JSON.stringify({
            name: "signature",
            ywbh: "100200300",
            grInfo: {
              grqch: "缪代旭",
              zjhm: "510311199505042334",
            },
          })
        );
      }
      if (window.cordova) {
        await this.$bit
          .signature(ywbh, grInfo)
          .then(async (res2) => {})
          .catch(async (err) => {});
      }
    },
    async bitKycFn(hddy = {}, grInfo = {}) {
      if (!window.cordova) {
        this.$bit.global.ws.send(
          JSON.stringify({
            name: "bitKycFn",
            hddy: {
              sfsmrz: 1,
            },
            grInfo: {
              grqch: "缪代旭",
              zjhm: "510311199505042334",
            },
          })
        );
      }
      if (window.cordova) {
        await this.$bit.bitKycFn(hddy, grInfo).then(async (res1) => {
          alert(555);
        });
      }
    },
    async cardOCR() {
      if (!window.cordova) {
        this.$bit.global.ws.send(
          JSON.stringify({
            name: "cardOCR",
          })
        );
      }
      if (window.cordova) {
        this.$router.replace("/cardOCR");
      }
    },
    async shareCode() {
      if (!window.cordova) {
        this.$bit.global.ws.send(
          JSON.stringify({
            name: "shareCode",
          })
        );
      }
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

