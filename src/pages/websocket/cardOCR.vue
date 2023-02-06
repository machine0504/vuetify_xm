<template>
  <v-container fluid>
    <v-dialog v-model="dialog" max-width="290" persistent>
      <v-list>
        <v-list-item-group color="primary">
          <v-list-item style="relative">
            <input
              type="file"
              @change="uploadFile1($event)"
              title
              class="upload-file"
              ref="inputer"
              multiple
              :capture="platform ? ios : android"
            />
            <v-list-item-icon>
              <v-icon>mdi-folder-image</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>
                <v-list-item-title>相册上传</v-list-item-title>
              </v-list-item-title>
            </v-list-item-content>
          </v-list-item>
          <v-list-item @click="carmerFold" v-if="cordovash">
            <v-list-item-icon>
              <v-icon>mdi-smoke-detector</v-icon>
            </v-list-item-icon>
            <v-list-item-content style="margin-left: -32px">
              <v-list-item-title>拍照上传</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-dialog>
    <canvas id="myCanvas" v-show="show"></canvas>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      valueUrl: "",
      show: false,
      platform: true, //终端判断
      android: "camera",
      ios: false,
      dialog: true,
      cordovash: true,
      compressNum: 0.1, //压缩比列,
      wsserver: null,
      uuid: "",
    };
  },
  created() {
    this.cordovash = this.$app();
    if (/iphone/i.test(navigator.userAgent)) {
      this.platform = true;
    } else if (/Android/i.test(navigator.userAgent)) {
      this.platform = false;
    }
    if (window.cordova) {
      this.wsserver = window.cordova.plugins.wsserver;
    }
    if (this.$route.query.uuid) {
      this.uuid = this.$route.query.uuid;
    }
  },
  methods: {
    //拍照上传
    carmerFold() {
      this.dialog = false;
      /*eslint-disable*/
      let cordova = window.cordova;
      const that = this;
      if (cordova) {
        navigator.camera.getPicture(takeSuccess, onFail, {
          quality: 50, //像素质量[0,100]
          destinationType: Camera.DestinationType.DATA_URL,
        });
        //成功回调
        function takeSuccess(imageData) {
          //银行卡识别
          if (that.$route.query.name == "bankcardOCR") {
            that.$http
              .post("/idcardorc/backCardOrc", {
                backCard: imageData,
              })
              .then((res) => {
                that.wsserver.send(
                  { uuid: that.uuid },
                  JSON.stringify({
                    name: "bankcardOCR",
                    value: {
                      bank: res.bank,
                      number: res.number,
                    },
                    uuid: that.$route.query.uuid1,
                  })
                );
                that.$confirm(`${res.bank}/${res.number}`, [
                  {
                    text: "知道啦",
                    onPress: () => {
                      that.$router.replace("/websocket");
                    },
                  },
                ]);
              });
          } else {
            //身份证识别
            that.$http
              .post("/idcardorc/idcardOrc", {
                idcardstr: imageData,
              })
              .then((res) => {
                //读取身份证脸核身
                if (that.$route.query.name == "cardbitKycFn") {
                  window.bitPlugins
                    .bitKyc({
                      grqch: res.name.result, //姓名
                      zjhm: res.idcard_number.result.toLocaleUpperCase(), //身份证号
                    })
                    .then((res) => {
                      if (res.msg == "活体核验成功") {
                        that.wsserver.send(
                          { uuid: that.uuid },
                          JSON.stringify({
                            name: "cardbitKycFn",
                            value: {
                              grqch: res.name.result,
                              zjhm: res.idcard_number.result,
                              zjlb: "居民身份证",
                              dz:res.address.result
                            },
                            uuid: that.$route.query.uuid1,
                          })
                        );
                        that.$confirm(
                          `${res.name.result}/${res.idcard_number.result}`,
                          [
                            {
                              text: "知道啦",
                              onPress: () => {
                                that.$router.replace("/websocket");
                              },
                            },
                          ]
                        );
                      } else {
                        that.$message.error(res.msg);
                      }
                    })
                    .catch((err) => {
                      that.$message.error(err);
                    });
                } else {
                  //不需要人脸识别
                  that.wsserver.send(
                    { uuid: that.uuid },
                    JSON.stringify({
                      name: "cardOCR",
                      value: {
                        grqch: res.name.result,
                        zjhm: res.idcard_number.result,
                        zjlb: "居民身份证",
                        dz:res.address.result
                      },
                      uuid: that.$route.query.uuid1,
                    })
                  );
                  that.$confirm(
                    `${res.name.result}/${res.idcard_number.result}`,
                    [
                      {
                        text: "知道啦",
                        onPress: () => {
                          that.$router.replace("/websocket");
                        },
                      },
                    ]
                  );
                }
              });
          }
        }
        //失败回调
        function onFail(message) {
          that.$message.error("拍照失败.014MDX");
        }
      } else {
        that.$message.error("请在app中进行操作.014MDX");
      }
    },
    //上传图片
    uploadFile1(e) {
      this.dialog = false;
      let file = Array.from(e.target.files);
      file.forEach((v) => {
        let type = v.type.split("/")[1];
        if (type == "png" || type == "jpg" || type == "jpeg") {
          if (Math.floor(v.size / 512) > 512) {
            if (
              Math.floor(v.size / 512) > 512 &&
              Math.floor(v.size / 512) < 1024
            ) {
              this.compressNum = 0.9;
            } else if (
              Math.floor(v.size / 512) > 1024 &&
              Math.floor(v.size / 512) < 1024 * 2
            ) {
              this.compressNum = 0.7;
            } else if (
              Math.floor(v.size / 512) > 1024 * 2 &&
              Math.floor(v.size / 512) < 1024 * 3
            ) {
              this.compressNum = 0.5;
            } else if (
              Math.floor(v.size / 512) > 1024 * 3 &&
              Math.floor(v.size / 512) < 1024 * 4
            ) {
              this.compressNum = 0.3;
            } else {
              this.compressNum = 0.1;
            }
            let reader = new FileReader();
            reader.readAsDataURL(v);
            const that = this;
            reader.onload = function () {
              that.valueUrl = this.result;
              let img = new Image();
              img.src = that.valueUrl;
              img.onload = function () {
                that.compressEvent(img, (dataurl) => {
                  that.uploadImg(dataurl);
                });
              };
            };
          } else {
            let reader = new FileReader();
            reader.readAsDataURL(v);
            const that = this;
            reader.onload = async function () {
              that.valueUrl = this.result;
              //银行卡识别
              if (that.$route.query.name == "bankcardOCR") {
                that.$http
                  .post("/idcardorc/backCardOrc", {
                    backCard: that.valueUrl.split(",")[1],
                  })
                  .then((res) => {
                    that.$refs.inputer.value = "";
                    that.wsserver.send(
                      { uuid: that.uuid },
                      JSON.stringify({
                        name: "bankcardOCR",
                        value: {
                          bank: res.bank,
                          number: res.number,
                        },
                        uuid: that.$route.query.uuid1,
                      })
                    );
                    that.$confirm(`${res.bank}/${res.number}`, [
                      {
                        text: "知道啦",
                        onPress: () => {
                          that.$router.replace("/websocket");
                        },
                      },
                    ]);
                  });
              } else {
                //身份证识别
                that.$http
                  .post("/idcardorc/idcardOrc", {
                    idcardstr: that.valueUrl.split(",")[1],
                  })
                  .then((res) => {
                    that.$refs.inputer.value = "";
                    //读取身份证脸核身
                    if (that.$route.query.name == "cardbitKycFn") {
                      window.bitPlugins
                        .bitKyc({
                          grqch: res.name.result, //姓名
                          zjhm: res.idcard_number.result.toLocaleUpperCase(), //身份证号
                        })
                        .then((res) => {
                          if (res.msg == "活体核验成功") {
                            that.wsserver.send(
                              { uuid: that.uuid },
                              JSON.stringify({
                                name: "cardbitKycFn",
                                value: {
                                  grqch: res.name.result,
                                  zjhm: res.idcard_number.result,
                                  zjlb: "居民身份证",
                                  dz:res.address.result
                                },
                                uuid: that.$route.query.uuid1,
                              })
                            );
                            that.$confirm(
                              `${res.name.result}/${res.idcard_number.result}`,
                              [
                                {
                                  text: "知道啦",
                                  onPress: () => {
                                    that.$router.replace("/websocket");
                                  },
                                },
                              ]
                            );
                          } else {
                            that.$message.error(res.msg);
                          }
                        })
                        .catch((err) => {
                          that.$message.error(err);
                        });
                    } else {
                      //不需要人脸识别
                      that.wsserver.send(
                        { uuid: that.uuid },
                        JSON.stringify({
                          name: "cardOCR",
                          value: {
                            grqch: res.name.result,
                            zjhm: res.idcard_number.result,
                            zjlb: "居民身份证",
                            dz:res.address.result
                          },
                          uuid: that.$route.query.uuid1,
                        })
                      );
                      that.$confirm(
                        `${res.name.result}/${res.idcard_number.result}`,
                        [
                          {
                            text: "知道啦",
                            onPress: () => {
                              that.$router.replace("/websocket");
                            },
                          },
                        ]
                      );
                    }
                  });
              }
            };
          }
        } else {
          this.$message.error("上传格式不正确.014MDX");
        }
      });
    },
    //压缩文件
    compressEvent(img, callback) {
      let that = this;
      let canvas = document.getElementById("myCanvas");
      let ctx = canvas.getContext("2d");
      let width = img.width;
      let height = img.height;
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      let dataURL = canvas.toDataURL("image/jpeg", that.compressNum);
      callback ? callback(dataURL) : null; //调用回调函数
    },
    //压缩后上传
    async uploadImg(dataURL) {
      //银行卡识别
      if (this.$route.query.name == "bankcardOCR") {
        await this.$http
          .post("/idcardorc/backCardOrc", {
            backCard: dataURL.split(',')[1],
          })
          .then((res) => {
            this.wsserver.send(
              { uuid: this.uuid },
              JSON.stringify({
                name: "bankcardOCR",
                value: {
                  bank: res.bank,
                  number: res.number,
                },
                uuid: this.$route.query.uuid1,
              })
            );
            this.$confirm(`${res.bank}/${res.number}`, [
              {
                text: "知道啦",
                onPress: () => {
                  this.$router.replace("/websocket");
                },
              },
            ]);
          });
      } else {
        //身份证识别
        await this.$http
          .post("/idcardorc/idcardOrc", {
            idcardstr: dataURL.split(',')[1],
          })
          .then((res) => {
            //读取身份证脸核身
            if (this.$route.query.name == "cardbitKycFn") {
              window.bitPlugins
                .bitKyc({
                  grqch: res.name.result, //姓名
                  zjhm: res.idcard_number.result.toLocaleUpperCase(), //身份证号
                })
                .then((res) => {
                  if (res.msg == "活体核验成功") {
                    this.wsserver.send(
                      { uuid: this.uuid },
                      JSON.stringify({
                        name: "cardbitKycFn",
                        value: {
                          grqch: res.name.result,
                          zjhm: res.idcard_number.result,
                          zjlb: "居民身份证",
                          dz:res.address.result
                        },
                        uuid: this.$route.query.uuid1,
                      })
                    );
                    this.$confirm(
                      `${res.name.result}/${res.idcard_number.result}`,
                      [
                        {
                          text: "知道啦",
                          onPress: () => {
                            this.$router.replace("/websocket");
                          },
                        },
                      ]
                    );
                  } else {
                    this.$message.error(res.msg);
                  }
                })
                .catch((err) => {
                  this.$message.error(err);
                });
            } else {
              //不需要人脸识别
              this.wsserver.send(
                { uuid: this.uuid },
                JSON.stringify({
                  name: "cardOCR",
                  value: {
                    grqch: res.name.result,
                    zjhm: res.idcard_number.result,
                    zjlb: "居民身份证",
                    dz:res.address.result
                  },
                  uuid: this.$route.query.uuid1,
                })
              );
              this.$confirm(`${res.name.result}/${res.idcard_number.result}`, [
                {
                  text: "知道啦",
                  onPress: () => {
                    this.$router.replace("/websocket");
                  },
                },
              ]);
            }
          });
      }
    },
  },
};
</script>
<style scoped>
.upload-file {
  width: 258px !important;
  height: 56px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
  cursor: pointer;
  position: absolute;
}
</style>