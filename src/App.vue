<template>
  <v-app>
    <nav>
      <v-app-bar app>
        <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
        <v-toolbar-title class="headline text-uppercase">一体化平台</v-toolbar-title>
        <v-spacer></v-spacer>
        <!-- <v-toolbar-items class="hidden-sm-and-down"> -->
          <v-toolbar-items>
          <v-btn text to="/" exact>登录</v-btn>
          <v-btn text to="/progress">申请</v-btn>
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
    </nav>
    <v-content>
      <router-view></router-view>
    </v-content>
  </v-app>
    <!-- <v-card
    class="mx-auto overflow-hidden"

  >
    <v-system-bar color="deep-purple darken-3"></v-system-bar>

    <v-app-bar
      color="deep-purple accent-4"
      dark
      prominent
    >
      <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>

      <v-toolbar-title>My files</v-toolbar-title>

      <v-spacer></v-spacer>

      <v-btn icon>
        <v-icon>mdi-magnify</v-icon>
      </v-btn>

      <v-btn icon>
        <v-icon>mdi-filter</v-icon>
      </v-btn>

      <v-btn icon>
        <v-icon>mdi-dots-vertical</v-icon>
      </v-btn>
    </v-app-bar>

    <v-navigation-drawer
      v-model="drawer"
      left
    >
      <v-list
        nav
        dense
      >
        <v-list-item-group
          v-model="group"
          active-class="deep-purple--text text--accent-4"
        >
          <v-list-item>
            <v-list-item-title>Foo</v-list-item-title>
          </v-list-item>

          <v-list-item>
            <v-list-item-title>Bar</v-list-item-title>
          </v-list-item>

          <v-list-item>
            <v-list-item-title>Fizz</v-list-item-title>
          </v-list-item>

          <v-list-item>
            <v-list-item-title>Buzz</v-list-item-title>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-navigation-drawer>

    <v-card-text>
      The navigation drawer will appear from the bottom on smaller size screens.
    </v-card-text>
  </v-card> -->
</template>

<script>
export default {
  name: "App",
  data() {
    return {
      drawer: false,
      items: [
        { title: "登录", icon: "mdi-view-dashboard", to: "/" },
        { title: "消息", icon: "mdi-image", to: "/save" },
        { title: "申请", icon: "mdi-help-box", to: "/progress" }
      ]
    };
  }
    //   data: () => ({
    //   drawer: false,
    //   group: null,
    // }),
    // watch: {
    //   group () {
    //     this.drawer = false
    //   },
    // },
};
</script>
