<template>
  <v-app>
    <template v-if="appShow">
      <v-app-bar
        :ripple="false"
        class="bit-app-bar"
        dense
        app
        v-if="$store.state.tabload.tabload.show"
      >
        <v-toolbar-title
          class="text-uppercase"
          style="display: flex;justify-content: flex-start;align-items: center;"
        >
          <v-img
            width="40"
            style="margin-right: 5px;"
            src="@/assets/applogo2.png"
            v-if="+appBar.logoType == 1"
          ></v-img>
          <v-icon
            ripple="false"
            size="40"
            style="width: 40px; height: 40px;margin-right: 10px;margin-left: -5px;"
            v-if="+appBar.logoType > 1"
            @click.prevent="backFn"
          >mdi-chevron-left</v-icon>
          <span
            style="cursor: pointer;"
            @click=" () => { $router.replace('/index'); } "
          >{{ appBar.title }}</span>
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-toolbar-items v-if="+appBar.logoType == 1">
          <v-btn text to="/login" v-if="!isLogin">登录</v-btn>
          <v-btn
            icon
            v-if="isLogin && !cordovash && !wanshiscan"
            class="wrapFile"
            style="position:relative;margin-right:24px"
          >
            <input
              type="file"
              class="fileBtn"
              @change="handleFiles($event)"
              style="opacity:0;width:24px;height:24px;z-index:1;"
              :capture="platform ? ios : android"
              mutiple="mutiple"
              accept="image/*"
            />
            <v-icon style="position:absolute;left:12px;top:0">mdi-credit-card-scan-outline</v-icon>
          </v-btn>
          <v-btn icon v-if="isLogin && cordovash && !wanshiscan" @click="fnScan">
            <v-icon>mdi-credit-card-scan-outline</v-icon>
          </v-btn>
          <v-btn icon v-if="isLogin && cordovash && wanshiscan" @click="fnScan">
            <v-icon>mdi-credit-card-scan-outline</v-icon>
          </v-btn>
          <v-btn icon color="pink" v-if="isLogin" @click="goUser($event)">
            <v-icon>mdi-account</v-icon>
          </v-btn>
        </v-toolbar-items>
        <v-toolbar-items
          style="display: flex;justify-content: center;align-items: center;"
          v-if="+appBar.logoType > 1"
        >
          <v-img width="47" height="25" src="@/assets/applogo3.jpg"></v-img>
          <span
            class="d-none d-sm-inline-block"
            style="font-size: 12px;letter-spacing: 0;color: #ccc; margin-left: 5px;"
          >必特思维©2020</span>
        </v-toolbar-items>
      </v-app-bar>

      <v-content>
        <keep-alive>
          <router-view v-if="$route.meta.keepAlive"></router-view>
        </keep-alive>
        <router-view v-if="!$route.meta.keepAlive"></router-view>
      </v-content>
    </template>
    <template v-if="!appShow && !updateData.await">
      <v-dialog v-model="cordova" persistent max-width="350" class="bit-app-update">
        <v-card>
          <v-card-title
            class="headline"
            style="font-size:20px !important;"
          >发现新版本 {{ _dqversion }}→{{ _fwversion }}</v-card-title>
          <v-card-text class="pb-0">
            <div class="pb-2">
              <span style="font-size: 16px;">本次更新内容:</span>
            </div>
            <div class="pl-1" v-for="(d, i) in updateData.desc" :key="i">
              <span style="display: inline-block;text-indent: 8px;">{{ i + 1 }}.{{ d }}</span>
            </div>
          </v-card-text>
          <v-card-actions
            style="display: flex;flex-direction: column;justify-content: center;align-items: center;"
          >
            <div class="py-1">
              <span style="font-size: 14px;">正在更新... {{ updateData.progress }}%</span>
            </div>
            <v-progress-linear
              class="bit-app-update-progress-linear"
              color="light-blue"
              height="16"
              striped
              rounded
              :value="updateData.progress"
            ></v-progress-linear>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </template>
  </v-app>
</template>
<script>
/*eslint-disable*/
import Vue from "vue";
export default {
  name: "App",
  data() {
    return {
      cordova: null,
      appShow: true,
      c: 0,
      stype: 0,
      v: null,
      cordovash: true,
      wanshiscan: true,
      platform: true, //终端判断
      android: "camera",
      ios: false,
      _dqversion: "",
      _fwversion: "",
      updateData: {
        name: "",
        version: "",
        date: "",
        fileName: "",
        downUrl: "",
        desc: "",
        progress: 0,
        await: true,
      },
    };
  },
  computed: {
    appBar() {
      return this.$store.getters["appBar/get"];
    },
    isLogin() {
      return this.$store.state.login.isLogin.login;
    },
  },
  async mounted() {
    let _this = this;
    if (this.cordova && !this.appShow) {
      if (/(iPhone|iPad|iPod|iOS)/i.test(navigator.userAgent)) {
        this.appShow = true;
        return;
      }
      console.log("进入cordova");
      document.addEventListener(
        "deviceready",
        () => {
          console.log("APP初始化完成!");
          console.log(window.plugins.launchmyapp.clearIntent);
          //////APP自动升级
          try {
            console.log("版本:" + cordova.getAppVersion.getVersionNumber());
            cordova.getAppVersion
              .getVersionNumber()
              .then(async (version) => {
                //当前版本
                let _version = +(version + "").split(".").join("");
                this._dqversion = version;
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
                    this._fwversion = res.version;
                    this.updateData.date = res.date;
                    this.updateData.fileName = res.fileName;
                    this.updateData.downUrl = res.downUrl;
                    if (res.desc != "") {
                      this.updateData.desc = res.desc.split("@&@");
                    } else {
                      this.updateData.desc = ["修复已知BUG"];
                    }

                    console.log(
                      "版本对比：",
                      _version,
                      this.updateData.version
                    );
                    await this.$loading.hide();
                    if (_version < this.updateData.version) {
                      this.updateData.await = false;
                      if (/(iPhone|iPad|iPod|iOS)/i.test(navigator.userAgent)) {
                        this.appShow = true;
                        //this.$confirm(`发现新版本 ${_version}→${this.updateData.version},请前往APP Store更新!`,[{text:'知道了'}])
                      } else {
                        await this.delFile(this.updateData.fileName);
                      }
                    } else {
                      let timer = setTimeout(async () => {
                        clearTimeout(timer);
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
                          },
                          function (err) {
                            console.log(
                              "获取APP URL失败:",
                              JSON.stringify(err)
                            );
                            _this.appShow = true;
                          }
                        );
                        _this.appShow = true;
                      }, 0);
                    }
                  })
                  .catch(async (err) => {
                    console.log("获取配置文件失败：", JSON.stringify(err));
                    alert("获取配置文件失败");
                  });
              })
              .catch((err) => {
                console.log("获取版本失败1：", JSON.stringify(err));
                alert("获取版本失败,请重新打开APP!");
              });
          } catch (err) {
            console.log("获取版本失败2：", JSON.stringify(err));
            alert("获取版本失败,请重新打开APP!");
          }
        },
        false
      );
    } else {
      this.cordova = null;
      this.appShow = true;
    }
  },
  async created() {
    this.cordova = window.cordova ? window.cordova : null;
    if (this.cordova) {
      this.appShow = false;
    }
    if (window.baseConfig.versionType.indexOf("aws") != -1) {
      this.wanshiscan = false;
      let cordova = window.cordova;
      if (cordova) {
        this.cordovash = true;
      } else {
        this.cordovash = false;
        if (/iphone/i.test(navigator.userAgent)) {
          this.platform = true;
        } else if (/Android/i.test(navigator.userAgent)) {
          this.platform = false;
        }
        this.load();
      }
    } else if (window.baseConfig.versionType.indexOf("tl") != -1) {
      this.wanshiscan = true;
    }
    if (localStorage["isLogin"] !== undefined) {
      let isLogin = Boolean(localStorage["isLogin"]);
      this.$store.commit("isLogin", isLogin);
      let ua = navigator.userAgent;
    }
    Vue.prototype.$selectList = {};
    if (!Vue.prototype.tempSelectList) {
      //数据字典
      await this.$http
        .get("/dictionary/all", { bitload: false })
        .then((res) => {
          let tempSelectList = {};
          for (let dicObj of res) {
            if (tempSelectList[dicObj.dictype]) {
              tempSelectList[dicObj.dictype].push(dicObj);
            } else {
              tempSelectList[dicObj.dictype] = [];
              tempSelectList[dicObj.dictype].push(dicObj);
            }
          }
          window.localStorage.setItem(
            "tempSelectList",
            JSON.stringify(tempSelectList)
          );
          this.$store.commit(
            "dicton",
            JSON.parse(window.localStorage.getItem("tempSelectList"))
          );
          //将数据字典挂载到vue上
          Vue.prototype.$selectList = JSON.parse(
            window.localStorage.getItem("tempSelectList")
          );
        })
        .catch((err) => {
          console.log("数据字典错误!");
        });
    } else {
      console.log(587);
    }
  },
  methods: {
    handleFiles(f) {
      f.stopPropagation();
      f.preventDefault();
      for (var i = 0; i < f.target.files.length; i++) {
        var reader = new FileReader();
        reader.onload = (function (theFile) {
          return function (e) {
            qrcode.decode(e.target.result);
          };
        })(f[i]);
        reader.readAsDataURL(f.target.files[i]);
      }
    },
    htmlEntities(str) {
      return String(str)
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    },
    read(a) {
      console.log(a);
      var html = "";
      if (a.indexOf("http://") === 0 || a.indexOf("https://") === 0) {
        html += a;
      }
      html = this.htmlEntities(a);
      //识别结果
      if (html.indexOf("bitscan") == 0) {
        if (this.$route.path == "/index") {
          this.$bit.router.replace(html.split("bitscan")[1]);
        } else {
          this.$bit.storage.setItem("_topath", html.split("bitscan")[1]);
          this.$bit.router.replace("/index");
        }
      } else {
        this.$confirm(html, [{ text: "好的" }]);
      }
    },
    isCanvasSupported() {
      var elem = document.createElement("canvas");
      return !!(elem.getContext && elem.getContext("2d"));
    },
    load() {
      if (this.isCanvasSupported() && window.File && window.FileReader) {
        qrcode.callback = this.read;
      } else {
        alert("浏览器不支持");
      }
    },
    backFn() {
      document.activeElement.blur();
      if (this.$route.Path !== "/index") {
        if (window.history.length > 1) {
          this.$router.back();
        } else {
          window.close();
        }
      }
    },
    //扫描二维码
    fnScan() {
      if (this.$bit.plugins.bitScan) {
        this.$bit.plugins
          .bitScan()
          .then((url) => {
            if (url.result.indexOf("bitscan") == 0) {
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
      } else {
        this.$message.error("此设备暂不支持扫描");
      }
    },
    //跳转个人页
    goUser(e) {
      e.stopPropagation();
      e.preventDefault();
      this.$router.replace("/user");
    },
    //创建文件
    async createFile(fileName) {
      let _this = this;
      console.log("开始创建文件：");
      window.resolveLocalFileSystemURL(
        cordova.file.externalDataDirectory,
        function (fs) {
          fs.getFile(
            fileName,
            { create: true, exclusive: true },
            function (fileEntry) {
              console.log("创建文件成功：", JSON.stringify(fileEntry));
              _this.downLoadApp(fileEntry);
            },
            function (err) {
              console.log("创建文件失败：", JSON.stringify(err));
              this.delFile(fileName);
            }
          );
        }
      );
    },
    //删除文件
    async delFile(fileName) {
      let _this = this;
      console.log(
        "删除文件路径：",
        cordova.file.externalDataDirectory + fileName
      );
      window.resolveLocalFileSystemURL(
        cordova.file.externalDataDirectory,
        function (fentry) {
          fentry.getFile(
            fileName,
            { create: false },
            function (fileEntry) {
              fileEntry.remove(
                function () {
                  console.log("删除文件成功：");
                  _this.createFile(fileName);
                },
                function () {
                  console.log("删除文件失败：");
                  //_this.delFile(fileName)
                }
              );
            },
            function () {
              console.log("文件不存在：");
              _this.createFile(fileName);
            }
          );
        }
      );
    },
    //从服务器下载APP
    async downLoadApp(fileEntry) {
      try {
        let cordova = window.cordova;
        let _this = this;
        if (cordova) {
          let uri = encodeURI(_this.updateData.downUrl);
          let fileTransfer = new FileTransfer();
          //监听下载进度
          fileTransfer.onprogress = function (e) {
            if (e.lengthComputable) {
              let progress = +(e.loaded / e.total);
              progress = progress < 0 ? 0 : progress;
              progress = progress > 100 ? 99.99 : progress;
              //下载进度this.$set(this.yijian,'val',yjStr);
              _this.$set(
                _this.updateData,
                "progress",
                (progress * 100).toFixed(2)
              );
            }
          };
          //下载APK
          fileTransfer.download(
            uri,
            fileEntry.toURL(),
            function (entry) {
              if (
                _this.updateData.progress > 1 ||
                _this.updateData.progress === 1
              ) {
                console.log("下载文件成功1：", JSON.stringify(entry));
                console.log("下载文件成功2：", JSON.stringify(entry.toURL()));
                // entry.file(data=>{
                //  console.log('下载文件成功3：',JSON.stringify(data));
                //  console.log('下载文件成功4：',JSON.stringify(data.toURL()));
                //  console.log('下载文件成功5：',JSON.stringify(data));
                // })
                _this.openApp(entry.toURL());
              }
            },
            function (err) {
              throw JSON.stringify(err);
            }
          );
        } else {
          throw "cordova不存在!!";
        }
      } catch (e) {
        alert("插件使用失败！--" + JSON.stringify(e));
      }
    },

    //打开apk
    async openApp(filePath) {
      let cordova = window.cordova;
      let _this = this;
      if (cordova) {
        console.log("开始打开APK");
        cordova.plugins.fileOpener2.showOpenWithDialog(
          filePath,
          "application/vnd.android.package-archive",
          function (data) {
            console.log("打开APK成功");
            if (navigator.app.exitApp) {
              navigator.app.exitApp();
            }
          },
          function (err) {
            console.log("打开APK失败：", JSON.stringify(err));
            if (navigator.app.exitApp) {
              navigator.app.exitApp();
            }
          }
        );
      }
    },
  },
};
</script>
<style>
@import url("./common/common.css");
@import url("./common/ctt_dwgr.css");
#file-upload-button {
  width: 24px !important;
}
</style>
