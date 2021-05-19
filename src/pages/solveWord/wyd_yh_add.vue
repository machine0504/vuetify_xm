<template>
  <v-container id="content">
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col cols="12" sm="12">
          <v-textarea
            dense
            label="问题内容"
            color="#9575cd"
            v-model="wt"
            :rules="wtrules"
            prepend-icon="mdi-comment-question"
            rows="10"
            :disabled="curpagetype=='detail'"
          ></v-textarea>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" sm="12">
          <v-textarea
            dense
            auto-grow
            label="问题原因"
            color="#9575cd"
            v-model="wtyy"
            :rules="wtrules"
            prepend-icon="mdi-comment-question"
            rows="1"
            :disabled="curpagetype=='detail'"
          ></v-textarea>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" sm="12">
          <v-select
            dense
            :items="['重要紧急', '重要不急', '不重要紧急', '不重要不紧急']"
            color="#9575cd"
            label="重要度"
            v-model="zyd"
            :rules="zydrules"
            prepend-icon="mdi-alert-box-outline"
            :disabled="curpagetype=='detail'"
          ></v-select>
        </v-col>
      </v-row>

      <v-row v-if="curpagetype=='detail'">
        <v-col cols="12" sm="12">
          <v-text-field
              dense
              :disabled="true"
              color="#9575cd"
              label="解答时间"
              v-model="jdsj"
              prepend-icon="mdi-book-clock-outline"
          ></v-text-field>
        </v-col>
      </v-row>

      <v-row v-if="curpagetype=='detail'">
        <v-col cols="12" sm="12">
          <v-textarea
              dense
              label="解答内容"
              color="#9575cd"
              v-model="jd"
              prepend-icon="mdi-book-edit-outline"
              rows="8"
              :disabled="curpagetype=='detail'"
          ></v-textarea>
        </v-col>
      </v-row>



      <v-row justify="center" align="center">
        <v-btn
          class="ma-2"
          color="#64b5f6"
          dark
          ripple
          large
          min-width="250"
          @click="addOrEditQuestions"
          display="none"
          v-if="curpagetype != 'detail'"
        >
          {{ buttonName }}
        </v-btn>
      </v-row>

    </v-form>
  </v-container>
</template>

<script>
import moment from "moment";
export default {
  name: "wyd_yh_add",
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      versionType: window.baseConfig.versionType,
      valid: true,
      wt: "",
      zyd: "",
      wtyy: "",
      wtrules: [(v) => !!v || "问题不能为空"],
      zydrules: [(v) => !!v || "重要度不能为空"],
      buttonName: "提交问题",
      curpagetype: "add",
      jdsj:'',//解答时间
      jd:'',//解答内容
      wydinfo: {},
    };
  },
  async mounted() {
    this.curpagetype = this.$route.query.type;
    if (this.curpagetype == "edit") {
      this.buttonName = "修改问题";
      this.wydinfo = this.$route.query.wydinfo;
      this.wt = this.wydinfo.wt;
      this.zyd = this.wydinfo.zyd;
      this.wtyy = this.wydinfo.wtyy;
    }

    if(this.curpagetype == 'detail'){
      this.wydinfo = this.$route.query.wydinfo;
      this.wt = this.wydinfo.wt;
      this.zyd = this.wydinfo.zyd;
      this.wtyy = this.wydinfo.wtyy;
      this.jdsj = this.wydinfo.jdsj;
      this.jd = this.wydinfo.jd;
      this.jdsj = this.nvlStr(this.jdsj,'等待解答中')
      this.jd = this.nvlStr(this.jdsj,'等待解答中')
    }
  },
  methods: {
    nvlStr(str,text){
      if(str==null || str == ''){
        return text
      }
      return str
    },
    async addOrEditQuestions() {
      if (this.curpagetype == "edit") {
        if (this.$refs.form.validate()) {
          //修改问题
          this.wydinfo.wt = this.wt;
          this.wydinfo.zyd = this.zyd;
          this.wydinfo.wtyy = this.wtyy;

          await this.$http
              .post("/wyd/updateWydNotSupportNullEmptyString", this.wydinfo)
              .then(async (res) => {
                console.log(res);
                await this.$message.success("修改问题成功!", 3000);
                this.$bit.router.push("/wyd_yh_list");
              });
        }
      } else {
        if (this.$refs.form.validate()) {
          //新增问题
          let params = {
            txsj: new moment().format("YYYY-MM-DD HH:mm:ss"),
            txrxh: this.grInfo.grxh,
            wt: this.wt,
            zyd: this.zyd,
            wtyy: this.wtyy,
          };

          await this.$http.post("/wyd/saveWyd", params).then(async (res) => {
            console.log(res);
            if (res.xh != null && res.xh != "") {
              await this.$message.success("提交问题成功!", 3000);
              this.$bit.router.push("/wyd_yh_list");
            }
          });
        }
      }
    },
  },
};
</script>

<style scoped>
</style>