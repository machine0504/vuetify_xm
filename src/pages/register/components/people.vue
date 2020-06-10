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
          <v-select
            v-model="form.dwlb"
            :items="items"
            color="pink"
            label="请选择单位类型"
            dark
            dense
            :rules="typerules"
          ></v-select>
        </v-col>
        <v-col cols="12" sm="6">
          <v-select
            v-model="form.zjlb"
            :items="cardType"
            color="pink"
            label="请选择证件类别"
            dark
            dense
            :rules="cardtyperules"
            @change="selectTab"
          ></v-select>
        </v-col>
        <v-col cols="12" sm="6" v-if="select1">
          <v-text-field
            dense
            prepend-icon="mdi-badge-account-horizontal-outline"
            dark
            placeholder="请输入统一社会信用代码"
            color="#9575cd"
            clearable
            v-model="Idcard"
            :rules="Companyrules"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6" v-if="select2">
          <v-text-field
            dense
            prepend-icon="mdi-badge-account-horizontal-outline"
            dark
            placeholder="请输入营业执照编号"
            color="#9575cd"
            clearable
            v-model="Idcard"
            :rules="Companyrules"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-domain"
            dark
            placeholder="请输入单位名称"
            color="#9575cd"
            :rules="Namerules"
            v-model="dwqch"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-home-circle"
            dark
            placeholder="请输入单位地址"
            color="#9575cd"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-tablet-android"
            dark
            placeholder="请输入单位联系号码"
            color="#9575cd"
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
          ></v-text-field>
          <v-btn depressed color="#64b5f6" dark ripple>点击获取</v-btn>
        </v-col>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-lock"
            dark
            placeholder="请输入登录密码"
            color="#9575cd"
            :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'"
            :type="pasShow ? 'text' : 'password'"
            @click:append="pasShow = !pasShow"
            v-model="dlmm"
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row justify="center" align="center">
        <v-checkbox
          v-model="checkbox"
          :rules="[v => !!v || 'You must agree to continue!']"
          required
          dark
          color="green"
        >
          <template v-slot:label>
            <div @click.stop>
              是否同意?
              <a href="javascript:;" @click.stop="terms = true">一体化平台协议</a>
            </div>
          </template>
        </v-checkbox>
      </v-row>
    </v-form>
    <v-dialog v-model="terms" width="70%">
      <v-card>
        <v-card-title class="title">一体化平台协议</v-card-title>
        <v-card-text v-for="n in 5" :key="n">{{ content }}</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text color="purple" @click="terms = false">Ok</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-row justify="center">
      <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="goPage">
        注册
        <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
      </v-btn>
    </v-row>
  </v-container>
</template>
<script>
export default {
  data() {
    const defaultForm = Object.freeze({
     dwlb: "",
     zjlb:"",
    });
    return {
      form: Object.assign({}, defaultForm),
      Idcard: "10010101010101",
      checkbox: false,
      pasShow: false,
      dlmm: "",
      terms: false,
      valid: true,
      select1: false,
      select2: false,
      content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc.`,
      items: ["开发企业", "银行", "经纪公司", "事业单位"],
      cardType: ["营业执照", "统一社会信用代码"],
      typerules: [v => !!v || "单位类型不能为空"],
      cardtyperules: [v => !!v || "证件类别不能为空"],
      Namerules: [v => !!v || "姓名不能为空"],
      Mobilerules: [
        v => !!v || "手机号不能为空",
        v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
      ],
      Companyrules: [v => !!v || "社会信用代码不能为空"],
      Companyrules1: [v => !!v || "营业执照编号不能为空"],
      Cardrules: [v => !!v || "验证码不能为空"],
      Pasrules: [
        v => !!v || "密码不能为空",
        v => (v && v.length <= 12 && v.length >= 6) || "密码长度不小于6位"
      ],
      dwqch:'',
    };
  },
  methods: {
    goPage() {
      // this.$router.replace("/");
      this.$refs.form.validate();
      if(this.$refs.form.validate()){
        // console.log(this.form.dwlb,this.form.zjlb,this.dwqch,this.Idcard)
        this.$http.post('/organization/register',{
        "dwlb":this.form.dwlb,
        "dwqch":this.dwqch,
        "zjlb":this.form.zjlb,
        "zjhm":this.Idcard,
        }).then(res=>{
          this.$router.replace("/");
        }).catch(err=>{
          console.log(err)
        })
      }
    },
    selectTab(e) {
      if (e === "营业执照") {
        this.select1 = true;
      } else {
        this.selext2 = true;
      }
    }
  }
};
</script>
<style scoped>
#content {
  margin-top: 20px;
  margin-bottom: 42px;
}
</style>