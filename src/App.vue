<template>
  <v-app>
    <nav v-if="!registerShow">
      <v-app-bar app>
        <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
        <v-toolbar-title class="headline text-uppercase">一体化平台</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-toolbar-items>
          <v-btn text to="/login" exact>登录</v-btn>
          <v-btn text to="/register" @click="regiShow">注册</v-btn>
        </v-toolbar-items>
      </v-app-bar>
      <v-navigation-drawer app v-model="drawer" left width="200">
        <v-list-item style="min-height:64px">
          <v-list-item-content>
            <v-list-item-title class="title" style="text-align:center">个人中心</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-divider></v-divider>
        <v-list dense nav>
          <v-list-item v-for="item in items" :key="item.title" link>
            <v-list-item-icon>
              <v-icon>{{ item.icon }}</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-btn text :to="item.to" exact>{{ item.title }}</v-btn>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-navigation-drawer>
      <v-content>
        <router-view></router-view>
      </v-content>
    </nav>
    <router-view v-else></router-view>
  </v-app>
</template>
<script>
export default {
  name: "App",
  data() {
    return {
      drawer: null,
      registerShow: false,
      items: [
        { title: "手机号", icon: "mdi-tablet-android", to: "/login" },
        { title: "微信", icon: "mdi-wechat", to: "/save" },
        { title: "QQ", icon: "mdi-qqchat", to: "/progress" },
        {title: "密码设置", icon: "mdi-lock", to: "/progress"},
        {title: "地址设置", icon: "mdi-account-check", to: "/progress"},
        {title: "帮助", icon: "mdi-help-box", to: "/progress"}
      ]
    };
  },
  methods: {
    regiShow() {
      this.registerShow = true;
    }
  }
};
</script>
