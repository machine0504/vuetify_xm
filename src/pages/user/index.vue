<template>
  <div id="content">
    <v-img :aspect-ratio="16/9" src="../../assets/buyInBg.png" :height="height">
      <v-row align="end" class="lightbox white--text pa-2 fill-height">
        <v-col>
          <div class="subheading">欢迎您！王小天</div>
          <div class="body-1">账号:18483691452</div>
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
          <v-list-item-content>
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list-item-group>
    </v-list>
  <v-container>
    <upload></upload>
  </v-container>
  </div>
</template>

<script>
import upload from '../../components/uploads/index'
export default {
  data: () => ({
    items: [
            {text:"返回首页",icon:"mdi-home",to:"/index"},
      { text: "修改密码", icon: "mdi-lock", to: "/user/resetpassword" },
      { text: "个人资料", icon: "mdi-account", to: "/user/userinfo" },
      { text: "修改手机", icon: "mdi-tablet-android", to: "/user/resetmobile" },
      { text: "退出登录", icon: "mdi-handball", to: "/user/logout" }
    ],
    height:150
  }),
  created(){
    if(!this.$system()){
      this.height=300
    }
  },
  components:{
    upload
  }
};
</script>

<style scoped>
/* #content{
  width: 100%;
  max-width: 700px;
  margin: 0 auto;
} */
</style>