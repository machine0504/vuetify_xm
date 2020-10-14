<template>
  <v-container id="content">
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col>
          <v-select
            v-model="form.dwlb"
            color="pink"
            label="请选择单位类型*"
            dense
            :rules="typerules"
            prepend-icon="mdi-podium"
            @change="selectType"
            item-text="dickey"
            item-value="dickey"
            :items="items"
            hide-selected
          ></v-select>
        </v-col>
      </v-row>
      <company v-if="company" ref="company"></company>
      <money v-else-if="money" ref="money"></money>
      <government v-else-if="government" ref="government"></government>
      <resouce v-else-if="resouce" ref="resouce"></resouce>
      <other v-else-if="other" ref="other"></other>
      <myhome v-else-if="myhome" ref="myhome"></myhome>
      <bz v-else-if="bz" ref="bz"></bz>
      <v-row justify="center" align="center">
        <v-checkbox v-model="checkbox" :rules="[v => !!v || '请同意注册相关协议']" required color="green">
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
      <v-btn text @click="()=>{$router.replace('/index')}" color="primary">返回首页</v-btn>
    </v-row>
    <v-row justify="center">
      <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="goPage">注册</v-btn>
    </v-row>
  </v-container>
</template>
<script>
/*eslint-disable*/
import company from "./components/company";
import money from "./components/money";
import government from "./components/government";
import other from "./components/other";
import resouce from "./components/resouce";
import myhome from "./components/myhome";
import bz from "./components/bz";
export default {
  data() {
    const defaultForm = Object.freeze({
      dwlb: "消费者",
      zjlb: "",
    });
    return {
      form: Object.assign({}, defaultForm),
      istls: false,
      card: "",
      dwqch: "",
      checkbox: false,
      terms: false,
      items: JSON.parse(window.localStorage.getItem("tempSelectList")).dwlx,
      dwlb: "",
      valid: true,
      typerules: [(v) => !!v || "单位名称不能为空"],
      //开发企业
      company: false,
      //银行
      money: false,
      //政府单位
      government: false,
      //中介机构
      resouce: false,
      //非开发企业
      other: false,
      //购房家庭
      myhome: false,
      //保证企业
      bz: false,
    };
  },
  components: {
    company,
    money,
    government,
    resouce,
    other,
    myhome,
    bz,
  },
  created() {
    if (window.baseConfig.versionType == "铜陵") {
      this.istls = true;
    }
  },
  methods: {
    async goPage() {
      if (this.$refs.form.validate()) {
        //开发企业
        if (this.company) {
          if (this.istls) {
            await this.$http.post("/organization/register", {
                dwlb: this.dwlb,
                dwqch: this.$refs.company.name,
                zjlb: this.$refs.company.zjlb,
                zjhm: this.$refs.company.card,
                sshy: this.$refs.company.sshy,
                fddbrqc: this.$refs.company.person,
                fddbrzjlb: this.$refs.company.frdbzjmc,
                fddbrzjhm: this.$refs.company.frdbzjhm,
                txdz: this.$refs.company.txdz,
                qyzzzsh: this.$refs.company.qyzzzsh,
                fzrqch: this.$refs.company.wtdlrqc,
                fzrzjhm: this.$refs.company.wtdlrzjhm,
                fzrlxdh: this.$refs.company.wtdlrlxdh,
              }).then((res) => {
                if (res.newUserID) {
                  this.func(res.newUserID);
                } else {
                  this.$confirm("注册成功！请使用管理员账号登录", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          } else {
            await this.$http.post("/publicSecurity/identityVerification", {
                grqch: this.$refs.company.person,
                zjhm: this.$refs.company.frdbzjhm,
              }).then(async (res) => {
                if (res.sfpp === "1") {
                  await this.$http.post("/organization/register", {
                      dwlb: this.dwlb,
                      dwqch: this.$refs.company.name,
                      zjlb: this.$refs.company.zjlb,
                      zjhm: this.$refs.company.card,
                      sshy: this.$refs.company.sshy,
                      fddbrqc: this.$refs.company.person,
                      fddbrzjlb: this.$refs.company.frdbzjmc,
                      fddbrzjhm: this.$refs.company.frdbzjhm,
                      txdz: this.$refs.company.txdz,
                      qyzzzsh: this.$refs.company.qyzzzsh,
                      fzrqch: this.$refs.company.wtdlrqc,
                      fzrzjhm: this.$refs.company.wtdlrzjhm,
                      fzrlxdh: this.$refs.company.wtdlrlxdh,
                    }).then((res) => {
                      if (res.newUserID) {
                        this.func(res.newUserID);
                      } else {
                        this.$confirm("注册成功！请使用管理员账号登录", [
                          {
                            text: "知道了",
                          },
                        ]);
                      }
                    });
                } else {
                  await this.$confirm("法人名称与证件号码不相符", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          }
        }
        //银行
        else if (this.money) {
          if (this.istls) {
            await this.$http.post("/organization/register", {
                dwlb: this.dwlb,
                dwqch: this.$refs.money.name,
                zjlb: this.$refs.money.zjlb,
                zjhm: this.$refs.money.card,
                sshy: this.$refs.money.sshy,
                fddbrqc: this.$refs.money.person,
                fddbrzjlb: this.$refs.money.frdbzjmc,
                fddbrzjhm: this.$refs.money.frdbzjhm,
                txdz: this.$refs.money.txdz,
                fzrqch: this.$refs.money.wtdlrqc,
                fzrzjhm: this.$refs.money.wtdlrzjhm,
                fzrlxdh: this.$refs.money.wtdlrlxdh,
              }).then((res) => {
                if (res.newUserID) {
                  this.func(res.newUserID);
                } else {
                  this.$confirm("注册成功！请使用管理员账号登录", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          } else {
            await this.$http.post("/publicSecurity/identityVerification", {
                grqch: this.$refs.money.person,
                zjhm: this.$refs.money.frdbzjhm,
              }).then(async (res) => {
                if (res.sfpp === "1") {
                  await this.$http.post("/organization/register", {
                      dwlb: this.dwlb,
                      dwqch: this.$refs.money.name,
                      zjlb: this.$refs.money.zjlb,
                      zjhm: this.$refs.money.card,
                      sshy: this.$refs.money.sshy,
                      fddbrqc: this.$refs.money.person,
                      fddbrzjlb: this.$refs.money.frdbzjmc,
                      fddbrzjhm: this.$refs.money.frdbzjhm,
                      txdz: this.$refs.money.txdz,
                      fzrqch: this.$refs.money.wtdlrqc,
                      fzrzjhm: this.$refs.money.wtdlrzjhm,
                      fzrlxdh: this.$refs.money.wtdlrlxdh,
                    }).then((res) => {
                      if (res.newUserID) {
                        this.func(res.newUserID);
                      } else {
                        this.$confirm("注册成功！请使用管理员账号登录", [
                          {
                            text: "知道了",
                          },
                        ]);
                      }
                    });
                } else {
                  await this.$confirm("法人名称与证件号码不相符", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          }
        } 
        //政府单位
        else if (this.government) {
          if (this.istls) {
            await this.$http.post("/organization/register", {
                dwlb: this.dwlb,
                dwqch: this.$refs.government.name,
                zjlb: this.$refs.government.zjlb,
                zjhm: this.$refs.government.card,
                sshy: this.$refs.government.sshy,
                fddbrqc: this.$refs.government.person,
                fddbrzjlb: this.$refs.government.frdbzjmc,
                fddbrzjhm: this.$refs.government.frdbzjhm,
                txdz: this.$refs.government.txdz,
                fzrqch: this.$refs.government.wtdlrqc,
                fzrzjhm: this.$refs.government.wtdlrzjhm,
                fzrlxdh: this.$refs.government.wtdlrlxdh,
              }).then((res) => {
                if (res.newUserID) {
                  this.func(res.newUserID);
                } else {
                  this.$confirm("注册成功！请使用管理员账号登录", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          } else {
            await this.$http.post("/publicSecurity/identityVerification", {
                grqch: this.$refs.government.person,
                zjhm: this.$refs.government.frdbzjhm,
              }).then(async (res) => {
                if (res.sfpp === "1") {
                  await this.$http.post("/organization/register", {
                      dwlb: this.dwlb,
                      dwqch: this.$refs.government.name,
                      zjlb: this.$refs.government.zjlb,
                      zjhm: this.$refs.government.card,
                      sshy: this.$refs.government.sshy,
                      fddbrqc: this.$refs.government.person,
                      fddbrzjlb: this.$refs.government.frdbzjmc,
                      fddbrzjhm: this.$refs.government.frdbzjhm,
                      txdz: this.$refs.government.txdz,
                      fzrqch: this.$refs.government.wtdlrqc,
                      fzrzjhm: this.$refs.government.wtdlrzjhm,
                      fzrlxdh: this.$refs.government.wtdlrlxdh,
                    }).then((res) => {
                      if (res.newUserID) {
                        this.func(res.newUserID);
                      } else {
                        this.$confirm("注册成功！请使用管理员账号登录", [
                          {
                            text: "知道了",
                          },
                        ]);
                      }
                    });
                } else {
                  await this.$confirm("法人名称与证件号码不相符", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          }
        } 
        //中介机构
        else if (this.resouce) {
          if (this.istls) {
            await this.$http.post("/organization/register", {
                dwlb: this.dwlb,
                dwqch: this.$refs.resouce.name,
                zjlb: this.$refs.resouce.zjlb,
                zjhm: this.$refs.resouce.card,
                sshy: this.$refs.resouce.sshy,
                fddbrqc: this.$refs.resouce.person,
                fddbrzjlb: this.$refs.resouce.frdbzjmc,
                fddbrzjhm: this.$refs.resouce.frdbzjhm,
                txdz: this.$refs.resouce.txdz,
                qyzzzsh: this.$refs.resouce.jjjgbazm,
                fzrqch: this.$refs.resouce.wtdlrqc,
                fzrzjhm: this.$refs.resouce.wtdlrzjhm,
                fzrlxdh: this.$refs.resouce.wtdlrlxdh,
              }).then((res) => {
                if (res.newUserID) {
                  this.func(res.newUserID);
                } else {
                  this.$confirm("注册成功！请使用管理员账号登录", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          } else {
            await this.$http.post("/publicSecurity/identityVerification", {
                grqch: this.$refs.resouce.person,
                zjhm: this.$refs.resouce.frdbzjhm,
              }).then(async (res) => {
                if (res.sfpp === "1") {
                  await this.$http.post("/organization/register", {
                      dwlb: this.dwlb,
                      dwqch: this.$refs.resouce.name,
                      zjlb: this.$refs.resouce.zjlb,
                      zjhm: this.$refs.resouce.card,
                      sshy: this.$refs.resouce.sshy,
                      fddbrqc: this.$refs.resouce.person,
                      fddbrzjlb: this.$refs.resouce.frdbzjmc,
                      fddbrzjhm: this.$refs.resouce.frdbzjhm,
                      txdz: this.$refs.resouce.txdz,
                      qyzzzsh: this.$refs.resouce.jjjgbazm,
                      fzrqch: this.$refs.resouce.wtdlrqc,
                      fzrzjhm: this.$refs.resouce.wtdlrzjhm,
                      fzrlxdh: this.$refs.resouce.wtdlrlxdh,
                    }).then((res) => {
                      if (res.newUserID) {
                        this.func(res.newUserID);
                      } else {
                        this.$confirm("注册成功！请使用管理员账号登录", [
                          {
                            text: "知道了",
                          },
                        ]);
                      }
                    });
                } else {
                  await this.$confirm("法人名称与证件号码不相符", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          }
        }
        //非开发企业
        else if (this.other) {
          if (this.istls) {
            await this.$http.post("/organization/register", {
                dwlb: this.dwlb,
                dwqch: this.$refs.other.name,
                zjlb: this.$refs.other.zjlb,
                zjhm: this.$refs.other.card,
                sshy: this.$refs.other.sshy,
                fddbrqc: this.$refs.other.person,
                fddbrzjlb: this.$refs.other.frdbzjmc,
                fddbrzjhm: this.$refs.other.frdbzjhm,
                txdz: this.$refs.other.txdz,
                fzrqch: this.$refs.other.wtdlrqc,
                fzrzjhm: this.$refs.other.wtdlrzjhm,
                fzrlxdh: this.$refs.other.wtdlrlxdh,
              }).then((res) => {
                if (res.newUserID) {
                  this.func(res.newUserID);
                } else {
                  this.$confirm("注册成功！请使用管理员账号登录", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          } 
          else {
            await this.$http.post("/publicSecurity/identityVerification", {
                grqch: this.$refs.other.person,
                zjhm: this.$refs.other.frdbzjhm,
              }).then(async (res) => {
                if (res.sfpp === "1") {
                  await this.$http.post("/organization/register", {
                      dwlb: this.dwlb,
                      dwqch: this.$refs.other.name,
                      zjlb: this.$refs.other.zjlb,
                      zjhm: this.$refs.other.card,
                      sshy: this.$refs.other.sshy,
                      fddbrqc: this.$refs.other.person,
                      fddbrzjlb: this.$refs.other.frdbzjmc,
                      fddbrzjhm: this.$refs.other.frdbzjhm,
                      txdz: this.$refs.other.txdz,
                      fzrqch: this.$refs.other.wtdlrqc,
                      fzrzjhm: this.$refs.other.wtdlrzjhm,
                      fzrlxdh: this.$refs.other.wtdlrlxdh,
                    }).then((res) => {
                      if (res.newUserID) {
                        this.func(res.newUserID);
                      } else {
                        this.$confirm("注册成功！请使用管理员账号登录", [
                          {
                            text: "知道了",
                          },
                        ]);
                      }
                    });
                } else {
                  await this.$confirm("法人名称与证件号码不相符", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          }
        } 
        //购房家庭
        else if (this.myhome) {
          let poxx = null;
          let wcnzn = [];
          if (this.$refs.myhome.grData.jtcy.length > 0) {
            this.$refs.myhome.grData.jtcy.forEach((v) => {
              if (v.grlb === "配偶") {
                poxx = v;
              } else {
                wcnzn.push(v);
              }
            });
          }
          this.$http.post("/family/saveFamilyMembers", {
              poxx: poxx,
              wcnzn: wcnzn,
            }).then((res) => {
              this.$message.success("注册成功");
              this.$router.replace("/index");
            });
        }
        //保证企业
        else if (this.bz) {
          if (this.istls) {
            await this.$http.post("/organization/register", {
                dwlb: this.dwlb,
                dwqch: this.$refs.bz.name,
                zjlb: this.$refs.bz.zjlb,
                zjhm: this.$refs.bz.card,
                sshy: this.$refs.bz.sshy,
                zhlb: this.$refs.bz.zhlb,
                khyh: this.$refs.bz.khyh,
                yhzh: this.$refs.bz.yhzh,
                fddbrqc: this.$refs.bz.person,
                fddbrzjlb: this.$refs.bz.frdbzjmc,
                fddbrzjhm: this.$refs.bz.frdbzjhm,
                txdz: this.$refs.bz.txdz,
                qyzzzsh: this.$refs.bz.qyzzzsh,
                fzrqch: this.$refs.bz.wtdlrqc,
                fzrzjhm: this.$refs.bz.wtdlrzjhm,
                fzrlxdh: this.$refs.bz.wtdlrlxdh,
              }).then((res) => {
                if (res.newUserID) {
                  this.func(res.newUserID);
                } else {
                  this.$confirm("注册成功！请使用管理员账号登录", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          } 
          else {
            await this.$http.post("/publicSecurity/identityVerification", {
                grqch: this.$refs.bz.person,
                zjhm: this.$refs.bz.frdbzjhm,
              }).then(async (res) => {
                if (res.sfpp === "1") {
                  await this.$http.post("/organization/register", {
                      dwlb: this.dwlb,
                      dwqch: this.$refs.bz.name,
                      zjlb: this.$refs.bz.zjlb,
                      zjhm: this.$refs.bz.card,
                      sshy: this.$refs.bz.sshy,
                      zhlb: this.$refs.bz.zhlb,
                      khyh: this.$refs.bz.khyh,
                      yhzh: this.$refs.bz.yhzh,
                      fddbrqc: this.$refs.bz.person,
                      fddbrzjlb: this.$refs.bz.frdbzjmc,
                      fddbrzjhm: this.$refs.bz.frdbzjhm,
                      txdz: this.$refs.bz.txdz,
                      qyzzzsh: this.$refs.bz.qyzzzsh,
                      fzrqch: this.$refs.bz.wtdlrqc,
                      fzrzjhm: this.$refs.bz.wtdlrzjhm,
                      fzrlxdh: this.$refs.bz.wtdlrlxdh,
                    }).then((res) => {
                      if (res.newUserID) {
                        this.func(res.newUserID);
                      } else {
                        this.$confirm("注册成功！请使用管理员账号登录", [
                          {
                            text: "知道了",
                          },
                        ]);
                      }
                    });
                } else {
                  await this.$confirm("法人名称与证件号码不相符", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          }
        }
        else {
          if(this.dwlb==='存量房主'||this.dwlb==='租主'){
                await this.$http.post("/organization/register", {
                dwlb: this.dwlb
              }).then((res) => {
                console.log(res)
                if (res.newUserID) {
                  this.func(res.newUserID);
                } else {
                  this.$confirm("注册成功！请使用管理员账号登录", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          }
          // if (this.dwlb === "研发人员" || this.dwlb === "体验用户") {
          //   this.$http.post("/v1/user/account/bindOrg", {
          //       dwxh: this.dwlb === "研发人员" ? 520 : 521,
          //       grxh: JSON.parse(localStorage.getItem("_userinfo")).grxh,
          //     }).then((res) => {
          //       this.$confirm("注册成功,请重新登录", [
          //         {
          //           text: "知道了",
          //           onPress: () => {
          //             //清除后台token
          //             let tempSelectList = this.$bit.storage.getItem(
          //               "tempSelectList"
          //             );
          //             this.$http.get("/sys/login/logout").then((res) => {
          //               this.$bit.storage.clear();
          //               this.$bit.session.clear();
          //               if (tempSelectList) {
          //                 this.$bit.storage.setItem("tempSelectList",tempSelectList);
          //               }
          //               this.$router.push("/login");
          //             });
          //           },
          //         },
          //       ]);
          //     });
          // }
        }
      }
    },
    seeAgreement() {
      this.$router.replace("/agreement?id=2");
    },
    selectType(e) {
      this.dwlb = e;
      switch (e) {
        case "开发企业":
          case "研发人员":
            case "体验用户":
          this.company = true;
          this.money = false;
          this.government = false;
          this.resouce = false;
          this.other = false;
          this.myhome = false;
          this.bz = false;
          break;
        case "银行":
          this.money = true;
          this.company = false;
          this.government = false;
          this.resouce = false;
          this.other = false;
          this.myhome = false;
          this.bz = false;
          break;
        case "住建/房管":
        case "资规局":
        case "行政审批局":
        case "法院":
          this.government = true;
          this.company = false;
          this.money = false;
          this.resouce = false;
          this.other = false;
          this.myhome = false;
          this.bz = false;
          break;
        case "经纪企业":
          this.government = false;
          this.company = false;
          this.money = false;
          this.resouce = true;
          this.other = false;
          this.myhome = false;
          this.bz = false;
          break;
        case "权籍调查企业":
        case "测绘企业":
        case "担保企业":
        case "非开发企业":
          this.government = false;
          this.company = false;
          this.money = false;
          this.resouce = false;
          this.other = true;
          this.myhome = false;
          this.bz = false;
          break;
        case "有房家庭":
          this.myhome = true;
          this.government = false;
          this.company = false;
          this.money = false;
          this.resouce = false;
          this.other = false;
          this.bz = false;
          break;
        case "保证企业":
          this.government = false;
          this.company = false;
          this.money = false;
          this.resouce = false;
          this.other = false;
          this.myhome = false;
          this.bz = true;
          break;
        default:
          this.government = true;
          if(e==='消费者'||e==='存量房主'||e==='租主'){
            this.government = false;
          }
          this.company = false;
          this.money = false;
          this.resouce = false;
          this.other = false;
          this.myhome = false;
          this.bz = false;
      }
    },
    async func(data) {
      await this.$loading.show();
      let tempSelectList = this.$bit.storage.getItem("tempSelectList");
      await this.$http.get(`/sys/login/changeRoleType?grxh=${data}`, { bitload: false }).then(async (res1) => {
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          await this.$bit.storage.setItem("isLogin", true);
          await this.$bit.storage.setItem("isToken", res1);
          if (tempSelectList) {
            await this.$bit.storage.setItem("tempSelectList", tempSelectList);
          }
          await this.$store.commit("isLogin", true);
          await this.$store.commit("isToken", res1);
          let timer = setTimeout(async () => {
            clearTimeout(timer);
            await this.$api.getGrInfo().then(async (res) => {
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              //存到vuex
              await this.$store.commit("userInfo/set", res);
              await this.$loading.hide();
              await this.$message.success("注册成功!");
              await this.$router.replace("/user/myunit");
            });
          }, 1000);
        }).catch(async (err) => {
          await this.$loading.hide();
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          if (tempSelectList) {
            this.$bit.storage.setItem("tempSelectList", tempSelectList);
          }
          await this.$confirm("注册失败,请重新登录!", [
            {
              text: "知道了",
              onPress: async () => {
                await this.$router.replace("/login");
              },
            },
          ]);
        });
    },
  },
};
</script>
<style scoped>
</style>