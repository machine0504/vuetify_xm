<template>
  <v-row>
    <v-col cols="12" sm="6" v-if="!istls">
      <v-text-field
        dense
        prepend-icon="mdi-domain"
        label="单位名称"
        color="#9575cd"
        v-model="name"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6" v-else>
      <v-autocomplete
        v-model="name"
        :items="items"
        :loading="isLoading"
        :search-input.sync="search"
        color="#9575cd"
        hide-no-data
        hide-selected
        item-text="Description"
        item-value="API"
        label="单位名称"
        prepend-icon="mdi-domain"
        dense
        flat
        cache-items
        solo-inverted
        filled
        item-color
        @change="sureData"
        :rules="rules"
      ></v-autocomplete>
    </v-col>
    <v-col cols="12" sm="6" v-if="!islyg">
      <v-text-field
        dense
        prepend-icon="mdi-badge-account-horizontal-outline"
        label="统一社会信用代码"
        color="#9575cd"
        v-model="card"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6" v-else>
      <v-text-field
        dense
        prepend-icon="mdi-badge-account-horizontal-outline"
        label="统一社会信用代码"
        color="#9575cd"
        v-model="card"
        :rules="rules"
        @blur="lygSelectCompany"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-book-open-page-variant"
        label="所属行业"
        color="#9575cd"
        v-model="sshy"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-map-marker"
        label="通讯地址"
        color="#9575cd"
        v-model="txdz"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-clipboard-list-outline"
        label="企业资质证书号"
        color="#9575cd"
        v-model="qyzzzsh"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-select
        color="pink"
        label="请选择账号类别"
        dense
        v-model="zhlb"
        prepend-icon="mdi-account-box-outline"
        item-text="dicvalue"
        item-value="dicvalue"
        :items="itemval"
        hide-selected
      ></v-select>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-bank"
        label="开户银行名称"
        color="#9575cd"
        v-model="khyh"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-card-account-details-outline"
        label="开户银行卡号"
        color="#9575cd"
        v-model="yhzh"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-account"
        label="法定代表人名称"
        color="#9575cd"
        v-model="person"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-book-open-outline"
        label="法人代表证件名称"
        color="#9575cd"
        v-model="frdbzjmc"
        disabled
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-smart-card-outline"
        label="法人代表证件号码"
        color="#9575cd"
        v-model="frdbzjhm"
        :rules="Idrules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-account-check"
        label="单位负责人姓名"
        color="#9575cd"
        v-model="wtdlrqc"
        :rules="rules"
        disabled
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-card-account-details-star-outline"
        label="单位负责人居民身份证号"
        color="#9575cd"
        v-model="wtdlrzjhm"
        :rules="rules"
        disabled
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-cellphone-iphone"
        label="单位负责人联系电话"
        color="#9575cd"
        v-model="wtdlrlxdh"
        :rules="Mobilerules"
      ></v-text-field>
    </v-col>
  </v-row>
</template>
<script>
/*eslint-disable*/
export default {
  data() {
    return {
      itemval: JSON.parse(window.localStorage.getItem("tempSelectList")).dw_zhlb,
      rules: [(v) => !!v || "不能为空"],
      unitrules: [(v) => !!v || "单位名称不能为空"],
      Companyrules: [(v) => !!v || "社会信用代码不能为空"],
      bookrules: [(v) => !!v || "企业资质证书号不能为空"],
      personrules: [(v) => !!v || "法定代表人不能为空"],
      Mobilerules: [
        (v) => !!v || "手机号不能为空",
        (v) => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确",
      ],
      Idrules: [
        (v) => !!v || "身份证不能为空",
        (v) =>
          /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "身份证格式不正确",
      ],
      name: "",
      zjlb: "统一社会信用代码",
      card: "",
      book: "",
      person: "",
      mobile: "",
      items: [],
      isLoading: false,
      search: null,
      frdbzjmc: "居民身份证",
      frdbzjhm: "",
      sshy: "",
      txdz: "",
      qyzzzsh: "",
      wtdlrqc: "",
      wtdlrzjhm: "",
      wtdlrlxdh: "",
      zhlb: JSON.parse(window.localStorage.getItem("tempSelectList")).dw_zhlb[0].dicvalue,
      khyh: "",
      yhzh: "",
      istls: true,
      islyg: true,
    };
  },
  components: {
    upload: () => import("../../../components/uploads/test"),
  },
  watch: {
    search(val) {
      val && val !== this.name && this.selectUnit(val);
    },
  },
  created() {
    if (window.baseConfig.versionType == "铜陵") {
      this.istls = true;
      this.islyg = false;
    } else if (window.baseConfig.versionType == "连云港") {
      this.istls = false;
      this.islyg = true;
    } else {
      this.islyg = false;
      this.istls = false;
    }
    let _userinfo = JSON.parse(localStorage.getItem("_userinfo"));
    this.wtdlrqc = _userinfo.grqch;
    this.wtdlrzjhm = _userinfo.zjhm;
    this.wtdlrlxdh = _userinfo.lxdh;
  },
  methods: {
    selectUnit(v) {
      this.$http.post("/commonQuery/company/query/ah_tls", {
          qc: v,
        }).then((res) => {
          this.items = [];
          res.resultData.forEach((v, i) => {
            if (i <= 9) {
              this.items.push(v.QYQCH);
            }
          });
          this.isLoading = false;
        });
    },
    sureData() {
      this.$http.post("/commonQuery/company/query/ah_tls", {
          qc: this.name,
        }).then((res) => {
          console.log(res);
          this.person = res.resultData[0].FRDBMC;
          this.card = res.resultData[0].ZJHM;
          this.frdbzjmc = res.resultData[0].FRDBZJMC;
          this.frdbzjhm = res.resultData[0].FRDBZJHM;
          this.sshy = res.resultData[0].SSHY;
        });
    },
    //连云港查询企业
    lygSelectCompany() {
      console.log(this.name);
    },
  },
};
</script>