<template>
  <v-app>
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
          v-if="+appBar.logoType==1"
        ></v-img>
        <v-icon
          ripple="false"
          size="40"
          style="width: 40px; height: 40px;margin-right: 10px;margin-left: -5px;"
          v-if="+appBar.logoType>1"
          @click.prevent="backFn"
        >mdi-chevron-left</v-icon>
        <span @click="()=>{$router.replace('/index')}">{{appBar.title}}</span>
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <v-toolbar-items v-if="+appBar.logoType==1">
        <v-btn text to="/login" v-if="!isLogin">登录</v-btn>
        <!-- <v-btn icon v-if="isLogin" @click="fnCamera">
          <v-icon>mdi-camera</v-icon>
        </v-btn> -->
        <v-btn icon v-if="isLogin" @click="fnScan">
          <v-icon>mdi-credit-card-scan-outline</v-icon>
        </v-btn>
        <v-btn icon color="pink" v-if="isLogin" to="/user">
          <v-icon>mdi-account</v-icon>
        </v-btn>
      </v-toolbar-items>
      <v-toolbar-items
        style="display: flex;justify-content: center;align-items: center;"
        v-if="+appBar.logoType>1"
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
  </v-app>
</template>
<script>
/*eslint-disable*/
import Vue from "vue";
export default {
  name: "App",
  data() {
    return {};
  },
  computed: {
    appBar() {
      return this.$store.getters["appBar/get"];
    },
    isLogin() {
      return this.$store.state.login.isLogin.login;
    }
  },
  async created() {
    // //当浏览器放大字体时，字体进行等比例缩放---
    // var $dom = document.createElement('div');
    // $dom.style = 'font-size:10px;';
    // document.body.appendChild($dom);
    // // 计算出放大后的字体
    // var scaledFontSize = parseInt(window.getComputedStyle($dom, null).getPropertyValue('font-size'));
    // document.body.removeChild($dom);
    // // 计算原字体和放大后字体的比例
    // var scaleFactor = 10 / scaledFontSize;
    
    // var originRootFontSize = parseInt(window.getComputedStyle(document.documentElement, null).getPropertyValue('font-size'));
    // // document.documentElement.style.fontSize = originRootFontSize * scaleFactor * scaleFactor + 'px';
    // document.documentElement.style.fontSize = 0.875 + "rem";
    // //当浏览器放大字体时，进行等比例缩放---

    if (localStorage["isLogin"] !== undefined) {
      let isLogin = Boolean(localStorage["isLogin"]);
      this.$store.commit("isLogin", isLogin);
    }
    if (!Vue.prototype.$selectList) {
      //数据字典
      await this.$http.get("/dictionary/all", { bitload: false }).then(res => {
        // console.log("dictionary", res)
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
        // console.log("$selectList",tempSelectList);
      });
    }
  },
  methods: {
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
      // if(this.$bit.plugins.bitScan){
      //   this.$bit.plugins.bitScan().then(result=>{
      //     let url=result.result.split('#')[1]
      //     this.$router.replace(url);
      //   }).catch(err=>{
      //     this.$message(err)
      //   })
      // }else{
      //   this.$message.error('此设备暂不支持扫描')
      // }
      if (cordova) {
        cordova.plugins.gizscanqrcode.scan(
          {
            //全部参数
            baseColor: "#4e8dec", //(边框、按钮、导航栏等背景颜色，优先级最低，单独设置可覆盖)
            //bar
            // "title": "我是标题",              //(标题文字)
            barColor: "4e8dec", //(导航栏颜色)
            statusBarColor: "white", //(状态栏字体颜色 white为白，不填为默认)
            //describe string
            // "describe": "我是提示语",            //(提示用户文字，支持 \n 换行，多行文字需注意小屏幕设备适配问题)
            describeFontSize: "15", //(字体大小)
            describeLineSpacing: "8", //(行间距)
            describeColor: "ffffff", //(文字颜色)
            //scan border
            borderColor: "4e8dec", //(扫描框颜色)
            borderScale: "0.6", //(边框大小，0.1 ~ 1)
            //oose photo button
            choosePhotoEnable: "true", //(支持相册选取, 默认false)
            choosePhotoBtnTitle: "相册", //(选取按钮文字)
            choosePhotoBtnColor: "4e8dec", //(选取按钮颜色)
            //flashlight
            flashlightEnable: "true" //(支持手电筒, 默认false)
          },
          res => {
            let url = JSON.parse(res);
            this.$router.replace(url.result.split("bitscan")[1]);
          },
          error => {
            this.$message.error("扫描失败");
          }
        );
      } else {
        this.$message.error("此设备暂不支持扫描");
      }
    },
    fnCamera() {
      let _this = this;
      if (~navigator.userAgent.indexOf("Html5Plus")) {
        let plusReady = function(callback) {
          if (window.plus) {
            callback();
          } else {
            document.addEventListener("plusready", callback);
          }
        };
        plusReady(function() {
          let camera = plus.camera.getCamera(); // 调用相机
          camera.captureImage(
            function(filePath) {
              plus.io.resolveLocalFileSystemURL(
                // 通过URL参数获取目录对象或文件对象
                filePath,
                function(entry) {
                  let reader = null;
                  entry.file(function(file) {
                    alert(JSON.stringify(file))
                    let sizeJudge = false;
                    sizeJudge = _this.checkSize(file.size);
                    if (sizeJudge === false) {
                      return;
                    }
                    reader = new plus.io.FileReader(); // 文件系统中的读取文件对象，用于获取文件的内容
                    reader.onload = function(e) {};
                    reader.readAsDataURL(file);
                    (reader.onloadend = function(e) {
                      let dataBase = e.target.result; // 获取Base64，FileReader()返回
                      alert(dataBase)
                      uploadImgBase64({
                        //调用上传接口
                        file: dataBase
                      })
                        .then(res => {
                          if (res.data.code === 200) {
                            _this.alertVal = "图片上传成功";
                            _this.showPluginAuto();
                          } else {
                            _this.lodingShow = false;
                            _this.alertVal = res.data.msg;
                            _this.showPluginAuto();
                          }
                        })
                        .catch(() => {
                          _this.lodingShow = false;
                          _this.alertVal = "图片上传失败！";
                          _this.showPluginAuto();
                        });
                    }),
                      function(e) {
                        alert(e.message);
                      };
                  });
                  reader.abort();
                },
                function(e) {
                  plus.nativeUI.toast("读取拍照文件错误：" + e.message);
                }
              );
            },
            function() {
              alert("拍照失败");
            }
          );
        });
      }else{
        alert(456)
      }
    }
  }
};
</script>
<style>
@import url("./common/common.css");
@import url("./common/ctt_dwgr.css");
</style>
