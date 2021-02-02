<template>
  <v-container fluid>
    <v-card class="mx-auto" max-width="90%" tile>
      <v-list>
        <v-subheader style="font-size: 18px; color: orange"
          >帮助文档</v-subheader
        >
        <v-list-item-group v-model="selectedItem" color="primary">
          <v-list-item @click="seeHelp(i)" v-for="(item, i) in items" :key="i">
            <v-list-item-icon>
              <v-icon v-text="item.icon"></v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title v-text="item.text"></v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-card>
  </v-container>
</template>

<script>
export default {
  data: () => ({
    selectedItem: 0,
    items: [],
  }),
  created() {
    if (window.baseConfig.versionType.indexOf("盐城") !== -1) {
      let items = [
        { text: "存量房买卖操作指南", icon: "mdi-folder-account" },
        { text: "存量房抵押操作指南", icon: "mdi-folder-account" },
        { text: "存量房买卖+抵押操作指南", icon: "mdi-folder-account" },
      ];
      this.items = items;
    } else if (window.baseConfig.versionType.indexOf("铜陵") !== -1) {
      let items = [{ text: "拆迁安置房操作指南", icon: "mdi-folder-account" }];
      this.items = items;
    }
  },
  methods: {
    seeHelp(i) {
      if (window.baseConfig.versionType.indexOf("盐城") !== -1) {
        if (i == 0) {
          this.$router.push({
            path: "/help/img",
            query: {
              imgSrc: "http://120.195.30.105:8081/ii/2.jpg",
            },
          });
        } else if (i == 1) {
          this.$router.push({
            path: "/help/img",
            query: {
              imgSrc: "http://120.195.30.105:8081/ii/1.jpg",
            },
          });
        } else {
          this.$router.push({
            path: "/help/img",
            query: {
              imgSrc: "http://120.195.30.105:8081/ii/3.jpg",
            },
          });
        }
      } else if (window.baseConfig.versionType.indexOf("铜陵") !== -1) {
        this.$router.push({
          path: "/help/img",
          query: {
            imgSrc: "http://yth.tlsbdc.cn/download/1.jpg",
          },
        });
      }
    },
  },
};
</script>