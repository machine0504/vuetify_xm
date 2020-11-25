<template>
  <v-container fluid>
    <v-banner single-line>
      <v-icon slot="icon" color="warning" size="36">
        mdi-wifi-strength-alert-outline
      </v-icon>
      {{ edit ? "请等待法定代表人审核!" : "请重新修改并提交!" }}
    </v-banner>
    <v-form ref="form" lazy-validation v-model="valid">
      <!-- <v-row v-for="(value, key, i) in regisData" :key="i">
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
            :disabled="key === 'dwlb' ? true : edit"
            :value="value"
            :rules="validateRules.NOEmpty"
            v-model="inputData[key]"
          ></bit-input>
        </v-col>
      </v-row> -->
      <v-row v-for="(item, i) in testData" :key="i">
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="单位类别"
            v-model="item.dwlb"
            disabled
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="单位全称"
            v-model="item.dwqch"
            :disabled="edit"
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="所属行业"
            v-model="item.sshy"
            :disabled="edit"
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="统一社会信用代码"
            v-model="item.zjhm"
            :disabled="edit"
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.qyzzzsh !== null">
          <bit-input
            label="企业资质证书号"
            v-model="item.qyzzzsh"
            :disabled="edit"
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.yyzz !== null">
          <bit-input
            label="营业执照"
            v-model="item.yyzz"
            :disabled="edit"
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.zzjgdm !== null">
          <bit-input
            label="组织机构代码"
            v-model="item.zzjgdm"
            :disabled="edit"
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.khyh !== null">
          <bit-input
            label="开户银行"
            v-model="item.khyh"
            :disabled="edit"
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.yhzh !== null">
          <bit-input
            label="银行账号"
            v-model="item.yhzh"
            :disabled="edit"
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="法定代表人名称"
            v-model="item.fddbrqc"
            disabled
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4" v-if="item.dwdbrmc !== null">
          <bit-input
            label="单位负责人名称"
            v-model="item.dwdbrmc"
            disabled
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="管理员姓名"
            v-model="item.fzrqch"
            :disabled="edit"
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="管理员证件号"
            v-model="item.fzrzjhm"
            :disabled="edit"
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
        <v-col cols="12" sm="6" lg="4">
          <bit-input
            label="管理员联系电话"
            v-model="item.fzrlxdh"
            :disabled="edit"
            :rules="validateRules.NOEmpty"
          ></bit-input>
        </v-col>
      </v-row>
    </v-form>
    <v-row justify="space-around">
      <v-btn
        color="orange"
        style="color: #fff"
        v-if="!edit"
        @click="seeYj"
        large
        >审批意见</v-btn
      >
      <v-btn
        color="green"
        style="color: #fff"
        v-if="!edit"
        @click="submit"
        large
        >重新提交</v-btn
      >
      <v-btn
        color="orange"
        style="color: #fff"
        v-if="edit"
        @click="process"
        large
        >查看进度</v-btn
      >
      <v-btn color="green" style="color: #fff" v-if="edit" @click="share" large
        >重新分享</v-btn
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
      testData: [],
      newdata: {},
      //校验规则
      validateRules: {
        ...validateRules,
      },
      valid: true,
      edit: true,
      inputData: {},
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
          this.testData.push(res);
          this.inputData = res;
        });
    }
  },
  //   watch:{
  //       regisData(nval,oval){
  //           this.regisData=oval
  //       }
  //   },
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
      if (this.$refs.form.validate()) {
        if (
          this.inputData.dwlb === "开发企业" ||
          this.inputData.dwlb === "政策性企业" ||
          this.inputData.dwlb === "经纪企业"
        ) {
          let json = {
            dwlb: this.inputData.dwlb,
            dwqch: this.inputData.dwqch,
            zjlb: this.inputData.zjlb,
            zjhm: this.inputData.zjhm,
            yyzz: this.inputData.yyzz,
            zzjgdm: this.inputData.zzjgdm,
            sshy: this.inputData.sshy,
            fddbrqc: this.inputData.fddbrqc,
            fddbrzjlb: this.inputData.fddbrzjlb,
            fddbrzjhm: this.inputData.fddbrzjhm,
            txdz: this.inputData.txdz,
            qyzzzsh: this.inputData.qyzzzsh,
            fzrqch: this.inputData.fzrqch,
            fzrzjhm: this.inputData.fzrzjhm,
            fzrlxdh: this.inputData.fzrlxdh,
            ywbh: this.inputData.ywbh,
          };
          this.register(json);
        } else if (this.inputData.dwlb === "保证企业") {
          let json = {
            dwlb: this.inputData.dwlb,
            dwqch: this.inputData.dwqch,
            zjlb: this.inputData.zjlb,
            zjhm: this.inputData.zjhm,
            yyzz: this.inputData.yyzz,
            zzjgdm: this.inputData.zzjgdm,
            sshy: this.inputData.sshy,
            zhlb: this.inputData.zhlb,
            khyh: this.inputData.khyh,
            yhzh: this.inputData.yhzh,
            fddbrqc: this.inputData.fddbrqc,
            fddbrzjlb: this.inputData.fddbrzjlb,
            fddbrzjhm: this.inputData.fddbrzjhm,
            txdz: this.inputData.txdz,
            qyzzzsh: this.inputData.qyzzzsh,
            fzrqch: this.inputData.fzrqch,
            fzrzjhm: this.inputData.fzrzjhm,
            fzrlxdh: this.inputData.fzrlxdh,
            ywbh: this.inputData.ywbh,
          };
          this.register(json);
        } else if (this.inputData.dwlb === "银行") {
          let json = {
            dwlb: this.inputData.dwlb,
            dwqch: this.inputData.dwqch,
            zjlb: this.inputData.zjlb,
            zjhm: this.inputData.zjhm,
            yyzz: this.inputData.yyzz,
            zzjgdm: this.inputData.zzjgdm,
            sshy: this.inputData.sshy,
            fddbrqc: this.inputData.fddbrqc,
            fddbrzjlb: this.inputData.fddbrzjlb,
            fddbrzjhm: this.inputData.fddbrzjhm,
            dwfzrmc: this.inputData.dwdbrmc,
            txdz: this.inputData.txdz,
            fzrqch: this.inputData.fzrqch,
            fzrzjhm: this.inputData.fzrzjhm,
            fzrlxdh: this.inputData.fzrlxdh,
            ywbh: this.inputData.ywbh,
          };
          this.register1(json);
        } else {
          let json = {
            dwlb: this.inputData.dwlb,
            dwqch: this.inputData.dwqch,
            zjlb: this.inputData.zjlb,
            zjhm: this.inputData.zjhm,
            yyzz: this.inputData.yyzz,
            zzjgdm: this.inputData.zzjgdm,
            sshy: this.inputData.sshy,
            fddbrqc: this.inputData.fddbrqc,
            fddbrzjlb: this.inputData.fddbrzjlb,
            fddbrzjhm: this.inputData.fddbrzjhm,
            txdz: this.inputData.txdz,
            fzrqch: this.inputData.fzrqch,
            fzrzjhm: this.inputData.fzrzjhm,
            fzrlxdh: this.inputData.fzrlxdh,
            ywbh: this.inputData.ywbh,
          };
          this.register(json);
        }
      }
    },
    process() {
      this.$bit.router.push("/ctt/yw/pubyw/process", {
        ywxh: "",
        ywbh: this.$route.query.ywbh,
      });
    },
    share() {
      if (this.regisData.dwlb !== "银行") {
        let shareConfig = {
          config4: `${this.regisData.fzrqch}(${"单位管理员"}),申请注册${
            this.regisData.dwlb
          }-${this.regisData.dwqch}`,
          config3: `请分享此二维码给法人代表审核`,
        };
        let sessionId = "shareConfig_" + this.$bit.uuid();
        this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
        this.$loading.hide();
        this.$bit.router.replace("/share", {
          share: `bitscan/unitfr?ywbh=${this.regisData.ywbh}&hdxh=${this.regisData.ywmcxh}&fddbrqc=${this.regisData.fddbrqc}`,
          shareType: sessionId,
        });
      } else {
        let shareConfig = {
          config4: `${this.regisData.fzrqch}(${"单位管理员"}),申请注册${
            this.regisData.dwlb
          }-${this.regisData.dwqch}`,
          config3: `请分享此二维码给法人代表审核`,
        };
        let sessionId = "shareConfig_" + this.$bit.uuid();
        this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
        this.$loading.hide();
        this.$bit.router.replace("/share", {
          share: `bitscan/unitfr?ywbh=${this.regisData.ywbh}&hdxh=${this.regisData.ywmcxh}&fddbrqc=${this.regisData.fddbrqc}&dwfzr=${this.regisData.dwdbrmc}`,
          shareType: sessionId,
        });
      }
    },
    cxshare(inputData) {
      let shareConfig = {
        config4: `${inputData.fzrqch}(${"单位管理员"}),申请注册${
          inputData.dwlb
        }-${inputData.dwqch}`,
        config3: `请分享此二维码给法人代表审核`,
      };
      let sessionId = "shareConfig_" + this.$bit.uuid();
      this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
      this.$loading.hide();
      this.$bit.router.replace("/share", {
        share: `bitscan/unitfr?ywbh=${inputData.ywbh}&hdxh=${inputData.hdxh}&fddbrqc=${inputData.fddbrqc}`,
        shareType: sessionId,
      });
    },
    //银行
    cxshare1(inputData) {
      let shareConfig = {
        config4: `${inputData.fzrqch}(${"单位管理员"}),申请注册${
          inputData.dwlb
        }-${inputData.dwqch}`,
        config3: `请分享此二维码给法人代表或单位负责人审核`,
      };
      let sessionId = "shareConfig_" + this.$bit.uuid();
      this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
      this.$loading.hide();
      this.$bit.router.replace("/share", {
        share: `bitscan/unitfr?ywbh=${inputData.ywbh}&hdxh=${inputData.hdxh}&fddbrqc=${inputData.fddbrqc}&dwfzr=${inputData.dwfzrmc}`,
        shareType: sessionId,
      });
    },
    // async func(data) {
    //   await this.$loading.show();
    //   let tempSelectList = this.$bit.storage.getItem("tempSelectList");
    //   await this.$http
    //     .get(`/sys/login/changeRoleType?grxh=${data}`, { bitload: false })
    //     .then(async (res1) => {
    //       await this.$bit.storage.clear();
    //       await this.$bit.session.clear();
    //       await this.$bit.storage.setItem("isLogin", true);
    //       await this.$bit.storage.setItem("isToken", res1);
    //       if (tempSelectList) {
    //         await this.$bit.storage.setItem("tempSelectList", tempSelectList);
    //       }
    //       await this.$store.commit("isLogin", true);
    //       await this.$store.commit("isToken", res1);
    //       let timer = setTimeout(async () => {
    //         clearTimeout(timer);
    //         await this.$api.getGrInfo().then(async (res) => {
    //           res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
    //           //存到vuex
    //           await this.$store.commit("userInfo/set", res);
    //           await this.$loading.hide();
    //           if (this.dqstate) {
    //             await this.$message.success("注册成功!");
    //             await this.$router.replace("/index");
    //           }
    //         });
    //       }, 1000);
    //     })
    //     .catch(async (err) => {
    //       await this.$loading.hide();
    //       await this.$bit.storage.clear();
    //       await this.$bit.session.clear();
    //       if (tempSelectList) {
    //         this.$bit.storage.setItem("tempSelectList", tempSelectList);
    //       }
    //       await this.$confirm("注册失败,请重新登录!", [
    //         {
    //           text: "知道了",
    //           onPress: async () => {
    //             await this.$router.replace("/login");
    //           },
    //         },
    //       ]);
    //     });
    // },
    async register(json) {
      await this.$http.post("/organization/register", json).then((res) => {
        let inputData = {
          fzrqch: this.inputData.fzrqch,
          dwlb: this.inputData.dwlb,
          dwqch: this.inputData.dwqch,
          ywbh: res.ywbh,
          hdxh: res.hdxh,
          fddbrqc: this.inputData.fddbrqc,
        };
        this.cxshare(inputData);
      });
    },
    //银行
    async register1(json) {
      await this.$http.post("/organization/register", json).then((res) => {
        let inputData = {
          fzrqch: this.inputData.fzrqch,
          dwlb: this.inputData.dwlb,
          dwqch: this.inputData.dwqch,
          ywbh: res.ywbh,
          hdxh: res.hdxh,
          fddbrqc: this.inputData.fddbrqc,
          dwfzrmc: this.inputData.dwdbrmc,
        };
        this.cxshare1(inputData);
      });
    },
  },
};
</script>