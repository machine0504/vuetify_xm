<template>
  <div id="content">
    <v-img :aspect-ratio="16 / 9" :src="src" height="150">
      <v-row align="end" class="lightbox white--text pa-2 fill-height">
        <v-col>
          <div class="subheading" style="font-size: 22px">
            欢迎您！{{ $bit.name_tm(grqch) }}
          </div>
          <div style="font-size: 16px">用户类别:{{ dqjs }}</div>
        </v-col>
      </v-row>
    </v-img>
    <v-list shaped>
      <v-list-item-group color="primary">
        <v-list-item v-for="(item, i) in items" :key="i" :to="item.to">
          <v-list-item-icon>
            <v-icon v-text="item.icon" color="info"></v-icon>
          </v-list-item-icon>
          <v-list-item-content v-if="item.text === '退出登录'" @click="logout">
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
          <v-list-item-content v-else>
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item v-if="cordova && dqversion">
          <v-list-item-icon>
            <v-icon color="info">mdi-copyright</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title v-if="dqversion < fwversion">{{
              dqversion + "→" + fwversion
            }}</v-list-item-title>
            <v-list-item-title v-else>{{ dqversion }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list-item-group>
    </v-list>
  </div>
</template>

<script>
/*eslint-disable*/
import { zy_query } from "@/apis/ctt-yw/zy.js";
export default {
  data: () => ({
    src: require("../../assets/buyInBg.png"),
    items: [],
    //单位信息修改参数
    grqch: "",
    dqjs: "",
    dqversion: "",
    fwversion: "",
    cordova: "",
    versionType: window.baseConfig.versionType,
    grInfo: JSON.parse(localStorage.getItem('_userinfo')),
  }),
  async created() {
    this.dqversion = this.$store.getters["appBar/get"].version.dqversion;
    this.fwversion = this.$store.getters["appBar/get"].version.fwversion;
    this.cordova = window.cordova;
    //配置菜单
     if(this.grInfo.dqdwlb.indexOf('有房家庭') !== -1||this.grInfo.dqdwlb.indexOf('有房单位') !== -1){
        if ((this.cordova || this.$bit.deviceType == "PC" || window.baseConfig.lb.indexOf('测试') != -1)) {
          this.items = [
            { text: "返回首页", icon: "mdi-home", to: "/index" },
            { text: "修改密码", icon: "mdi-lock", to: "/user/resetpassword" },
            { text: "修改手机", icon: "mdi-tablet-android",to: "/user/resetmobile/mobile",},
            { text: "我的单位", icon: "mdi-account", to: "/user/myunit" },
            { text: "意见反馈", icon: "mdi-message-text",to: "/feedbackList",},
            { text: '我的收藏', icon: 'mdi-android-messages', to: '/list_collect',},
            { text: "退出登录", icon: "mdi-handball", to: "" },
          ];
        } else {
          this.items = [
            { text: "返回首页", icon: "mdi-home", to: "/index" },
            { text: "我的单位", icon: "mdi-account", to: "/user/myunit" },
            { text: "意见反馈", icon: "mdi-message-text", to: "/feedList",},
            { text: '我的收藏', icon: 'mdi-android-messages', to: '/list_collect',},
          ];
        }
     }else{
        if ((this.cordova || this.$bit.deviceType == "PC" || window.baseConfig.lb.indexOf('测试') != -1)) {
          this.items = [
            { text: "返回首页", icon: "mdi-home", to: "/index" },
            { text: "修改密码", icon: "mdi-lock", to: "/user/resetpassword" },
            { text: "修改手机", icon: "mdi-tablet-android",to: "/user/resetmobile/mobile",},
            { text: "我的单位", icon: "mdi-account", to: "/user/myunit" },
            { text: "意见反馈", icon: "mdi-message-text",to: "/feedbackList",},
            { text: "退出登录", icon: "mdi-handball", to: "" },
          ];
        } else {
          this.items = [
            { text: "返回首页", icon: "mdi-home", to: "/index" },
            { text: "我的单位", icon: "mdi-account", to: "/user/myunit" },
            { text: "意见反馈", icon: "mdi-message-text", to: "/feedList",},
          ];
        }
     }
    if (!this.$system()) {
      this.src = require("../../assets/userbg.jpg");
    }
    if (localStorage["isToken"] !== undefined) {
      let res = JSON.parse(localStorage.getItem("_userinfo"));
      this.grqch = this.$bit.desensitizeName(res.grqch);
      this.dqjs =
        res.dqdwlb.indexOf("消费者") !== -1
          ? "游客"
          : res.dqdwlb.indexOf("有房家庭") !== -1
            ? "个人"
            : res.dqdwlb.indexOf("有房单位") !== -1
              ? "购房企业和有房企业"
              : res.dqdwlb.indexOf("住建/房管") !== -1
                ? "住建/房管局"
                : res.dqdwlb.indexOf("权籍调查企业") !== -1
                  ? "权调企业"
                  : res.dqdwlb;
      //超级管理员
      if (res.grxh === 1) {
        this.items.push({
          text: "管理设置",
          icon: "mdi-youtube-studio",
          to: "/user/setting",
        });
        this.items.push({
          text: "菜单设置",
          icon: "mdi-folder",
          to: "/user/menu",
        })
      }
    } else {
      this.$router.push("/");
    }
  },
  methods: {
    //退出登录
    logout() {
      this.$confirm("确定要退出登录.014MDX", [
        {
          text: "取消",
          onPress: () => { },
        },
        {
          text: "确定",
          onPress: () => {
            //清除后台token
            this.$http.get("/sys/login/logout").then((res) => {
              let deviceNo = localStorage.getItem("deviceNo");
              let deviceType = localStorage.getItem("deviceType");
              let dlzh = localStorage.getItem('dlzh')
              this.$bit.storage.clear();
              this.$bit.session.clear();
              localStorage.setItem('dlzh', dlzh)
              localStorage.setItem("deviceNo", deviceNo);
              localStorage.setItem("deviceType", deviceType);
              this.$router.push("/login");
            });
          },
        },
      ]);
    },
    //注销
    go_detail(value) {
      let grxh = JSON.parse(this.$bit.storage.getItem("_userinfo")).grxh;
      let postData = {};
      if (grxh) {
        postData.grxh = grxh;
        postData.issfyx = "1";
        zy_query("gr", postData).then((resp) => {
          if (resp && resp.rows && resp.rows.length > 0) {
            if (value == 1) {
              this.$bit.router.push(
                "/ctt/ziyuan/gr/grbg",
                {
                  ywdl: 6553,
                  zyitem: resp,
                },
                true
              );
            } else {
              this.qlCheck(resp.rows[0], resp);
            }
          } else {
            this.$message.error("未查询到个人信息，请确认个人信息是否有效！");
          }
        });
      }
    },
    //权利检验
    qlCheck(_item, zyitem) {
      console.log("打印无权利检验注销数据:", _item);
      this.$zy_querySfql("gr", _item).then((resp) => {
        this.$bit.router.push(
          "/ctt/ziyuan/gr/grzx",
          {
            ywdl: 6548,
            zyitem: zyitem,
          },
          true
        );
      });
    },
  },
};
</script>
