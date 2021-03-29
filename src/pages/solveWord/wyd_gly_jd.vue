<template>
  <v-container id="content">
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col cols="12" sm="12">
          <v-textarea
            dense
            auto-grow
            :disabled="sfyx"
            label="问题内容"
            color="#9575cd"
            v-model="wt"
            rows="1"
            prepend-icon="mdi-comment-question"
          ></v-textarea>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12" sm="4">
          <v-text-field
            dense
            :disabled="sfyx"
            color="#9575cd"
            label="重要度"
            v-model="zyd"
            prepend-icon="mdi-alert-box-outline"
          ></v-text-field>
        </v-col>

        <v-col cols="12" sm="4">
          <v-text-field
            dense
            :disabled="sfyx"
            color="#9575cd"
            label="完成率"
            v-model="wcl"
            prepend-icon="mdi-label-percent"
          ></v-text-field>
        </v-col>

        <v-col cols="12" sm="4">
          <v-text-field
            dense
            :disabled="sfyx"
            color="#9575cd"
            label="评价"
            v-model="pj"
            prepend-icon="mdi-chat-processing"
          ></v-text-field>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12" sm="12">
          <v-textarea
            dense
            auto-grow
            label="解答内容"
            color="#9575cd"
            v-model="jd"
            rows="1"
            prepend-icon="mdi-border-color"
          ></v-textarea>
        </v-col>
      </v-row>

      <v-row> </v-row>

      <v-row justify="center" align="center">
        <v-btn
          class="ma-2"
          color="#64b5f6"
          dark
          ripple
          large
          min-width="250"
          @click="jdFn"
        >
          解答问题
        </v-btn>
      </v-row>
    </v-form>
  </v-container>
</template>

<script>
import moment from "moment";
export default {
  name: "wyd_gly_jd",
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      versionType: window.baseConfig.versionType,
      valid: true,
      wt: "",
      wcl: "",
      pj: "",
      zyd: "",
      jd:"",
      sfyx: false,
      wclrules: [(v) => !!v || "完成率不能为空"],
      pjrules: [(v) => !!v || "评价不能为空"],
      wydinfo: {},
    };
  },
  async mounted() {
    this.wydinfo = this.$route.query.wydinfo;
    console.log(this.wydinfo);
    await this.init();
  },
  methods: {
    async init() {
      this.wt = this.wydinfo.wt;
      this.zyd = this.wydinfo.zyd;
      this.wcl = this.wydinfo.wcl;
      this.pj = this.wydinfo.pj;
      this.jd = this.wydinfo.jd;
      this.sfyx = true;
    },
    //提交解答
    async jdFn() {
      this.wydinfo.jd = this.jd;
      this.wydinfo.jdsj = new moment().format("YYYY-MM-DD HH:mm:ss");

      await this.$http
        .post("/wyd/updateWydNotSupportNullEmptyString", this.wydinfo)
        .then(async (res) => {
          console.log(res);
          await this.$message.success("提交解答成功!", 3000);
          this.$bit.router.push("/wyd_gly_list");
        });
    },
  },
};
</script>

<style scoped>
</style>