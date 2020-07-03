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
      <v-list-item-group color="primary">
        <v-list-item v-for="(item, i) in items" :key="i" :to="item.to">
          <v-list-item-icon>
            <v-icon v-text="item.icon" color="info"></v-icon>
          </v-list-item-icon>
          <v-list-item-content v-if="i===7" @click="logout">
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
          <v-list-item-content v-else>
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list-item-group>
    </v-list>
  </div>
</template>

<script>
/*eslint-disable*/
import { baseconf } from "../../common/baseurl";
export default {
  data: () => ({
    src: require("../../assets/buyInBg.png"),
    items: [],
    height: 150,
    data: [],
    terms: false,
    forms: false,
    isbind: true,
    //单位信息修改参数
    dwqch: "",
    zjhm: "",
    grqch: "",
    lxdh: "",
    dwinfo: {}
  }),
  created() {
	  //配置菜单
	  if(baseconf.login=='wanshitong'){
		  this.items=[
			  { text: "返回首页", icon: "mdi-home", to: "/index" },
			  { text: "我的单位", icon: "mdi-account", to: "/user/myunit" },
			  { text: "我的家庭", icon: "mdi-home-analytics", to: "/user/myhome" },
			  { text: "我的业务", icon: "mdi-chart-line", to: "/list?code=gRLbList" },
			  { text: "联动过户", icon: "mdi-cup-water", to: "/user/tranfer" }
		  ]
	  }else if(baseconf.login=='amazon'){
		  this.items=[
			  { text: "返回首页", icon: "mdi-home", to: "/index" },
			  { text: "修改密码", icon: "mdi-lock", to: "/user/resetpassword" },
			  { text: "修改手机", icon: "mdi-tablet-android", to: "/user/resetmobile" },
			  { text: "我的单位", icon: "mdi-account", to: "/user/myunit" },
			  { text: "我的家庭", icon: "mdi-home-analytics", to: "/user/myhome" },
			  { text: "我的业务", icon: "mdi-chart-line", to: "/list?code=gRLbList" },
			  { text: "联动过户", icon: "mdi-cup-water", to: "/user/tranfer" },
			  { text: "退出登录", icon: "mdi-handball", to: "" }
		  ]
	  }else{
		  this.$message.error('配置文件出错!');
	  }
    if (baseconf.sysid !== "yth") {
      this.items[0].to = "/ctt";
    }
    if (!this.$system()) {
      this.src = require("../../assets/userbg.jpg");
    }
    if (localStorage["isToken"] !== undefined) {
      this.$http.get("/v1/user/getSession").then(res => {
        console.log(res);
        this.dwinfo = res.dwinfo;
        this.grqch = res.userinfo.grqch;
        this.lxdh = res.userinfo.lxdh;
        if (res.dwinfo === undefined) {
          this.isbind = false;
        } else {
          this.data.push(res.dwinfo);
        }
      });
    } else {
      this.$router.push("/");
    }
  },
  methods: {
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

