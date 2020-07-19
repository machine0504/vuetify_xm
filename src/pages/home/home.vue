<template>
  <v-container fluid style="padding:0">
    <v-row no-gutters>
      <v-col cols="12">
        <v-form>
          <v-img src="../../assets/banner.svg" width="100%" :height="height"></v-img>
          <!-- <v-row cols="12" class="pa-6 headerImg">
          </v-row>-->
          <v-row>
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              v-for="(item, k) in initeTypeArray"
              :key="k"
              md="2"
              @click="item.fn"
            >
              <v-img width="40" height="40" :src="item.src" lazy-src="../../assets/loading.gif"></v-img>
              <span class="icon-text">{{ item.name }}</span>
            </v-col>
            <v-col :cols="cols" align="center" justify="center" md="2" @click="mylist">
              <v-img
                width="40"
                height="40"
                src="../../assets/worklist.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">查询</span>
            </v-col>
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="listshow"
              @click="()=>{$router.push('/jiaoKuan')}"
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/sendmoney.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">交款</span>
            </v-col>
          </v-row>
          <YeWu class="mt-5" />
        </v-form>
      </v-col>
    </v-row>
    <v-row justify="center" v-if="expanArray.length>0">
      <v-expansion-panels focusable>
        <v-expansion-panel v-for="(item,i) in 1" :key="i">
          <v-expansion-panel-header>展开更多选项</v-expansion-panel-header>
          <v-expansion-panel-content class="expan">
            <v-row>
              <v-col
                :cols="cols"
                align="center"
                justify="center"
                v-for="(item, k) in expanArray"
                :key="k"
                md="2"
              >
                <v-img width="40" height="40" :src="item.src" @click="item.fn"></v-img>
                <span class="icon-text">{{ item.name }}</span>
              </v-col>
            </v-row>
          </v-expansion-panel-content>
        </v-expansion-panel>
      </v-expansion-panels>
      <back-Top></back-Top>
    </v-row>
  </v-container>
</template>
<script>
import YeWu from "./yewu";
import baseconf from "@/common/baseurl.js";
export default {
  components: {
    YeWu,
    backTop: () => import("../../components/backtop/index")
  },
  data() {
    return {
      height: 150,
      listshow: true,
      tooltip: false,
      //用户ID
      dlzh: "",
      cols: 3,
      //扩展面板数据
      expanArray: [],
      typeArray: [],
      newarr: [],
      imgNames: [
        require("../../assets/buysell.svg"),
        require("../../assets/buy.svg"),
        require("../../assets/sell.svg"),
        require("../../assets/buysell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/sell1.svg")
      ],
      kfqy: [
        require("../../assets/kfqy/预售许可新建.jpg"),
        require("../../assets/kfqy/预售许可注销.jpg"),
        require("../../assets/kfqy/卖期房.jpg"),
        require("../../assets/kfqy/撤期房.jpg"),
        require("../../assets/kfqy/更名.jpg"),
        require("../../assets/kfqy/注销更名.jpg"),
        require("../../assets/kfqy/更物.jpg"),
        require("../../assets/kfqy/注销更物.jpg"),
        require("../../assets/kfqy/更内容.jpg"),
        require("../../assets/kfqy/注销更内容.jpg"),
        require("../../assets/kfqy/在建工程抵押.jpg"),
        require("../../assets/kfqy/在建工程抵押注销.jpg"),
        require("../../assets/kfqy/期房出租.jpg"),
        require("../../assets/kfqy/期房撤租.jpg"),
        require("../../assets/kfqy/卖抵期房.jpg"),
        require("../../assets/kfqy/撤卖抵期房.jpg"),
        require("../../assets/kfqy/现售许可新建.jpg"),
        require("../../assets/kfqy/现售许可注销.jpg"),
        require("../../assets/kfqy/首次登记.jpg"),
        require("../../assets/kfqy/注销登记.jpg"),
        require("../../assets/kfqy/卖现房.jpg"),
        require("../../assets/kfqy/撤现房.jpg"),
        require("../../assets/kfqy/更名.jpg"),
        require("../../assets/kfqy/注销更名.jpg"),
        require("../../assets/kfqy/更物.jpg"),
        require("../../assets/kfqy/注销更物.jpg"),
        require("../../assets/kfqy/更内容.jpg"),
        require("../../assets/kfqy/注销更内容.jpg"),
        require("../../assets/kfqy/现房抵押.jpg"),
        require("../../assets/kfqy/现房抵押注销.jpg"),
        require("../../assets/kfqy/现房出租.jpg"),
        require("../../assets/kfqy/现房撤租.jpg"),
        require("../../assets/kfqy/卖抵现房.jpg"),
        require("../../assets/kfqy/撤卖抵现房.jpg")
      ],
      xfz: [
        require("../../assets/xfz/买抵现房.jpg"),
        require("../../assets/xfz/买抵现房.jpg"),
        require("../../assets/xfz/退期房.jpg"),
        require("../../assets/xfz/期房按揭.jpg"),
        require("../../assets/xfz/期房按揭注销.jpg"),
        require("../../assets/xfz/期房承租.jpg"),
        require("../../assets/xfz/期房退租.jpg"),
        require("../../assets/xfz/买抵期房.jpg"),
        require("../../assets/xfz/买现房.jpg"),
        require("../../assets/xfz/退现房.jpg"),
        require("../../assets/xfz/转入存量房.jpg"),
        require("../../assets/xfz/现房抵押.jpg"),
        require("../../assets/xfz/现房抵押注销.jpg"),
        require("../../assets/xfz/存量房抵押.jpg"),
        require("../../assets/xfz/存量房抵押注销.jpg"),
        require("../../assets/xfz/现房退租.jpg"),
        require("../../assets/xfz/现房承租.jpg"),
        require("../../assets/xfz/存量房承租.jpg"),
        require("../../assets/xfz/存量房退租.jpg"),
        require("../../assets/xfz/买抵现房.jpg"),
        require("../../assets/xfz/退买抵现房.jpg"),
        require("../../assets/xfz/撤转入存量房.jpg")
      ],
      zjfg: [
        require("../../assets/zjfg/预售许可新建.jpg"),
        require("../../assets/zjfg/预售许可注销.jpg"),
        require("../../assets/zjfg/买卖期房.jpg"),
        require("../../assets/zjfg/买卖期房.jpg"),
        require("../../assets/zjfg/更名.jpg"),
        require("../../assets/zjfg/注销更名.jpg"),
        require("../../assets/zjfg/更物.jpg"),
        require("../../assets/zjfg/注销更物.jpg"),
        require("../../assets/zjfg/更内容.jpg"),
        require("../../assets/zjfg/注销更内容.jpg"),
        require("../../assets/zjfg/在建工程抵押.jpg"),
        require("../../assets/zjfg/在建工程抵押注销.jpg"),
        require("../../assets/zjfg/在建工程抵押.jpg"),
        require("../../assets/zjfg/在建工程抵押注销.jpg"),
        require("../../assets/zjfg/期房按揭.jpg"),
        require("../../assets/zjfg/期房按注销.jpg"),
        require("../../assets/zjfg/更名.jpg"),
        require("../../assets/zjfg/注销更名.jpg"),
        require("../../assets/zjfg/更内容.jpg"),
        require("../../assets/zjfg/注销更内容.jpg"),
        require("../../assets/zjfg/期房租赁.jpg"),
        require("../../assets/zjfg/期房租赁注销.jpg"),
        require("../../assets/zjfg/买卖抵期房.jpg"),
        require("../../assets/zjfg/买卖抵期房注销.jpg"),
        require("../../assets/zjfg/买卖抵现房.jpg"),
        require("../../assets/zjfg/转移抵现房.jpg"),
        require("../../assets/zjfg/买卖抵期房注销.jpg"),
        require("../../assets/zjfg/买卖抵现房.jpg"),
        require("../../assets/zjfg/转移抵现房.jpg")
      ],
      yh: [
        require("../../assets/yh/在建工程抵押.jpg"),
        require("../../assets/yh/在建工程抵押注销.jpg"),
        require("../../assets/yh/在建工程抵押.jpg"),
        require("../../assets/yh/在建工程抵押注销.jpg"),
        require("../../assets/yh/期房按揭.jpg"),
        require("../../assets/yh/期房按揭注销.jpg"),
        require("../../assets/yh/更名.jpg"),
        require("../../assets/yh/注销更名.jpg"),
        require("../../assets/yh/更内容.png"),
        require("../../assets/yh/注销更内容.jpg"),
        require("../../assets/yh/现房抵押.jpg"),
        require("../../assets/yh/现房抵押注销.jpg"),
        require("../../assets/yh/更名.jpg"),
        require("../../assets/yh/注销更名.jpg"),
        require("../../assets/yh/更内容.png"),
        require("../../assets/yh/注销更内容.jpg"),
        require("../../assets/yh/存量房抵押.jpg"),
        require("../../assets/yh/存量房抵押注销.jpg"),
        require("../../assets/yh/存量房抵押.jpg"),
        require("../../assets/yh/存量房抵押注销.jpg"),
        require("../../assets/yh/更名.jpg"),
        require("../../assets/yh/注销更名.jpg"),
        require("../../assets/yh/更内容.png"),
        require("../../assets/yh/注销更内容.jpg")
      ],
      initeTypeArray: []
    };
  },
  async created() {
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //!!!created 不要添加任何代码!!!
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //判断屏幕大小 向下兼容5s等小屏设备
    if (document.body.clientWidth <= 320) {
      this.cols = 4;
    } else {
      this.cols = 3;
    }
    if (document.body.clientWidth > 600) {
      this.height = 300;
    } else {
      this.height = 150;
    }
    if (baseconf.baseconf.login == "wanshitong") {
      // alert(window.location.href)
      // alert(JSON.stringify(this.$route.query))
      //皖事通 单点登录
      if (this.$route.query && this.$route.query.token) {
        //每次进入都要重新登录 切勿频繁进入
        await this.$loading.show();
        //清除 缓存
        this.$bit.storage.clear();
        this.$bit.session.clear();
        this.$store.commit("isLogin", false);
        await this.$http
          .get(`/signIn/tls/signIn/${this.$route.query.token}`)
          .then(async res => {
            this.$bit.storage.setItem("isLogin", true);
            this.$bit.storage.setItem("isToken", res.token);
            this.$bit.storage.setItem("wstToken", this.$route.query.token);
            this.$store.commit("isLogin", true);
            this.$store.commit("isLogin", true);
            //存到vuex
            await this.$store.commit("userInfo/set", res);
            this.$router.replace("/index");
            await this.useInitFn();
          })
          .catch(async err => {
            await this.$loading.hide();
            this.$confirm("数据获取失败,请退出重试!", [
              {
                text: "知道了",
                onPress: () => {}
              }
            ]);
          });
      } else {
        //本地存在wstToken时 表示已登录
        if (
          this.$bit.storage.getItem("wstToken") &&
          this.$bit.storage.getItem("isToken")
        ) {
          this.$store.commit("isLogin", true);
          await this.useInitFn();
        } else {
          this.$bit.storage.clear();
          this.$bit.session.clear();
          this.$confirm("未获取到token!", [
            {
              text: "知道了",
              onPress: () => {}
            }
          ]);
        }
      }
    } else if (baseconf.baseconf.login == "amazon") {
      if (this.$bit.storage.getItem("isToken")) {
        this.$store.commit("isLogin", true);
        await this.useInitFn();
      } else {
        this.$bit.storage.clear();
        this.$bit.session.clear();
        this.$bit.router.push("/login");
      }
    } else {
      this.$message.error("配置文件出错!");
    }
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //!!!created 不要添加任何代码!!!
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  },
  async mounted() {
    //弹出绑定单位 勾选菜单或推荐买卖
    if (this.$route.params.firstlogin && +this.$route.params.firstlogin == 1) {
      delete this.$route.params.firstlogin;
      this.$confirm("是否需要注册成为单位管理员?", [
        { text: "暂不需要" },
        {
          text: "好的,去注册",
          onPress: () => {
            this.$router.push("unitregister");
          }
        }
      ]);
    }
    //每次登录弹出提示，是否需要切换角色
    // await this.$http.get("/v1/user/getSession").then(res => {
    //   if (res.dwid !== undefined) {
    //     if (sessionStorage["roles"] === undefined) {
    //       sessionStorage["roles"] = true;
    //       this.$confirm("是否需要切换角色?", [
    //         { text: "暂不需要" },
    //         { text: "好的,去切换", onPress: () => [this.$router.push("user")] }
    //       ]);
    //     }
    //   }
    // });
  },
  methods: {
    //角色菜单
    async rolesData(e) {
      if (e.dwinfo !== undefined) {
        if (e.dwinfo.dwlb === "住建/房管" || e.dwinfo.dwlb === "资规局") {
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc
            })
            .then(res => {
              console.log(res);
              res.forEach((item, i) => {
                //住建
                this.typeArray.push({
                  name: item.llywmc,
                  fn: () => {
                    this.$bit.router.push(
                      item.children.length <= 1
                        ? item.children[0].hddyymxh
                        : "filecard",
                      {
                        data: item.children.length <= 1 ? "" : item.children
                      },
                      true
                    );
                  },
                  show: true,
                  src: this.zjfg[i]
                });
              });
              this.inite();
            });
        } else if (e.dwinfo.dwlb === "开发企业") {
          //开发企业
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc
            })
            .then(res => {
              console.log(res);
              res.forEach((item, i) => {
                this.typeArray.push({
                  name:
                    item.hdmc.indexOf("/") == -1
                      ? item.hdmc
                      : item.hdmc.split("/")[0],
                  fn: () => {
                    this.$bit.router.push(
                      item.children.length <= 1
                        ? "list?ywxh=" + item.children[0].ywdyxh
                        : "filecard",
                      {
                        data: item.children.length <= 1 ? "" : item.children
                      },
                      true
                    );
                  },
                  show: true,
                  src: this.kfqy[i]
                });
              });
              this.typeArray.forEach((item, i) => {
                if (item.name === "卖抵期房") {
                  this.newarr = this.typeArray.splice(i, 1);
                }
              });
              this.typeArray.unshift(this.newarr[0]);
              //去除重复名称
              let newarr = [];
              this.typeArray.forEach(v => {
                var flag = true;
                newarr.forEach(l => {
                  if (v.name === l.name) {
                    flag = false;
                  }
                });
                if (flag) {
                  newarr.push(v);
                }
              });
              this.typeArray = newarr;
              this.inite();
            });
        } else if (e.dwinfo.dwlb === "银行") {
          //银行
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc
            })
            .then(res => {
              console.log(res);
              res.forEach((item, i) => {
                //银行
                this.typeArray.push({
                  name: item.hdmc,
                  fn: () => {
                    this.$bit.router.push(
                      item.children.length <= 1
                        ? "list?ywxh=" + item.children[0].ywdyxh
                        : "filecard",
                      {
                        data: item.children.length <= 1 ? "" : item.children
                      },
                      true
                    );
                  },
                  show: true,
                  src: this.yh[i]
                });
              });
              //去除重复名称
              let newarr = [];
              this.typeArray.forEach(v => {
                var flag = true;
                newarr.forEach(l => {
                  if (v.name === l.name) {
                    flag = false;
                  }
                });
                if (flag) {
                  newarr.push(v);
                }
              });
              this.typeArray = newarr;
              this.inite();
            });
        }
      } else {
        await this.$http
          .post("/qx/tree/getGrantMenus", {
            xtmc: this.$xtmc
          })
          .then(res => {
            console.log(res);
            res.forEach((item, i) => {
              //消费者
              if (item.hdmc === "转出抵存量房/转入抵存量房") {
                this.typeArray.push(
                  {
                    name: item.hdmc.split("/")[1],
                    fn: () => {
                      this.$bit.router.push(
                        item.children.length <= 1
                          ? "list?ywxh=" + item.children[0].ywdyxh
                          : "filecard",
                        {
                          data: item.children.length <= 1 ? "" : item.children
                        },
                        true
                      );
                    },
                    show: true,
                    src: this.xfz[i]
                  },
                  {
                    name: item.hdmc.split("/")[0],
                    fn: () => {
                      this.$bit.router.push(
                        item.children.length <= 1
                          ? "list?ywxh=" + item.children[0].ywdyxh
                          : "filecard",
                        {
                          data: item.children.length <= 1 ? "" : item.children
                        },
                        true
                      );
                    },
                    show: true,
                    src: this.xfz[i]
                  }
                );
                this.typeArray.forEach((item, i) => {
                  if (item.name === "转出抵存量房") {
                    this.newarr = this.typeArray.splice(i, 1);
                  }
                });
                this.typeArray.unshift(this.newarr[0]);
              } else {
                if (item.hdmc === "转出存量房/转入存量房") {
                  this.typeArray.push(
                    {
                      name: item.hdmc.split("/")[1],
                      fn: () => {
                        this.$bit.router.push(
                          item.children.length <= 1
                            ? "list?ywxh=" + item.children[0].ywdyxh
                            : "filecard",
                          {
                            data: item.children.length <= 1 ? "" : item.children
                          },
                          true
                        );
                      },
                      show: true,
                      src: this.xfz[i]
                    },
                    {
                      name: item.hdmc.split("/")[0],
                      fn: () => {
                        this.$bit.router.push(
                          item.children.length <= 1
                            ? "list?ywxh=" + item.children[0].ywdyxh
                            : "filecard",
                          {
                            data: item.children.length <= 1 ? "" : item.children
                          },
                          true
                        );
                      },
                      show: true,
                      src: this.xfz[i]
                    }
                  );
                } else {
                  this.typeArray.push({
                    name:
                      item.hdmc.indexOf("/") === -1
                        ? item.hdmc
                        : item.hdmc.match(/\/(\S*)/)[1],
                    fn: () => {
                      this.$bit.router.push(
                        item.children.length <= 1
                          ? "list?ywxh=" + item.children[0].ywdyxh
                          : "filecard",
                        {
                          data: item.children.length <= 1 ? "" : item.children
                        },
                        true
                      );
                    },
                    show: true,
                    src: this.xfz[i]
                  });
                }
              }
            });
            //去除重复名称
            let newarr = [];
            this.typeArray.forEach(v => {
              var flag = true;
              newarr.forEach(l => {
                if (v.name === l.name) {
                  flag = false;
                }
              });
              if (flag) {
                newarr.push(v);
              }
            });
            this.typeArray = newarr;
            this.inite();
          });
      }
    },
    async useInitFn() {
      await this.$api
        .getGrInfo()
        .then(async res => {
          console.log(res);
          //存到vuex
          this.$store.commit("userInfo/set", res);
          await this.rolesData(res);
          if (res.dwinfo.dwlb !== "住建/房管" && res.dwinfo.dwlb !== "资规局") {
            this.listshow = true;
          } else {
            this.listshow = false;
          }
          await this.$loading.hide();
        })
        .catch(async err => {
          await this.$loading.hide();
        });
    },
    inite() {
      this.expanArray = [];
      for (let i in this.typeArray) {
        if (document.body.clientWidth > 960) {
          if (i > 15) {
            this.expanArray.push(this.typeArray[i]);
          }
        } else if (document.body.clientWidth > 320) {
          if (i > 9) {
            this.expanArray.push(this.typeArray[i]);
          }
        } else {
          if (i > 6) {
            this.expanArray.push(this.typeArray[i]);
          }
        }
      }
      this.initeTypeArray = [];
      let num = 0;
      for (let i = 0; this.typeArray.length > i; i++) {
        if (this.typeArray[i].show == true) {
          this.initeTypeArray.push(this.typeArray[i]);
          num++;
        }
        if (document.body.clientWidth > 960) {
          if (num === 16) {
            break;
          }
        } else if (document.body.clientWidth > 320) {
          if (num === 10) {
            break;
          }
        } else {
          if (num === 7) {
            break;
          }
        }
      }
    },
    mylist() {
      this.$router.push("list");
    }
  }
};
</script>
<style lang="scss">
// .headerImg {
//   background-image: url(../../assets/banner.svg);
//   background-repeat: no-repeat; /*   背景略平铺1_1 */
//   background-size: 100%; /*   背景略平铺1_2 */
//   -moz-background-size: 100%; /*   背景略平铺1_3 */
//   background-position: center;
//   height: 150px;
// }
// .icon-text {
//   overflow: hidden; /*自动隐藏文字*/
//   text-overflow: ellipsis; /*文字隐藏后添加省略号*/
//   white-space: nowrap; /*强制不换行*/
//   width: 100%;
//   display: inline-block;
//   font-size: 14px;
// }
.expan {
  .v-expansion-panel-content__wrap {
    padding-right: 12px;
    padding-left: 12px;
  }
}
.wrap {
  .col {
    padding: 0;
  }
}
</style>

