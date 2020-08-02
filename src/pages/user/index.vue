<template>
  <div id="content">
    <v-img :aspect-ratio="16/9" :src="src" height="150">
      <v-row align="end" class="lightbox white--text pa-2 fill-height">
        <v-col>
          <div class="subheading" style="font-size:22px">欢迎您！{{grqch}}</div>
          <div style="font-size:16px">当前角色:{{dqjs}}</div>
        </v-col>
      </v-row>
    </v-img>
    <v-list shaped>
      <v-list-item-group color="primary">
        <v-list-item v-for="(item, i) in items" :key="i" :to="item.to">
          <v-list-item-icon>
            <v-icon v-text="item.icon" color="info"></v-icon>
          </v-list-item-icon>
          <v-list-item-content v-if="item.text==='退出登录'" @click="logout">
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
		  
		  <v-list-item-content v-else-if="item.text==='个人变更'" @click="go_detail(1)">
		    <v-list-item-title v-text="item.text"></v-list-item-title>
		  </v-list-item-content>
		  
		  <v-list-item-content v-else-if="item.text==='个人注销'" @click="go_detail(2)">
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
import {zy_query} from '@/apis/ctt-yw/zy.js'
export default {
  data: () => ({
    src: require("../../assets/buyInBg.png"),
    items: [],
    //单位信息修改参数
    grqch: "",
    dqjs:""
  }),
  async created() {
    //配置菜单
    if (baseconf.client == "tls") {
      this.items = [
        { text: "返回首页", icon: "mdi-home", to: "/index" },
        { text: "我的单位", icon: "mdi-account", to: "/user/myunit" },
        { text: "我的家庭", icon: "mdi-home-analytics", to: "/user/myhome" },
        { text: "我的房屋", icon: "mdi-cup-water", to: "/user/tranfer" },
        { text: "切换角色", icon: "mdi-meditation", to: "/user/swtichroles" },
      ];
    } else if (baseconf.client == "amazon") {
      this.items = [
        { text: "返回首页", icon: "mdi-home", to: "/index" },
        { text: "修改密码", icon: "mdi-lock", to: "/user/resetpassword" },
        {
          text: "修改手机",
          icon: "mdi-tablet-android",
          to: "/user/resetmobile",
        },
		{ text: "个人变更", icon: "mdi-account", to: "" },
		{ text: "个人注销", icon: "mdi-account", to: "" },
        { text: "我的单位", icon: "mdi-account", to: "/user/myunit" },
        { text: "我的家庭", icon: "mdi-home-analytics", to: "/user/myhome" },
        {
          text: "我的房屋",
          icon: "mdi-folder-home-outline",
          to: "/user/tranfer",
        },
        { text: "切换角色", icon: "mdi-meditation", to: "/user/swtichroles" },
        { text: "退出登录", icon: "mdi-handball", to: "" },
      ];
    } else {
      this.$message.error("配置文件出错!");
    }
    if (baseconf.sysid !== "yth") {
      this.items[0].to = "/ctt";
    }
    if (!this.$system()) {
      this.src = require("../../assets/userbg.jpg");
    }
    if (localStorage["isToken"] !== undefined) {
      await this.$http.get("/v1/user/getSession").then((res) => {
        this.grqch = res.userinfo.grqch;
        this.dqjs=res.dqdwlb[0].dwlb
        //超级管理员
        if (res.userinfo.grxh === 1) {
          this.items.push({
            text: "管理设置",
            icon: "mdi-youtube-studio",
            to: "/user/setting",
          });
        }
      });
      //特殊用户切换角色 --amazon
      await this.$http
        .get("/restGridController/getAllGridData?_code=202007050001")
        .then((res) => {
          if (res.length > 0) {
            this.items.push(
              {
                text: "切换账号",
                icon: "mdi-account-search",
                to: "/user/swtichuser",
              }
            );
          }
        });
    } else {
      this.$router.push("/");
    }
  },
  methods: {
    //退出登录
    logout() {
      this.$confirm("确定要退出登录?", [
        {
          text: "取消",
          onPress: () => {},
        },
        {
          text: "确定",
          onPress: () => {
            //清除后台token
            let tempSelectList = this.$bit.storage.getItem("tempSelectList");
            this.$http.get("/sys/login/logout").then((res) => {
              localStorage.clear();
              sessionStorage.clear();
              if (tempSelectList) {
                this.$bit.storage.setItem("tempSelectList", tempSelectList);
              }
              this.$router.push("/login");
            });
          },
        },
      ]);
    },
	//注销
	go_detail(value){
		let grxh = JSON.parse(this.$bit.storage.getItem('_userinfo')).grxh
		let postData = {}
		if(grxh){
			postData.grxh = grxh
			postData.issfyx = "1"
			zy_query('gr',postData).then(resp => {
				if(resp && resp.rows && resp.rows.length>0){
					if(value==1){
						this.$bit.router.push("/ctt/ziyuan/gr/grbg",{
							ywdl:6553,
							zyitem:resp,
						},true)
					}else{
						this.qlCheck(resp.rows[0],resp)
					}
				}else{
					this.$message.error("未查询到个人信息，请确认个人信息是否有效！")
				}
			})
		}
	},
	//权利检验
	qlCheck(_item,zyitem){
		console.log('打印无权利检验注销数据:',_item)
		this.$zy_querySfql("gr",_item).then(resp => {
			this.$bit.router.push("/ctt/ziyuan/gr/grzx",{
				ywdl:6548,
				zyitem:zyitem,
			},true)
		});
	}
  },
};
</script>

