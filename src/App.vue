<template>
  <v-app v-if="$store.state.tabload.tabload.show">
    <v-app-bar app>
      <v-app-bar-nav-icon class="lg2">
        <v-img class="lg3" src="@/assets/applogo2.png"></v-img>
      </v-app-bar-nav-icon>
      <v-toolbar-title class="headline text-uppercase">一体化平台</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-toolbar-items>
        <v-btn text to="/" v-if="!$store.state.login.isLogin.login">登录</v-btn>
        <v-btn icon color="pink" v-else @click.stop="drawer = !drawer">
          <v-icon>mdi-account</v-icon>
        </v-btn>
      </v-toolbar-items>
    </v-app-bar>
    <v-navigation-drawer app v-model="drawer" left width="200">
      <v-list-item style="min-height:64px">
        <v-list-item-content>
          <v-list-item-title class="title" style="text-align:center">个人中心</v-list-item-title>
        </v-list-item-content>
      </v-list-item>
      <v-divider></v-divider>
      <v-list dense nav v-if="$store.state.login.isLogin.login">
        <v-list-item v-for="(item,index) in item" :key="index" link>
          <v-list-item-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-btn text :to="item.to" exact :color="index===7?'#9575cd':''">{{ item.title }}</v-btn>
          </v-list-item-content>
        </v-list-item>
      </v-list>
      <v-list dense nav v-else>
        <v-list-item v-for="(item,index) in items" :key="index" link>
          <v-list-item-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-btn text :to="item.to" exact :color="index===7?'#9575cd':''">{{ item.title }}</v-btn>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
    <v-content>
      <router-view></router-view>
    </v-content>
    <!-- <v-footer fixed>
      <v-row justify="center" align="center">
          <v-img src="@/assets/applogo1.gif" max-width="120" max-height="30"></v-img>
      </v-row>
    </v-footer>-->
  </v-app>
  <v-app v-else>
    <router-view></router-view>
    <v-footer fixed color="#64B5F6" v-if="path != '/'">
      <v-row justify="center" align="center">
        <!-- <v-img src="@/assets/applogo1.gif" max-width="120" max-height="30"></v-img> -->
        <v-col cols="12" sm="6">
          <v-img src="@/assets/applogo1.gif" max-height="30"></v-img>
        </v-col>
      </v-row>
    </v-footer>
  </v-app>
</template>
<script>
/*eslint-disable*/
import { mapState } from "vuex";
export default {
  name: "App",
  data() {
    return {
      path: "",
      drawer: null,
      registerShow: true,
      login: false,
      items: [
        { title: "手机号", icon: "mdi-tablet-android", to: "/login" },
        { title: "微信", icon: "mdi-wechat", to: "/save" },
        { title: "QQ", icon: "mdi-qqchat", to: "/progress" },
        { title: "业务办理", icon: "mdi-nfc-search-variant", to: "/progress" },
        { title: "密码设置", icon: "mdi-lock", to: "/progress" },
        { title: "地址设置", icon: "mdi-account-check", to: "/progress" },
        { title: "帮助", icon: "mdi-help-box", to: "/progress" },
        { title: "登录", icon: "mdi-login-variant", to: "/" }
      ],
      item: [
        { title: "手机号", icon: "mdi-tablet-android", to: "/login" },
        { title: "微信", icon: "mdi-wechat", to: "/save" },
        { title: "QQ", icon: "mdi-qqchat", to: "/progress" },
        { title: "业务办理", icon: "mdi-nfc-search-variant", to: "/progress" },
        { title: "密码设置", icon: "mdi-lock", to: "/progress" },
        { title: "地址设置", icon: "mdi-account-check", to: "/progress" },
        { title: "帮助", icon: "mdi-help-box", to: "/progress" },
        { title: "退出登录", icon: "mdi-exit-run", to: "/logout" }
      ]
    };
  },
  watch: {
    $route(to, from) {
      console.log("path");
      console.log(to.path);
      this.path = to.path;
    }
  },
  methods: {
    exit() {
      console.log("sss");
    }
  },
  created() {
    if (localStorage["isLogin"] !== undefined) {
      let isLogin = Boolean(localStorage["isLogin"]);
      this.$store.commit("isLogin", isLogin);
    }
  }
};
</script>
<style>
@import url("./common/common.css");
.lg2 > .v-btn__content {
  width: 100%;
  height: 100%;
  margin-left: 20px;
}
</style>
