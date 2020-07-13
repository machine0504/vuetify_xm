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
				<v-btn icon v-if="isLogin" @click="fnScan1">
				  <v-icon>mdi-credit-card-scan-outline</v-icon>
				</v-btn>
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
    if (localStorage["isLogin"] !== undefined) {
      let isLogin = Boolean(localStorage["isLogin"]);
      this.$store.commit("isLogin", isLogin);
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
      if(this.$bit.plugins.bitScan){
        this.$bit.plugins.bitScan().then(result=>{
          result.result=result.result.split('#')[1]
          this.$router.replace(result.result);
        }).catch(err=>{
          this.$message.error(err)
        })
      }else{
        this.$message.error('此设备暂不支持扫描')
      }
    }
  },
	fnScan1(){
		alert(1)
		this.$bit.plugins.bitKyc({grqch:'王小天',zjhm:'513021198907262174s'}).then(res=>{
			alert(JSON.stringify(res))
		}).catch(err=>{
			alert(JSON.stringify(err))
		})
	}
};
</script>
<style>
@import url("./common/common.css");
@import url("./common/ctt_dwgr.css");
</style>
