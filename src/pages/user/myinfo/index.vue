<template>
  <v-container fluid>
    <span
      style="
        color: #f0ad4e;
        font-size: 16px;
        margin-bottom: 8px;
        display: bolck;
      "
      >如信息不全、不完整,请完善</span
    >
    <v-card class="mx-auto">
      <v-card-text class="text--primary">
        <v-form ref="form" lazy-validation v-model="valid">
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                dense
                prepend-icon="mdi-wechat"
                label="微信号"
                color="#9575cd"
                :rules="Wxnorules"
                v-model="wxno"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-textarea
                dense
                prepend-icon="mdi-google-maps"
                label="联系地址"
                color="#9575cd"
                v-model="dz"
                :rules="Lxdzrules"
                auto-grow
                rows="1"
              ></v-textarea>
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="success" @click="saveData">保存</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      Wxnorules: [(v) => !!v || "微信号不能为空"],
      Lxdzrules: [(v) => !!v || "联系地址不能为空"],
      wxno: "",
      dz: "",
      valid: true,
    };
  },
  async created() {
    this.$http
      .get(`/v1/user/getGrByGrxh?grxh=${this.grInfo.grxh}`)
      .then((res) => {
        console.log(res);
        //单点登录 如果有这些信息则跳回主页
        if (res.wxno && res.dz && sessionStorage.getItem("thirdLogin")) {
          sessionStorage.removeItem("thirdLogin")
          this.$router.replace("/index");
        } else {
          this.wxno = res.wxno;
          this.dz = res.dz;
        }
      });
  },
  methods: {
    async saveData() {
      if (this.$refs.form.validate()) {
        await this.$http
          .post("/v1/user/changeUserInfo", {
            grxh: this.grInfo.grxh,
            wxno: this.wxno,
            dz: this.dz,
          })
          .then((res) => {
            this.$confirm("修改成功", [
              {
                text: "知道了",
                onPress: () => {
                  this.$router.replace("/index");
                },
              },
            ]);
          });
      }
    },
  },
};
</script>