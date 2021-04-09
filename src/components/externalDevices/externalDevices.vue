<template>
  <div class="external-devices">
    <v-dialog v-model="peripheralDialog" persistent max-width="800" scrollable>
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
          <div>
            <span style="color: #00c853" v-if="connectOk"
              >已连接： {{ deviceNo }}</span
            >
            <span style="color: #888888" v-if="connectNo">未连接</span>
            <span style="color: #d50000" v-if="connectError">已断开</span>
          </div>
          <v-spacer></v-spacer>
          <span v-if="connectOk" style="display: inline-block; width: 50px">{{
            deviceType == "pingban" ? "平板" : "一体机"
          }}</span>
          <v-btn
            title="终止连接"
            v-if="connectOk"
            small
            depressed
            text
            color="error"
            @click="stopFn"
            ><v-icon style="font-size: 30px">mdi-power</v-icon></v-btn
          >
          <span style="display: inline-block; width: 10px"></span>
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
        <v-card-text class="px-5 py-4 pt-0">
          <template v-if="!connectOk">
            <v-radio-group v-model="deviceType" row :disabled="connectOk">
              <v-radio label="平板" value="pingban"></v-radio>
              <v-radio label="一体机" value="yitiji"></v-radio>
              <v-radio label="新一体机" value="newyitiji"></v-radio>
            </v-radio-group>
            <div class="connect-div">
              <div
                style="width: 100%; margin-right: 30px"
                v-if="deviceType != 'newyitiji'"
              >
                <bit-input
                  :disabled="connectOk"
                  auto-grow
                  label="联机编号"
                  v-model="deviceNo"
                ></bit-input>
              </div>
              <v-btn
                v-if="!connectOk"
                class="connect-btn mb-1 ml-2 mt-1"
                large
                color="primary"
                @click="connectFn0"
                >连接</v-btn
              >
            </div>
          </template>
          <template>
            <div class="content-div" v-if="connectOk">
              <div class="info-div">
                <div class="l">
                  <span style="font-weight: 600">当前功能：</span
                  ><span>{{ resData.dqca }}</span>
                </div>
                <template v-if="resData.grInfo">
                  <div class="c" style="display: flex" v-if="resData.grInfo">
                    <template v-if="resData.grqch">
                      <span style="font-weight: 600">姓名：</span
                      ><span>{{ resData.grInfo.grqch }}</span>
                    </template>
                    <span style="width: 20px"></span>
                    <template v-if="resData.zjhm">
                      <span style="font-weight: 600">证件号码：</span
                      ><span>{{ resData.grInfo.zjhm }}</span>
                    </template>
                  </div>
                </template>
                <div class="r"></div>
              </div>
              <!-- 无操作 -->
              <template v-if="resData.dqca != '签名'">
                <div class="res-div"></div>
                <div class="btn-div"></div>
              </template>
              <!-- 签名 -->
              <template v-if="resData.dqca == '签名'">
                <div class="res-div">
                  <!-- <img style="width: 524px;height: 394px;" class="xform" src="http://127.0.0.1:38088/video=stream&camidx=0"/> -->
                  <v-progress-circular
                    v-if="!resData.isRes"
                    :size="72"
                    :width="5"
                    color="grey"
                    indeterminate
                  ></v-progress-circular>
                  <div v-else style="display: flex; justify-content: center">
                    <template v-if="resData.resMouseImg">
                      <img
                        :src="'data:image/jpeg;base64,' + resData.resMouseImg"
                        width="50%"
                        height="450px"
                      />
                      <img
                        :src="'data:image/jpeg;base64,' + resData.resSignImg"
                        width="50%"
                        height="450px"
                      />
                    </template>
                    <template v-else>
                      <img
                        :src="'data:image/jpeg;base64,' + resData.resSignImg"
                        style="flex: 1"
                        height="450px"
                      />
                    </template>
                  </div>
                </div>
                <div class="btn-div">
                  <template v-if="resData.isRes">
                    <v-btn
                      class="connect-btn mb-1 ml-2 mt-1"
                      large
                      color="warning"
                      @click="resData.cancelBtn"
                      >取消</v-btn
                    >
                    <v-btn
                      class="connect-btn mb-1 ml-2 mt-1"
                      large
                      color="primary"
                      @click="resData.confirmBtn"
                      >确认</v-btn
                    >
                  </template>
                </div>
              </template>
            </div>
          </template>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import axios from "axios";
import MachineCodeUtil from "@/pages/ext-device/MachineCodeUtil";
// import {
//   sendUserMes,
//   rzbdRequest,
//   gainRzbdMes,
//   pjscRequest,
//   qmRequest,
//   gainQmMes,
//   tpRequest,
//   closeCurrent,
//   pzRequest,
//   gainPzMes,
//   dqsfzRequest,
//   gainDqsfzMes,
//   gpyRequest,
//   gainGpyMes,
//   openUrl,
// } from "./moks.js";
export default {
  name: "externalDevices",
  props: {},
  data() {
    return {
      deviceType: "pingban",

      resData: {
        dqca: "无",
        grInfo: {
          grqch: "",
          zjhm: "",
        },
        isRes: false,
        resSignImg: "",
        resMouseImg: "",
        resIDCardImg: "",
        resKYCImg: "",
        cancelBtn: () => {
          this.cancelFn();
        },
        confirmBtn: () => {},
      },
      peripheralDialog: false,
      connectLoadingShow: false,
      connectState: "",
      websocket: null,
      deviceNo: localStorage.getItem("deviceNo")
        ? localStorage.getItem("deviceNo")
        : "",
      //已连接
      connectOk: false,
      //已断开
      connectError: false,
      //未连接
      connectNo: true,

      //一体机-------------
      machineCode: "",
      ip: "",
      http: null,
      sysIp: window.location.hostname,
      //当前页面
      pageInfo: "index",
      //高拍仪信息
      cameraImg: "",
      cameraDeviceList: [],
      cameraPreviewSizeList: [],
      //签字版信息
      signImg: "",
      //websocket心跳检测
      lockReconnect: false, //是否真正建立连接
      timeout: 28 * 1000, //30秒一次心跳
      timeoutnum: null, //断开 重连倒计时
      timeoutObj: null, //心跳心跳倒计时
      serverTimeoutObj: null, //心跳倒计时
      signatureImg: null, //签字图片
    };
  },
  watch: {
    machineCode(val) {
      if (val) {
        this.ip = MachineCodeUtil(val);
        if (this.ip) {
          window.localStorage.setItem("ext-device-code", val);
        }
      }
    },
  },
  created() {
    this.resDataResetFn();
  },
  mounted() {},
  destroyed() {},
  methods: {
    resDataResetFn() {
      this.resData = {
        dqca: "无",
        grInfo: {
          grqch: "",
          zjhm: "",
        },
        isRes: false,
        resSignImg: "",
        resMouseImg: "",
        resIDCardImg: "",
        resKYCImg: "",
        cancelBtn: () => {
          this.cancelFn();
        },
        confirmBtn: () => {},
      };
    },
    //一体机↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
    //发送请求进入人脸对比页面
    goFaceComparePage() {
      return new Promise((resolve, reject) => {
        if (this.ip && this.machineCode) {
          this.http
            .get(this.getServerUrl("/device2/FaceCompare"))
            .then((respData) => {
              this.pageInfo = "faceCompare";
              resolve();
            })
            .catch((err) => {
              this.$message.error(err);
              reject();
            });
        } else {
          this.$message.error("请输入正确的连接码！");
          reject();
        }
      });
    },
    //人脸对比，获取图片对比结果
    readCompareInfo() {
      return new Promise((resolve, reject) => {
        if (this.ip && this.machineCode) {
          this.http
            .get(this.getServerUrl("/faceCompare"))
            .then((respData) => {
              this.pageInfo = "faceCompare";
              resolve(respData);
            })
            .catch((err) => {
              this.$message.error(err);
              reject(err);
            });
        } else {
          this.$message.error("请输入正确的连接码！");
          reject("请输入正确的连接码！");
        }
      });
    },
    //发送请求进入高拍仪页面
    goCameraPage() {
      if (this.ip && this.machineCode) {
        this.http
          .get(this.getServerUrl("/device2/UVCCamera"))
          .then((data) => {
            this.$message.info(data);
            this.pageInfo = "camera";
          })
          .catch((err) => {
            this.$message.error(err);
          });
      } else {
        this.$message.error("请输入正确的连接码！");
      }
    },
    //读取高拍仪第一张图片，回显
    readCameraImg() {
      if (this.ip && this.machineCode) {
        this.http
          .get(this.getServerUrl("/camera/getImg"))
          .then((respData) => {
            this.cameraImg = this.base64ToUrl(respData.img);
            this.pageInfo = "camera";
          })
          .catch((err) => {
            this.$message.error(err);
          });
      } else {
        this.$message.error("请输入正确的连接码！");
      }
    },
    //高拍仪旋转预览图像
    rotateCameraImg() {
      if (this.ip && this.machineCode) {
        this.http
          .get(this.getServerUrl("/rotateCamera"))
          .then((respData) => {
            this.$message.success("已旋转");
            this.pageInfo = "camera";
          })
          .catch((err) => {
            this.$message.error(err);
          });
      } else {
        this.$message.error("请输入正确的连接码！");
      }
    },
    //高拍仪 获取摄像头列表
    getCameraDeviceList() {
      if (this.ip && this.machineCode) {
        this.http
          .get(this.getServerUrl("/cameraList"))
          .then((respData) => {
            this.$message.success("列表获取成功");
            this.cameraDeviceList = respData.list;
            this.pageInfo = "camera";
          })
          .catch((err) => {
            this.$message.error(err);
          });
      } else {
        this.$message.error("请输入正确的连接码！");
      }
    },
    //高拍仪 设置使用的摄像头
    useOneCameraDevice(deviceName) {
      if (this.ip && this.machineCode) {
        //将deviceName中的 去除特殊字符
        deviceName = deviceName.replace(/\//g, "");
        this.http
          .get(this.getServerUrl("/useCamera/" + deviceName))
          .then((respData) => {
            this.$message.success("摄像头已切换");
            this.pageInfo = "camera";
          })
          .catch((err) => {
            this.$message.error(err);
          });
      } else {
        this.$message.error("请输入正确的连接码！");
      }
    },
    //高拍仪 获取摄像分辨率列表
    getCameraPreviewSizeList() {
      if (this.ip && this.machineCode) {
        this.http
          .get(this.getServerUrl("/cameraPreviewSizeList"))
          .then((respData) => {
            this.$message.success("列表获取成功");
            this.cameraPreviewSizeList = respData.list;
            this.pageInfo = "camera";
          })
          .catch((err) => {
            this.$message.error(err);
          });
      } else {
        this.$message.error("请输入正确的连接码！");
      }
    },
    //高拍仪 设置使用的摄像头分辨率
    useOneCameraPreviewSize(previewSize) {
      if (this.ip && this.machineCode) {
        this.http
          .get(this.getServerUrl("/cameraPreviewSizeList"))
          .then((respData) => {
            this.$message.success("摄像头分辨率已切换");
            this.pageInfo = "camera";
          })
          .catch((err) => {
            this.$message.error(err);
          });
      } else {
        this.$message.error("请输入正确的连接码！");
      }
    },
    //发送请求进入签字版页面
    goSignPage() {
      return new Promise((resolve, reject) => {
        if (this.ip && this.machineCode) {
          this.http
            .get(this.getServerUrl("/device2/sign"))
            .then((respData) => {
              this.pageInfo = "sign";
              resolve();
            })
            .catch((err) => {
              this.$message.error(err);
              reject();
            });
        } else {
          this.$message.error("请输入正确的连接码！");
          reject();
        }
      });
    },
    //读取签名图片，回显
    readSignImg() {
      return new Promise((resolve, reject) => {
        if (this.ip && this.machineCode) {
          this.http
            .get(this.getServerUrl("/signImg"))
            .then((respData) => {
              this.pageInfo = "sign";
              resolve(respData);
            })
            .catch((err) => {
              this.$message.error(err);
              reject(err);
            });
        } else {
          this.$message.error("请输入正确的连接码！");
          reject("请输入正确的连接码！");
        }
      });
    },
    //发送请求进入身份证读取页面
    goIDCardPage() {
      return new Promise((resolve, reject) => {
        if (this.ip && this.machineCode) {
          this.http
            .get(this.getServerUrl("/device2/IDCard"))
            .then((respData) => {
              this.pageInfo = "IDCard";
              resolve();
            })
            .catch((err) => {
              this.$message.error(err);
              reject();
            });
        } else {
          this.$message.error("请输入正确的连接码！");
          reject();
        }
      });
    },
    //读取身份信息，回显
    readIDCardInfo() {
      return new Promise((resolve, reject) => {
        if (this.ip && this.machineCode) {
          this.http
            .get(this.getServerUrl("/IDCardInfo"))
            .then((respData) => {
              this.pageInfo = "IDCard";
              resolve(respData);
            })
            .catch((err) => {
              this.$message.error(err);
              reject(err);
            });
        } else {
          this.$message.error("请输入正确的连接码！");
          reject("请输入正确的连接码！");
        }
      });
    },
    //发送请求进主页
    goIndexPage() {
      return new Promise((resolve, reject) => {
        if (this.ip && this.machineCode) {
          this.http
            .get(this.getServerUrl("/device2/index"))
            .then((respData) => {
              this.pageInfo = "index";
              resolve();
            })
            .catch((err) => {
              this.$message.error(err);
              reject();
            });
        } else {
          this.$message.error("请输入正确的连接码！");
          reject();
        }
      });
    },
    //验证app的可访问性
    testServer() {
      if (this.ip && this.machineCode) {
        this.connectLoadingShow = true;
        this.connectNo = true;
        this.connectError = false;
        this.connectOk = false;
        this.http
          .get(this.getServerUrl("/deviceInfo"))
          .then((respData) => {
            this.connectLoadingShow = false;
            this.connectNo = false;
            this.connectError = false;
            this.connectOk = true;
            this.$message.info(respData);
          })
          .catch((err) => {
            this.$message.error(err);
            this.connectLoadingShow = false;
            this.connectNo = false;
            this.connectError = true;
            this.connectOk = false;
          });
      } else {
        this.$message.error("请输入正确的连接码！");
      }
    },
    //拼接URL
    getServerUrl(url) {
      return `http://${this.ip}:8795${url}`;
      // return `http://`
    },
    //将base64字符串转换位url
    base64ToUrl(base64, type = "image/jpeg") {
      let imgBytes = window.atob(base64);
      let ab = new ArrayBuffer(imgBytes.length);
      // 生成视图（直接针对内存）：8位无符号整数，长度1个字节
      let ia = new Uint8Array(ab);

      for (let i = 0; i < imgBytes.length; i++) {
        ia[i] = imgBytes.charCodeAt(i);
      }

      return URL.createObjectURL(
        new Blob([ab], {
          type,
        })
      );
    },
    //签字组合
    async signYitiji(gr) {
      return new Promise((resolve, reject) => {
        this.goSignPage().then(async () => {
          await this.readSignImg()
            .then(async (res) => {
              resolve(res);
            })
            .catch((err) => {
              reject(err);
            });
        });
      });
    },
    //读取身份证组合
    /*eslint-disable*/
    async cardOCRYitiji() {
      return new Promise((resolve, reject) => {
        this.goIDCardPage().then(async () => {
          await this.readIDCardInfo()
            .then(async (res) => {
              resolve(res);
            })
            .catch((err) => {
              reject(err);
            });
        });
      });
    },
    //人脸识别组合
    async bitKycYitiji(gr) {
      return new Promise((resolve, reject) => {
        this.goFaceComparePage().then(async () => {
          await this.readCompareInfo()
            .then(async (res) => {
              resolve(res);
            })
            .catch((err) => {
              reject(err);
            });
        });
      });
    },
    //线下支付
    async gozfYtj(data) {
      return new Promise((resolve, reject) => {
        if (this.ip && this.machineCode) {
          this.http
            .get(
              this.getServerUrl(
                `/device2/web?url=${encodeURIComponent(
                  `${window.baseConfig.baseUrl.replace(
                    "ii-ui",
                    "ii/#"
                  )}goPayOffline?ywbh=${data.ywbh}`
                )}`
              )
            )
            .then((res) => {
              resolve(data);
            })
            .catch((err) => {
              reject(err);
            });
        } else {
          this.$message.error("请输入正确的连接码！");
          reject("请输入正确的连接码！");
        }
      });
    },
    //一体机↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑
    //断开连接
    stopFn() {
      if (this.pageInfo == "pingban") {
        if (this.websocket) {
          this.websocket.close();
        }
      }
      this.connectNo = false;
      this.connectError = true;
      this.connectOk = false;
    },
    connectFn0() {
      localStorage.setItem("deviceNo", this.deviceNo);
      this.deviceNo = localStorage.getItem("deviceNo")
        ? localStorage.getItem("deviceNo")
        : this.deviceNo;
      if (this.deviceType == "pingban") {
        this.connectFn();
      } else if (this.deviceType == "yitiji") {
        this.machineCode = JSON.parse(JSON.stringify(this.deviceNo));
        this.testServer();
      } else {
        this.connectOk = true;
      }
    },
    //连接设备
    connectFn() {
      if (this.deviceNo) {
        this.machineCode = JSON.parse(JSON.stringify(this.deviceNo));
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
            //重连
            that.reconnect();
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
                value: localStorage.getItem("isToken"),
              })
            );
            that.$message.success("连接成功!");
            //开启心跳
            that.start();
          };
          //接收到消息的回调方法
          // that.websocket.onmessage = function (event) {
          //   //收到服务器信息，心跳重置
          //   console.log(2222)
          //   that.reset();
          //   //that.wsAccept(event.data);
          //   //根据event.data.name信息 执行具体操作
          //   //列如JSON.parse(event.data).name='signature' 返回签名信息
          //   //返回格式{name:'signature',value:返回结果,uuid:uuid}
          // };
          // 连接关闭的回调方法
          that.websocket.onclose = function (e) {
            console.log(
              "websocket 断开: " + e.code + " " + e.reason + " " + e.wasClean
            );
            that.connectLoadingShow = false;
            that.connectError = true;
            that.connectNo = false;
            that.connectOk = false;
            that.$message.warning("连接已断开!");
            //重连
            that.reconnect();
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
    //重新连接websocketserver
    //重连函数
    reconnect() {
      //重新连接
      var that = this;
      /*eslint-disable*/
      if (that.lockReconnect) {
        return;
      }
      that.lockReconnect = true;
      //没连接上会一直重连，设置延迟避免请求过多
      that.timeoutnum && clearTimeout(that.timeoutnum);
      that.timeoutnum = setTimeout(function () {
        //新连接
        that.connectFn();
        that.lockReconnect = false;
      }, 5000);
    },
    reset() {
      //重置心跳
      var that = this;
      //清除时间
      clearTimeout(that.timeoutObj);
      clearTimeout(that.serverTimeoutObj);
      //重启心跳
      that.start();
    },
    start() {
      //开启心跳
      var self = this;
      self.timeoutObj && clearTimeout(self.timeoutObj);
      self.serverTimeoutObj && clearTimeout(self.serverTimeoutObj);
      self.timeoutObj = setTimeout(function () {
        //这里发送一个心跳，后端收到后，返回一个心跳消息，
        if (self.websocket.readyState == 1) {
          //如果连接正常
          self.websocket.send(
            JSON.stringify({
              name: "heartCheck",
            })
          );
        } else {
          //否则重连
          self.reconnect();
        }
        self.serverTimeoutObj = setTimeout(function () {
          //超时关闭
          self.websocket.close();
        }, self.timeout);
      }, self.timeout);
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
    wsAccept(data) {
      if (data) {
        switch (JSON.parse(data).name) {
          case "signature":
          case "signbitKycFn":
          case "bitKycFn":
          case "cardOCR":
          case "cardbitKycFn":
          case "bankcardOCR":
          case "detail":
          case "heartOk":
          case "ht":
          case "zf":
            return JSON.parse(data);
          default:
            break;
        }
      }
    },
    ///////////////
    //////////////
    //打开 对话框
    openFn() {
      this.peripheralDialog = true;
    },
    //关闭 对话框
    closeFn() {
      this.peripheralDialog = false;
    },
    //取消 操作
    async cancelFn() {
      if (this.deviceType == "pingban") {
        this.closeFn();
        this.resDataResetFn();
      } else {
        this.goIndexPage();
        this.closeFn();
        this.resDataResetFn();
      }
    },
    ///////////////
    //////////////
    //签名
    //name=signature只进行签名 需进行人脸核身签名时需传入参数 name=signbitKycFn grInfo={grqch:'',zjhm:''}
    /*签名
      参数实列:{
        gr:{
          grqch:xxx,
          zjhm:xxx
        },
        name:signature只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
        uuid:xxx
      }
    */
    async signature(data) {
      return new Promise((resolve, reject) => {
        if (!this.connectOk) {
          this.$message.warning("请先链接设备!");
          reject("请先链接设备!");
        } else if (this.deviceType == "pingban") {
          //平板
          if (!window.cordova) {
            this.resDataResetFn();
            this.resData.dqca = "签名";
            this.resData.grInfo = data.gr;
            this.websocket.send(
              JSON.stringify({
                name: data.name, //websocketServer执行事件依据
                uuid: data.uuid, //序号
                grInfo: data.gr, //身份信息
              })
            );
            this.openFn();
            //接收到消息的回调方法
            this.websocket.onmessage = (event) => {
              this.reset();
              let res = this.wsAccept(event.data);
              if (res.name == "heartOk") {
                return;
              }
              //返回ipad人脸识别标志-msg 表示人脸识别不通过 ipad不读取身份证
              if (res.value.msg) {
                reject(res);
              } else {
                this.resData.resSignImg = res.value.img;
                if (res.value.cameraImage) {
                  //人脸核身签名
                  this.resData.resMouseImg = res.value.cameraImage;
                }
                this.resData.confirmBtn = () => {
                  this.closeFn();
                  this.resDataResetFn();
                };
                this.resData.isRes = true;
                this.openFn();
                resolve(res);
              }
            };
          }
        } else {
          this.resDataResetFn();
          this.resData.dqca = "签名";
          this.resData.grInfo = data.gr;
          this.openFn();
          if (data.name == "signature") {
            //只签名
            this.signYitiji(data.gr)
              .then(async (res) => {
                console.log(res);
                let sendData = {};
                sendData.value = res;
                sendData.name = data.name;
                sendData.uuid = data.uuid;
                this.resData.resSignImg = res.value.img;
                this.resData.confirmBtn = () => {
                  this.closeFn();
                  this.resDataResetFn();
                  resolve(sendData);
                };
                this.resData.isRes = true;
                this.openFn();
              })
              .catch((err) => {
                reject(err);
              });
          }
          if (data.name == "signbitKycFn") {
            //先人脸识别再签名
            // this.bitKycYitiji(data.gr).then((res1) => {
            //   //读取的身份证与传入的不一致 也判定为失败
            //   if (
            //     data.gr.grqch == res1.IDCardInfo.name &&
            //     data.gr.zjhm == res1.IDCardInfo.id
            //   ) {
            //     let sendData = {
            //       name: data.name,
            //       uuid: data.uuid,
            //       value: {
            //         cameraImage: res1.cameraImage,
            //         gr: data.gr,
            //         IDCardInfo: res1.IDCardInfo,
            //       },
            //     };
            //     this.signYitiji(data.gr)
            //       .then(async (res) => {
            //         console.log(res);
            //         sendData.value.img = res.img;
            //         this.resData.resSignImg = sendData.value.img;
            //         this.resData.resMouseImg = sendData.value.cameraImage;
            //         this.resData.confirmBtn = () => {
            //           this.closeFn();
            //           this.resDataResetFn();
            //           resolve(sendData);
            //         };
            //         this.resData.isRes = true;
            //         this.openFn();
            //       })
            //       .catch((err) => {
            //         this.closeFn();
            //         this.resDataResetFn();
            //         reject(err);
            //       });
            //   } else {
            //     this.closeFn();
            //     this.resDataResetFn();
            //     reject("识别的传入的个人身份不一致");
            //   }
            // });
            this.rzbdRequest(data).then((res) => {
              console.log(409, res);
              resolve(res);
            });
          }
        }
      });
    },
    /*人脸识别
      参数实列:{
        gr:{
          grqch:xxx,
          zjhm:xxx
        },
        name:bitKycFn
        uuid:xxx,
        hddy:this.ywdy.hddy
      }
    */
    async bitKycFn(data) {
      return new Promise((resolve, reject) => {
        if (!this.connectOk) {
          this.$message.warning("请先链接设备!");
          reject("请先链接设备!");
        } else if (this.deviceType == "pingban") {
          //平板
          if (!window.cordova) {
            this.resDataResetFn();
            this.resData.dqca = "实名认证";
            this.websocket.send(
              JSON.stringify({
                name: data.name, //websocketServer执行事件依据
                uuid: data.uuid, //序号
                hddy: data.hddy, //环境是否支持人脸识别
                grInfo: data.gr, //需要验证人的个人信息grqch/zjhm
              })
            );
            //接收到消息的回调方法
            this.websocket.onmessage = (event) => {
              this.reset();
              this.resDataResetFn();
              let res = this.wsAccept(event.data);
              if (res.name == "heartOk") {
                return;
              }
              resolve(res);
            };
          }
        } else {
          this.resDataResetFn();
          this.resData.dqca = "实名认证";
          this.bitKycYitiji(data.gr)
            .then((res) => {
              let sendData = {};
              sendData.value = res;
              sendData.name = data.name;
              sendData.uuid = data.uuid;
              this.resDataResetFn();
              resolve(sendData);
            })
            .catch((err) => {
              reject(err);
            });
        }
      });
    },
    /*读取身份证
      参数实列:{
        name:cardOCR只读取身份证返回 cardbitKycFn读取身份证以后人脸核身才返回 bankcardOCR 读取银行卡信息
        uuid:xxx,
        ywbh:xxxx
      }
    */
    async cardOCR(data) {
      this.connectOk = true;
      return new Promise((resolve, reject) => {
        let value = {};
        if (!this.connectOk) {
          this.$message.warning("请先链接设备!");
          reject("请先链接设备!");
        } else if (this.deviceType == "pingban") {
          //平板
          if (!window.cordova) {
            this.resDataResetFn();
            this.resData.dqca = "读卡";
            this.websocket.send(
              JSON.stringify({
                name: data.name, //websocketServer执行事件依据
                uuid: data.uuid, //序号
              })
            );
            //接收到消息的回调方法
            this.websocket.onmessage = (event) => {
              this.reset();
              this.resDataResetFn();
              let res = this.wsAccept(event.data);
              if (res.name == "heartOk") {
                return;
              }
              resolve(res);
            };
          }
        } else {
          this.resDataResetFn();
          this.resData.dqca = "读卡";
          // this.cardOCRYitiji()
          //   .then((res) => {
          //     let sendData = {};
          //     value.grqch = res.name;
          //     value.zjhm = res.id;
          //     value.zjlb = "居民身份证";
          //     value.dz = res.address;
          //     sendData.value = value;
          //     sendData.name = data.name;
          //     sendData.uuid = data.uuid;
          //     this.resDataResetFn();
          //     resolve(sendData);
          //   })
          //   .catch((err) => {
          //     reject(err);
          //   });
          this.dqsfzRequest(data)
            .then((res) => {
              let sendData = {};
              value.grqch = res.name;
              value.zjhm = res.cardNum;
              value.zjlb = "居民身份证";
              value.dz = res.address;
              sendData.value = value;
              sendData.name = data.name;
              sendData.uuid = data.uuid;
              this.resDataResetFn();
              resolve(sendData);
            })
            .catch((err) => {
              reject(err);
            });
        }
      });
    },
    //跳转线下支付列表
    /*
    查看pdf所需参数 name=zf ywbh(业务编号) uuid
    返回结果 {name:'zf',value:{result:'操作成功',uuid:xxxx}}
    */
    async gozf(data) {
      return new Promise((resolve, reject) => {
        if (!this.connectOk) {
          this.$message.warning("请先链接设备!");
          reject("请先链接设备!");
        } else if (this.deviceType == "pingban") {
          //平板
          if (!window.cordova) {
            this.websocket.send(
              JSON.stringify({
                name: data.name, //websocketServer执行事件依据
                uuid: data.uuid, //序号
                ywbh: data.ywbh, //业务编号
              })
            );
            //接收到消息的回调方法
            this.websocket.onmessage = (event) => {
              this.reset();
              let res = this.wsAccept(event.data);
              if (res.name == "heartOk") {
                return;
              }
              resolve(res);
            };
          }
        } else {
          this.gozfYtj(data)
            .then((res) => {
              resolve(res);
            })
            .catch((err) => {
              reject(err);
            });
        }
      });
    },
    //ipad查看pdf
    /*
    查看pdf所需参数 name=ht url(文件路径) uuid
    返回结果 {name:'ht',value:{result:'操作成功',uuid:xxxx}}
    */
    async seeHtorSqb(data) {
      return new Promise((resolve, reject) => {
        if (!this.connectOk) {
          this.$message.warning("请先链接设备!");
          reject("请先链接设备!");
        } else if (this.deviceType == "pingban") {
          //平板
          if (!window.cordova) {
            this.websocket.send(
              JSON.stringify({
                name: data.name, //websocketServer执行事件依据
                uuid: data.uuid, //序号
                url: data.url, //pdf文件路径
              })
            );
            //接收到消息的回调方法
            this.websocket.onmessage = (event) => {
              this.reset();
              let res = this.wsAccept(event.data);
              if (res.name == "heartOk") {
                return;
              }
              resolve(res);
            };
          }
        } else {
          resove({
            msg: "一体机服务暂未开通",
          });
        }
      });
    },
    //新一体机设备
    //登记系统发起人员信息展示接口
    async sendUserMes(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("http://218.206.157.218:8086/pad/sendUserMes", {
            sysIp: this.sysIp,
            name: data.staffname,
            jobNum: data.staffnumber,
            winNum: data.staffmobile,
            userPic: data.staffimage,
          })
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            reject(err);
          });
      });
    },
    //登记系统发起读取身份证功能
    async dqsfzRequest(data) {
      console.log(data);
      return new Promise((resolve, reject) => {
        this.http
          .post("http://218.206.157.218:8086/pad/dqsfzRequest", {
            sysIp: this.sysIp,
            serviceId: data.uuid,
          })
          .then(async (res) => {
            //登记系统获取身份证信息接口
            await this.http
              .post("http://218.206.157.218:8086/pad/gainDqsfzMes", {
                serviceId: data.uuid,
              })
              .then((res1) => {
                resolve(res1);
              })
              .catch((err1) => {
                let timer = setTimeout(async () => {
                  await this.http
                    .post("http://218.206.157.218:8086/pad/gainDqsfzMes", {
                      serviceId: data.uuid,
                    })
                    .then((res2) => {
                      resolve(res2);
                      clearTimeout(timer);
                    })
                    .catch((err2) => {
                      reject(err2);
                    });
                }, 5000);
              });
          })
          .catch((err) => {
            reject(err);
          });
      });
    },
    //登记系统发起人证比对接口
    async rzbdRequest(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("http://218.206.157.218:8086/pad/rzbdRequest", {
            sysIp: this.sysIp,
            serviceId: data.uuid,
            idCard: data.gr.zjhm,
          })
          .then(async (res) => {
            await this.http
              .post("http://218.206.157.218:8086/pad/gainRzbdMes", {
                serviceId: data.uuid,
                idCard: data.gr.zjhm,
              })
              .then((res1) => {
                console.log(410, res1);
                resolve(res1);
              })
              .catch((err1) => {
                let timer = setTimeout(async () => {
                  await this.http
                    .post("http://218.206.157.218:8086/pad/gainRzbdMes", {
                      serviceId: data.uuid,
                      idCard: data.gr.zjhm,
                    })
                    .then(async (res2) => {
                      // resolve(res2)
                      let rzbd = res2;
                      clearTimeout(timer);
                      await this.http
                        .post("http://218.206.157.218:8086/pad/qmRequest", {
                          sysIp: this.sysIp,
                          serviceId: data.uuid,
                          //需要签名的名称集合（若没有名称，可用人员类型代替，例：权利人）
                          nameList: [data.gr.grqch, "权利人"],
                        })
                        .then(async (res3) => {
                          await this.http
                            .post("http://218.206.157.218:8086/pad/gainQmMes", {
                              serviceId: data.uuid,
                            })
                            .then((res4) => {
                              resolve(res4);
                            })
                            .catch((err4) => {
                              let timer1 = setTimeout(async () => {
                                await this.http
                                  .post(
                                    "http://218.206.157.218:8086/pad/gainQmMes",
                                    {
                                      serviceId: data.uuid,
                                    }
                                  )
                                  .then((res5) => {
                                    let rzbd1 = res5;
                                    clearTimeout(timer1);
                                    resolve({
                                      data: rzbd,
                                      data1: rzbd1,
                                    });
                                  })
                                  .catch((err5) => {
                                    reject(err5);
                                  });
                              }, 30000);
                            });
                        })
                        .catch((err3) => {
                          reject(err3);
                        });
                    })
                    .catch((err2) => {
                      reject(err2);
                    });
                }, 30000);
              });
          })
          .catch((err) => {
            reject(err);
          });
      });
    },
    //登记系统发起签名功能接口
    async qmRequest(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("http://218.206.157.218:8086/pad/qmRequest", {
            sysIp: this.sysIp,
            serviceId: data.uuid,
            //需要签名的名称集合（若没有名称，可用人员类型代替，例：权利人）
            nameList: [data.gr.grqch, "权利人"],
          })
          .then(async (res) => {
            await this.http
              .post("http://218.206.157.218:8086/pad/gainQmMes", {
                serviceId: data.uuid,
              })
              .then((res1) => {
                resolve(res1);
              })
              .catch((err1) => {
                reject(err1);
              });
          })
          .catch((err) => {
            reject(err);
          });
      });
    },
  },
  created() {
    this.http = axios.create();
    this.http.interceptors.request.use(
      (config) => {
        config.headers["Content-Type"] = "text/plain;application/json";
        if (config.method === "post") {
          config.data = JSON.stringify(config.data);
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
    this.http.interceptors.response.use(
      async (response) => {
        let res = response.data;
        //旧一体机
        // if (res.type == "success" || res.code == "0") {
        //   return Promise.resolve(res.data);
        // } else {
        //   return Promise.reject(res.msg);
        // }
        //新一体机
        if (res.message == "success" || res.code == "1") {
          return Promise.resolve(res.data);
        } else {
          return Promise.reject(res.message);
        }
      },
      (error) => Promise.reject(error)
    );
    this.machineCode = window.localStorage.getItem("ext-device-code");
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
  justify-content: center;
  align-items: center;
  width: 100%;
}
.content-div {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 410px;
}
.info-div {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 35px;
  font-size: 16px;
  letter-spacing: 1px;
}
.res-div {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 350px;
  margin-top: 16px;
  margin-bottom: 16px;
}
.btn-div {
  width: 100%;
  display: flex;
  justify-content: space-around;
  align-items: center;
  height: 44px;
}
</style>
