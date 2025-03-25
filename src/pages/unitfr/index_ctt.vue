
<template>
  <v-container id="wrap" fluid>
    <v-container>
      <v-banner single-line>
        <v-icon slot="icon" color="warning" size="36">
          mdi-wifi-strength-alert-outline
        </v-icon>
        请核对单位信息和管理员信息!
      </v-banner>
      <v-row v-if="pageshow">
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="单位类别" v-model="ctt_dw.dwlb" disabled auto-grow></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="单位全称" v-model="ctt_dw.dwqch" disabled auto-grow></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="所属行业" v-model="ctt_dw.sshy" disabled auto-grow></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="统一社会信用代码" v-model="ctt_dw.zjhm" disabled auto-grow></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="法定代表人全称" v-model="fddbr.grqch" disabled auto-grow></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="法定代表人证件号码" v-model="fddbr.zjhm" disabled auto-grow></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="法定代表人联系电话" v-model="fddbr.lxdh" disabled auto-grow></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="单位管理员全称" v-model="wtdlr.grqch" disabled auto-grow></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="单位管理员证件号码" v-model="wtdlr.zjhm" disabled auto-grow></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="单位管理员联系电话" v-model="wtdlr.lxdh" disabled auto-grow></bit-input>
        </v-col>
      </v-row>
      <v-row justify="space-around">
        <v-btn color="red" style="color: #fff" @click="refuse">不同意</v-btn>
        <v-btn color="green" style="color: #fff" @click="agree">同意</v-btn>
      </v-row>

      <v-dialog v-model="dialog.flag" max-width="90%">
        <v-card v-if="dialog.flag">
          <v-card-title class="headline">
            填写意见
            <v-btn
              icon
              color="red"
              absolute
              :right="true"
              @click="dialog.flag = !dialog.flag"
            >
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </v-card-title>
          <v-card-text>
            <v-form ref="form" v-model="valid">
              <text-area-auto-complete
                :rules="validateRules.NOEmpty"
                label="请输入意见内容"
                v-model="yijian"
              />
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="red lighten-4" @click="dialog.flag = false" rounded
              >取消</v-btn
            >
            <v-btn color="blue lighten-4" rounded @click="submit"> 确认 </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-container>
  </v-container>
</template>
<script>
/*eslint-disable*/
import validateRules from "@/common/validate-rules";
import TextAreaAutoComplete from "@/components/history/TextAreaAutoComplete";
export default {
  data() {
    return {
      dialog: {
        flag: false,
      },
      yijian: "",
      //校验规则
      validateRules: {
        ...validateRules,
      },
      valid: true,
      isAgree: true,
      //法定代表人
      fddbr:{},
      //委托代理人
      wtdlr:{},
      //单位信息
      ctt_dw:null,
      pageshow:false
    };
  },
  components: {
    TextAreaAutoComplete,
  },
  async created() {
    if (this.$route.query.ywbh) {
      let grinfo = JSON.parse(localStorage.getItem("_userinfo"));
    this.$http.get(`/get/legalRepresentative/info?ywbh=${this.$route.query.ywbh}`).then(res=>{
        console.log(res)
        if(res&&res.length>0){
            res.forEach(v=>{
                if(v.type=='法定代表人'){
                    this.fddbr.zjhm=v.id
                    this.fddbr.grqch=v.name
                    this.fddbr.lxdh=v.telephone
                }else if(v.type=='单位管理员'||v.type=='委托代理人'){
                    this.wtdlr.grqch=v.name
                    this.wtdlr.zjhm=v.id
                    this.wtdlr.lxdh=v.telephone
                }
            })
            if(grinfo.grqch==this.fddbr.grqch&&grinfo.zjhm==this.fddbr.zjhm){
                this.$http.post('/businesszy/dw/queryywdetail',{
                    ywbh:this.$route.query.ywbh
                }).then(res1=>{
                    console.log(res1)
                    if(res1.dw){
                        this.ctt_dw=res1.dw[0]
                        this.pageshow=true
                    }else{
                        this.$confirm('单位信息不存在!',[{
                            text:'知道了'
                        }])
                    }
                })
            }else{
                this.$confirm('您无此权限!',[{
                    text:'知道了',
                    onPress:()=>{
                        this.$router.push('/index')
                    }
                }])
            }
        }
    })
    }else{
        this.$confirm('ywbh不存在!',[{
            text:'知道了'
        }])
    }
  },
  methods: {
    //不同意
    refuse() {
      this.dialog.flag = true;
      this.isAgree = false;
    },
    //同意
    async agree() {
        this.dialog.flag = true;
        this.isAgree = true;
    },
    //确认
    submit() {
      this.$refs.form.validate();
      if (this.valid) {
        if (this.isAgree) {
          this.dialog.flag = false;
          this.$http
            .post("/workflow/submit", {
              hdxh: this.$route.query.hdxh,
              ywbh: this.$route.query.ywbh,
              yijian: this.yijian,
              uuid: "",
            })
            .then((res) => {
              if(window.baseConfig.versionType.indexOf('铜陵')!=-1){
                if(this.ctt_dw.dwlb=='银行'||this.ctt_dw.dwlb=='担保企业'){
                  this.$confirm("提交成功", [
                    {
                      text: "知道了",
                      onPress: () => {
                        this.$router.replace("/index");
                      },
                    },
                  ]);
                }else{
                  this.$http.post("/workflow/submit", {
                    hdxh: '7648',
                    ywbh: this.$route.query.ywbh,
                    yijian: this.yijian,
                    uuid: "",
                  }).then(res1=>{
                    this.$confirm("提交成功", [
                      {
                        text: "知道了",
                        onPress: () => {
                          this.$router.replace("/index");
                        },
                      },
                    ]);
                  })
                }
              }else{
                if(window.baseConfig.versionType.indexOf('济源')!=-1){
                   if(this.ctt_dw.dwlb=='银行'){
                      this.$http.post("/workflow/submit", {
                        hdxh: '7648',
                        ywbh: this.$route.query.ywbh,
                        yijian: this.yijian,
                        uuid: "",
                      }).then(res1=>{
                        this.$confirm("提交成功", [
                          {
                            text: "知道了",
                            onPress: () => {
                              this.$router.replace("/index");
                            },
                          },
                        ]);
                      })
                   }else{
                    this.$confirm("提交成功", [
                      {
                        text: "知道了",
                        onPress: () => {
                          this.$router.replace("/index");
                        },
                      },
                    ]);
                   }
                }else{
                  this.$confirm("提交成功", [
                    {
                      text: "知道了",
                      onPress: () => {
                        this.$router.replace("/index");
                      },
                    },
                  ]);
                }
              }
            });
        } else {
          this.dialog.flag = false;
          this.$http
            .post("/workflow/back", {
              hdxh: this.$route.query.hdxh,
              ywbh: this.$route.query.ywbh,
              yijian: this.yijian,
              uuid: "",
            })
            .then((res) => {
              this.$confirm("提交成功", [
                {
                  text: "知道了",
                  onPress: () => {
                    this.$router.replace("/index");
                  },
                },
              ]);
            });
        }
      }
    },
  },
};
</script>
<style scoped>
#wrap {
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
</style>