<template>
  <v-container fluid class="wrap">
    <div style="display: flex; height: 5vh; align-items: center">
      <div @click="editFn">
        <v-img v-if="versionType.indexOf('北海')!=-1"
          src="../../assets/fdcLogo.jpg"
          width="30"
          height="30"
          max-height="5vh"
        ></v-img>
        <v-img v-else
          src="../../assets/bdcLogo.png"
          width="30"
          height="30"
          max-height="5vh"
        ></v-img>
      </div>
      <span
        style="display: block; font-size: 18px; color: #000; font-weight: bold"
        >{{ bdcname }}</span
      >
    </div>
    <div @click="stopWebsocket"
      style="
        display: flex;
        justify-content: center;
        height: 25vh;
        align-items: center;
      "
    >
      <div>
        <v-img
          :src="staffimage"
          width="150"
          height="200"
          max-height="25vh"
        ></v-img>
      </div>
    </div>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        height: 10vh;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >姓名:</span
        ><input
          type="text"
          v-model="staffname"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        height: 10vh;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >工号:</span
        ><input
          type="text"
          v-model="staffnumber"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        height: 10vh;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >热线:</span
        ><input
          type="text"
          v-model="staffmobile"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        height: 10vh;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >编号:</span
        ><input
          type="text"
          v-model="ip"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <div
      style="
        wdith: 100%;
        display: flex;
        justify-content: center;
        height: 30vh;
        align-items: center;
      "
    >
      <v-chip
        class="ma-2"
        color="pink"
        label
        text-color="white"
        large
        @click="lanyaSet"
      >
        <v-icon left> mdi-cards-heart </v-icon>
        很高兴为您服务
      </v-chip>
    </div>
    <v-dialog v-model="dialog" persistent max-width="600px">
      <v-card>
        <v-card-title>
          <span class="headline">设置页面</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-text-field
                  label="单位名称"
                  v-model="bdcname"
                  prepend-icon="mdi-clipboard-check"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="工作人员姓名"
                  v-model="staffname"
                  prepend-icon="mdi-account"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="工作人员工号"
                  v-model="staffnumber"
                  prepend-icon="mdi-smart-card-outline"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="单位热线"
                  v-model="staffmobile"
                  prepend-icon="mdi-card-account-phone-outline"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-file-input
                  accept="image/*"
                  placeholder="请选择一张照片作为头像"
                  prepend-icon="mdi-camera"
                  label="工作人员照片"
                  dense
                  @change="imageFn($event)"
                ></v-file-input>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="dialog = false" x-large>
            关闭
          </v-btn>
          <v-btn color="blue darken-1" text @click="saveFn" x-large>
            保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      versionType: window.baseConfig.versionType,
      //ipad
      wsserver: null,
      ip: "xxx",
      bdcname: localStorage.getItem("bdcname")
        ? localStorage.getItem("bdcname")
        : "xxx",
      staffname: localStorage.getItem("staffname")
        ? localStorage.getItem("staffname")
        : "xxx",
      staffnumber: localStorage.getItem("staffnumber")
        ? localStorage.getItem("staffnumber")
        : "xxx",
      staffmobile: localStorage.getItem("staffmobile")
        ? localStorage.getItem("staffmobile")
        : "xxx",
      staffimage: localStorage.getItem("staffimage")
        ? localStorage.getItem("staffimage")
        : require("../../assets/avtar.png"),
      dialog: false,
    };
  },
  created() {
    const that = this;
    //启动websocket服务-app
    if (window.cordova) {
      that.wsserver = window.cordova.plugins.wsserver;
      that.wsserver.stop(() => {
        console.log('Server stopped-1!');
        // You can start your WebSocket server here if needed
        that.wsserver.start(
          1818,
          {
            // WebSocket Server handlers
            onFailure: function (addr, port, reason) {
              // that.$message.error(reason);
              console.log('start',addr,port,reason)
              that.$confirm('服务器开小差了,请稍后重试!',[{
                text:'知道了',
                onPress:()=>{
                  that.wsserver.stop();
                  that.$router.push('/login')
                }
              }])
            },
            onOpen: function (conn) {

            },
            onMessage: function (conn, msg) {
              if (
                JSON.parse(msg).name == "signature" ||
                JSON.parse(msg).name == "signbitKycFn"
              ) {
                let name = JSON.parse(msg).name;
                let uuid = JSON.parse(msg).uuid;
                let grInfo = JSON.parse(msg).grInfo;
                that.signature(name, conn, uuid, grInfo);
              } else if (JSON.parse(msg).name == "bitKycFn") {
                let hddy = JSON.parse(msg).hddy;
                let grInfo = JSON.parse(msg).grInfo;
                let uuid = JSON.parse(msg).uuid;
                that.bitKycFn(hddy, grInfo, conn, uuid);
              } else if (
                JSON.parse(msg).name == "cardOCR" ||
                JSON.parse(msg).name == "cardbitKycFn" ||
                JSON.parse(msg).name == "bankcardOCR"
              ) {
                let name = JSON.parse(msg).name;
                let uuid = JSON.parse(msg).uuid;
                that.cardOCR(name, conn, uuid);
              } else if (JSON.parse(msg).name == "token") {
                //存储token信息
                localStorage.setItem("isToken", JSON.parse(msg).value);
              } else if (JSON.parse(msg).name == "zf") {
                let ywbh = JSON.parse(msg).ywbh;
                let uuid = JSON.parse(msg).uuid;
                that.gozf(conn, ywbh, uuid);
              } else if (JSON.parse(msg).name == "ht") {
                let url = JSON.parse(msg).url;
                let uuid = JSON.parse(msg).uuid;
                that.seeHtorSqb(conn, url, uuid);
              } else if (JSON.parse(msg).name == "pdfshow") {
                let name = JSON.parse(msg).name;
                let ywbh = JSON.parse(msg).ywbh;
                let grInfo = JSON.parse(msg).grInfo;
                let uuid = JSON.parse(msg).uuid;
                that.pdfshowAndsignature(conn,name, ywbh,grInfo, uuid);
              } else if (JSON.parse(msg).name == "pbcarmer") {
                let name = JSON.parse(msg).name;
                let uuid = JSON.parse(msg).uuid;
                that.pbcarmer(name, conn, uuid);
              } else if (JSON.parse(msg).name == "pbscan") {
                let name = JSON.parse(msg).name;
                let uuid = JSON.parse(msg).uuid;
                that.pbscan(name, conn, uuid);
              } else if(JSON.parse(msg).name == "tlys"){
                let gr = JSON.parse(msg).gr;
                let uuid = JSON.parse(msg).uuid;
                that.tlys(conn, gr, uuid);
              } else if (JSON.parse(msg).name == "heartCheck") {
                that.wsserver.send(
                  { uuid: conn.uuid },
                  JSON.stringify({ name: "heartOk" })
                );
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
      }, reason => {
        console.log('No server running or an error occurred', reason);
        that.wsserver.start(
          1818,
          {
            // WebSocket Server handlers
            onFailure: function (addr, port, reason) {
              // that.$message.error(reason);
              console.log('start',addr,port,reason)
              that.$confirm('服务器开小差了,请稍后重试!',[{
                text:'知道了',
                onPress:()=>{
                  that.wsserver.stop();
                  that.$router.push('/login')
                }
              }])
            },
            onOpen: function (conn) {
            },
            onMessage: function (conn, msg) {
              if (
                JSON.parse(msg).name == "signature" ||
                JSON.parse(msg).name == "signbitKycFn"
              ) {
                let name = JSON.parse(msg).name;
                let uuid = JSON.parse(msg).uuid;
                let grInfo = JSON.parse(msg).grInfo;
                that.signature(name, conn, uuid, grInfo);
              } else if (JSON.parse(msg).name == "bitKycFn") {
                let hddy = JSON.parse(msg).hddy;
                let grInfo = JSON.parse(msg).grInfo;
                let uuid = JSON.parse(msg).uuid;
                that.bitKycFn(hddy, grInfo, conn, uuid);
              } else if (
                JSON.parse(msg).name == "cardOCR" ||
                JSON.parse(msg).name == "cardbitKycFn" ||
                JSON.parse(msg).name == "bankcardOCR"
              ) {
                let name = JSON.parse(msg).name;
                let uuid = JSON.parse(msg).uuid;
                that.cardOCR(name, conn, uuid);
              } else if (JSON.parse(msg).name == "token") {
                //存储token信息
                localStorage.setItem("isToken", JSON.parse(msg).value);
              } else if (JSON.parse(msg).name == "zf") {
                let ywbh = JSON.parse(msg).ywbh;
                let uuid = JSON.parse(msg).uuid;
                that.gozf(conn, ywbh, uuid);
              } else if (JSON.parse(msg).name == "ht") {
                let url = JSON.parse(msg).url;
                let uuid = JSON.parse(msg).uuid;
                that.seeHtorSqb(conn, url, uuid);
              } else if (JSON.parse(msg).name == "pdfshow") {
                let name = JSON.parse(msg).name;
                let ywbh = JSON.parse(msg).ywbh;
                let grInfo = JSON.parse(msg).grInfo;
                let uuid = JSON.parse(msg).uuid;
                that.pdfshowAndsignature(conn,name, ywbh,grInfo, uuid);
              } else if (JSON.parse(msg).name == "pbcarmer") {
                let name = JSON.parse(msg).name;
                let uuid = JSON.parse(msg).uuid;
                that.pbcarmer(name, conn, uuid);
              } else if (JSON.parse(msg).name == "pbscan") {
                let name = JSON.parse(msg).name;
                let uuid = JSON.parse(msg).uuid;
                that.pbscan(name, conn, uuid);
              } else if(JSON.parse(msg).name == "tlys"){
                let gr = JSON.parse(msg).gr;
                let uuid = JSON.parse(msg).uuid;
                that.tlys(conn, gr, uuid);
              } else if (JSON.parse(msg).name == "heartCheck") {
                that.wsserver.send(
                  { uuid: conn.uuid },
                  JSON.stringify({ name: "heartOk" })
                );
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
      });
    }
  },
  mounted(){
    // 注册应用暂停事件的监听器
    document.addEventListener('pause', this.onPause, false)
    document.addEventListener('resume',this.onResume,false)
  },
  methods: {
    stopWebsocket(){
      this.wsserver.stop(()=>{
        console.log('Server stopped!');
        this.$confirm('websocket终止成功,如需重新启动,请关闭APP后重试!',[{
          text:'知道了',
          onPress:()=>{
            this.$router.push('/login')
          }
        }])
      },err=>{
        console.log('No server running or an error occurred', err);
      })
    },
    onPause(){
      // 应用暂停，可能是退出到后台或即将关闭
      // 判断应用是否在后台运行
      if (window.cordova && !document.hidden) {
        // 应用即将关闭-关闭websocket应用
        window.cordova.plugins.wsserver.stop(function onStop(addr, port) {
            console.log('Stopped listening on %s:%d', addr, port);
        });
      }
    },
    onResume(){
      // 应用恢复，即从后台切换回前台
      console.log('应用已恢复');
    },
    //开启设置界面
    editFn() {
      this.dialog = true;
    },
    //蓝牙设置页面
    lanyaSet() {
      if (window.cordova) {
        window.cordova.plugins.InvsBle.InvsBle("set");
      }
    },
    //保存设置内容
    saveFn() {
      this.dialog = false;
      localStorage.setItem("bdcname", this.bdcname);
      localStorage.setItem("staffname", this.staffname);
      localStorage.setItem("staffnumber", this.staffnumber);
      localStorage.setItem("staffmobile", this.staffmobile);
      localStorage.setItem("staffimage", this.staffimage);
    },
    //选择图片
    imageFn(e) {
      let reader = new FileReader();
      reader.readAsDataURL(e);
      const that = this;
      reader.onload = function () {
        let imgbase64 = this.result;
        let img = new Image();
        img.src = imgbase64;
        img.onload = function () {
          that.$bit.dealImage(imgbase64, 1400, (dataurl) => {
            that.staffimage = "data:image/jpeg;base64," + dataurl;
          });
        };
      };
    },
    async pbcarmer(name, conn, uuid) {
        let cordova = window.cordova;
        const that = this;
        if (cordova) {
          navigator.camera.getPicture(takeSuccess, onFail, {
            quality: 50, //像素质量[0,100]
            destinationType: Camera.DestinationType.DATA_URL,
          });
          //成功回调
          async function takeSuccess(imageData) {
              that.wsserver.send(
                { uuid: conn.uuid },
                JSON.stringify({
                  name: name,
                  base64: imageData,
                  uuid: uuid,
                })
              );
          }
          //失败回调
          function onFail(message) {
            that.$message.error("拍照失败.014MDX");
          }
        }
    },
    async pbscan(name, conn, uuid) {
        let cordova = window.cordova;
        if (cordova) {
          window.bitPlugins.bitScan().then(url => {})
        }
    },
    async signature(name, conn, uuid, grInfo) {
      if (window.cordova) {
        if (name == "signature") {
          await this.$signature({ name: name }).then(res => {
              this.wsserver.send(
                { uuid: conn.uuid },
                JSON.stringify({
                  name: name,
                  value: {
                    img: res.split(",")[1],
                  },
                  uuid: uuid,
                })
              );
            }).catch(err => {
                this.$message.error(err);
            });
        } else {
          await window.bitPlugins.bitKyc({
              grqch: grInfo.grqch,
              zjhm: grInfo.zjhm,
              options: { sycj: "mdm" },
            }).then(async (res1) => {
              if (res1.msg == "活体核验成功") {
                await this.$bit.bhqzts().then(async zt=>{
                  await this.$signature({ name: name }).then(res2 => {
                      try{
                        this.wsserver.send(
                            { uuid: conn.uuid },
                            JSON.stringify({
                              name: name,
                              value: {
                                img: res2.split(",")[1],
                                gr: grInfo,
                                IDCardInfo: grInfo,
                                cameraImage: res1.data.image.image_best,
                              },
                              uuid: uuid,
                            })
                        );
                      }catch(error){
                        this.$message.error('格式转换错误');
                        this.$message.error(error);
                      }
                    }).catch(err1 => {
                      this.$message.error(err1);
                    });
                })
              } else {
                this.wsserver.send(
                  { uuid: conn.uuid },
                  JSON.stringify({
                    name: name,
                    value: res1,
                    uuid: uuid,
                  })
                );
              }
            }).catch((err2) => {
              this.$message.error(err2);
            });
        }
      }else{
        this.$confirm('请在移动设备上进行!',[{
          text:'知道了'
        }])
      }
    },
    async bitKycFn(hddy, grInfo, conn, uuid) {
      if (window.cordova) {
        await this.$bit.bitKycFn(hddy, grInfo).then(async (res) => {
          this.wsserver.send(
            { uuid: conn.uuid },
            JSON.stringify({
              name: "bitKycFn",
              value: {
                grInfo: grInfo,
                result: res.msg, //识别结果
              },
              uuid: uuid,
            })
          );
        });
      }
    },
    async cardOCR(name, conn, uuid) {
      if (window.cordova) {
        /*根据张老师0716指示,除铜陵外,其他地方使用平板读卡*/
        if (this.versionType.indexOf("铜陵") != -1&&name=='cardOCR') {//读取身份证信息
          //调用蓝牙读卡设备
          const that = this;
          window.cordova.plugins.InvsBle.InvsBle(
            "duka",
            function (res) {
              that.wsserver.send(
                { uuid: conn.uuid },
                JSON.stringify({
                  name: name,
                  value: {
                    grqch: JSON.parse(res).data.name,
                    zjhm: JSON.parse(res).data.idNo,
                    zjlb: "居民身份证",
                    dz: JSON.parse(res).data.address,
                  },
                  uuid: uuid,
                })
              );
            },
            function (error) {
              // alert("duka失败:" + error);
              that.$message.error(error);
            }
          );
        } else {
          this.$router.push({
            path: `/cardOCR`,
            query: {
              name: name,
              uuid: conn.uuid,
              uuid1: uuid,
            },
          });
        }
      }
    },
    async gozf(conn, ywbh, uuid) {
      if (window.cordova) {
        this.$router.push({
          path: "/goPayOffline",
          query: {
            ywbh: ywbh,
          },
        });
        this.wsserver.send(
          { uuid: conn.uuid },
          JSON.stringify({
            name: "zf",
            value: {
              result: "操作成功",
            },
            uuid: uuid,
          })
        );
      }
    },
    async seeHtorSqb(conn, url, uuid) {
      if (window.cordova) {
        this.$router.push(url);
        this.wsserver.send(
          { uuid: conn.uuid },
          JSON.stringify({
            name: "ht",
            value: {
              result: "操作成功",
            },
            uuid: uuid,
          })
        );
      }
    },
    async pdfshowAndsignature(conn, name,ywbh,grInfo,uuid) {
      //第一步 先跳转到pdf展示界面 ywbh
      this.$router.push({
            path: `/websocket/pdfview`,
            query: {
              name: name,
              uuid: conn.uuid,
              ywbh:ywbh,
              grInfo:grInfo,
              uuid1: uuid,
            },
      });
    },
    async tlys(conn, gr, uuid){
          this.$router.push({
            path: `/tlys`,
            query: {
              uuid: conn.uuid,
              gr:gr,
              uuid1: uuid,
            },
          });
    }
  },
};
</script>
<style scoped>
.wrap {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(#fff1eb, #ace0f9);
  opacity: 0.7;
  overflow: hidden;
}
</style>

