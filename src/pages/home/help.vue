<template>
  <!-- <v-container fluid>
    <v-card class="mx-auto">
      <v-list>
        <v-list-item-group
          v-model="selectedItem"
          color="primary"
          :value="true"
          prepend-icon="mdi-folder-account"
        >
          <v-list-group no-action prepend-icon='mdi-animation'>
            <template v-slot:activator>
              <v-list-item-content>
                <v-list-item-title>帮助文档</v-list-item-title>
              </v-list-item-content>
            </template>
            <v-list-group no-action sub-group v-if="itemstwo.length>0">
                <template v-slot:activator>
                    <v-list-item-content>
                        <v-list-item-title>期房文档</v-list-item-title>
                    </v-list-item-content>
                </template>
                <v-list-item   
                    style="padding-left: 52px !important"
                    @click="seeHelp(i, item.imgurl)"
                    v-for="(item, i) in itemstwo"
                    :key="i"
                    link
                >  
                    <v-list-item-icon>
                        <v-icon v-text="item.icon"></v-icon>
                    </v-list-item-icon>
                    <v-list-item-title v-text="item.text"></v-list-item-title></v-list-item>
            </v-list-group>
            <v-list-group no-action sub-group v-if="itemsone.length>0">
                <template v-slot:activator>
                  <v-list-item-content>
                      <v-list-item-title>现房文档</v-list-item-title>
                  </v-list-item-content>
                </template>
                <v-list-item
                  style="padding-left: 52px !important"
                  @click="seeHelp(i, item.imgurl)"
                  v-for="(item, i) in itemsone"
                 :key="i"
                  link
                 >  
                  <v-list-item-icon>
                      <v-icon v-text="item.icon"></v-icon>
                  </v-list-item-icon>
                  <v-list-item-title v-text="item.text"></v-list-item-title>
                </v-list-item>
            </v-list-group>
            <v-list-group no-action sub-group v-if="items.length>0">
                <template v-slot:activator>
                  <v-list-item-content>
                      <v-list-item-title>存量房文档</v-list-item-title>
                  </v-list-item-content>
                </template>
                <v-list-item
                  style="padding-left: 52px !important"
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
          </v-list-group>
          <v-list-group
            no-action
              prepend-icon='mdi-help'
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
          <v-list-group no-action  prepend-icon='mdi-help' v-else>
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
					<v-list-group
					  no-action
					    prepend-icon='mdi-help'
					>
					  <template v-slot:activator>
					    <v-list-item-content>
					      <v-list-item-title>测试</v-list-item-title>
					    </v-list-item-content>
					  </template>
					  <v-list-item
					    style="padding-left: 12px !important"
					    link
					    @click="
					      () => {
					        $router.push({ path: '/list_lsjl' });
					      }
					    "
					  >
					    <v-list-item-icon>
					      <v-icon>mdi-account-tie-outline</v-icon>
					    </v-list-item-icon>
					    <v-list-item-title v-text="'办件查询'"></v-list-item-title>
					  </v-list-item>
					</v-list-group>
        </v-list-item-group>
      </v-list>
    </v-card>
  </v-container> -->
      <div class='iframe'>
        <iframe width="100%" :src='this.href' height="100%">

        </iframe>
    </div>
</template>

<script>
export default {
  data: () => ({
    selectedItem: 0,
    items: [],
    itemsone:[],
    itemstwo:[],
    grInfo: JSON.parse(localStorage.getItem("_userinfo")),
    href:'http://52.81.9.94:7080/%E9%97%AE%E9%A2%98/'

    
  }),
  created() {
    // window.location.href="http://52.81.9.94:7080/%E9%97%AE%E9%A2%98/"
    // if (window.baseConfig.versionType.indexOf("盐城") !== -1) {
    //   let items = [
    //     // {
    //     //   text: "存量房买卖(无经纪无资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "存量房买卖（无经纪无资金监管）操作指南1.jpg",
    //     // },
    //     // {
    //     //   text: "存量房买卖(无经纪有资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "存量房买卖（无经纪有资金监管)操作指南2.jpg",
    //     // },
    //     // {
    //     //   text: "存量房买卖(有经纪无资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "存量房买卖（有经纪无资金监管）操作指南3.jpg",
    //     // },
    //     // {
    //     //   text: "存量房买卖(有经纪有资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "存量房买卖（有经纪有资金监管）操作指南4.jpg",
    //     // },
    //     // {
    //     //   text: "存量房买卖抵(有经纪无资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "存量房买卖抵含经纪无资金监管5.jpg",
    //     // },
    //     // {
    //     //   text: "存量房买卖抵(有经纪有资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "存量房买卖抵含经纪有资金监管6.jpg",
    //     // },
    //     // {
    //     //   text: "存量房买卖抵(无经纪无资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "存量房买卖抵无经纪无资金监管7.jpg",
    //     // },
    //     // {
    //     //   text: "存量房买卖抵(无经纪有资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "存量房买卖抵无经纪有资金监管8.jpg",
    //     // },
    //     {
    //       text: "存量房买卖抵",
    //       icon: "mdi-folder-account",
    //       imgurl: "jpg/存量房买卖抵_长图-01.jpg",
    //     },
        
    //   ];
    //   let itemsone=[
    //     { 
    //       text: "现房买卖抵",
    //       icon: "mdi-folder-account",
    //       imgurl: "jpg/现房买卖抵_长图-02.jpg",
    //     },
    //   ]
    //   let itemstwo = [
    //     // { 
    //     //   text: "期房买卖抵(无经纪无资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "05期房买卖抵(无经纪无资金监管）操作指南(1).jpg",
    //     // },
    //     // { 
    //     //   text: "期房买卖抵(无经纪有资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "06期房买卖抵(无经纪有资金监管）操作指南(1).jpg",
    //     // },
    //     // { 
    //     //   text: "期房买卖抵(有经纪无资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "07期房买卖抵(有经纪无资金监管）操作指南(1).jpg",
    //     // },
    //     // { 
    //     //   text: "期房买卖抵(无经纪无资金监管)",
    //     //   icon: "mdi-folder-account",
    //     //   imgurl: "08期房买卖抵(无经纪无资金监管）操作指南(1).jpg",
    //     // },
    //     { 
    //       text: "期房买卖抵",
    //       icon: "mdi-folder-account",
    //       imgurl: "jpg/期房买卖抵_长图-01.jpg",
    //     },
        
    //   ]
    //   this.items = items;
    //   this.itemsone = itemsone;
    //   this.itemstwo = itemstwo
    // } else if (window.baseConfig.versionType.indexOf("铜陵") !== -1) {
    //   let items = [
    //     {
    //       text: "拆迁安置房操作指南",
    //       icon: "mdi-folder-account",
    //       imgurl: "download/1.jpg",
    //     },
    //   ];
    //   this.items = items;
    // }
  },
  methods: {
    seeHelp(i, imgurl) {
      this.selectedItem = i;
      if (window.baseConfig.versionType.indexOf("盐城") !== -1) {
        this.$router.push({
          path: "/help/img",
          query: {
            imgSrc: `https://yancheng.bit-service.com:30004/ii/盐城一体化操作指南/${imgurl}`,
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
<style scoped>
 .iframe{
     height:100%;
 }
</style>