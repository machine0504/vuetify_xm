<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" sm="6">
        <v-text-field v-model="name" color="#9575cd" label="名称" prepend-icon="mdi-panorama" dense></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-btn color="info" @click="sureData">搜索</v-btn>
      </v-col>
    </v-row>
    <v-card outlined v-if="items.length>0">
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-tooltip top v-if="textshow">
          <template v-slot:activator="{ on, attrs }">
            <v-btn dark color="info" fab x-small v-bind="attrs" v-on="on" @click="downText">
              <v-icon size="24">mdi-menu-down</v-icon>
            </v-btn>
          </template>
          <span>名称顺序</span>
        </v-tooltip>
        <v-tooltip top v-else>
          <template v-slot:activator="{ on, attrs }">
            <v-btn dark color="info" fab x-small v-bind="attrs" v-on="on" @click="upText">
              <v-icon size="24">mdi-menu-up</v-icon>
            </v-btn>
          </template>
          <span>名称倒序</span>
        </v-tooltip>
      </v-card-actions>
      <v-list rounded>
        <v-subheader>搜索结果</v-subheader>
        <v-list-item-group color="primary">
          <v-list-item v-for="(item, i) in items" :key="i">
            <v-list-item-icon>{{i+1}}</v-list-item-icon>
            <div>
              <template v-if="$route.query.id!=='3'">
                <span class="text">类别:{{item.lb}}</span>
                <span class="text">名称:{{item.mc}}</span>
                <span class="text">编码:{{item.bm}}</span>
              </template>
              <template v-else>
                <span class="text">统一资源标识类别:{{item.tyzybslb}}</span>
                <span class="text">统一资源标识名称:{{item.tyzybsmc}}</span>
                <span class="text">云服务器类别:{{item.yfwqlb}}</span>
                <span class="text">云服务器名称:{{item.yfwqmc}}</span>
                <span class="text">云服务器IP:{{item.yfwqip}}</span>
              </template>
              <div>
                <v-btn color="error" @click="deletedata(item)" style="margin-right:12px;">删除</v-btn>
                <v-btn color="success" @click="adddata" style="margin-right:12px;">添加</v-btn>
                <v-btn color="info" @click="gopage(item)" v-if="$route.query.id!=='3'">编辑</v-btn>
              </div>
            </div>
          </v-list-item>
        </v-list-item-group>
        <!-- <back-Top></back-Top> -->
      </v-list>
    </v-card>
  </v-container>
</template>
<script>
// import {selectPage} from './func.js'
export default {
  data() {
    return {
      name: "",
      items: [],
      textshow: true,
    };
  },
  components: {
    //backTop: () => import("../../components/backtop/index"),
  },
  created() {
    if (this.$route.query.id === "1") {
      this.$http
        .post("/bms/tyzybs/page", {
          mc: "",
        })
        .then((res) => {
          this.items = res.rows;
          if (this.items.length === 0) {
            this.$confirm("搜索不到数据.014MDX", [
              {
                text: "好的,去添加",
                onPress: () => {
                  this.$router.push(`/resource/identify?id=1`);
                },
              },
            ]);
          }
        });
      //this.items=selectPage('/bms/tyzybs/page',this.items,'/resource/identify?id=1')
    } else if (this.$route.query.id === "2") {
      this.$http
        .post("/bms/yfwq/page", {
          mc: "",
        })
        .then((res) => {
          this.items = res.rows;
          if (this.items.length === 0) {
            this.$confirm("搜索不到数据.014MDX", [
              {
                text: "好的,去添加",
                onPress: () => {
                  this.$router.push(`/resource/server?id=2`);
                },
              },
            ]);
          }
        });
      //this.items=selectPage('/bms/yfwq/page',this.items,'/resource/server?id=2')
    } else if (this.$route.query.id === "3") {
      this.$http
        .post("/bms/tyzygx/page", {
          mc: "",
        })
        .then((res) => {
          this.items = res.rows;
          if (this.items.length === 0) {
            this.$confirm("搜索不到数据.014MDX", [
              {
                text: "好的,去添加",
                onPress: () => {
                  this.$router.push(`/resource/relation?id=3`);
                },
              },
            ]);
          }
        });
      //this.items=selectPage('/bms/tyzygx/page',this.items,'/resource/relation?id=3')
    }
  },
  methods: {
    downText() {
      this.items = this.items.sort((a, b) => {
        if (a.yfwqmc) {
          return a.yfwqmc.localeCompare(b.yfwqmc, "zh-CN");
        } else {
          return a.mc.localeCompare(b.mc, "zh-CN");
        }
      });
      this.textshow = false;
    },
    upText() {
      this.items = this.items.sort((a, b) => {
        if (b.yfwqmc) {
          return b.yfwqmc.localeCompare(a.yfwqmc, "zh-CN");
        } else {
          return b.mc.localeCompare(a.mc, "zh-CN");
        }
      });
      this.textshow = true;
    },
    sureData() {
      if (this.$route.query.id === "1") {
        this.$http
          .post("/bms/tyzybs/page", {
            mc: this.name,
          })
          .then((res) => {
            this.items = res.rows;
            if (this.items.length === 0) {
              this.$confirm("搜索不到数据.014MDX", [
                {
                  text: "好的,去添加",
                  onPress: () => {
                    this.$router.push(`/resource/identify?id=1`);
                  },
                },
              ]);
            }
          });
      } else if (this.$route.query.id === "2") {
        this.$http
          .post("/bms/ywfq/page", {
            mc: this.name,
          })
          .then((res) => {
            this.items = res.rows;
            if (this.items.length === 0) {
              this.$confirm("搜索不到数据.014MDX", [
                {
                  text: "好的,去添加",
                  onPress: () => {
                    this.$router.push(`/resource/server?id=2`);
                  },
                },
              ]);
            }
          });
      } else if (this.$route.query.id === "3") {
        this.$http
          .post("/bms/tyzygx/page", {
            mc: this.name,
          })
          .then((res) => {
            this.items = res.rows;
            if (this.items.length === 0) {
              this.$confirm("搜索不到数据.014MDX", [
                {
                  text: "好的,去添加",
                  onPress: () => {
                    this.$router.push(`/resource/relation?id=3`);
                  },
                },
              ]);
            }
          });
      }
    },
    gopage(e) {
      sessionStorage.setItem("resource", JSON.stringify(e));
      if (this.$route.query.id === "1") {
        this.$router.replace("/resource/identify?id=1");
      } else if (this.$route.query.id === "2") {
        this.$router.replace("/resource/server?id=2");
      } else if (this.$route.query.id === "3") {
        this.$router.replace("/resource/relation?id=3");
      }
    },
    deletedata(e) {
      if (this.$route.query.id === "1") {
        this.$http.get(`/bms/tyzybs/delete/${e.xh}`).then((res) => {
          if (res) {
            window.location.reload();
          }
        });
      } else if (this.$route.query.id === "2") {
        this.$http.get(`/bms/yfwq/delete/${e.xh}`).then((res) => {
          if (res) {
            window.location.reload();
          }
        });
      } else if (this.$route.query.id === "3") {
        this.$http.get(`/bms/tyzygx/delete/${e.qlxh}`).then((res) => {
          if (res) {
            window.location.reload();
          }
        });
      }
    },
    adddata() {
      if (this.$route.query.id === "1") {
        this.$router.replace("/resource/identify?id=1");
      } else if (this.$route.query.id === "2") {
        this.$router.replace("/resource/server?id=2");
      } else if (this.$route.query.id === "3") {
        this.$router.replace("/resource/relation?id=3");
      }
    },
  },
};
</script>
<style scoped>
.text {
  font-size: 16px;
  margin-right: 16px;
  width: auto;
  word-break: break-all;
}
</style>