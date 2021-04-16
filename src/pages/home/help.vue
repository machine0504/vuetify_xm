<template>
  <v-container fluid>
    <v-card class="mx-auto">
      <v-list>
        <v-list-item-group
          v-model="selectedItem"
          color="primary"
          :value="true"
          prepend-icon="mdi-folder-account"
        >
          <!-- <template v-slot:activator>
            <v-list-item-title>帮助文档</v-list-item-title>
          </template> -->
          <v-list-group no-action sub-group>
            <template v-slot:activator>
              <v-list-item-content>
                <v-list-item-title>帮助文档</v-list-item-title>
              </v-list-item-content>
            </template>
            <v-list-item
              style="padding-left: 12px !important"
              @click="seeHelp(i, item.imgurl)"
              v-for="(item, i) in items"
              :key="i"
              link
            >
              <v-list-item-icon>
                <v-icon v-text="item.icon"></v-icon>
              </v-list-item-icon>
              <v-list-item-title v-text="item.text"></v-list-item-title>
            </v-list-item>
          </v-list-group>
          <v-list-group
            no-action
            sub-group
            v-if="grInfo.dqdwlb.indexOf('研发人员') == -1"
          >
            <template v-slot:activator>
              <v-list-item-content>
                <v-list-item-title>疑难解答</v-list-item-title>
              </v-list-item-content>
            </template>
            <v-list-item
              style="padding-left: 12px !important"
              link
              @click="
                () => {
                  $router.push({ path: '/wyd_yh_list' });
                }
              "
            >
              <v-list-item-icon>
                <v-icon>mdi-account-tie-outline</v-icon>
              </v-list-item-icon>
              <v-list-item-title v-text="'联系客服'"></v-list-item-title>
            </v-list-item>
          </v-list-group>
          <v-list-group no-action sub-group v-else>
            <template v-slot:activator>
              <v-list-item-content>
                <v-list-item-title>疑难解答</v-list-item-title>
              </v-list-item-content>
            </template>
            <v-list-item
              style="padding-left: 12px !important"
              link
              @click="
                () => {
                  $router.push({ path: '/wyd_gly_list' });
                }
              "
            >
              <v-list-item-icon>
                <v-icon>mdi-account-tie-outline</v-icon>
              </v-list-item-icon>
              <v-list-item-title v-text="'问题清单'"></v-list-item-title>
            </v-list-item>
          </v-list-group>
        </v-list-item-group>
      </v-list>
    </v-card>
    <div @click='testClear'>测试清除缓存</div>

    <div @click='testAllClear' style='margin-top:100px'>测试清除缓存</div>
  </v-container>
</template>

<script>
export default {
  data: () => ({
    selectedItem: 0,
    items: [],
    grInfo: JSON.parse(localStorage.getItem("_userinfo")),
  }),
  created() {
    if (window.baseConfig.versionType.indexOf("盐城") !== -1) {
      let items = [
        {
          text: "存量房买卖(无经纪无资金监管)",
          icon: "mdi-folder-account",
          imgurl: "存量房买卖（无经纪无资金监管）操作指南1.jpg",
        },
        {
          text: "存量房买卖(无经纪有资金监管)",
          icon: "mdi-folder-account",
          imgurl: "存量房买卖（无经纪有资金监管)操作指南2.jpg",
        },
        {
          text: "存量房买卖(有经纪无资金监管)",
          icon: "mdi-folder-account",
          imgurl: "存量房买卖（有经纪无资金监管）操作指南3.jpg",
        },
        {
          text: "存量房买卖(有经纪有资金监管)",
          icon: "mdi-folder-account",
          imgurl: "存量房买卖（有经纪有资金监管）操作指南4.jpg",
        },
        {
          text: "存量房买卖抵(有经纪无资金监管)",
          icon: "mdi-folder-account",
          imgurl: "存量房买卖抵含经纪无资金监管5.jpg",
        },
        {
          text: "存量房买卖抵(有经纪有资金监管)",
          icon: "mdi-folder-account",
          imgurl: "存量房买卖抵含经纪有资金监管6.jpg",
        },
        {
          text: "存量房买卖抵(无经纪无资金监管)",
          icon: "mdi-folder-account",
          imgurl: "存量房买卖抵无经纪无资金监管7.jpg",
        },
        {
          text: "存量房买卖抵(无经纪有资金监管)",
          icon: "mdi-folder-account",
          imgurl: "存量房买卖抵无经纪有资金监管8.jpg",
        },
      ];
      this.items = items;
    } else if (window.baseConfig.versionType.indexOf("铜陵") !== -1) {
      let items = [
        {
          text: "拆迁安置房操作指南",
          icon: "mdi-folder-account",
          imgurl: "download/1.jpg",
        },
      ];
      this.items = items;
    }
  },
  methods: {
    testClear(){
      const storage = window.localStorage||localStorage;
      let token = storage.getItem('isToken')

      window.bitPlugins.bitCacheClear().then(res=>{
           storage.setItem('isToken',token)
           alert('清除缓存成功，保存token成功')
      }).catch(err=>{
        alert('清除缓存失败')
      })
    },
    testAllClear(){
      window.bitPlugins.bitCacheClear().then(res=>{
           
           alert('清除全部缓存成功')
      }).catch(err=>{
        alert('清除全部缓存失败')
      })
    },
    seeHelp(i, imgurl) {
      this.selectedItem = i;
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