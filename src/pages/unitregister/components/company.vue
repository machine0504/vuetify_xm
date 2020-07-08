<template>
  <v-row>
    <v-col cols="12" sm="6">
      <!-- <v-autocomplete
        v-model="name"
        :items="items"
        :loading="isLoading"
        :search-input.sync="search"
        color="#9575cd"
        hide-no-data
        hide-selected
        item-text="Description"
        item-value="API"
        placeholder="请输入单位名称"
        prepend-icon="mdi-domain"
        dense
        flat
        cache-items
        solo-inverted
        filled
        item-color
        @change="sureData"
        :rules="rules"
      ></v-autocomplete> -->
      <v-text-field dense prepend-icon="mdi-domain" placeholder="请输入单位名称" color="#9575cd" v-model="name" :rules="rules">
      </v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-account"
        placeholder="请输入法定代表人名称"
        color="#9575cd"
        v-model="person"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-book-open-outline"
        placeholder="请输入法人代表证件名称"
        color="#9575cd"
        v-model="frdbzjmc"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-numeric"
        placeholder="请输入法人代表证件号码"
        color="#9575cd"
        v-model="frdbzjhm"
        :rules="Idrules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-phone"
        placeholder="请输入法人代表联系电话"
        color="#9575cd"
        v-model="frdblxdh"
        :rules="Mobilerules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-badge-account-horizontal-outline"
        placeholder="请输入统一社会信用代码"
        color="#9575cd"
        v-model="card"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-book-open-page-variant"
        placeholder="请输入所属行业"
        color="#9575cd"
        v-model="sshy"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-book-variant"
        placeholder="请输入发证机关"
        color="#9575cd"
        v-model="fzjg"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-map-marker"
        placeholder="请输入通讯地址"
        color="#9575cd"
        v-model="txdz"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-format-list-numbered"
        placeholder="请输入邮政编码"
        color="#9575cd"
        v-model="yzbm"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-clipboard-text-outline"
        placeholder="请输入营业执照注册号"
        color="#9575cd"
        v-model="yyzzzch"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-clipboard-list-outline"
        placeholder="请输入企业资质证书号"
        color="#9575cd"
        v-model="qyzzzsh"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-card-account-phone-outline"
        placeholder="请输入委托代理人"
        color="#9575cd"
        v-model="wtdlrqc"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-cellphone-iphone"
        placeholder="请输入委托代理人联系电话"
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
      rules: [v => !!v || "不能为空"],
      unitrules: [v => !!v || "单位名称不能为空"],
      Companyrules: [v => !!v || "社会信用代码不能为空"],
      bookrules: [v => !!v || "企业资质证书号不能为空"],
      personrules: [v => !!v || "法定代表人不能为空"],
      Mobilerules: [
        v => !!v || "手机号不能为空",
        v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
      ],
      Idrules: [
        v => !!v || "身份证不能为空",
        v =>
          /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "身份证格式不正确"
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
      frdbzjmc: "",
      frdbzjhm: "",
      frdblxdh: "",
      sshy: "",
      fzjg: "",
      txdz: "",
      yzbm: "",
      yyzzzch: "",
      qyzzzsh: "",
      wtdlrqc: "",
      wtdlrlxdh: ""
    };
  },
  components: {
    upload: () => import("../../../components/uploads/test")
  },
  watch: {
    search(val) {
      val && val !== this.name && this.selectUnit(val);
    }
  },
  methods: {
    selectUnit(v) {
      // this.$http
      //   .post("/commonQuery/company/query/ah_tls", {
      //     qc: v
      //   })
      //   .then(res => {
      //     this.items = [];
      //     for (let i in res.resultData) {
      //       if (i > 9) {
      //         break;
      //       } else {
      //         this.items.push(`${res.resultData[i].QYQCH}`);
      //       }
      //     }
      //     this.isLoading = false;
      //   })
    },
    sureData() {
      this.$http
        .post("/commonQuery/company/query/ah_tls", {
          qc: this.name
        })
        .then(res => {
          this.person = res.resultData[0].FRDBMC;
          this.card = res.resultData[0].ZJHM;
          this.frdbzjmc = res.resultData[0].FRDBZJMC;
          this.frdbzjhm = res.resultData[0].FRDBZJHM;
          this.frdblxdh = res.resultData[0].FRDBLXDH;
          this.sshy = res.resultData[0].SSHY;
          this.fzjg = res.resultData[0].FZJG;
        });
    }
  }
};
</script>