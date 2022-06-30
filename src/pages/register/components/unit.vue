<template>
  <v-container id="content">
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-account-outline"
            label="姓名"
            color="#9575cd"
            :rules="Namerules"
            v-model="grqch"
            data-cy="grqch"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6">
          <v-select
            label="证件类别"
            v-model="zjValue"
            :items="zjitems"
            itemText="dickey"
            itemValue="dicvalue"
            dense
            prepend-icon="mdi-smart-card-outline">
          </v-select>
        </v-col>
        <template v-if="zjValue=='居民身份证'">
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-badge-account-horizontal-outline"
              label="证件号码"
              maxlength="18"
              :counter="18"
              clearable
              color="#9575cd"
              :rules="Idrules"
              @change="IdcardTest"
              v-model="Idcard"
            ></v-text-field>
          </v-col>
        </template>
        <template v-else>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-badge-account-horizontal-outline"
              label="证件号码"
              clearable
              color="#9575cd"
              :rules="Idrules1"
              v-model="Idcard"
            ></v-text-field>
          </v-col>
        </template>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-tablet-android"
            label="手机号"
            color="#9575cd"
            maxlength="11"
            :counter="11"
            :rules="Mobilerules"
            v-model="lxdh"
            data-cy="lxdh"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6" style="display:flex" v-if="sfsmrz!=0">
          <v-text-field
            dense
            prepend-icon="mdi-whatsapp"
            label="验证码"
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
            style="color:#fff"
            color="#64B5F6"
            ripple
            @click="sendCode"
          >{{noteCodeText}}</v-btn>
        </v-col>
        <v-col cols="12" sm="6" v-if="wx_show">
          <v-text-field
            dense
            prepend-icon="mdi-wechat"
            label="微信号"
            color="#9575cd"
            :rules="Wxnorules"
            v-model="wxno"
            data-cy="wxno"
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
            data-cy="dz"
          ></v-textarea>
        </v-col>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-lock"
            label="登录密码"
            :maxlength="18"
            color="#9575cd"
            :rules="Pasrules"
            :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'"
            :type="pasShow ? 'text' : 'password'"
            @click:append="pasShow = !pasShow"
            v-model="dlmm"
            data-cy="dlmm"
          ></v-text-field>
        </v-col>
      </v-row>

      <v-row justify="center" align="center">
        <v-checkbox v-model="checkbox" :rules="[v => !!v || '请同意注册相关协议']" required color="green" @change="agreeFn">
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
      <v-btn v-if="sfsmrz==0||zjValue!='居民身份证'" class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="goPage2" data-cy="register">
        注册
      </v-btn>
      <v-btn v-else class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="goPage">
        提交并人脸核验
      </v-btn>
    </v-row>
    <v-row justify="center">
      <v-btn text  @click="() => {$router.go(-1)}" color="primary">已有帐号去登录</v-btn>
    </v-row>
  </v-container>
</template>
<script>
/*eslint-disable*/
import { loginApi } from "../../../apis/login-login";
export default {
  data() {
    return {
      //数据字典
      zjitems: JSON.parse(window.localStorage.getItem("tempSelectList")).personzjlb,
      zjValue:'',
      sfsmrz:0,//是否实名认证，0不需要，1需要
      content: "",
      Idcard: "",
      grqch: "",
      wxno:"",
      dz:"",
      lxdh: "",
      dlmm: "",
      uuid: "",
      code: "",
      noteCodeText: "点击获取", //获取验证码按钮的文字,
      timer: null, //短信验证码的定时器
      terms: false,
      pasShow: false,
      checkbox: false,
      valid: true,
      items: [],
      Idrules1: [v => !!v || "证件号码不能为空"],
      Idrules: [
        v => !!v || "身份证不能为空",
        v =>
          /(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "身份证格式不正确"
      ],
      Hzrules:[
        v => !!v||"护照不能为空",
        v => /^((1[45]\d{7})|(G\d{8})|(P\d{7})|(S\d{7,8}))?$/.test(v) || "护照格式不正确"
      ],
      Namerules: [v => !!v || "姓名不能为空"],
      Wxnorules:[v => !!v || "微信号不能为空"],
      Lxdzrules:[v => !!v || "联系地址不能为空"],
      Mobilerules: [
        v => !!v || "手机号不能为空",
        v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
      ],
      Cardrules: [v => !!v || "验证码不能为空"],
      Pasrules: [
        v => !!v || "密码不能为空",
        v => (v  && v.length >= 8 &&/^(?![A-Za-z0-9]+$)(?![a-z0-9\W]+$)(?![A-Za-z\W]+$)(?![A-Z0-9\W]+$)[a-zA-Z0-9\W]{8,}$/.test(v)&&v.length<=15) || "密码由8位以上15位以下数字、大小写字母、特殊字符组成"
      ],
      isLoading: false,
      model: null,
      dwxh: 0,
      search: null,
      timer: "",
      smrz_uuid:"",
      smrz_auth:"",
      //宝鸡 重庆 不需要注册微信号
      wx_show:true,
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
  async created() {
    this.zjValue=this.zjitems[0].dickey
			await this.$api.getYwdy({
					ywmcxh: 16217
				}).then(async res => {
          this.sfsmrz = res.hddy.sfsmrz;
				}).catch(async err => {
          this.$message.error(err);
        });
        if(window.baseConfig.versionType.indexOf('宝鸡')!==-1||window.baseConfig.versionType.indexOf('重庆')!==-1){
          this.wx_show=false
        }
  },
  methods: {
    agreeFn(e){
      if(e){
        this.$router.replace('/agreement?id=1')
      }
    },
    seeAgreement() {
      this.$router.replace('/agreement?id=1')
    },
    async goPage2() {//不需要短信验证和实名认证
      if (this.$refs.form.validate()) {
        await this.$http.post("/v1/user/register", {
            grqch: this.grqch,
            zjlb: this.zjValue,
            zjhm: this.Idcard.toLocaleUpperCase(),
            lxdh: this.lxdh,
            dlzh: this.lxdh,
            dlmm: this.dlmm,
            wxno: this.wxno,
            dz:this.dz,
            smrz: 1,
            smrz_uuid: "smrz_uuid",
            smrz_auth: "smrz_auth"
          }).then(res => {
            this.$message.success("注册成功!");
            loginApi({ account: this.lxdh, password: this.dlmm }).then(res => {
                localStorage["isLogin"] = true;
                localStorage["isToken"] = JSON.parse(res).token;
                let isLogin = Boolean(localStorage["isLogin"]);
                this.$store.commit("isLogin", isLogin);
                this.$store.commit("isToken", JSON.parse(res).token);
                if(this.$route.query.sxd){
                let isdfq = localStorage.getItem('panduandfq')
                if(isdfq=='true'){
                  this.$bit.storage.setItem('_fromLogin','/govlogin?suxiaodeng=1&dfq=true')
                }else{
                  this.$bit.storage.setItem('_fromLogin','/govlogin?suxiaodeng=1')
                }
                  this.$loading.show()
                  this.$api.getGrInfo().then(async info=>{
                    info.userinfo.dqdwlb = info.dqdwlb[0].dwlb;
                    await this.$store.commit("userInfo/set", info);
                    let isdfq = localStorage.getItem('panduandfq')
                    if(isdfq=='true'){
                      this.$router.push('/govlogin?dfq=true');
                    }else{
                      this.$router.push('/govlogin');
                    }
                  })
                }else{
                  this.$router.push({
                    name:'index',
                    params:{
                      account: this.lxdh,
                      password: this.dlmm,
                      firstlogin: 1
                    }
                  })
                }
                
              }).catch(err => {
                this.$message.error(err);
              });
          }).catch(err => {
            this.$message.error(err);
          });
      }
    },
    goPage() {//需要短信验证和实名认证
      if (this.$refs.form.validate()) {
          this.$http.post("/v1/user/account/forget/register/check", {
              phoneNumByToken: this.lxdh,
              type: 'register',
              userCode:this.code
            }).then(res => {
                //cordova -----
              if(this.zjValue=='居民身份证'){
                if(window.cordova){
                  if(window.baseConfig.versionType.indexOf('重庆')!==-1){
                    this.faceConfirm('register');//人脸识别
                  }else{
                    this.faceConfirm();//人脸识别
                  }
                }else{
                  if(window.baseConfig.versionType.indexOf('重庆')!==-1){
                    if(this.$bit.deviceType == 'Mobile'){
                      this.faceConfirm('register');//人脸识别
                    }else{
                      this.faceConfirm();//人脸识别
                    }
                  }else{
                    this.$router.push({//face++
                      path: "/registerFace",
                      query: {
                        grqch: this.grqch,
                        zjlb: this.zjValue,
                        zjhm: this.Idcard.toLocaleUpperCase(),
                        lxdh: this.lxdh,
                        dlzh: this.lxdh,
                        dlmm: this.dlmm
                      }
                    });
                  }
                }
              }else{
                this.faceConfirmOk()
              }
          });
      }
    },
    //人脸识别-----------
    faceConfirm(regis){
      if(regis){
        window.bitPlugins.bitKyc({
          grqch: this.grqch,//姓名
          zjhm: this.Idcard.toLocaleUpperCase(),//身份证号
          register:regis,
          registerData:{
            grqch: this.grqch,
            zjlb: this.zjValue,
            zjhm: this.Idcard.toLocaleUpperCase(),
            lxdh: this.lxdh,
            wxno: this.wxno,
            dz:this.dz,
            dlzh: this.lxdh,
            dlmm: this.dlmm,
            smrz: 1,
            smrz_uuid: this.smrz_uuid,
            smrz_auth: this.smrz_auth
          }
        }).then(res=>{
          if(res.msg == "活体核验成功"){
            this.smrz_uuid = res.data.smrz_uuid;//重庆PC人脸识别可能会报错
            this.smrz_auth = res.data.smrz_auth;
            this.faceConfirmOk();
          }else{
            this.$message.error(res.msg);
          }
        }).catch(err=>{
          this.$message.error(err);
        })
      }else{
        window.bitPlugins.bitKyc({
          grqch: this.grqch,//姓名
          zjhm: this.Idcard.toLocaleUpperCase()//身份证号
        }).then(res=>{
          if(res.msg == "活体核验成功"){
            this.smrz_uuid = res.data.smrz_uuid;//重庆PC人脸识别可能会报错
            this.smrz_auth = res.data.smrz_auth;
            this.faceConfirmOk();
          }else{
            this.$message.error(res.msg);
          }
        }).catch(err=>{
          this.$message.error(err);
        })
      }
    },
    //人脸识别成功
    async faceConfirmOk(){
      await this.$http.post("/v1/user/register", {
          grqch: this.grqch,
          zjlb: this.zjValue,
          zjhm: this.Idcard.toLocaleUpperCase(),
          lxdh: this.lxdh,
          wxno: this.wxno,
          dz:this.dz,
          dlzh: this.lxdh,
          dlmm: this.dlmm,
          smrz: 1,
          smrz_uuid: this.smrz_uuid,
          smrz_auth: this.smrz_auth
        }).then( res => {
          this.$message.success("注册成功!");
          loginApi({ account: this.lxdh, password: this.dlmm }).then(res => {
              localStorage["isLogin"] = true;
              localStorage["isToken"] = JSON.parse(res).token;
              let isLogin = Boolean(localStorage["isLogin"]);
              this.$store.commit("isLogin", isLogin);
              this.$store.commit("isToken", JSON.parse(res).token);
              this.$router.push({
                name:'index',
                params:{
                  account: this.lxdh,
                  password: this.dlmm,
                  firstlogin: 1
                }
              })
            }).catch(err => {
              this.$message.error(err);
            });
        }).catch(err => {
          this.$message.error(err);
        });
    },
    IdcardTest() {
      this.$http.post("/v1/user/register/exist",
        {
          type: "idcard",
          data: this.Idcard.toLocaleUpperCase()
        }
      ).then(res => {
        if(window.baseConfig.versionType.indexOf('重庆')!==-1||window.baseConfig.versionType.indexOf('宝鸡')!==-1){
          if(Number(this.$bit.analyzeIDCard(this.Idcard.toLocaleUpperCase()).age)<18){
            this.$confirm('未成年人暂不允许注册!',[{
              text:'知道了',
              onPress:()=>{
                this.Idcard=''
              }
            }])
          }
        }

      })
    },
    //发生验证码
    sendCode() {
      if (this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取") {
        this.$http.get(`/v1/user/account/forget/register?userPhone=${this.lxdh}&type=register`).then(res=>{
          this.$message.success("发送成功");
          //倒计时
            let num = 120;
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
        })
      }
    },
  }
};
</script>
<style scoped>
</style>
