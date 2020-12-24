<template>
  <v-row>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-domain"
        label="单位名称"
        color="#9575cd"
        v-model="name"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-badge-account-horizontal-outline"
        label="统一社会信用代码"
        color="#9575cd"
        v-model="card"
        :rules="rules"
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
      <v-textarea
        dense
        prepend-icon="mdi-map-marker"
        label="通讯地址"
        color="#9575cd"
        v-model="txdz"
        :rules="rules"
        auto-grow
        rows="1"
      ></v-textarea>
    </v-col>
    <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-phone-in-talk-outline"
          label="单位联系电话"
          color="#9575cd"
          v-model="dwlxdh"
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
        prepend-icon="mdi-account-check"
        label="单位管理员姓名"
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
        label="单位管理员居民身份证号"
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
        label="单位管理员联系电话"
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
      rules: [(v) => !!v || "不能为空"],
      unitrules: [(v) => !!v || "单位名称不能为空"],
      Companyrules: [(v) => !!v || "社会信用代码不能为空"],
      personrules: [(v) => !!v || "法定代表人不能为空"],
      Mobilerules: [
        (v) => !!v || "手机号不能为空",
        (v) => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确",
      ],
      Idrules: [
        (v) => !!v || "居民身份证不能为空",
        (v) =>
          /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "居民身份证格式不正确",
      ],
      name: "",
      zjlb: "统一社会信用代码",
      card: "",
      book: "",
      person: "",
      dwlxdh: "",
      items: [],
      isLoading: false,
      search: null,
      frdbzjmc: "",
      frdbzjhm: "",
      sshy: "",
      txdz: "",
      wtdlrqc: "",
      wtdlrzjhm: "",
      wtdlrlxdh: "",
    };
  },
  components: {
    upload: () => import("../../../components/uploads/test"),
  },
  created() {
    let _userinfo = JSON.parse(localStorage.getItem("_userinfo"));
    this.wtdlrqc = _userinfo.grqch;
    this.wtdlrzjhm = _userinfo.zjhm;
    this.wtdlrlxdh = _userinfo.lxdh;
  },
};
</script>