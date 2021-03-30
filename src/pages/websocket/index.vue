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
              let ywbh = JSON.parse(msg).ywbh;
              let htlx = JSON.parse(msg).htlx;
              let uuid = JSON.parse(msg).uuid;
              that.seeHtorSqb(conn, ywbh, htlx, uuid);
            } else if (JSON.parse(msg).name == "sqb") {
              let url = JSON.parse(msg).url;
              let uuid = JSON.parse(msg).uuid;
              that.seeSqb(conn, url, uuid);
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
    async seeHt(conn, ywbh, htlx, uuid) {
      if (window.cordova) {
        let pdfUrl = `${window.baseConfig.baseUrl}/downloadContractByYwxhAndHtlx?ywbh=${ywbh}&htlx=${htlx}`;
        const allUrl = "/pdf-view?pdfUrl=" + encodeURIComponent(pdfUrl);
        this.$router.push(allUrl);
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
    async seeSqb(conn, url, uuid) {
      if (window.cordova) {
        this.$bit.router.push("/pdf-view", {
          pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url),
        });
        this.wsserver.send(
          { uuid: conn.uuid },
          JSON.stringify({
            name: "sqb",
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

