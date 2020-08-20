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
    };
  },
  methods: {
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
            alert('定位成功');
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