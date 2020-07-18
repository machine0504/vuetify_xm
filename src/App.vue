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
        <v-btn icon v-if="isLogin&&!cordovash" class="wrapFile" style="position:relative">
          <input
            type="file"
            class="fileBtn"
            @change="handleFiles($event)"
            style="opacity:0;width:24px;height:24px;z-index:1"
            :capture="platform?ios:android"
            mutiple="mutiple"
            accept="image/*"
          />
          <v-icon style="position:absolute;left:12px;top:0">mdi-credit-card-scan-outline</v-icon>
        </v-btn>
        <v-btn icon v-if="isLogin&&cordovash" @click="fnScan">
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
    return {
      c: 0,
      stype: 0,
      v: null,
      cordovash: true,
      platform: true, //终端判断
      android: "camera",
      ios: false
    };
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
    if (localStorage["isLogin"] !== undefined) {
      let isLogin = Boolean(localStorage["isLogin"]);
      this.$store.commit("isLogin", isLogin);
      let ua = navigator.userAgent;
    }
    if (!Vue.prototype.$selectList) {
      //数据字典
      await this.$http.get("/dictionary/all", { bitload: false }).then(res => {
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
      });
    } else {
      console.log(587);
    }
  },
  methods: {
    handleFiles(f) {
      for (var i = 0; i < f.target.files.length; i++) {
        var reader = new FileReader();
        reader.onload = (function(theFile) {
          return function(e) {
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
      var html = "";
      if (a.indexOf("http://") === 0 || a.indexOf("https://") === 0) {
        html += a;
      }
      html = this.htmlEntities(a);
      console.log(html)
      //识别结果
      this.$router.push(html.split("bitscan")[1]);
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
		fnScan1(){
			alert(8888)
			window.AppUpdate.checkAppUpdate((res)=>{
				alert(JSON.stringify(res))
			}, (err)=>{
				alert(JSON.stringify(err))
			}, 'http://52.81.153.6:8060/download/apk/update.xml',{
    'skipPromptDialog' : true,
    'skipProgressDialog' : true
			});
		},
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
      let cordova = window.cordova;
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
            let url = JSON.parse(error);
            if (url.result === "cancel") {
              return;
            } else {
              this.$message.error("扫描失败");
            }
          }
        );
      } else {
        this.$message.error("请在app中进行扫描");
        // console.log(window.location.href)
        // `${window.location.href.replace(window.location.hash,'')}#/user`
      }
    },
    fnCamera() {
      let cordova = window.cordova;
      if (cordova) {
        navigator.camera.getPicture(takeSuccess, onFail, {
          quality: 50, //像素质量[0,100]
          destinationType: Camera.DestinationType.DATA_URL,
          sourceType: Camera.PictureSourceType.PHOTOLIBRARY
        });
        //成功回调
        function takeSuccess(imageData) {
          alert(imageData);
        }
        //失败回调
        function onFail(message) {
          alert("Failed because: " + message);
        }
      } else {
        this.$message.error("请在app中进行操作");
      }
    }
  }
};
</script>
<style>
@import url("./common/common.css");
@import url("./common/ctt_dwgr.css");
</style>
