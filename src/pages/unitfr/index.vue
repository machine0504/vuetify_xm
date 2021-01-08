
<template>
  <v-container id="wrap" fluid>
    <v-container id="head">
      <v-row class="applogo1" justify="center">
        <!-- <v-img v-if="!isBaoJi" src="@/assets/applogo1.gif"></v-img> -->
      </v-row>
    </v-container>
    <v-container>
      <v-banner single-line>
        <v-icon slot="icon" color="warning" size="36">
          mdi-wifi-strength-alert-outline
        </v-icon>
        请核对单位信息和管理员信息!
      </v-banner>
      <!-- <v-row  v-for="(value, key, i) in regisData" :key="i">
            <v-col
        cols="12"
          v-if="
            key !== 'zjlb' &&
            key !== 'fddbrzjlb' &&
            key !== 'fddbrzjhm' &&
            key !== 'ywbh' &&
            key !== 'fzrzjlb' &&
            key !== 'fzrgrlb' &&
            key !== 'fzrgrxh' &&
            key !== 'dwxh' &&
            key !== 'ywmcxh' &&
            key !== 'hdxh' &&
            value !== null
          "
            >
              <bit-input
                :label="loadData(key)"
                :value="value"
                disabled
              ></bit-input>
            </v-col>
        </v-row> -->
      <v-row v-for="(item, i) in testData" :key="i">
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="单位类别" v-model="item.dwlb" disabled></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="单位全称" v-model="item.dwqch" disabled></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input label="所属行业" v-model="item.sshy" disabled></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="统一社会信用代码"
            v-model="item.zjhm"
            disabled
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.qyzzzsh !== null">
          <bit-input
            label="企业资质证书号"
            v-model="item.qyzzzsh"
            disabled
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.yyzz !== null">
          <bit-input label="营业执照" v-model="item.yyzz" disabled></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.zzjgdm !== null">
          <bit-input
            label="组织机构代码"
            v-model="item.zzjgdm"
            disabled
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.khyh !== null">
          <bit-input label="开户银行" v-model="item.khyh" disabled></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.yhzh !== null">
          <bit-input label="银行账号" v-model="item.yhzh" disabled></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="法定代表人名称"
            v-model="item.fddbrqc"
            disabled
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.dwdbrmc !== null">
          <bit-input
            label="单位负责人名称"
            v-model="item.dwdbrmc"
            disabled
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="管理员姓名"
            v-model="item.fzrqch"
            disabled
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="管理员证件号"
            v-model="item.fzrzjhm"
            disabled
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="管理员联系电话"
            v-model="item.fzrlxdh"
            disabled
          ></bit-input>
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
import { unitConfig } from "./config.js";
import validateRules from "@/common/validate-rules";
import TextAreaAutoComplete from "@/components/history/TextAreaAutoComplete";
export default {
  data() {
    return {
      isBaoJi: window.baseConfig.versionType.indexOf('宝鸡')!=-1,
      regisData: {},
      testData: [],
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
    };
  },
  components: {
    TextAreaAutoComplete,
  },
  async created() {
    if (this.$route.query.ywbh) {
      let grinfo = JSON.parse(localStorage.getItem("_userinfo"));
      if (this.$route.query.dwfzr) {
        if (
          grinfo.grqch !== this.$route.query.fddbrqc &&
          grinfo.grqch !== this.$route.query.dwfzr
        ) {
          this.$confirm("请法定代表人或单位负责人审核.014MDX", [
            {
              text: "知道了",
              onPress: () => {
                this.$router.replace("/index");
              },
            },
          ]);
        }
      } else {
        if (grinfo.grqch !== this.$route.query.fddbrqc) {
          this.$confirm("请法定代表人审核.014MDX", [
            {
              text: "知道了",
              onPress: () => {
                this.$router.replace("/index");
              },
            },
          ]);
        }
      }
      await this.$http
        .post("/organization/queryByYwbh", {
          ywbh: this.$route.query.ywbh,
        })
        .then((res) => {
          console.log(res);
          this.regisData = res;
          this.testData.push(res);
        });
    }
  },
  methods: {
    loadData(k) {
      k = unitConfig(k);
      console.log(k);
      return k;
    },
    //不同意
    refuse() {
      this.dialog.flag = true;
      this.isAgree = false;
    },
    //同意
    agree() {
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
              this.$confirm("提交成功", [
                {
                  text: "知道了",
                  onPress: () => {
                    this.$router.replace("/index");
                  },
                },
              ]);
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