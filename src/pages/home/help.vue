<template>
  <v-container fluid>
    <v-card class="mx-auto" max-width="90%" tile>
      <v-list>
        <v-subheader style="font-size: 18px; color: orange"
          >帮助文档</v-subheader
        >
        <v-list-item-group v-model="selectedItem" color="primary">
          <v-list-item @click="seeHelp(i,item.imgurl)" v-for="(item, i) in items" :key="i">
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
        { text: "存量房买卖(无经纪无资金监管)操作指南", icon: "mdi-folder-account",imgurl:'存量房买卖（无经纪无资金监管）操作指南1.jpg'},
        { text: "存量房买卖(无经纪有资金监管)操作指南", icon: "mdi-folder-account",imgurl:'存量房买卖（无经纪有资金监管)操作指南2.jpg'},
        { text: "存量房买卖(有经纪无资金监管)操作指南", icon: "mdi-folder-account",imgurl:'存量房买卖（有经纪无资金监管）操作指南3.jpg' },
        { text: "存量房买卖(有经纪有资金监管)操作指南", icon: "mdi-folder-account",imgurl:'存量房买卖（有经纪有资金监管）操作指南4.jpg' },
        { text: "存量房买卖抵(有经纪无资金监管)操作指南", icon: "mdi-folder-account",imgurl:'存量房买卖抵含经纪无资金监管5.jpg' },
        { text: "存量房买卖抵(有经纪有资金监管)操作指南", icon: "mdi-folder-account",imgurl:'存量房买卖抵含经纪有资金监管6.jpg' },
        { text: "存量房买卖抵(无经纪无资金监管)操作指南", icon: "mdi-folder-account",imgurl:'存量房买卖抵无经纪无资金监管7.jpg' },
        { text: "存量房买卖抵(无经纪有资金监管)操作指南", icon: "mdi-folder-account",imgurl:'存量房买卖抵无经纪有资金监管8.jpg' },
      ];
      this.items = items;
    } else if (window.baseConfig.versionType.indexOf("铜陵") !== -1) {
      let items = [{ text: "拆迁安置房操作指南", icon: "mdi-folder-account",imgurl:'download/1.jpg' }];
      this.items = items;
    }
  },
  methods: {
    seeHelp(i,imgurl) {
      this.selectedItem=i
      if (window.baseConfig.versionType.indexOf("盐城") !== -1) {
          this.$router.push({
            path: "/help/img",
            query: {
              imgSrc: `http://120.195.30.105:8081/ii/盐城一体化操作指南/${imgurl}`,
            },
          });
      } else if (window.baseConfig.versionType.indexOf("铜陵") !== -1) {
        this.$router.push({
          path: "/help/img",
          query: {
            imgSrc: `http://yth.tlsbdc.cn/${imgurl}`,
          },
        });
      }
    },
  },
};
</script>