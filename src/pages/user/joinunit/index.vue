<template>
  <v-container>
    <v-card class="mx-auto" max-width="400" elevation="12">
      <v-card-text class="text--primary">
        <div>单位管理员邀请你加入</div>
        <div>{{dwqch}}，是否加入?</div>
      </v-card-text>
      <v-row justify="center">
        <v-card-actions>
          <v-btn color="indigo" class="ma-2 white--text" outlined @click="joinunit">
            <v-icon right dark>mdi-check-outline</v-icon>确认
          </v-btn>
          <v-btn color="primary" class="ma-2 white--text" outlined @click="gopage">
            <v-icon right dark>mdi-close-outline</v-icon>取消
          </v-btn>
        </v-card-actions>
      </v-row>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      userid: 0,
      dwqch:this.$route.query.dwqch
    };
  },
  async created() {
    console.log(this.$route.query)
    if (localStorage["isLogin"] === undefined) {
      // this.$router.replace(`/login?_id=1&dwid=${this.$route.query.dwid}&dwqch=${this.$route.query.dwqch}`);
      this.$router.push({
        name:'login',
        query:{
          _id:1,
          dwid:this.$route.query.dwid,
          dwqch:this.$route.query.dwqch
        }
      })
    } else {
      await this.$http.get("/v1/user/getSession").then(res => {
        this.userid = res.userid;
      });
    }
  },
  methods: {
    joinunit() {
      this.$http
        .post("/v1/user/account/bindOrg", {
          dwxh: this.$route.query.dwid,
          grxh: this.userid|this.$route.query.userid
        })
        .then(res => {
          console.log(res);
          this.$router.replace(`/user/myunit?dwxh=${this.$route.query.dwid}`)
        });
    },
    gopage(){
      this.$router.replace('/index')
    }
  }
};
</script>