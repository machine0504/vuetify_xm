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
            </v-radio-group>
            <div class="connect-div">
              <div style="width: 100%; margin-right: 30px">
                <bit-input
                  :disabled="connectOk"
                  auto-grow
                  label="联机编号"
                  v-model="deviceNo"
                ></bit-input>
                <template v-if="deviceType=='pingban'">
                  <bit-select label="联机端口" v-model="devicedk" :items="dkList" itemValue="dicvalue" itemText="dickey">
                  </bit-select>
                </template>
                <template v-if="deviceType=='pingban'&&versionType.indexOf('铜陵')!=-1">
                  <bit-select label="读卡模式" v-model="dkms" :items="dkmsList" itemValue="dicvalue" itemText="dickey">
                  </bit-select>
                </template>
                <template v-if="deviceType=='pingban'&&versionType.indexOf('延安')!=-1">
                  <bit-select label="读卡模式" v-model="yadkms" :items="yadkmsList" itemValue="dicvalue" itemText="dickey">
                  </bit-select>
                </template>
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
export default {
  name: "externalDevices",
  props: {},
  data() {
    return {
      deviceType: localStorage.getItem("deviceType")
        ? localStorage.getItem("deviceType")
        : "pingban",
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
      websocket: null,
      deviceNo: localStorage.getItem("deviceNo")
        ? localStorage.getItem("deviceNo")
        : "",
      devicedk:'1818',
      dkList:[
        {dicvalue:'1818',dickey:'1818'},
        {dicvalue:'1819',dickey:'1819'}
      ],
      dkms:'蓝牙模式',
      dkmsList:[
        {dicvalue:'蓝牙模式',dickey:'蓝牙模式'},
        {dicvalue:'USB模式',dickey:'USB模式'}
      ],
      //延安读卡模式
      yadkms:'居民身份证',
      yadkmsList:[
        {dicvalue:'居民身份证',dickey:'居民身份证'},
        {dicvalue:'外国人永久居留身份证',dickey:'外国人永久居留身份证'}
      ],
      //已连接
      connectOk: false,
      //已断开
      connectError: false,
      //未连接
      connectNo: true,
      ip: "",
      http: null,
      sysIp: null,
      //签字版信息
      signImg: "",
      //websocket心跳检测
      lockReconnect: false, //是否真正建立连接
      timeout: 30 * 1000, //30秒一次心跳
      timeoutnum: null, //断开 重连倒计时
      timeoutObj: null, //心跳心跳倒计时
      serverTimeoutObj: null, //心跳倒计时
      signatureImg: null, //签字图片
      firstConc:1,//第一次连接,
      reconnectAttempts : 0,//连接次数
      maxReconnectAttempts :10,//最大连接次数
      disableConnet:false,//手动断开以后 禁止重连，
      versionType:window.baseConfig.versionType
    };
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
    /*eslint-disable*/
    //断开连接
    stopFn() {
      if (this.deviceType == "pingban") {
        if (this.websocket) {
          this.connectNo = false;
          this.connectError = true;
          this.connectOk = false;
          this.disableConnet=true
          this.websocket.close();
        }
      } else {
        this.closeCurrent();
      }
    },
    connectFn0() {
      localStorage.setItem("deviceNo", this.deviceNo);
      this.deviceNo = localStorage.getItem("deviceNo")
        ? localStorage.getItem("deviceNo")
        : this.deviceNo;
      localStorage.setItem("deviceType", this.deviceType);
      this.deviceType = localStorage.getItem("deviceType")
        ? localStorage.getItem("deviceType")
        : this.deviceType;
      if (this.deviceType == "pingban") {
        this.connectFn();
      } else {
        this.sysIp = this.deviceNo;
        this.connectNo = false;
        this.connectError = false;
        this.connectOk = true;
        this.$message.success("连接成功!");
      }
    },
    //连接设备
    connectFn() {
      if (this.deviceNo) {
        if ("WebSocket" in window) {
          console.log(896)
          this.disableConnet=false
          this.connectLoadingShow = true;
          var websocketAddress = `ws://${this.deviceNo}:${this.devicedk}/`;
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
            that.reconnectAttempts = 0; // 重置重连尝试次数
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
            if(that.firstConc==1){
              that.$message.success("连接成功!");
            }
            //开启心跳
            that.start();
          };
          // 连接关闭的回调方法
          that.websocket.onclose = function (e) {
            console.log(
              "websocket 断开: " + e.code + " " + e.reason + " " + e.wasClean
            );
            that.connectLoadingShow = false;
            that.connectError = true;
            that.connectNo = false;
            that.connectOk = false;
            if(e.code==1000){
              that.firstConc=0
              //表示正常连接断开
            }else{
              that.firstConc=1
              that.$message.warning("连接已断开!");
            }
            //重连
            if(!that.disableConnet){
              if(that.reconnectAttempts<that.maxReconnectAttempts){
                console.log(that.reconnectAttempts)
                that.reconnect();
              }else{
                that.connectNo = false;
                that.connectError = true;
                that.connectOk = false;
                that.disableConnet=true
                that.websocket.close();
                that.$message.warning("重连次数过多!");
              }
            }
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
          that.reconnectAttempts++;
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
          if(!self.disableConnet){
            //否则重连
            self.reconnect();
          }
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
          case "cardOCR":
          case "cardbitKycFn":
          case "bankcardOCR":
          case "detail":
          case "heartOk":
          case "ht":
          case "zf":
          case "pbcarmer":
          case "zjjgNotice":
          case "pnscan":
          case "tlys":
          case "pdfshow":
            return JSON.parse(data);
          default:
            break;
        }
      }
    },
    //打开 对话框
    openFn() {
      this.peripheralDialog = true;
    },
    //关闭 对话框
    closeFn() {
      this.peripheralDialog = false;
    },
    //上传附件和签名
    async uploadQmAndFace(obj,ywbh){
        await this.$loading.show();
        let arr = [
          {
            zjmc: "电子签名",
            czzt: obj.value.gr.grqch,
            czztdm: obj.value.gr.zjhm,
            suffix: "png",
            imgdata: obj.value.img,
          },
        ];
        arr.unshift({
          zjmc: "现场照",
          czzt: obj.value.gr.grqch,
          czztdm: obj.value.gr.zjhm,
          imgdata: obj.value.cameraImage,
        });
        this.$bit.autoUpLoadFn(arr, ywbh).then(async (res) => {
          console.log(res)
          this.closeFn();
          this.resDataResetFn();
        });
    },
    //取消 操作
    async cancelFn() {
      if (this.deviceType == "pingban") {
        this.closeFn();
        this.resDataResetFn();
      } else {
        this.closeCurrent();
        this.closeFn();
        this.resDataResetFn();
      }
    },
    /*pc调用平板相机拍照-北海*/
    /*平板拍照
      参数实列:{
        name:pbcaermer
        uuid:xxx,
      }
    */
    async pbcarmer(data){
      return new Promise((resolve,rejcet)=>{
        if(this.deviceType == "pingban"){
          if(!this.connectOk){
            this.$message.warning("请先链接设备!");
          }else{
            //平板
            if (!window.cordova) {
              this.websocket.send(
                JSON.stringify({
                  name: data.name, //websocketServer执行事件依据
                  uuid: data.uuid, //序号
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
          }
        }
      })
    },
    /*pc调用平板展示放弃资金监管提示*/
    /*二维码识别
    参数示例:{
      name:zjjgts,
      uuid:xxx
    }
    */
    async zjjgNotice(data){
      return new Promise((resolve,reject)=>{
        if(this.deviceType == "pingban"){
          if(!this.connectOk){
            this.$message.warning("请先链接设备!");
          }else{
            //平板
            if (!window.cordova) {
              this.websocket.send(
                JSON.stringify({
                  name: data.name, //websocketServer执行事件依据
                  uuid: data.uuid, //序号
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
          }
        }
      })
    },
    /*pc调用平板二维码识别*/
    /*二维码识别
    参数示例:{
      name:pbscan,
      uuid:xxx
    }
    */
   async pbscan(data){
      return new Promise((resolve,rejcet)=>{
        if(this.deviceType == "pingban"){
          if(!this.connectOk){
            this.$message.warning("请先链接设备!");
          }else{
            //平板
            if (!window.cordova) {
              this.websocket.send(
                JSON.stringify({
                  name: data.name, //websocketServer执行事件依据
                  uuid: data.uuid, //序号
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
          }
        }
      })
   },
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
        //宝鸡银行/资规使用线下模式-app
        if(window.baseConfig.versionType.indexOf('宝鸡')!=-1&&(JSON.parse(localStorage.getItem('_userinfo')).dqdwlb.indexOf('银行')!=-1||JSON.parse(localStorage.getItem('_userinfo')).dqdwlb.indexOf('资规')!=-1)&&this.$bit.deviceType == 'Mobile'){
            this.$bit.cordovaFaceSign(data.gr,data.name,data.ywbh).then(res=>{
              resolve(res)
            }).catch(err=>{
               this.$message.error(err)
            })
        }else{
          if (this.deviceType == "pingban") {
            if (!this.connectOk) {
              this.$message.warning("请先链接设备!");
              reject("请先链接设备!");
            } else {
              if (!window.cordova) {
                this.resDataResetFn();
                this.resData.dqca = "签名";
                this.resData.grInfo = data.gr;
                this.websocket.send(
                  JSON.stringify({
                    name: data.name, //websocketServer执行事件依据
                    uuid: data.uuid, //序号
                    grInfo: data.gr, //身份信息,
                    hddy:data.hddy,//活动定义
                    ywbh:data.ywbh,//业务编号
                  })
                );
                this.openFn();
                //接收到消息的回调方法
                this.websocket.onmessage = (event) => {
                  console.log(577,event.data)
                  this.reset();
                  let res = this.wsAccept(event.data);
                  if (res.name == "heartOk") {
                    return;
                  }
                  //返回ipad人脸识别标志-msg 表示人脸识别不通过 ipad不读取身份证
                  if (res.value.msg) {
                    reject(res);
                  } else {
                    console.log(45,res)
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
            }
          } else {
            this.resDataResetFn();
            this.resData.dqca = "签名";
            this.resData.grInfo = data.gr;
            this.openFn();
            if (data.name == "signature") {
              //只签名
              this.qmRequest(data)
                .then((res) => {
                  console.log(res);
                  let sendData = {};
                  sendData.value = res[0];
                  sendData.name = data.name;
                  sendData.uuid = data.uuid;
                  this.resData.resSignImg = sendData.value.namePhoto;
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
              console.log(this.sysIp)
              //先人脸识别再签名
              this.rzbdRequest(data)
                .then((res) => {
                  console.log(409, res);
                  if (
                    res.rz.cardNum == data.gr.zjhm &&
                    res.rz.name == data.gr.grqch
                  ) {
                    let sendData = {
                      name: data.name,
                      uuid: data.uuid,
                      value: {
                        cameraImage: res.rz.realPhoto,
                        gr: data.gr,
                        IDCardInfo: res.rz.cardNum,
                      },
                    };
                    sendData.value.img = res.qm[0].namePhoto;
                    this.resData.resSignImg = sendData.value.img;
                    this.resData.resMouseImg = sendData.value.cameraImage;
                    this.resData.confirmBtn = () => {
                      this.closeFn();
                      this.resDataResetFn();
                      resolve(sendData);
                    };
                    this.resData.isRes = true;
                    this.openFn();
                  } else {
                    this.closeFn();
                    this.resDataResetFn();
                    reject("识别的传入的个人身份不一致");
                  }
                })
                .catch((err) => {
                  reject(err);
                });
            }
          }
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
      return new Promise((resolve, reject) => {
        if(window.baseConfig.versionType.indexOf('延安')!=-1||(window.baseConfig.versionType.indexOf('铜陵')!=-1&&this.dkms=='USB模式')){
          this.$bit.sfzduka(window.baseConfig.versionType,this.yadkms).then(res=>{
            resolve(res)
          }).catch(err=>{
            this.$message.error(err)
          })
        }else{
          //宝鸡银行/资规使用线下模式-app
        if(window.baseConfig.versionType.indexOf('宝鸡')!=-1&&(JSON.parse(localStorage.getItem('_userinfo')).dqdwlb.indexOf('银行')!=-1||JSON.parse(localStorage.getItem('_userinfo')).dqdwlb.indexOf('资规')!=-1)&&this.$bit.deviceType == 'Mobile'){
            this.$bit.cordovaImg().then(res=>{
              resolve(res)
            }).catch(err=>{
               this.$message.error(err)
            })
          }else{
            let value = {};
            if (this.deviceType == "pingban") {
              if (!this.connectOk) {
                this.$message.warning("请先链接设备!");
                reject("请先链接设备!");
              } else {
                //平板
                if (!window.cordova) {
                  this.resDataResetFn();
                  this.resData.dqca = "读卡";
                  console.log('duka',data)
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
              }
            } else {
              this.resDataResetFn();
              this.resData.dqca = "读卡";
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
          }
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
        if (this.deviceType == "pingban") {
          if (!this.connectOk) {
            this.$message.warning("请先链接设备!");
            reject("请先链接设备!");
          } else {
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
          }
        } else {
          this.webRequest(data)
            .then((res) => {
              resolve(res);
            })
            .catch((err) => {
              reject(err);
            });
        }
      });
    },
    //铜陵线下隐私保护
    /*
    隐私保护所需参数 name=tlys  uuid gr:{grqch: zjhm:}
    返回结果 {name:'zf',value:{result:'操作成功',uuid:xxxx}}
    */
    async tlys(data) {
      console.log(51222,data)
      return new Promise((resolve, reject) => {
        if (this.deviceType == "pingban") {
          if (!this.connectOk) {
            this.$message.warning("请先链接设备!");
            reject("请先链接设备!");
          } else {
            if (!window.cordova) {
              this.websocket.send(
                JSON.stringify({
                  name: data.name, //websocketServer执行事件依据
                  uuid: data.uuid, //序号
                  gr: data.gr, //个人信息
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
          }
        } else {
          this.$confirm('设备连接错误',[{
            text:'知道了'
          }])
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
        if (this.deviceType == "pingban") {
          if (!this.connectOk) {
            this.$message.warning("请先链接设备!");
            reject("请先链接设备!");
          } else {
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
          }
        } else {
          this.webRequestHt(data)
            .then((res) => {
              resolve(res);
            })
            .catch((err) => {
              reject(err);
            });
        }
      });
    },
    //ipad查看pdf-最新版 看完合同执行人脸识别-签名
    /*
    查看pdf所需参数 name=pdfshow ywbh gr uuid 
    返回结果 {name:'pdf',value:{result:'操作成功',uuid:xxxx}}
    */
    async pdfshowAndsignature(data) {
      return new Promise((resolve, reject) => {
          if (this.deviceType == "pingban") {
            if (!this.connectOk) {
              this.$message.warning("请先链接设备!");
              reject("请先链接设备!");
            } else {
              if (!window.cordova) {
                this.resDataResetFn();
                this.resData.dqca = "签名";
                this.resData.grInfo = data.gr;
                this.websocket.send(
                  JSON.stringify({
                    name: data.name, //websocketServer执行事件依据
                    ywbh: data.ywbh, //业务编号
                    uuid: data.uuid, //序号
                    grInfo: data.gr, //身份信息
                  })
                );
                this.openFn();
                //接收到消息的回调方法
                this.websocket.onmessage = (event) => {
                  console.log(577,event.data)
                  this.reset();
                  let res = this.wsAccept(event.data);
                  if (res.name == "heartOk") {
                    return;
                  }
                  //返回ipad人脸识别标志-msg 表示人脸识别不通过 ipad不读取身份证
                  if (res.value.msg) {
                    reject(res);
                  } else {
                    console.log(45,res)
                    this.resData.resSignImg = res.value.img;
                    if (res.value.cameraImage) {
                      //人脸核身签名
                      this.resData.resMouseImg = res.value.cameraImage;
                    }
                    this.resData.confirmBtn = () => {
                      //优化一下功能 工作人员点确定在上传签字图片和人脸照片
                      this.uploadQmAndFace(res,data.ywbh)
                      // this.closeFn();
                      // this.resDataResetFn();
                    };
                    this.resData.isRes = true;
                    this.openFn();
                    resolve(res);
                  }
                };
              }
            }
          }
      });
    },
    //新一体机设备
    //登记系统发起人员信息展示接口
    async sendUserMes(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/sendUserMes", {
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
          .post("https://yancheng.bit-service.com:30004/pad/dqsfzRequest", {
            sysIp: this.sysIp,
            serviceId: data.uuid,
          })
          .then(async (res) => {
            //登记系统获取身份证信息接口
            this.pollFn(this.gainDqsfzMes, data, 3000, 30000)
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
    //登记系统获取身份证信息接口
    async gainDqsfzMes(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/gainDqsfzMes", {
            serviceId: data.uuid,
          })
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            resolve(err);
          });
      });
    },
    //登记系统发起人证比对-签名综合接口
    async rzbdRequest(data) {
      let rzqmxx = {};
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/rzbdRequest", {
            sysIp: this.sysIp,
            serviceId: data.uuid,
            idCard: data.gr.zjhm,
          })
          .then(async (res) => {
            this.pollFn(this.gainRzbdMes, data, 3000, 30000)
              .then((res1) => {
                rzqmxx.rz = res1;
                //moka设备 人脸识别完成以后有个倒计时3S
                let timer = setTimeout(async () => {
                  await this.http
                    .post("https://yancheng.bit-service.com:30004/pad/qmRequest", {
                      sysIp: this.sysIp,
                      serviceId: data.uuid,
                      //需要签名的名称集合（若没有名称，可用人员类型代替，例：权利人）
                      nameList: [data.gr.grqch],
                    })
                    .then((res2) => {
                      clearTimeout(timer);
                      this.pollFn(this.gainQmMes, data, 3000, 180000)
                        .then((res3) => {
                          console.log(res3);
                          rzqmxx.qm = res3;
                          resolve(rzqmxx);
                        })
                        .catch((err3) => {
                          reject(err3);
                        });
                    })
                    .catch((err2) => {
                      reject(err2);
                    });
                }, 5000);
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
    //登记系统获取pad人证比对信息
    async gainRzbdMes(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/gainRzbdMes", {
            serviceId: data.uuid,
            idCard: data.gr.zjhm,
          })
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            resolve(err);
          });
      });
    },
    //登记系统获取签名图片接口
    async gainQmMes(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/gainQmMes", {
            serviceId: data.uuid,
          })
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            resolve(err);
          });
      });
    },
    //登记系统发起签名功能接口
    async qmRequest(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/qmRequest", {
            sysIp: this.sysIp,
            serviceId: data.uuid,
            //需要签名的名称集合（若没有名称，可用人员类型代替，例：权利人）
            nameList: [data.gr.grqch, "权利人"],
          })
          .then(async (res) => {
            this.pollFn(this.gainQmMes, data, 3000, 30000)
              .then((res1) => {
                console.log(res1);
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
    //登记系统发起高拍仪接口
    async gpyRequest(data) {
      console.log(5122, data);
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/gpyRequest", {
            sysIp: this.sysIp,
            serviceId: data.uuid,
          })
          .then((res) => {
            this.pollFn(this.gainGpyMes, data, 10000, 180000)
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
    //登记系统发起高拍仪-身份证上传接口
    async gpyRequest1(data) {
      console.log(5122, data);
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/gpyRequest", {
            sysIp: data.sysIp,
            serviceId: data.uuid,
          })
          .then((res) => {
            this.pollFn(this.gainGpyMes, data, 10000, 180000)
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
    //登记系统获取高拍仪拍照图片接口
    async gainGpyMes(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/gainGpyMes", {
            serviceId: data.uuid,
          })
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            resolve(err);
          });
      });
    },
    //登记系统发起评价功能接口(不上传省厅接口版)
    async pjRequest(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/pjRequest", {
            sysIp: this.sysIp,
            serviceId: data.uuid,
            name: data.name,
            jobNum: data.jobNum,
          })
          .then((res) => {
            this.pollFn(this.gainPjMes, data, 10000, 180000)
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
    //登记系统获取pad评价信息
    async gainPjMes(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/gainPjMes", {
            serviceId: data.uuid,
          })
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            resolve(err);
          });
      });
    },
    //打开网址-去支付功能
    async webRequest(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/webRequest", {
            sysIp: this.sysIp,
            key: `${window.baseConfig.baseUrl.replace(
              "ii-ui",
              "ii/#"
            )}goPayOffline?ywbh=${data.ywbh}`,
          })
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            reject(err);
          });
      });
    },
    //打开网址-查看合同功能
    async webRequestHt(data) {
      return new Promise((resolve, reject) => {
        this.http
          .post("https://yancheng.bit-service.com:30004/pad/webRequest", {
            sysIp: this.sysIp,
            key: `${window.baseConfig.baseUrl.replace("ii-ui", "ii/#")}${
              data.url
            }`,
          })
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            reject(err);
          });
      });
    },
    //登记系统关闭当前业务接口
    async closeCurrent() {
      await this.http
        .post("https://yancheng.bit-service.com:30004/pad/closeCurrent", {
          sysIp: this.sysIp,
        })
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          this.$message.error(err);
        });
    },
    //发起轮询
    async pollFn(functionName, data, intervalTime, overTime) {
      return new Promise((resolve, reject) => {
        let count = 1;
        let timer = setInterval(async () => {
          count++;
          await functionName(data).then(async (res) => {
            if (intervalTime * count <= overTime) {
              //判断能返回的时候返回 返回格式自定义
              if (typeof res == "object") {
                //避免返回空数组
                if (res.constructor == Array) {
                  if (res.length > 0) {
                    clearInterval(timer);
                    resolve(res);
                  }
                } else {
                  clearInterval(timer);
                  resolve(res);
                }
              }
            } else {
              clearInterval(timer);
              reject({ msg: "操作超时" });
            }
          });
          //超时返回  返回格式自定义
          if (intervalTime * count > overTime) {
            clearInterval(timer);
            reject({ msg: "操作超时" });
          }
        }, intervalTime);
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
        //新一体机
        if (res.message == "SUCCESS" || res.code == "1") {
          this.connectNo = false;
          this.connectOk = true;
          return Promise.resolve(res.data);
        } else {
          //由于轮询 只提示未绑定窗口的错误
          if (res.message.indexOf("窗口") != -1) {
            this.$confirm(res.message + "请链接设备", [
              {
                text: "知道啦",
              },
            ]);
          }
          return Promise.reject(res.message);
        }
      },
      (error) => Promise.reject(error)
    );
  },
};
</script>
<style lang="scss" scoped>
.external-devices {
  position: fixed;
  left: 0;
  bottom: 110px;
  z-index: 999;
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
