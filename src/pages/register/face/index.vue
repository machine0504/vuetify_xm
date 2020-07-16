<template>
  <v-container id="wrap" fluid>
    <v-container>
      <v-container id="head">
        <v-row class="applogo1" justify="center">
          <v-img src="@/assets/applogo1.gif"></v-img>
        </v-row>
      </v-container>
      <v-container>
        <v-row no-gutters>
          <v-col cols="12" sm="6">
            <v-img class="bio_assay" src="@/assets/bio_assay_01.png"></v-img>
          </v-col>
          <v-col cols="12" sm="6" align="center" justify="center">1.点击"录制视频"朗读下面数字</v-col>
          <v-col cols="12" sm="6" align="center" justify="center">2.点击数字可更换随机数</v-col>
          <v-col cols="12" sm="6" align="center" justify="center">3.点击"录制视频"开始录制</v-col>
        </v-row>
        <v-row>
          <v-col align="center" justify="center">
            <h1 style="color:#000000;" @click="getRandomNumFn">{{randomNum.random_number}}</h1>
          </v-col>
        </v-row>
        <v-row justify="center">
          <v-btn
            class="ma-2"
            dark
            ripple
            large
            min-width="250"
            color="#64B5F6"
            @click="uploadA"
          >录制视频</v-btn>
          <input
            type="file"
            id="upload"
            ref="upload"
            @change="changeimg"
            accept="video/*"
            capture="user"
          />
        </v-row>
        <v-row cols="12">拍摄需知：</v-row>
        <v-row cols="12">
          <v-col cols="4" align="center" justify="center">
            <v-img class="bio_assay" src="@/assets/bio_assay_02.png"></v-img>眼镜不能反光
          </v-col>
          <v-col cols="4" align="center" justify="center">
            <v-img class="bio_assay" src="@/assets/bio_assay_03.png"></v-img>光线不能太暗
          </v-col>
          <v-col cols="4" align="center" justify="center">
            <v-img class="bio_assay" src="@/assets/bio_assay_04.png"></v-img>不能戴帽子
          </v-col>
        </v-row>
      </v-container>
    </v-container>
  </v-container>
</template>
<script>
/*eslint-disable*/
import { loginApi } from "../../../apis/login-login";
import { baseconf } from "../../../common/baseurl";
import Vue from "vue";
export default {
  data() {
    return {
      fileInfo: "",
      randomNum: {
        random_number: "0000",
        uuid: ""
      },
      registerData: {},
      dataBase64: ""
    };
  },
  components: {},
  created() {
    this.registerData = this.$route.query;
    this.getRandomNumFn();
  },
  methods: {
    async getRandomNumFn() {
      let data = new FormData();
      data.append("grqch", this.registerData.grqch);
      data.append("zjhm", this.registerData.zjhm);
      this.$http
        .post("/certification/getRandomNumber", data)
        .then(res => {
          this.randomNum = res;
        })
        .catch(err => {
          console.log(err);
        });
    },
    uploadA() {
      let uploadbtn = this.$refs.upload;
      uploadbtn.click();
    },
    async changeimg(e) {
      Vue.prototype.$loading.show();
      let formData = new FormData();
      formData.append("file", e.target.files[0]);
      formData.append("uuid", this.randomNum.uuid);
      let file = e.target.files[0];
      this.$http
        .post("/certification/validate_video", formData, { timeout: 60000 })
        .then(res => {
          this.registerData.smrz = 1;
          this.registerData.smrz_uuid = res.smrz_uuid;
          this.registerData.smrz_auth = res.smrz_auth;
          this.submit();
        })
        .catch(err => {
          this.registerData.smrz = 0;
          this.registerData.smrz_uuid = "";
          this.registerData.smrz_auth = "";
          this.$message.error(err);
        });
      // var reader = new FileReader()
      // reader.readAsDataURL(file)
      // reader.onload = (e2) => {
      //   this.dataBase64= e2.target.result

      // this.$http.post("/certification/validate_video4base64", {
      //     base64Data: this.dataBase64,
      //     uuid: this.randomNum.uuid
      //   },{timeout:60000})
      //   .then(res => {
      //     if(res.type == "success"){
      //       this.submit();
      //     }else{
      //       this.$message.error(res.msg);
      //     }
      //   })
      //   .catch(err => {
      //     console.log(err);
      //   });
      // }
    },
    async submit() {
      await this.$http
        .post("/v1/user/register", {
          grqch: this.registerData.grqch,
          zjlb: this.registerData.zjlb,
          zjhm: this.registerData.zjhm,
          lxdh: this.registerData.lxdh,
          dlzh: this.registerData.dlzh,
          dlmm: this.registerData.dlmm,
          smrz: this.registerData.smrz,
          smrz_uuid: this.registerData.smrz_uuid,
          smrz_auth: this.registerData.smrz_auth
        })
        .then(res => {
          this.$message.success("注册成功!");
          console.log("this.registerData")
          console.log(this.registerData)
          loginApi({ account: this.registerData.dlzh, password: this.registerData.dlmm })
            .then(res => {
              localStorage["isLogin"] = true;
              localStorage["isToken"] = res;
              let isLogin = Boolean(localStorage["isLogin"]);
              this.$store.commit("isLogin", isLogin);
              this.$store.commit("isToken", res);
              if (baseconf.sysid == "yth") {
                this.$router.push({
                  name:'index',
                  params:{
                    account: this.registerData.dlzh,
                    password: this.registerData.dlmm,
                    firstlogin: 1
                  }
                })
              } else {
                this.$router.push({
                  name:'ctt',
                  params:{
                    account: this.registerData.dlzh,
                    password: this.registerData.dlmm,
                    firstlogin: 1
                  }
                })
              }
            })
            .catch(err => {
              this.$message.error(err);
            });
        })
        .catch(err => {
          this.$message.error(err);
          console.log(err);
        });
    }
  }
};
</script>
<style scoped>
#upload {
  height: 0;
  width: 0;
  visibility: hidden;
}
#wrap {
  /* background: linear-gradient(to top, #64b5f6 10%, #b2ebf2 100%); */
  height: 100%;
}
.applogo1 {
  width: 55%;
  max-width: 250px;
  margin: 0 auto;
}
.v-input--selection-controls {
  margin-top: 0px !important;
}

.bio_assay {
  width: 55%;
  max-width: 250px;
  margin: 0 auto;
}
.testaa {
  color: #ffffff;
}
</style>