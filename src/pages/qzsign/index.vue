<template>
  <v-container>
    <!-- <img :src="src" alt=""> -->
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col cols="12" sm="6">
          <v-text-field
            prepend-icon="mdi-domain"
            label="单位名称"
            color="#9575cd"
            v-model="dwmc"
            :rules="rules"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6">
          <v-text-field
            prepend-icon="mdi-alpha-m-box-outline"
            label="13位防伪码"
            color="#9575cd"
            v-model="fwm"
            :rules="rules"
            maxlength="13"
            :counter="13"
          ></v-text-field>
        </v-col>
      </v-row>
    </v-form>
    <v-btn
      color="green"
      @click="submit"
      style="width: 80%; color: #fff; margin-left: 10%; font-size: 18px"
      large
      :disabled="submitShow"
      >提交</v-btn
    >
    <div v-if="submitShow">
      <div style="margin: 20px 0">
        <span style="font-size: 18px; color: orange">签章预览</span>
        <v-divider></v-divider>
      </div>
      <v-row align="center" justify="center">
        <v-img :src="src" style="max-width: 500px; max-height: 500px"></v-img>
      </v-row>
      <v-btn
        color="primary"
        @click="resubmit"
        style="width: 80%; margin-left: 10%; font-size: 18px"
        large
        >重新制作</v-btn
      >
      <v-btn
        color="green"
        style="
          width: 80%;
          margin-left: 10%;
          color: #fff;
          font-size: 18px;
          margin-top: 20px;
        "
        large
        @click="diaShow"
        >确认并提交数字证书</v-btn
      >
    </div>
    <v-row justify="center">
      <v-dialog v-model="dialog" persistent max-width="600px">
        <v-card>
          <v-card-title>
            <span class="headline">需要上传的数字证书</span>
          </v-card-title>
          <v-card-text>
            <v-container>
              <v-row>
                <v-col cols="12">
                  <v-file-input
                    label="证书上传"
                    show-size
                    @change="beforeUpload"
                  ></v-file-input>
                </v-col>
              </v-row>
            </v-container>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              color="red darken-1"
              text
              @click="dialog = false"
              large
              style="font-size: 18px"
            >
              取消
            </v-btn>
            <v-btn
              color="green darken-1"
              text
              @click="uploadFile"
              large
              style="font-size: 18px"
            >
              确认
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      src: "",
      dwmc: "",
      fwm: "",
      valid: true,
      rules: [(v) => !!v || "不能为空"],
      submitShow: false,
      dialog: false,
      filename: "",
      files: {},
      dwid: "",
    };
  },
  created() {
    this.dwid = JSON.parse(localStorage.getItem("_userinfo")).dwinfo.dwid;
    console.log(this.dwid)
  },
  methods: {
    submit() {
      if (this.$refs.form.validate()) {
        this.$http
          .get(`/download?cont=${this.dwmc}&num=${this.fwm}&dwid=${this.dwid}`)
          .then((res) => {
            //console.log(res);
            this.submitShow = true;
            this.src = "data:image/jpeg;base64," + res;
          });
      }
    },
    resubmit() {
      this.submitShow = false;
    },
    diaShow() {
      this.dialog = true;
    },
    beforeUpload(file) {
      this.files = file;
      this.filename = file.name;
    },
    uploadFile() {
      if (this.filename === "") {
        this.$confirm("请选择要上传的文件！", [
          {
            text: "知道了",
          },
        ]);
      } else {
        let fileFormData = new FormData();
        fileFormData.append("file", this.files);
        fileFormData.append("dwid", this.dwid);
        this.$http.post("/upload", fileFormData).then((res) => {
          this.$confirm("上传成功！", [
            {
              text: "知道了",
              onPress: () => {
                this.$router.replace("/index");
              },
            },
          ]);
        });
        // let requestConfig = {
        //   headers: {
        //     "Content-Type": "multipart/form-data",
        //   },
        // };
      }
    },
  },
};
</script>