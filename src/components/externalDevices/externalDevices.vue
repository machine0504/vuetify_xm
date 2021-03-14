<template>
  <div class="external-devices">
    <v-dialog v-model="peripheralDialog" persistent max-width="800">
      <template v-slot:activator="{ on, attrs }">
        <span v-bind="attrs" v-on="on" class="logo" title="外设"
          ><v-icon style="font-size: 35px">mdi-devices</v-icon></span
        >
      </template>
      <v-card style="position: relative">
        <div class="connect-loading" v-if="connectLoadingShow">
          <v-card color="primary" dark width="30%">
            <v-card-text>
              <span
                style="
                  display: flex;
                  justify-content: center;
                  align-items: center;
                "
                >连接中...</span
              >
              <v-progress-linear
                indeterminate
                color="white"
                class="mt-2"
              ></v-progress-linear>
            </v-card-text>
          </v-card>
        </div>
        <v-card-actions class="pl-5">
          <span style="color: #00c853">已连接</span>
          <span style="color: #888888">未连接</span>
          <span style="color: #d50000">已断开</span>
          <v-spacer></v-spacer>
          <v-btn
            title="最小化"
            small
            depressed
            text
            color="grey"
            @click="closeFn"
            ><v-icon style="font-size: 30px">mdi-window-minimize</v-icon></v-btn
          >
        </v-card-actions>
        <v-card-text>
          <div class="connect-div">
            <div style="width: 100%; margin-right: 30px">
              <bit-input
                auto-grow
                label="联机编号"
                v-model="deviceNo"
              ></bit-input>
            </div>
            <v-btn
              class="connect-btn mb-1 ml-2 mt-1"
              large
              color="primary"
              @click="connectFn"
              >连接</v-btn
            >
          </div>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
export default {
  name: "externalDevices",
  props: {},
  data() {
    return {
      peripheralDialog: false,
      connectLoadingShow: false,
      deviceNo: "",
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
  mounted() {},
  destroyed() {},
  methods: {
    //连接设备
    connectFn() {
      this.connectLoadingShow = true;
      let timer = setTimeout(() => {
        clearTimeout(timer);
        if ("WebSocket" in window) {
          var websocketAddress = `ws://${this.deviceNo}:1818/`;
          const that = this;
          that.websocket = new WebSocket(websocketAddress, ["pad"]);
		  //全局注册使用websocket
		  
		  that.$bit.global.setWs(that.websocket)
          //连接发生错误的回调方法
          that.websocket.onerror = function () {
            that.$confirm("连接失败,请重试.014MDX", [
              {
                text: "知道啦",
              },
            ]);
          };
          //连接成功建立的回调方法
          that.websocket.onopen = function (event) {
            //   websocket.send("1");
            that.Pconstate = true;
            that.$confirm("连接成功.014MDX", [
              {
                text: "知道啦",
                onPress: () => {
				  that.peripheralDialog = false;
                  that.$router.replace("/websocket");
                },
              },
            ]);
          };
          //接收到消息的回调方法
          that.websocket.onmessage = function (event) {
            var received_msg = event.data;
          };
          // 连接关闭的回调方法
          that.websocket.onclose = function () {
            that.$confirm("连接断开.014MDX", [
              {
                text: "知道啦",
              },
            ]);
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
        this.connectLoadingShow = false;
      }, 3000);
    },
    //打开
    openFn() {
      this.peripheralDialog = true;
    },
    //关闭
    closeFn() {
      this.peripheralDialog = false;
    },
	//签名
	async signature(ywbh = "", grInfo = {}) {
      if (!window.cordova) {
        this.websocket.send(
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
	//人脸识别
    async bitKycFn(hddy = {}, grInfo = {}) {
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
      if (window.cordova) {
        await this.$bit.bitKycFn(hddy, grInfo).then(async (res1) => {
          alert(555);
        });
      }
    },
	//读取身份证
    async cardOCR() {
      if (!window.cordova) {
        this.websocket.send(
          JSON.stringify({
            name: "cardOCR",
          })
        );
      }
      if (window.cordova) {
        this.$router.replace("/cardOCR");
      }
    },
	//二维码
    async shareCode() {
      if (!window.cordova) {
        this.websocket.send(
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
<style lang="scss" scoped>
.external-devices {
  position: fixed;
  left: 0;
  bottom: 100px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.external-devices .logo {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #ffa85b;
  color: #fff;
  width: 50px;
  height: 50px;
  border-radius: 2px;
  overflow: hidden;
  opacity: 0.65;
  position: relative;
  cursor: pointer;
  margin-top: 1px;
}
.external-devices .logo:hover {
  background-color: #ff9957;
}
.external-devices .logo > i {
  color: #fff;
  font-size: 35px;
}
.connect-loading {
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 1;
  background: rgba(0, 0, 0, 0.2);
}
.connect-div {
  display: flex;
  flex-wrap: nowrap;
  justify-content: center;
  align-items: center;
  width: 100%;
}
</style>
