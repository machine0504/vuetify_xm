<template>
  <v-container>
    <v-text-field label="姓名" v-model="grqch"></v-text-field>
    <v-text-field label="身份证号码" v-model="Idcard"></v-text-field>
    <v-btn color="info" style="margin-right:16px;margin-bottom:12px" @click="test1">人脸测试</v-btn>
    <v-btn color="info" style="margin-right:16px;margin-bottom:12px" @click="test2">二维码测试</v-btn>
    <v-btn color="info" style="margin-right:16px;margin-bottom:12px" @click="test3">分享测试</v-btn>
    <v-btn color="info" style="margin-right:16px;margin-bottom:12px" @click="test4">定位测试</v-btn>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      grqch: "",
      Idcard: "",
      appShow: true,
      dqCity: "",
    };
  },
  async mounted() {
    await this.getConfigJson(async () => {
      if (window.cordova) {
        this.appShow = false;
        await this.updateAppFn();
      }
    });
  },
  methods: {
    async getConfigJson(callback) {
      this.dqCity = window.baseConfig.name;
      let res = [
        {
          name: "北京市",
          sship: "117.60.146.227",
          sshport: "8443",
          testenv: {
            type: "bj-test",
            h5apiurl: "",
            androidversion: "",
          },
          prodenv: {
            type: "bj-prod",
            h5apiurl: "",
            androidversion: "",
          },
        },
        {
          name: "南京市",
          sship: "117.60.146.227",
          sshport: "8443",
          testenv: {
            type: "nj-test",
            h5apiurl: "",
            androidversion: "",
          },
          prodenv: {
            type: "nj-prod",
            h5apiurl: "",
            androidversion: "",
          },
        },
        {
          name: "宝鸡市",
          sship: "117.60.146.227",
          sshport: "8443",
          testenv: {
            type: "bj-test",
            h5apiurl: "http://113.200.250.16/ii-ui/",
            androidversion: "",
          },
          prodenv: {
            type: "bj-prod",
            h5apiurl: "http://113.200.250.16/ii-ui/",
            androidversion: "",
          },
        },
        {
          name: "盐城市",
          sship: "117.60.146.227",
          sshport: "8443",
          testenv: {
            type: "yc-test",
            h5apiurl: "",
            androidversion: "",
          },
          prodenv: {
            type: "yc-prod",
            h5apiurl: "",
            androidversion: "",
          },
        },
        {
          name: "连云港市",
          sship: "117.60.146.227",
          sshport: "8443",
          testenv: {
            type: "lyg-test",
            h5apiurl: "http://bdc.mylyg.cn/ii-ui",
            androidversion: "",
          },
          prodenv: {
            type: "lyg-prod",
            h5apiurl: "http://bdc.mylyg.cn/ii-ui",
            androidversion: "",
          },
        },
        {
          name: "北海市",
          sship: "180.142.131.11",
          sshport: "8443",
          testenv: {
            type: "bh-test",
            h5apiurl: "http://180.142.131.11:8080/ii-ui",
            androidversion: "",
          },
          prodenv: {
            type: "bh-prod",
            h5apiurl: "http://180.142.131.11:8080/ii-ui",
            androidversion: "",
          },
        },
        {
          name: "铜陵市",
          sship: "111.38.12.221",
          sshport: "8084",
          testenv: {
            type: "tl-test",
            h5apiurl: "http://ythtest.tlsbdc.cn:8080/ii-ui",
            androidversion: "",
          },
          prodenv: {
            type: "tl-prod",
            h5apiurl: "http://ythtest.tlsbdc.cn:8080/ii-ui",
            androidversion: "",
          },
        },
        {
          name: "aws",
          sship: "172.31.3.230",
          sshport: "22022",
          devenv: {
            type: "aws-test",
            h5apiurl: "http://yth.bit-service.com:30999/ii-ui",
            androidversion:
              "http://yth.bit-service.com:30987/download/apk/version.json",
          },
          testenv: {
            type: "aws-prod",
            h5apiurl: "http://yth.bit-service.com:30997/ii-ui",
            androidversion:
              "http://yth.bit-service.com:30988/download/apk/version.json",
          },
        },
      ];
      res.forEach((val) => {
        for (let obj in val) {
          if (val[obj] && val[obj].type) {
            if (
              val[obj].type.split("-")[1] ==
              window.baseConfig.versionType.split("-")[1]
            ) {
              this.cityOpts.push({
                name: val.name,
                baseUrl: val[obj].h5apiurl,
                versionType: val[obj].type,
              });
            }
          }
        }
      });
      console.log("cityOpts", this.cityOpts);
      this.cityOpts.forEach((val) => {
        if (val.versionType == window.baseConfig.versionType) {
          this.dqCity = val.name;
        }
      });
      await this.$loading.hide();
      if (callback) {
        callback();
      }
    },
    //更新APP
    async updateAppFn() {
      let _this = this;
      if (window.cordova && !this.appShow) {
        //苹果不更新
        if (/(iPhone|iPad|iPod|iOS)/i.test(navigator.userAgent)) {
          this.appShow = true;
          return;
        }
        console.log("进入cordova");
        document.addEventListener(
          "deviceready",
          () => {
            console.log("cordova初始化完成");
            window.cordova.getAppVersion
              .getVersionNumber()
              .then(async (version) => {
                //当前版本
                let _version = +(version + "").split(".").join("");
                this.dqversion = version;
                console.log("获取当前版本成功：", version);
                await this.$http
                  .get(window.baseConfig.versionUrl, {
                    headers: { "Cache-Control": "no-cache" },
                  })
                  .then(async (response) => {
                    let res;
                    if (typeof response == "string") {
                      res = JSON.parse(response);
                    } else {
                      res = response;
                    }
                    console.log("获取配置文件成功：", JSON.stringify(res));
                    this.updateData.name = res.name;
                    this.updateData.version = +(res.version + "")
                      .split(".")
                      .join("");
                    this.fwversion = res.version;
                    this.updateData.date = res.date;
                    this.updateData.fileName = res.fileName;
                    this.updateData.downUrl = res.downUrl;
                    if (res.desc == "") {
                      this.updateData.desc = ["修复已知BUG"];
                    }
                    console.log(
                      "版本对比：",
                      _version,
                      this.updateData.version
                    );
                    this.$store.commit("appBar/setVersion", {
                      dqversion: this.dqversion,
                      fwversion: this.fwversion,
                    });
                    await this.$loading.hide();
                    if (_version < this.updateData.version) {
                      this.updateData.await = false;
                      console.log("版本开始更新");
                      await this.delFile(this.updateData.fileName);
                    } else {
                      let timer = setTimeout(async () => {
                        clearTimeout(timer);
                        if (window.plugins && window.plugins.launchmyapp) {
                          window.plugins.launchmyapp.getLastIntent(
                            function (success) {
                              console.log(
                                "获取APP URL成功:",
                                JSON.stringify(success)
                              );
                              if (
                                success &&
                                success != undefined &&
                                success != "undefined"
                              ) {
                                let toURL = "";
                                if (success.indexOf("bityth://") == 0) {
                                  toURL = decodeURIComponent(success).split(
                                    "bityth://"
                                  )[1];
                                  console.log("测试版本：", toURL);
                                } else if (
                                  success.indexOf("bityth-dev://") == 0
                                ) {
                                  toURL = decodeURIComponent(success).split(
                                    "bityth-dev://"
                                  )[1];
                                  console.log("开发版本：", toURL);
                                }
                                if (toURL.indexOf("bitscan") != -1) {
                                  console.log(
                                    "APP跳转的地址:",
                                    toURL.split("bitscan")[1]
                                  );
                                  _this.$bit.storage.setItem(
                                    "_topath",
                                    toURL.split("bitscan")[1]
                                  );
                                } else {
                                  console.log("APP不跳转");
                                }
                              }
                              _this.appShow = true;
                              _this.test4();
                            },
                            function (err) {
                              console.log(
                                "获取APP URL失败:",
                                JSON.stringify(err)
                              );
                              _this.appShow = true;
                              _this.test4();
                            }
                          );
                        } else {
                          _this.appShow = true;
                          _this.test4();
                        }
                      }, 0);
                    }
                  })
                  .catch((err) => {
                    console.log("获取配置文件失败：", JSON.stringify(err));
                    alert("获取配置文件失败,请重新打开APP!");
                  });
              })
              .catch((err) => {
                console.log("获取版本失败：", JSON.stringify(err));
                alert("获取版本失败,请重新打开APP!");
              });
          },
          false
        );
      }
    },
    test1() {
      this.$bit.plugins
        .bitKyc({
          grqch: this.grqch, //姓名
          zjhm: this.Idcard, //身份证号
        })
        .then((res) => {
          if (res.msg == "活体核验成功") {
            this.$message.success("核验成功");
          } else {
            this.$message.error(res.msg);
          }
        })
        .catch((err) => {
          this.$message.error(err);
        });
    },
    test2() {
      this.$bit.plugins
        .bitScan()
        .then((url) => {
          if (url.result.indexOf("bitscan") != -1) {
            if (this.$route.path == "/index") {
              this.$bit.router.replace(url.result.split("bitscan")[1]);
            } else {
              this.$bit.storage.setItem(
                "_topath",
                url.result.split("bitscan")[1]
              );
              this.$bit.router.replace("/index");
            }
          } else {
            this.$confirm(url.result, [{ text: "好的" }]);
          }
        })
        .catch((err) => {
          this.$message.error(err);
        });
    },
    test3() {
      let shareObj = {
        imageUrl: `bit-service/test`,
      };
      this.$bit.plugins.bitShare(shareObj);
    },
    async test4(callback) {
      await this.$loading.hide();
      if (window.AmapLocation) {
        console.log("开始定位...");
        // 进行定位
        let config = {
          // ios配置
          locationTimeout: 10, // 定位Timeout(s)
          reGeocodeTimeout: 10, // 地址信息Timeout(s)
          iosAccuracy: 1000, // 精确度(m)
          distanceFilter: 10, // 连续定位最小位移(m)
          watchWithReGeocode: false, // 连续定位是否返回地址信息
          iosBackground: true, // 后台定位
          // android配置
          interval: 2000, // 连续定位时间间隔（ms）
          androidAccuracy: 1, // 精确度 0. Battery_Saving 1. Hight_Accuracy, 2. Device_Sensors
          needAddress: true, // 是否返回地址信息
        };
        window.AmapLocation.getCurrentPosition(
          config,
          (res) => {
            alert("定位成功");
            let hasDQ = false;
            let geolocationUrl = "";
            this.cityOpts.forEach((val) => {
              if (
                val.name == res.city ||
                val.name == (res.city + "").replace("市", "")
              ) {
                hasDQ = true;
                geolocationUrl = val.baseUrl;
              }
            });
            if (geolocationUrl != window.baseConfig.baseUrl) {
              this.$confirm(`定位显示您在:${res.city}!`, [
                {
                  text: "不切换",
                  onPress: () => {
                    if (callback) {
                      callback();
                    }
                  },
                },
                {
                  text: `切换到${res.city}`,
                  onPress: () => {
                    this.dqCity = res.city;
                    console.log("切换前:", window.baseConfig.baseUrl);
                    window.baseConfig.baseUrl = geolocationUrl
                      ? geolocationUrl
                      : window.baseConfig.baseUrl;
                    this.routerShow = false;
                    this.$message.success(`切换到${this.dqCity}成功`);
                    let timer = setTimeout(() => {
                      clearTimeout(timer);
                      this.routerShow = true;
                      console.log("切换后:", window.baseConfig.baseUrl);
                      this.$loading.hide();
                      if (callback) {
                        callback();
                      }
                    }, 0);
                  },
                },
              ]);
            } else {
              this.$loading.hide();
              if (callback) {
                callback();
              }
            }
          },
          (e) => {
            console.log("定位失败====", JSON.stringify(e));
            this.$loading.hide();
            if (callback) {
              callback();
            }
          }
        );
      } else {
        this.$loading.hide();
        if (callback) {
          callback();
        }
      }
    },
  },
};
</script>