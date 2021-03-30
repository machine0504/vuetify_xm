<template>
  <v-container fluid class="wrap">
    <div style="display: flex">
      <div @click="editFn">
        <v-img src="../../assets/bdcLogo.png" width="30" height="30"></v-img>
      </div>
      <span
        style="display: block; font-size: 18px; color: #000; font-weight: bold"
        >{{ bdcname }}不动产登记中心</span
      >
    </div>
    <div style="display: flex; justify-content: center; margin-top: 50px">
      <div>
        <v-img :src="staffimage" width="150" height="200"></v-img>
      </div>
    </div>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 30px;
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
        margin-top: 30px;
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
        margin-top: 30px;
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
        margin-top: 30px;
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
    <div style="wdith: 100%; display: flex; justify-content: center">
      <v-chip class="ma-2" color="pink" label text-color="white" large>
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
                  label="区域"
                  v-model="bdcname"
                  prepend-icon="mdi-google-maps"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="姓名"
                  v-model="staffname"
                  prepend-icon="mdi-account"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="工号"
                  v-model="staffnumber"
                  prepend-icon="mdi-smart-card-outline"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="热线"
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
                  label="照片"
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
      that.wsserver.start(
        1818,
        {
          // WebSocket Server handlers
          onFailure: function (addr, port, reason) {
            that.$message.error(reason);
          },
          onOpen: function (conn) {},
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
            } else if (JSON.parse(msg).name == "shareCode") {
              let uuid = JSON.parse(msg).uuid;
              that.shareCode(conn, uuid);
            } else if (JSON.parse(msg).name == "detail") {
              let ywbh = JSON.parse(msg).ywbh;
              let ywxh = JSON.parse(msg).ywxh;
              let uuid = JSON.parse(msg).uuid;
              that.detail(conn, ywbh, ywxh, uuid);
            } else if (JSON.parse(msg).name == "token") {
              //存储token信息
              localStorage.setItem("isToken", JSON.parse(msg).value);
            } else if (JSON.parse(msg).name == "ht") {
              let url = JSON.parse(msg).url;
              let uuid = JSON.parse(msg).uuid;
              that.seeHtorSqb(conn, url, uuid);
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
    }
  },
  methods: {
    //开启设置界面
    editFn() {
      this.dialog = true;
    },
    //保存设置内容
    saveFn() {
      this.dialog = false;
      localStorage.setItem('bdcname',this.bdcname)
      localStorage.setItem('staffname',this.staffname)
      localStorage.setItem('staffnumber',this.staffnumber)
      localStorage.setItem('staffmobile',this.staffmobile)
      localStorage.setItem('staffimage',this.staffimage)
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
          that.dealImage(imgbase64, 1400, (dataurl) => {
            that.staffimage=dataurl
          });
        };
      };
    },
        //图片压缩方法
    dealImage(base64, w, callback) {
      console.log('压缩前',base64.length/1024)
      var newImage = new Image();
      var quality = 0.6; //压缩系数0-1之间
      newImage.src = base64;
      newImage.setAttribute("crossOrigin", "Anonymous"); //url为外域时需要
      var imgWidth, imgHeight;
      newImage.onload = function () {
        imgWidth = this.width;
        imgHeight = this.height;
        var canvas = document.createElement("canvas");
        var ctx = canvas.getContext("2d");
        if (Math.max(imgWidth, imgHeight) > w) {
          if (imgWidth > imgHeight) {
            canvas.width = w;
            canvas.height = (w * imgHeight) / imgWidth;
          } else {
            canvas.height = w;
            canvas.width = (w * imgWidth) / imgHeight;
          }
        } else {
          canvas.width = imgWidth;
          canvas.height = imgHeight;
          quality = 0.6;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(this, 0, 0, canvas.width, canvas.height);
        var base64 = canvas.toDataURL("image/jpeg", quality); //压缩语句
        console.log('压缩中',base64.length/1024)
        // 如想确保图片压缩到自己想要的尺寸,如要求在50-150kb之间，请加以下语句，quality初始值根据情况自定
        while (base64.length / 1024 > 150) {
        	quality -= 0.01;
        	base64 = canvas.toDataURL("image/jpeg", quality);
        }
        // 防止最后一次压缩低于最低尺寸，只要quality递减合理，无需考虑
        while (base64.length / 1024 < 50) {
        	quality += 0.001;
        	base64 = canvas.toDataURL("image/jpeg", quality);
        }
        console.log('压缩后',base64.length/1024)
        callback(base64); //必须通过回调函数返回，否则无法及时拿到该值
      };
    },
    async signature(name, conn, uuid, grInfo) {
      if (window.cordova) {
        if (name == "signature") {
          await this.$signature(name)
            .then(async (res) => {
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
            })
            .catch(async (err) => {});
        } else {
          await window.bitPlugins
            .bitKyc({ grqch: grInfo.grqch, zjhm: grInfo.zjhm })
            .then(async (res1) => {
              if (res1.msg == "活体核验成功") {
                await this.$signature(name)
                  .then(async (res2) => {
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
                  })
                  .catch(async (err1) => {
                    this.$message.error(err1);
                  });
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
            })
            .catch((err2) => {
              this.$message.error(err2);
            });
        }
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
        this.$router.push({
          path: `/cardOCR`,
          query: {
            name: name,
            uuid: conn.uuid,
            uuid1: uuid,
          },
        });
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
    async shareCode(conn, uuid) {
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
    //查看详情
    async detail(conn, ywbh, ywxh, uuid) {
      if (window.cordova) {
        this.wsserver.send(
          { uuid: conn.uuid },
          JSON.stringify({
            name: "detail",
            value: "操作成功",
            uuid: uuid,
          })
        );
        this.$router.push({
          path: `/detail_staff`,
          query: {
            ywbh: ywbh,
            ywxh: ywxh,
          },
        });
      }
    },
  },
};
</script>
<style scoped>
.wrap {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(#fff1eb, #ace0f9);
  opacity: 0.7;
}
</style>

