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
            item-text="dickey" item-value="dickey" :items="items" hide-selected
          ></v-select>
        </v-col>
      </v-row>
      <company v-if="company" ref="company"></company>
      <money v-else-if="money" ref="money"></money>
      <government v-else-if="government" ref="government"></government>
      <resouce v-else-if="resouce" ref="resouce"></resouce>
      <!-- <medium v-else-if="medium" ref="medium"></medium>
      <faw v-else-if="faw" ref="faw"></faw>
      <guoshui v-else-if="guoshui" ref="guoshui"></guoshui>
      <other v-else-if="other" ref="other"></other> -->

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
      <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="goPage">
        注册
        <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
      </v-btn>
    </v-row>
  </v-container>
</template>
<script>
/*eslint-disable*/
import company from "./components/company";
import money from "./components/money";
import government from "./components/government";
// import medium from "./components/medium";
// import other from "./components/other";
// import faw from './components/faw'
// import guoshui from './components/guoshui'
import resouce from './components/resouce'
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
      items:JSON.parse(window.localStorage.getItem('tempSelectList')).dwlx,
      dwlb:'',
      valid: true,
      // items: ["开发企业", "银行","住建/房管","资规局"],
      typerules: [v => !!v || "单位名称不能为空"],
      //开发企业
      company: false,
      //银行
      money: false,
      //住建/房管
      government: false,
      //资规局
      resouce:false,
      // //中介
      // medium: false,
      // //国税
      // guoshui:false,
      // //法院
      // faw:false,
      // //非开发企业
      // other: false
    };
  },
  components: {
    company,
    money,
    government,
    resouce
    // medium,
    // other,
    // faw,
    // guoshui,
    // resouce
  },
  created(){
    console.log(JSON.parse(window.localStorage.getItem('tempSelectList')).dwlx)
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
              sshy:this.$refs.company.sshy,
              fzjg:this.$refs.company.fzjg,
              fddbrqc:this.$refs.company.person,
              fddbrzjlb:this.$refs.company.frdbzjmc,
              fddbrzjhm:this.$refs.company.frdbzjhm,
              fddbrlxdh:this.$refs.company.frdblxdh,
              txdz:this.$refs.company.txdz,
              yzbm:this.$refs.company.yzbm,
              yyzzzch:this.$refs.company.yyzzzch,
              qyzzzsh:this.$refs.company.qyzzzsh,
              wtdlrqc:this.$refs.company.wtdlrqc,
              wtdlrlxdh:this.$refs.company.wtdlrlxdh,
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
              zjhm: this.$refs.money.card
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
            //住建/房管
        } else if (this.government) {
          this.$http
            .post("/organization/register", {
              dwlb: this.dwlb,
              dwqch: this.$refs.government.name,
              zjlb: this.$refs.government.zjlb,
              zjhm: this.$refs.government.card
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
            //规划局
        }else if(this.resouce){
                    this.$http
            .post("/organization/register", {
              dwlb: this.dwlb,
              dwqch: this.$refs.resouce.name,
              zjlb: this.$refs.resouce.zjlb,
              zjhm: this.$refs.resouce.card
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
        }
        // else if (this.medium) {
        //   this.$http
        //     .post("/organization/register", {
        //       dwlb: this.items[1],
        //       dwqch: this.$refs.medium.name,
        //       zjlb: this.$refs.medium.zjlb,
        //       zjhm: this.$refs.medium.card
        //     })
        //     .then(res => {
        //       this.$router.replace("/index");
        //     })
        //     .catch(err => {
        //       console.log(err);
        //     });
        // } 
        // else {
        //   this.$http
        //     .post("/organization/register", {
        //       dwlb: this.items[4],
        //       dwqch: this.$refs.other.name,
        //       zjlb: this.$refs.other.zjlb,
        //       zjhm: this.$refs.other.card
        //     })
        //     .then(res => {
        //       this.$router.replace("/index");
        //     })
        //     .catch(err => {
        //       console.log(err);
        //     });
        // }
      }
    },
    seeAgreement(){
      this.$router.replace('/agreement?id=2')
    },
    selectType(e) {
      console.log(e)
      this.dwlb=e
      switch (e) {
        case "开发企业":
          this.company = true;
          this.money = false;
          this.government = false;
          this.resouce=false
          // this.medium = false;
          // this.other = false;
          // this.faw=false
          break;
        // case "中介机构":
        //   this.medium = true;
        //   this.company = false;
        //   this.money = false;
        //   this.government = false;
        //   this.other = false;
        //   break;
        case "银行":
          this.money = true;
          this.company = false;
          this.government = false;
          this.resouce=false
          // this.medium = false;
          // this.other = false;
          break;
        // case "法院":case "国税":case "住建/房管":case "资规":
        case "住建/房管":
          this.government = true;
          this.company = false;
          this.money = false;
          this.resouce=false
          // this.medium = false;
          // this.other = false;
          break;
        case "资规局":
          this.government = false;
          this.company = false;
          this.money = false;
          this.resouce=true
          break;
        // case "非开发企业":
        //   this.other = true;
        //   this.company = false;
        //   this.medium = false;
        //   this.money = false;
        //   this.government = false;
        //   break;
      }
    }
  }
};
</script>
<style scoped>
</style>