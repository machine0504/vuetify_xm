<template>
  <v-container fluid>
    <v-banner single-line>
      <v-icon slot="icon" color="warning" size="36">
        mdi-wifi-strength-alert-outline
      </v-icon>
      {{ edit ? "请等待管理员审核!" : "请重新修改并提交!" }}
    </v-banner>
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row v-for="(value, key, i) in regisData" :key="i">
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="4"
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
            :disabled="key === 'dwlb' ? true : edit"
            :value="value"
          ></bit-input>
        </v-col>
      </v-row>
    </v-form>
    <v-row justify="space-around">
      <v-btn color="orange" style="color: #fff" v-if="!edit" @click="seeYj" large
        >审批意见</v-btn
      >
      <v-btn color="green" style="color: #fff" v-if="!edit" @click="submit" large
        >提交</v-btn
      >
      <v-btn color="green" style="color: #fff" v-if="edit" @click="share" large
        >分享</v-btn
      >
    </v-row>
  </v-container>
</template>
<script>
/*eslint-disable*/
import { unitConfig } from "./config.js";
import validateRules from "@/common/validate-rules";
export default {
  data() {
    return {
      regisData: {},
      newdata: {},
      //校验规则
      validateRules: {
        ...validateRules,
      },
      valid: true,
      edit: true,
    };
  },
  async created() {
    if (this.$route.query.ywbh) {
      if (this.$route.query.hdwz && this.$route.query.hdwz === "首活动") {
        this.edit = false;
      } else {
        this.edit = true;
      }
      await this.$http
        .post("/organization/queryByYwbh", {
          ywbh: this.$route.query.ywbh,
        })
        .then((res) => {
          console.log(res);
          this.regisData = res;
        });
    }
  },
  methods: {
    loadData(k) {
      k = unitConfig(k);
      return k;
    },
    seeYj() {
      this.$bit.router.push("/ctt/yw/pubyw/process", {
        ywxh: "",
        ywbh: this.$route.query.ywbh,
      });
    },
    submit() {
      //   this.$http.post("/workflow/submit", {
      //       hdxh: "",
      //       ywbh: this.$route.query.ywbh,
      //       uuid: "",
      //     })
      //     .then((res) => {
      //       console.log(res);
      //     });
    },
    share() {
      let shareConfig = {
        config4: `${this.regisData.fzrqch}(${"单位管理员"}),申请注册${
          this.regisData.dwlb
        }
                  -
                  ${this.regisData.dwqch}`,
        config3: `请分享此二维码给法人代表审核`,
      };
      let sessionId = "shareConfig_" + this.$bit.uuid();
      this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
      this.$loading.hide();
      this.$bit.router.replace("/share", {
        share: `bitscan/unitfr?ywbh=${this.regisData.ywbh}&hdxh=${this.regisData.hdxh}&fddbrqc=${this.regisData.fddbrqc}`,
        shareType: sessionId,
      });
    },
  },
};
</script>