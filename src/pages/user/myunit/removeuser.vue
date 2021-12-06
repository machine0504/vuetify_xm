<template>
  <v-container>
    <v-banner single-line>
      <v-icon slot="icon" color="warning" size="36">
        mdi-wifi-strength-alert-outline
      </v-icon>
      请审核管理员移除成员信息!
    </v-banner>
    <v-row>
      <v-col>
        <span>管理员:{{ dqgrqch }}</span>
      </v-col>
    </v-row>
    <v-divider></v-divider>
    <v-row>
      <v-col>
        <span>将移除成员:{{ grqch }}</span>
      </v-col>
    </v-row>
    <v-divider></v-divider>
    <v-row justify="space-around" style="margin-top: 20px">
      <v-btn color="red" style="color: #fff" @click="refuse">不同意</v-btn>
      <v-btn color="green" style="color: #fff" @click="agree">同意</v-btn>
    </v-row>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      grxh: "",
      dqgrqch: "",
      grqch: "",
      fddbrzjhm: "",
      fddwtogether: "",
      yhdwfzr: "",
    };
  },
  created() {
    if (this.$route.query.yhdwfzr) {
      this.grxh = this.$route.query.grxh;
      this.dqgrqch = this.$route.query.dqgrqch;
      this.grqch = this.$route.query.grqch;
      this.yhdwfzr = this.$route.query.yhdwfzr;
      let zjhm = JSON.parse(localStorage.getItem("_userinfo")).zjhm;
      if (zjhm != this.yhdwfzr) {
        this.$confirm("请单位负责人审核.014MDX", [
          {
            text: "知道了",
            onPress: () => {
              this.$router.replace("/index");
            },
          },
        ]);
      }
    } else {
      this.grxh = this.$route.query.grxh;
      this.dqgrqch = this.$route.query.dqgrqch;
      this.grqch = this.$route.query.grqch;
      this.fddbrzjhm = this.$route.query.fddbrzjhm;
      this.fddwtogether = this.$route.query.fddwtogether;
      let grxh = JSON.parse(localStorage.getItem("_userinfo")).grxh;
      if (grxh != this.fddbrzjhm) {
        if (grxh != this.fddwtogether) {
          this.$confirm("请法定代表人审核.014MDX", [
            {
              text: "知道了",
              onPress: () => {
                this.$router.replace("/index");
              },
            },
          ]);
        }
      }
    }
  },
  methods: {
    refuse() {
      this.$router.replace("/index");
    },
    agree() {
      this.$http
        .post("/organization/management/removeUser", {
          grxh: this.grxh,
        })
        .then((res) => {
          this.$confirm("删除成功", [
            {
              text: "知道了",
              onPress: () => {
                this.$router.replace("/index");
              },
            },
          ]);
        });
    },
  },
};
</script>
