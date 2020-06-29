<template>
  <div id="content">
    <v-img :aspect-ratio="16/9" :src="src" height="150">
      <v-row align="end" class="lightbox white--text pa-2 fill-height">
        <v-col>
          <div class="subheading">欢迎您！{{grqch}}</div>
          <div class="body-1">账号:{{lxdh}}</div>
        </v-col>
      </v-row>
    </v-img>
    <v-list shaped>
      <v-subheader>功能设置</v-subheader>
      <v-list-item-group color="primary">
        <v-list-item v-for="(item, i) in items" :key="i" :to="item.to">
          <v-list-item-icon>
            <v-icon v-text="item.icon" color="info"></v-icon>
          </v-list-item-icon>
          <v-expansion-panels accordion v-if="i===2" flat>
            <v-expansion-panel class="unit-expan">
              <v-expansion-panel-header>我的单位</v-expansion-panel-header>
              <v-expansion-panel-content class="unit-list">
                <v-list class="bit-list">
                  <v-list-item-group v-if="isbind">
                    <v-list-item v-for="(item, i) in data" :key="i" class="unit-icon">
                      <v-list-item-icon>
                        <v-icon>mdi-domain</v-icon>
                      </v-list-item-icon>
                      <v-list-item-content>
                        <v-list-item-title v-text="item.dwqch+' '+item.zjhm"></v-list-item-title>
                        <v-row class="unit-btn">
                          <v-btn depressed color="#00BCD4" dark ripple @click="visit">邀请成员</v-btn>
                          <v-btn depressed color="#673AB7" dark ripple @click="unbind">解除绑定</v-btn>
                          <!-- <v-btn depressed color="#26A69A" dark ripple>联动过户</v-btn> -->
                          <v-btn
                            depressed
                            color="#64b5f6"
                            dark
                            ripple
                            @click="edit(item.dwxh,i)"
                          >信息修改</v-btn>
                        </v-row>
                      </v-list-item-content>
                    </v-list-item>
                  </v-list-item-group>
                  <v-list-item-group v-else>
                    <v-list-item class="unit-icon">
                      <v-list-item-icon>
                        <v-icon>mdi-domain</v-icon>
                      </v-list-item-icon>
                      <v-list-item-content>
                        <v-row class="unit-btn">
                          <v-btn depressed color="#00BCD4" dark ripple @click="addunit">添加单位</v-btn>
                        </v-row>
                      </v-list-item-content>
                    </v-list-item>
                  </v-list-item-group>
                </v-list>
              </v-expansion-panel-content>
            </v-expansion-panel>
          </v-expansion-panels>
          <!-- <v-expansion-panels accordion v-if="i===3" flat>
            <v-expansion-panel class="unit-expan">
              <v-expansion-panel-header>我的家庭</v-expansion-panel-header>
              <v-expansion-panel-content class="unit-list">
                <v-list class="bit-list">
                  <v-list-item-group>
                    <v-list-item class="unit-icon">
                      <v-list-item-content>
                        <v-row class="unit-edit">
                          <v-btn depressed color="#00BCD4" dark ripple @click="editPeople">编辑</v-btn>
                        </v-row>
                      </v-list-item-content>
                    </v-list-item>
                  </v-list-item-group>
                </v-list>
              </v-expansion-panel-content>
            </v-expansion-panel>
          </v-expansion-panels>-->
          <v-expansion-panels accordion v-if="i===4" flat>
            <v-expansion-panel class="unit-expan">
              <v-expansion-panel-header>我的联动账户</v-expansion-panel-header>
              <v-expansion-panel-content class="unit-list">
                <v-list class="bit-list">
                  <v-list-item-group>
                    <v-list-item class="unit-icon">
                      <v-list-item-content>
                        <v-row class="unit-edit">
                          <v-btn depressed color="#00BCD4" dark ripple @click="selectDebt">查看过户</v-btn>
                        </v-row>
                      </v-list-item-content>
                    </v-list-item>
                  </v-list-item-group>
                </v-list>
              </v-expansion-panel-content>
            </v-expansion-panel>
          </v-expansion-panels>
          <v-list-item-content v-if="i===6" @click="logout">
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
          <v-list-item-content v-else>
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list-item-group>
    </v-list>
    <formData :forms="forms" @close="formclose" :dwqch="dwqch" :zjhm="zjhm"></formData>
  </div>
</template>

<script>
/*eslint-disable*/
import formData from "./components/formdata";
import { baseconf } from "../../common/baseurl";
export default {
  data: () => ({
    src: require("../../assets/buyInBg.png"),
    items: [
      { text: "返回首页", icon: "mdi-home", to: "/index" },
      { text: "修改密码", icon: "mdi-lock", to: "/user/resetpassword" },
      { text: "我的单位", icon: "mdi-account", to: "" },
      { text: "我的家庭", icon: "mdi-home-analytics", to: "/user/myhome" },
      { text: "我的联动账户", icon: "mdi-cup-water", to: "" },
      { text: "修改手机", icon: "mdi-tablet-android", to: "/user/resetmobile" },
      { text: "退出登录", icon: "mdi-handball", to: "" }
    ],
    height: 150,
    data: [],
    terms: false,
    forms: false,
    isbind: true,
    //单位信息修改参数
    dwqch: "",
    zjhm: "",
    grqch: "",
    lxdh: ""
  }),
  created() {
    this.$http.post("/organization/management/getAllPerson", {

    }).then(res=>{
      console.log(res)
    });
    if (baseconf.sysid !== "yth") {
      this.items[0].to = "/ctt";
    }
    if (!this.$system()) {
      this.src = require("../../assets/userbg.jpg");
    }
    if (localStorage["isToken"] !== undefined) {
      this.$http.get("/v1/user/getSession").then(res => {
        console.log(res);
        this.grqch = res.userinfo.grqch;
        this.lxdh = res.userinfo.lxdh;
        if (res.dwinfo === undefined) {
          this.isbind = false;
        } else {
          this.data.push(res.dwinfo);
        }
      });
    }
  },
  components: {
    formData
  },
  methods: {
    visit() {
      // this.terms = true;
      this.$router.replace("/user/visitmember");
    },
    close() {
      this.terms = false;
    },
    addunit() {
      this.$router.replace("/unitregister");
    },
    //单位信息修改
    edit(dwxh, i) {
      this.$http
        .post("/organization/query", {
          dwxh: dwxh
        })
        .then(res => {
          this.dwqch = res[i].dwqch;
          this.zjhm = res[i].zjhm;
        });
      this.forms = true;
    },
    formclose() {
      this.forms = false;
    },
    //解除绑定
    unbind() {
      this.$confirm("确认解除单位绑定?", [
        { text: "取消" },
        {
          text: "确认",
          onPress: () => {
            this.$http
              .get("/v1/user/account/unbindOrg")
              .then(res => {
                console.log(res);
                this.isbind = false;
              })
              .catch(err => {
                console.log(err);
              });
          }
        }
      ]);
    },
    //编辑成员
    editPeople() {
      this.$router.push("user/myhome");
    },
    //查看过户
    selectDebt() {
      this.$router.push("user/tranfer");
    },
    //退出登录
    async logout() {
      //清除后台token
      await this.$http.get("/sys/login/logout").then(res => {});
      localStorage.removeItem("isLogin");
      this.$store.commit("isLogin", false);
      localStorage.removeItem("isToken");
      sessionStorage.clear();
      this.$store.commit("isToken", "");
      this.$router.push("/login");
    }
  }
};
</script>

<style lang="scss">
.unit-expan {
  .v-expansion-panel-header {
    padding-left: 0px !important;
  }
}
.unit-btn {
  .v-btn {
    margin-left: 16px;
  }
}
.unit-edit {
  .v-btn {
    margin-left: 48px;
  }
}
.bit-list {
  .v-list-item {
    padding: 0px;
  }
}
.unit-list {
  .v-expansion-panel-content__wrap {
    padding: 0px;
  }
}
.unit-icon {
  .v-list-item__icon:first-child {
    margin-right: 8px;
  }
}
</style>