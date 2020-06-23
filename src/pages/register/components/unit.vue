<template>
  <v-container id="content">
    <v-row justify="center">
      <v-btn class="mx-2" fab dark large color="#64B5F6" min-width="100" min-height="100" depressed>
        <v-icon dark x-large>mdi-camera-outline</v-icon>
      </v-btn>
    </v-row>
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-account-outline"
            dark
            placeholder="请输入姓名"
            color="#9575cd"
            :rules="Namerules"
            v-model="grqch"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-badge-account-horizontal-outline"
            dark
            placeholder="请输入身份证号"
            maxlength="18"
            :counter="18"
            clearable
            color="#9575cd"
            :rules="Idrules"
            @blur="IdcardTest"
            v-model="Idcard"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-tablet-android"
            dark
            placeholder="请输入手机号"
            color="#9575cd"
            maxlength="11"
            :counter="11"
            :rules="Mobilerules"
            v-model="lxdh"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6" style="display:flex">
          <v-text-field
            dense
            prepend-icon="mdi-whatsapp"
            dark
            placeholder="请输入验证码"
            color="#9575cd"
            style="width:60%"
            v-model="code"
            :rules="Cardrules"
            :maxlength="6"
            :counter="6"
          ></v-text-field>
          <!-- 验证码的按钮 -->
          <v-btn
            depressed
            :disabled="!check_phone || !canSendCode"
            color="#64B5F6"
            dark
            ripple
            @click="sendCode"
          >{{noteCodeText}}</v-btn>
        </v-col>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-lock"
            dark
            placeholder="请输入登录密码"
            :maxlength="18"
            color="#9575cd"
            :rules="Pasrules"
            :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'"
            :type="pasShow ? 'text' : 'password'"
            @click:append="pasShow = !pasShow"
            v-model="dlmm"
          ></v-text-field>
        </v-col>
        <!-- <v-col cols="12" sm="6">
          <v-autocomplete
            v-model="model"
            :items="items"
            :loading="isLoading"
            :search-input.sync="search"
            color="white"
            hide-no-data
            hide-selected
            item-text="Description"
            item-value="API"
            placeholder="请输入单位名称,无则忽略"
            prepend-icon="mdi-domain"
            dark
            dense
            flat
            cache-items
          ></v-autocomplete>
        </v-col>-->
      </v-row>

      <v-row justify="center" align="center">
        <v-checkbox
          v-model="checkbox"
          :rules="[v => !!v || '请同意注册相关协议']"
          required
          dark
          color="green"
        >
          <template v-slot:label>
            <div @click.stop>
              是否同意?
              <a href="javascript:;" @click.stop="seeAgreement">一体化平台协议</a>
            </div>
          </template>
        </v-checkbox>
      </v-row>
    </v-form>
    <v-row justify="center">
      <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="goPage">
        注册
        <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
      </v-btn>
    </v-row>
    <v-row justify="center">
      <v-btn text dark to="/login">已有帐号去登录</v-btn>
    </v-row>
  </v-container>
</template>
<script>
/*eslint-disable*/
export default {
  data() {
    return {
      content: "",
      Idcard: "",
      grqch: "",
      lxdh: "",
      dlmm: "",
      uuid: "",
      code: "",
      noteCodeText: "点击获取", //获取验证码按钮的文字
      timer: null, //短信验证码的定时器
      terms: false,
      pasShow: false,
      checkbox: false,
      valid: true,
      items: [],
      Idrules: [
        v => !!v || "身份证不能为空",
        v =>
          /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "身份证格式不正确"
      ],
      Namerules: [v => !!v || "姓名不能为空"],
      Mobilerules: [
        v => !!v || "手机号不能为空",
        v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
      ],
      Cardrules: [v => !!v || "验证码不能为空"],
      Pasrules: [
        v => !!v || "密码不能为空",
        v => (v && v.length <= 18 && v.length >= 6) || "密码长度6-18位"
      ],
      isLoading: false,
      model: null,
      dwxh: 0,
      search: null,
      timer: ""
    };
  },
  computed: {
    //检查手机号是否输入正确或后台验证手机号是否能够注册
    check_phone() {
      return /^1[3456789]\d{9}$/.test(this.lxdh);
    },
    //检查能否发送短信验证码
    canSendCode() {
      return this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取";
    },
    allValidate() {
      return false;
    }
  },
  watch: {
    // search(val) {
    //   val && val !== this.model && this.selectUnit(val);
    // }
  },
  methods: {
    seeAgreement() {
      this.$router.replace("/agreement?id=1");
    },
    // selectUnit(v) {
    //   console.log(v);
    //   if (this.timer) {
    //     clearTimeout(this.timer);
    //   }
    //   this.timer = setTimeout(() => {
    //     this.$http
    //       .post("/organization/query", {
    //         dwqch: v
    //       })
    //       .then(res => {
    //         console.log(res);
    //         this.items = [];
    //         for (let i in res) {
    //           this.items.push(
    //             `${res[i].dwqch}  序号:${res[i].dwxh}  证件号:${res[i].zjhm}`
    //           );
    //         }
    //         this.loading = true;
    //       });
    //     clearTimeout(this.timer);
    //   }, 2000);
    // },
    goPage() {
      // if (this.model !== null) {
      //   this.dwxh = this.model.replace(/\s+/g, "");
      //   this.dwxh = this.dwxh.match(/序号:(\S*?)证件/)[1];
      //   console.log(this.dwxh);
      // }

      // if (this.$refs.form.validate()) {
      //   this.$http
      //     .post("/v1/user/register", {
      //       grqch: this.grqch,
      //       zjlb: "居民身份证",
      //       zjhm: this.Idcard,
      //       lxdh: this.lxdh,
      //       dlzh: this.lxdh,
      //       dlmm: this.dlmm,
      //     })
      //     .then(res => {
      //       this.$router.replace("/index");
      //     })
      //     .catch(err => {
      //       console.log(err);
      //     });
      if (this.$refs.form.validate()) {
        this.$http
          .post("/v1/user/register/validateCode", {
            uuid: this.uuid,
            phone: this.lxdh,
            code: this.code
          })
          .then(res => {
            console.log(res);
            this.$router.push({
              path: "/registerFace",
              query: {
                grqch: this.grqch,
                zjlb: "居民身份证",
                zjhm: this.Idcard,
                lxdh: this.lxdh,
                dlzh: this.lxdh,
                dlmm: this.dlmm
              }
            });
          });
      }
    },
    IdcardTest() {
      this.$http
        .post(
          "/v1/user/register/exist",
          {
            type: "idcard",
            data: this.Idcard
          },
          { bitload: false }
        )
        .then(res => {
          console.log(res);
          this.errMsg = res;
        })
        .catch(err => {
          console.log(err);
        });
    },
    //发生验证码
    sendCode() {
      if (this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取") {
        //倒计时
        let num = 60;
        this.noteCodeText = num + "秒";
        this.timer = setInterval(() => {
          --num;
          if (num > 0) {
            let numStr = num > 9 ? num + "" : "0" + num;
            this.noteCodeText = numStr + "秒";
          } else {
            clearInterval(this.timer);
            this.noteCodeText = "重新获取";
          }
        }, 1000);
        this.$http
          .post("/v1/user/register/sendCode", {
            phone: this.lxdh
          })
          .then(res => {
            console.log(res);
            this.uuid = res;
          });
      }
    },
    //测试验证码
    testCode() {
      if (!this.code || this.code.length < 6) {
        return;
      }
      this.$http
        .post("/v1/user/register/validateCode", {
          uuid: this.uuid,
          phone: this.lxdh,
          code: this.code
        })
        .then(res => {
          this.validate.codeValidate = true;
          console.log(res);
        })
        .catch(e => {
          this.validate.codeValidate = false;
        });
    }
  }
};
</script>
<style scoped>

</style>
