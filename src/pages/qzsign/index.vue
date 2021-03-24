<template>
  <v-container>
    <!-- <img :src="src" alt=""> -->
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col cols="12" sm="6">
          <v-text-field
            prepend-icon="mdi-domain"
            label="单位全称"
            color="#9575cd"
            v-model="dwmc"
            :rules="rules"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6">
          <v-text-field
            prepend-icon="mdi-badge-account-horizontal-outline"
            label="统一社会信用代码"
            color="#9575cd"
            v-model="tyshdm"
            :rules="rules1"
            maxlength="18"
            :counter="18"
          ></v-text-field>
        </v-col>
        <v-col>
          <v-text-field
            prepend-icon="mdi-account"
            label="法人名称"
            color="#9575cd"
            v-model="szxm"
            :rules="rules"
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
        <span style="font-size: 18px; color: orange">公章预览</span>
        <v-divider></v-divider>
      </div>
      <v-row align="center" justify="center">
        <v-img
          :src="'data:image/jpeg;base64,'+dwgz"
          style="max-width: 300px; max-height: 500px; margin-bottom: 15px"
        ></v-img>
      </v-row>
      <div style="margin: 20px 0">
        <span style="font-size: 18px; color: orange">私章预览</span>
        <v-divider></v-divider>
      </div>
      <v-row align="center" justify="center">
        <v-img
          :src="'data:image/jpeg;base64,'+dwsz"
          style="max-width: 300px; max-height: 500px; margin-bottom: 15px"
        ></v-img>
      </v-row>
      <v-btn
        color="primary"
        @click="resubmit"
        style="width: 80%; margin-left: 10%; font-size: 18px"
        large
        >重新制作</v-btn
      >
      <!-- <v-btn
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
      > -->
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
        >确认提交</v-btn
      >
    </div>
    <v-row justify="center">
      <v-dialog v-model="dialog" persistent max-width="600px">
        <v-card v-if="isSign">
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
              上传
            </v-btn>
          </v-card-actions>
        </v-card>
        <v-card v-if="!isSign">
          <v-card-title>
            <span class="headline">请输入证书密码</span>
          </v-card-title>
          <v-card-text>
            <v-container>
              <v-form ref="form" lazy-validation v-model="valid">
                <v-row>
                  <v-col cols="12">
                    <v-text-field
                      dense
                      prepend-icon="mdi-lock"
                      label="证书密码"
                      :maxlength="18"
                      color="#9575cd"
                      :rules="rules"
                      :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'"
                      :type="pasShow ? 'text' : 'password'"
                      @click:append="pasShow = !pasShow"
                      v-model="password"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-form>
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
              @click="SignTest"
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
      dwgz: "",
      dwsz: "",
      dwmc: "",
      tyshdm: "",
      szxm: "",
      valid: true,
      rules: [(v) => !!v || "不能为空"],
      rules1: [
        (v) => !!v || "不能为空",
        (v) => v.length === 18 || "长度不正确",
      ],
      submitShow: false,
      dialog: false,
      filename: "",
      files: {},
      dwid: "",
      isSign: true,
      pasShow: false,
      password: "",
    };
  },
  created() {
    this.dwid = JSON.parse(localStorage.getItem("_userinfo")).dwinfo.dwid;
    this.dwmc = JSON.parse(localStorage.getItem("_userinfo")).dwinfo.dwqch;
    this.tyshdm = JSON.parse(localStorage.getItem("_userinfo")).dwinfo.zjhm;
  },
  methods: {
    submit() {
      if (this.$refs.form.validate()) {
        this.$http
          .get(
            `/seal/download?cont=${this.dwmc}&num=${this.tyshdm}&szxm=${this.szxm}&dwid=${this.dwid}`
          )
          .then((res) => {
            console.log(res);
            this.submitShow = true;
            this.dwgz = res.data.dwgz;
            this.dwsz = res.data.dwsz;
          });
      }
    },
    resubmit() {
      this.submitShow = false;
    },
    diaShow() {
      // this.dialog = true;
      // this.isSign = true;
      this.$http.post('/adiAllPost/dsj-dzyq-xzqyyztp',{
        orgCode:this.tyshdm,
        orgName:this.dwmc,
        imgBase64:this.dwgz,
        width:80,
        height:80,
        adiMethod:"post",
        alias:this.dwmc,
      }).then(res=>{
        console.log(res)
      })
    },
    beforeUpload(file) {
      if (file) {
        console.log(file);
        this.files = file;
        this.filename = file.name;
      }
    },
    SignTest() {
      if (this.$refs.form.validate()) {
        this.$bit.router.push("/pdf-view", {
          pdfUrl: encodeURIComponent(
            window.baseConfig.baseUrl +
              `/seal/result?dwid=${this.dwid}&password=${this.password}`
          ),
        });
      }
    },
    uploadFile() {
      if (this.filename === "") {
        this.$confirm("请选择要上传的文件.014MDX", [
          {
            text: "知道了",
          },
        ]);
      } else {
        if (
          this.filename.split(".")[1] === "p12" ||
          this.filename.split(".")[1] === "cer"
        ) {
          let fileFormData = new FormData();
          fileFormData.append("file", this.files);
          fileFormData.append("dwid", this.dwid);
          this.$http.post("/seal/upload", fileFormData).then((res) => {
            this.$confirm("上传成功！是否试签.014MDX", [
              {
                text: "否",
                onPress: () => {
                  this.$router.replace("/index");
                },
              },
              {
                text: "是",
                onPress: () => {
                  this.isSign = false;
                },
              },
            ]);
          });
        } else {
          this.$confirm("文件格式只支持p12/cer.014MDX", [
            {
              text: "知道了",
            },
          ]);
        }
      }
    },
  },
};
</script>