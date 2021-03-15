<template>
  <v-container fluid>
    <!-- ipad -->
    <template>
      <span>ip:{{ ip }}</span>
      <v-btn @click="signature">签名</v-btn>
      <v-btn @click="bitKycFn">人脸识别</v-btn>
      <v-btn @click="cardOCR">身份证读取</v-btn>
      <v-text-field v-model="deviceNo"></v-text-field>
      <v-btn @click="connectFn">连接</v-btn>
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
      deviceNo: "",
      uuid:''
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
          onFailure: function (addr, port, reason) {
            alert("addr:" + addr + "port:" + port + "reason:" + reason);
          },
          onOpen: function (conn) {
            alert("conn:" + JSON.stringify(conn));
          },
          onMessage: function (conn, msg) {
            if (JSON.parse(msg).name == "signature") {
              let name = JSON.parse(msg).name;
              that.signature(name,conn);
            } else if (JSON.parse(msg).name == "bitKycFn") {
              let hddy = JSON.parse(msg).hddy;
              let grInfo = JSON.parse(msg).grInfo;
              that.bitKycFn(hddy, grInfo);
            } else if (JSON.parse(msg).name == "cardOCR") {
              that.cardOCR(conn);
            } else if (JSON.parse(msg).name == "shareCode") {
              that.shareCode();
            } else if (JSON.parse(msg).name == "token") {
              //存储token信息
              localStorage.setItem("isToken", JSON.parse(msg).value);
            }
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
    //连接设备
    connectFn() {
      if (this.deviceNo) {
        if ("WebSocket" in window) {
          var websocketAddress = `ws://${this.deviceNo}:1818/`;
          const that = this;
          that.websocket = new WebSocket(websocketAddress, ["pad"]);
          //连接发生错误的回调方法
          that.websocket.onerror = function () {
            that.$message.error("连接错误,请重试!");
          };
          //连接成功建立的回调方法
          that.websocket.onopen = function (event) {
            that.$message.success("连接成功!");
            //连接成功发送token信息
            that.websocket.send(
              JSON.stringify({
                name: "token",
                value: localStorage.getItem('isToken'),
              })
            );
          };
          //接收到消息的回调方法
          that.websocket.onmessage = function (event) {
              alert(event.data)
          };
          // 连接关闭的回调方法
          that.websocket.onclose = function () {
            that.$message.warning("连接已断开!");
          };
          //监听窗口关闭事件，当窗口关闭时，主动去关闭websocket连接，防止连接还没断开就关闭窗口，server端会抛异常。
          window.onbeforeunload = function () {
            that.websocket.close();
          };
        } else {
          this.$confirm("本机不支持websocket服务,请更换.014MDX", [
            {
              text: "知道啦",
            },
          ]);
        }
      } else {
        this.$message.warning("请输入联机编号!");
      }
    },
    async signature(name,conn) {
      if (window.cordova) {
        await this.$signature(name)
          .then(async (res) => {
            this.wsserver.send({ uuid: conn.uuid }, JSON.stringify({
                name:'signature',
                signature:res
            }));
          })
          .catch(async (err) => {});
      }
      if (!window.cordova) {
        this.websocket.send(
          JSON.stringify({
            name: "signature",
          })
        );
      }
    },
    async bitKycFn(hddy = {}, grInfo = {}) {
      if (window.cordova) {
        await this.$bit.bitKycFn(hddy, grInfo).then(async (res1) => {
          alert(555);
        });
      }
      if (!window.cordova) {
        this.websocket.send(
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
    },
    async cardOCR(conn) {
      if (window.cordova) {
        this.$router.replace(`/cardOCR?uuid=${conn.uuid}`);
      }
      if (!window.cordova) {
        this.websocket.send(
          JSON.stringify({
            name: "cardOCR",
          })
        );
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

