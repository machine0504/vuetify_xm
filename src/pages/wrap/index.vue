<template>
      <v-app>
    <nav>
      <v-app-bar app>
        <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
        <v-toolbar-title class="headline text-uppercase">一体化平台</v-toolbar-title>
        <v-spacer></v-spacer>
          <v-toolbar-items>
          <v-btn text to="/login" exact>登录</v-btn>
          <v-btn text to="/progress">业务</v-btn>
        </v-toolbar-items>
      </v-app-bar>
      <v-navigation-drawer app v-model="drawer" left>
        <v-list-item>
          <v-list-item-content>
            <v-list-item-title class="title">Menu</v-list-item-title>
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
  </v-app>
</template>
<script>
export default {
  name: "App",
  data() {
    return {
      drawer: false,
      items: [
        { title: "登录", icon: "mdi-view-dashboard", to: "/login" },
        { title: "消息", icon: "mdi-image", to: "/save" },
        { title: "业务", icon: "mdi-help-box", to: "/progress" }
      ]
    };
  }
};
</script>