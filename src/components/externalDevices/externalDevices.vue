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
              >
                连接中...
              </span>
              <v-progress-linear
                indeterminate
                color="white"
                class="mt-2"
              ></v-progress-linear>
            </v-card-text>
          </v-card>
        </div>
        <v-card-actions class="pl-5">
          <span style="color: #00c853" v-if="connectOk">已连接</span>
          <span style="color: #888888" v-if="connectNo">未连接</span>
          <span style="color: #d50000" v-if="connectError">已断开</span>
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
      connectState: "",
      websocket: null,
      deviceNo: "",
      //已连接
      connectOk: false,
      //已断开
      connectError: false,
      //未连接
      connectNo: true,
    };
  },
  mounted() {},
  destroyed() {},
  methods: {
    //连接设备
    connectFn() {
      if (this.deviceNo) {
        if ("WebSocket" in window) {
          this.connectLoadingShow = true;
          var websocketAddress = `ws://${this.deviceNo}:1818/`;
          const that = this;
          that.websocket = new WebSocket(websocketAddress, ["pad"]);
          //连接发生错误的回调方法
          that.websocket.onerror = function () {
            that.connectLoadingShow = false;
            that.connectNo = true;
            that.connectError = false;
            that.connectOk = false;
            that.$message.error("连接错误,请重试!");
          };
          //连接成功建立的回调方法
          that.websocket.onopen = function (event) {
            that.connectLoadingShow = false;
            that.connectOk = true;
            that.connectNo = false;
            that.connectError = false;
            //连接成功发送token信息
            that.websocket.send(
              JSON.stringify({
                name: "token",
                value: localStorage.getItem('isToken'),
              })
            );
            that.$message.success("连接成功!");
          };
          //接收到消息的回调方法
          that.websocket.onmessage = function (event) {
            that.wsAccept(event.data);
          };
          // 连接关闭的回调方法
          that.websocket.onclose = function () {
            that.connectLoadingShow = false;
            that.connectError = true;
            that.connectNo = false;
            that.connectOk = false;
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
    //发送回消息
    wsSend(data) {
      if (this.websocket) {
        this.websocket.send(data);
      } else {
        //。。。
      }
    },
    //接收消息
    wsAccept(data) {},
    //打开
    openFn() {
      this.peripheralDialog = true;
    },
    //关闭
    closeFn() {
      this.peripheralDialog = false;
    },
    ///////////////
    /////////////
    //签名
    async signature() {
      if (!window.cordova) {
        this.websocket.send(
          JSON.stringify({
            name: "signature",
          })
        );
      }
    },
    //人脸识别
    async bitKycFn() {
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
    //读取身份证
    async cardOCR() {
      if (!window.cordova) {
        this.websocket.send(
          JSON.stringify({
            name: "cardOCR",
          })
        );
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
