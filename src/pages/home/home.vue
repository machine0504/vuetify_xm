<template>
  <v-container fluid style="padding:0">
    <v-row no-gutters>
      <v-col cols="12">
        <v-form>
          <v-img src="../../assets/banner.svg" width="100%" :height="height"></v-img>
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
                <v-img
                  width="40"
                  height="40"
                  :src="item.src"
                  @click="item.fn"
                  lazy-src="../../assets/loading.gif"
                ></v-img>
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
    backTop: () => import("../../components/backtop/index"),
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
      initeTypeArray: [],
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
      let _token;
      if (this.$route.query.token) {
        _token = this.$route.query.token;
        await this.$bit.storage.setItem("_token", _token);
        delete this.$route.query.token;
        let replaceUrl =
          "/index" + this.$bit.transformObjToUrl(this.$route.query);
        await this.$bit.router.replace(replaceUrl);
      } else {
        //本地存在wstToken时 表示已登录
        if (
          this.$bit.storage.getItem("wstToken") &&
          this.$bit.storage.getItem("isToken")
        ) {
          this.$store.commit("isLogin", true);
          await this.topathFn();
          await this.useInitFn();
        } else {
          this.$bit.storage.clear();
          this.$bit.session.clear();
          this.$confirm("未获取到token!", [
            {
              text: "知道了",
              onPress: () => {
                this.$bit.plugins.bitExit();
              },
            },
          ]);
        }
      }

      let __token = await this.$bit.storage.getItem("_token");
      await this.$bit.storage.removeItem("_token");
      //单点登录 皖事通
      if (__token) {
        //清除 缓存
        this.$bit.storage.clear();
        this.$bit.session.clear();
        this.$store.commit("isLogin", false);
        await this.$http
          .get(`/signIn/tls/signIn/${__token}`)
          .then(async (res) => {
            this.$bit.storage.setItem("isLogin", true);
            this.$bit.storage.setItem("isToken", res.token);
            this.$bit.storage.setItem("wstToken", this.$route.query.token);
            this.$store.commit("isLogin", true);
            this.$store.commit("isLogin", true);
            //存到vuex
            await this.$store.commit("userInfo/set", res);
            await this.topathFn();
            await this.useInitFn();
          })
          .catch(async (err) => {
            await this.$loading.hide();
            this.$confirm("数据获取失败,请退出重试!", [
              {
                text: "知道了",
                onPress: () => {},
              },
            ]);
          });
      }
    } else if (baseconf.baseconf.login == "amazon") {
      if (this.$bit.storage.getItem("isToken")) {
        this.$store.commit("isLogin", true);
        await this.topathFn();
        await this.useInitFn();
      } else {
        this.$bit.storage.clear();
        this.$bit.session.clear();
        //跳到登录
        this.$bit.router.push("/login");
      }
    } else {
      await this.$loading.hide();
      this.$confirm("配置文件出错!", [
        {
          text: "知道了",
          onPress: () => {},
        },
      ]);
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
          },
        },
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
              xtmc: this.$xtmc,
            })
            .then((res) => {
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
                        data: item.children.length <= 1 ? "" : item.children,
                      },
                      true
                    );
                  },
                  show: true,
                  src:
                    item.xtmc === "公共"
                      ? require("../../assets/icon.png")
                      : require(`../../assets/zjfg1/${item.llywmc
                          .replace(new RegExp(/(：)/g), "")
                          .replace("|", "")
                          .replace("+", "")
                          .replace("/", "")}.svg`),
                });
              });
              this.inite();
            });
        } else if (e.dwinfo.dwlb === "开发企业") {
          //开发企业
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              console.log(res);
              let url = "";
              res.forEach((item, i) => {
                this.typeArray.push({
                  name:
                    item.hdmc.indexOf("/") == -1
                      ? item.hdmc
                      : item.hdmc.split("/")[0],
                  fn: () => {
                    this.$bit.router.push(
                      // ? item.hddyymxh.split("~")[0] + item.children[0].ywdyxh
                      // : "filecard",
                      item.children.length <= 1
                        ? item.hddyymxh.indexOf("[") !== -1
                          ? JSON.parse(item.hddyymxh).some((v) => {
                              if (v.role.indexOf(e.dwinfo.dwlb) !== -1) {
                                url =
                                  v.url.split("~")[0] + item.children[0].ywdyxh;
                                return url;
                              }
                            })
                            ? url
                            : ""
                          : item.hddyymxh.split("~")[0] +
                            item.children[0].ywdyxh
                        : "filecard",
                      {
                        data: item.children.length <= 1 ? "" : item.children,
                      },
                      true
                    );
                  },
                  show: true,
                  src:
                    item.hdtb.indexOf("/") == -1
                      ? require(`../../assets/kfqy1/${item.hdtb}${e.dwinfo.dwlb}.svg`)
                      : require(`../../assets/kfqy1/${item.hdtb.split("/")[0]}${
                          e.dwinfo.dwlb
                        }.svg`),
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
              this.typeArray.forEach((v) => {
                var flag = true;
                newarr.forEach((l) => {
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
              xtmc: this.$xtmc,
            })
            .then((res) => {
              console.log(res);
              res.forEach((item, i) => {
                //银行
                this.typeArray.push({
                  name: item.hdmc,
                  fn: () => {
                    this.$bit.router.push(
                      item.children.length <= 1
                        ? item.hddyymxh.split("~")[0] + item.children[0].ywdyxh
                        : "filecard",
                      {
                        data: item.children.length <= 1 ? "" : item.children,
                      },
                      true
                    );
                  },
                  show: true,
                  src:
                    item.hdtb.indexOf("/") == -1
                      ? require(`../../assets/yh1/${item.hdtb}${e.dwinfo.dwlb}.svg`)
                      : require(`../../assets/yh1/${item.hdtb.split("/")[0]}${
                          e.dwinfo.dwlb
                        }.svg`),
                });
              });
              //去除重复名称
              let newarr = [];
              this.typeArray.forEach((v) => {
                var flag = true;
                newarr.forEach((l) => {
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
        } else if (e.dwinfo.dwlb === "法院") {
          //法院
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              console.log(res);
              res.forEach((item, i) => {
                this.typeArray.push({
                  name: item.hdmc,
                  fn: () => {
                    this.$bit.router.push(
                      item.children.length <= 1
                        ? item.hddyymxh.split("~")[0] + item.children[0].ywdyxh
                        : "filecard",
                      {
                        data: item.children.length <= 1 ? "" : item.children,
                      },
                      true
                    );
                  },
                  show: true,
                  src:
                    item.hdtb.indexOf("/") == -1
                      ? require(`../../assets/fy1/${item.hdtb}.svg`)
                      : require(`../../assets/fy1/${
                          item.hdtb.split("/")[0]
                        }.svg`),
                });
              });
              //去除重复名称
              let newarr = [];
              this.typeArray.forEach((v) => {
                var flag = true;
                newarr.forEach((l) => {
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
        } else if (e.dwinfo.dwlb === "经纪企业") {
          //法院
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              console.log(res);
              res.forEach((item, i) => {
                this.typeArray.push({
                  name: item.hdmc,
                  fn: () => {
                    this.$bit.router.push(
                      item.children.length <= 1
                        ? item.hddyymxh.split("~")[0] + item.children[0].ywdyxh
                        : "filecard",
                      {
                        data: item.children.length <= 1 ? "" : item.children,
                      },
                      true
                    );
                  },
                  show: true,
                  src:
                    item.hdtb.indexOf("/") == -1
                      ? require(`../../assets/fy1/${item.hdtb}.svg`)
                      : require(`../../assets/fy1/${
                          item.hdtb.split("/")[0]
                        }.svg`),
                });
              });
              //去除重复名称
              let newarr = [];
              this.typeArray.forEach((v) => {
                var flag = true;
                newarr.forEach((l) => {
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
            xtmc: this.$xtmc,
          })
          .then((res) => {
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
                          data: item.children.length <= 1 ? "" : item.children,
                        },
                        true
                      );
                    },
                    show: true,
                    src:
                      item.hdtb.indexOf("/") == -1
                        ? require(`../../assets/xfz1/${item.hdtb}${e.userinfo.grlb}.svg`)
                        : require(`../../assets/xfz1/${
                            item.hdtb.split("/")[1]
                          }${e.userinfo.grlb}.svg`),
                  },
                  {
                    name: item.hdmc.split("/")[0],
                    fn: () => {
                      this.$bit.router.push(
                        item.children.length <= 1
                          ? "list?ywxh=" + item.children[0].ywdyxh
                          : "filecard",
                        {
                          data: item.children.length <= 1 ? "" : item.children,
                        },
                        true
                      );
                    },
                    show: true,
                    src:
                      item.hdtb.indexOf("/") == -1
                        ? require(`../../assets/xfz1/${item.hdtb}${e.userinfo.grlb}.svg`)
                        : require(`../../assets/xfz1/${
                            item.hdtb.split("/")[0]
                          }${e.userinfo.grlb}.svg`),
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
                            data:
                              item.children.length <= 1 ? "" : item.children,
                          },
                          true
                        );
                      },
                      show: true,
                      src:
                        item.hdtb.indexOf("/") == -1
                          ? require(`../../assets/xfz1/${item.hdtb}${e.userinfo.grlb}.svg`)
                          : require(`../../assets/xfz1/${
                              item.hdtb.split("/")[1]
                            }${e.userinfo.grlb}.svg`),
                    },
                    {
                      name: item.hdmc.split("/")[0],
                      fn: () => {
                        this.$bit.router.push(
                          item.children.length <= 1
                            ? "list?ywxh=" + item.children[0].ywdyxh
                            : "filecard",
                          {
                            data:
                              item.children.length <= 1 ? "" : item.children,
                          },
                          true
                        );
                      },
                      show: true,
                      src:
                        item.hdtb.indexOf("/") == -1
                          ? require(`../../assets/xfz1/${item.hdtb}${e.userinfo.grlb}.svg`)
                          : require(`../../assets/xfz1/${
                              item.hdtb.split("/")[0]
                            }${e.userinfo.grlb}.svg`),
                    }
                  );
                } else {
                  this.typeArray.push({
                    name:
                      item.hdmc.indexOf("/") === -1
                        ? item.hdmc
                        : item.hdmc.split("/")[1],
                    fn: () => {
                      this.$bit.router.push(
                        item.children.length <= 1
                          ? "list?ywxh=" + item.children[0].ywdyxh
                          : "filecard",
                        {
                          data: item.children.length <= 1 ? "" : item.children,
                        },
                        true
                      );
                    },
                    show: true,
                    src:
                      item.hdtb.indexOf("/") == -1
                        ? require(`../../assets/xfz1/${item.hdtb}${e.userinfo.grlb}.svg`)
                        : require(`../../assets/xfz1/${
                            item.hdtb.split("/")[1]
                          }${e.userinfo.grlb}.svg`),
                  });
                }
              }
            });
            //去除重复名称
            let newarr = [];
            this.typeArray.forEach((v) => {
              var flag = true;
              newarr.forEach((l) => {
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
        .then(async (res) => {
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
        .catch(async (err) => {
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
    },

    //有目标页跳转目标页
    async topathFn() {
      let _topath;
      if (this.$route.query._topath) {
        _topath = this.$route.fullPath.replace("/index?_topath=", "");
        await this.$bit.storage.setItem("_topath", _topath);
        console.log("存储跳转目标:", _topath);
        await this.$bit.router.replace("/index");
      }
      let __topath = await this.$bit.storage.getItem("_topath");
      await this.$bit.storage.removeItem("_topath");
      console.log("获取跳转目标:", decodeURIComponent(__topath));
      if (__topath) {
        await this.$bit.router.push(decodeURIComponent(__topath));
      }
    },
  },
};
</script>
<style lang="scss" scoped>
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

