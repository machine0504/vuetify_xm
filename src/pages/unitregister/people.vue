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

      <v-row justify="center" align="center">
        <v-checkbox
          v-model="checkbox"
          :rules="[v => !!v || 'You must agree to continue!']"
          required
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
export default {
  data() {
    const defaultForm = Object.freeze({
      dwlb: "消费者",
      zjlb: ""
    });
    return {
      form: Object.assign({}, defaultForm),
      card: "",
      dwqch: "",
      checkbox: false,
      terms: false,
      items: JSON.parse(window.localStorage.getItem("tempSelectList")).dwlx,
      dwlb: "",
      valid: true,
      typerules: [v => !!v || "单位名称不能为空"],
      //开发企业
      company: false,
      //银行
      money: false,
      //政府单位
      government: false,
      //中介机构
      resouce: false,
      //非开发企业
      other: false
    };
  },
  components: {
    company,
    money,
    government,
    resouce,
    other
  },
  methods: {
    goPage() {
      if (this.$refs.form.validate()) {
        //开发企业
        if (this.company) {
          this.$http
            .post("/organization/register", {
              dwlb: this.dwlb,
              dwqch: this.$refs.company.name,
              zjlb: this.$refs.company.zjlb,
              zjhm: this.$refs.company.card,
              sshy: this.$refs.company.sshy,
              fzjg: this.$refs.company.fzjg,
              fddbrqc: this.$refs.company.person,
              fddbrzjlb: this.$refs.company.frdbzjmc,
              fddbrzjhm: this.$refs.company.frdbzjhm,
              fddbrlxdh: this.$refs.company.frdblxdh,
              txdz: this.$refs.company.txdz,
              yzbm: this.$refs.company.yzbm,
              yyzzzch: this.$refs.company.yyzzzch,
              qyzzzsh: this.$refs.company.qyzzzsh,
              wtdlrqc: this.$refs.company.wtdlrqc,
              wtdlrlxdh: this.$refs.company.wtdlrlxdh
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
        }
        //银行
        else if (this.money) {
          this.$http
            .post("/organization/register", {
              dwlb: this.dwlb,
              dwqch: this.$refs.money.name,
              zjlb: this.$refs.money.zjlb,
              zjhm: this.$refs.money.card,
              sshy: this.$refs.money.sshy,
              fzjg: this.$refs.money.fzjg,
              fddbrqc: this.$refs.money.person,
              fddbrzjlb: this.$refs.money.frdbzjmc,
              fddbrzjhm: this.$refs.money.frdbzjhm,
              fddbrlxdh: this.$refs.money.frdblxdh,
              txdz: this.$refs.money.txdz,
              yzbm: this.$refs.money.yzbm,
              yyzzzch: this.$refs.money.yyzzzch,
              wtdlrqc: this.$refs.money.wtdlrqc,
              wtdlrlxdh: this.$refs.money.wtdlrlxdh
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
          //政府单位
        } else if (this.government) {
          this.$http
            .post("/organization/register", {
              dwlb: this.dwlb,
              dwqch: this.$refs.government.name,
              zjlb: this.$refs.government.zjlb,
              zjhm: this.$refs.government.card,
              sshy: this.$refs.government.sshy,
              fzjg: this.$refs.government.fzjg,
              fddbrqc: this.$refs.government.person,
              fddbrzjlb: this.$refs.government.frdbzjmc,
              fddbrzjhm: this.$refs.government.frdbzjhm,
              fddbrlxdh: this.$refs.government.frdblxdh,
              txdz: this.$refs.government.txdz,
              yzbm: this.$refs.government.yzbm,
              yyzzzch: this.$refs.government.yyzzzch,
              wtdlrqc: this.$refs.government.wtdlrqc,
              wtdlrlxdh: this.$refs.government.wtdlrlxdh
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
          //中介机构
        } else if (this.resouce) {
          this.$http
            .post("/organization/register", {
              dwlb: this.dwlb,
              dwqch: this.$refs.resouce.name,
              zjlb: this.$refs.resouce.zjlb,
              zjhm: this.$refs.resouce.card,
              sshy: this.$refs.resouce.sshy,
              fzjg: this.$refs.resouce.fzjg,
              fddbrqc: this.$refs.resouce.person,
              fddbrzjlb: this.$refs.resouce.frdbzjmc,
              fddbrzjhm: this.$refs.resouce.frdbzjhm,
              fddbrlxdh: this.$refs.resouce.frdblxdh,
              txdz: this.$refs.resouce.txdz,
              yzbm: this.$refs.resouce.yzbm,
              yyzzzch: this.$refs.resouce.yyzzzch,
              qyzzzsh: this.$refs.resouce.jjjgbazm,
              wtdlrqc: this.$refs.resouce.wtdlrqc,
              wtdlrlxdh: this.$refs.resouce.wtdlrlxdh
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
        }
        //非开发企业
        else if (this.other) {
          this.$http
            .post("/organization/register", {
              dwlb: this.dwlb,
              dwqch: this.$refs.other.name,
              zjlb: this.$refs.other.zjlb,
              zjhm: this.$refs.other.card,
              sshy: this.$refs.other.sshy,
              fzjg: this.$refs.other.fzjg,
              fddbrqc: this.$refs.other.person,
              fddbrzjlb: this.$refs.other.frdbzjmc,
              fddbrzjhm: this.$refs.other.frdbzjhm,
              fddbrlxdh: this.$refs.other.frdblxdh,
              txdz: this.$refs.other.txdz,
              yzbm: this.$refs.other.yzbm,
              yyzzzch: this.$refs.other.yyzzzch,
              wtdlrqc: this.$refs.other.wtdlrqc,
              wtdlrlxdh: this.$refs.other.wtdlrlxdh
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
        }
      }
    },
    seeAgreement() {
      this.$router.replace("/agreement?id=2");
    },
    selectType(e) {
      console.log(e);
      this.dwlb = e;
      switch (e) {
        case "开发企业":
          this.company = true;
          this.money = false;
          this.government = false;
          this.resouce = false;
          this.other = false;
          break;
        case "银行":
          this.money = true;
          this.company = false;
          this.government = false;
          this.resouce = false;
          this.other = false;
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
          break;
        case "经纪企业":
          this.government = false;
          this.company = false;
          this.money = false;
          this.resouce = true;
          this.other = false;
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
          break;
        default:
          this.government = false;
          this.company = false;
          this.money = false;
          this.resouce = false;
          this.other = false;
      }
    }
  }
};
</script>
<style scoped>
</style>