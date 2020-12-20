<template>
  <v-row>
    <v-col cols="12">
      <span style="color: orange">请输入单位全称或统一社会信用代码</span>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-domain"
        label="单位全称"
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
    <v-col cols="12" style="display: flex; justify-content: flex-end">
      <v-btn
        class="search-btn mb-1 ml-2 mt-1"
        large
        color="primary"
        @click="selectCont"
      >
        <v-icon
          size="20"
          style="width: 10px; margin-top: 4px; margin-right: 6px"
          >mdi-magnify</v-icon
        >
        搜索
      </v-btn>
    </v-col>
    <template v-if="listShow">
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-badge-account-horizontal-outline"
          label="营业执照"
          color="#9575cd"
          v-model="yyzz"
          :rules="rules"
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-badge-account-horizontal-outline"
          label="组织机构代码"
          color="#9575cd"
          v-model="zzjgdm"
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
          prepend-icon="mdi-clipboard-list-outline"
          label="企业资质证书号"
          color="#9575cd"
          v-model="qyzzzsh"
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
    </template>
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
      yyzz: "",
      zzjgdm: "",
      book: "",
      person: "",
      mobile: "",
      items: [],
      isLoading: false,
      search: null,
      frdbzjmc: "",
      frdbzjhm: "",
      sshy: "",
      txdz: "",
      qyzzzsh: "",
      wtdlrqc: "",
      wtdlrzjhm: "",
      wtdlrlxdh: "",
      timer: null,
      state: true,
      newname: "",
      //新增
      listShow: false,
    };
  },
  components: {
    upload: () => import("../../../components/uploads/test"),
  },
  watch: {
    search(val) {
      this.newname = val;
      // if (!this.blur) {
      //   if (this.timer) {
      //     clearTimeout(this.timer);
      //   }
      //   this.timer = setTimeout(() => {
      //     val && val !== this.name && this.selectUnit(val);
      //   }, 2000);
      // }
    },
  },
  created() {
    let _userinfo = JSON.parse(localStorage.getItem("_userinfo"));
    this.wtdlrqc = _userinfo.grqch;
    this.wtdlrzjhm = _userinfo.zjhm;
    this.wtdlrlxdh = _userinfo.lxdh;
  },
  methods: {
    async selectCont() {
      if (this.name === "" && this.card === "") {
        this.$confirm("请输入单位全称", [
          {
            text: "知道了",
          },
        ]);
      } else {
        try {
          await this.$http
            .post("/adimsg/getEnterpriseInfo", {
              name: this.name,
              tyshxydm: this.card,
            })
            .then((res) => {
              console.log(res);
              if (res.type == "success" && JSON.stringify(res.data) == "{}") {
                this.$confirm("未搜索到信息!", [
                  {
                    text: "重新搜索",
                    onPress: () => {
                      this.name = "";
                      this.card = "";
                    },
                  },
                  {
                    text: "手动录入",
                    onPress: () => {
                      this.listShow = true;
                    },
                  },
                ]);
              } else if (res.type == "fail") {
                this.$confirm("未搜索到信息!", [
                  {
                    text: "手动录入",
                    onPress: () => {
                      this.listShow = true;
                    },
                  },
                ]);
              } else {
                this.name = res.data.YWXX.QYMC;
                this.card = res.data.YWXX.TYSHXYDM;
                this.person = res.data.YWXX.FDDBR;
                this.listShow = true;
              }
            })
            .catch((e) => {
              this.$confirm("未搜索到信息!", [
                {
                  text: "手动录入",
                  onPress: () => {
                    this.listShow = true;
                  },
                },
              ]);
            });
        } catch (e) {
          this.listShow = true;
        }
      }
    },
    blurSelect() {
      this.selectUnit(this.newname);
    },
    async selectUnit(v) {
      if (window.baseConfig.versionType.indexOf("连云港") !== -1) {
        try {
          await this.$http
            .post(
              "/commonQuery/company/query/js_lyg",
              {
                qc: v,
              },
              { errorHandle: false }
            )
            .then((res) => {
              this.items = [];
              if (res.datas.length > 0) {
                res.datas.forEach((v, i) => {
                  if (i <= 9) {
                    this.items.push(v.entname);
                  }
                });
                this.isLoading = false;
              } else {
                this.$confirm("未搜索到信息!", [
                  {
                    text: "手动录入",
                    onPress: () => {
                      this.state = false;
                      this.name = v;
                    },
                  },
                  {
                    text: "重新搜索",
                    onPress: () => {
                      this.name = "";
                    },
                  },
                ]);
              }
            })
            .catch((e) => {
              this.$confirm("未搜索到信息!", [
                {
                  text: "手动录入",
                  onPress: () => {
                    this.state = false;
                    this.name = v;
                  },
                },
              ]);
            });
        } catch (e) {
          this.state = false;
        }
      } else {
        try {
          await this.$http
            .post(
              "/commonQuery/company/query/ah_tls",
              {
                qc: v,
              },
              { errorHandle: false }
            )
            .then((res) => {
              this.items = [];
              if (res.resultData.length > 0) {
                res.resultData.forEach((v, i) => {
                  if (i <= 9) {
                    this.items.push(v.QYQCH);
                  }
                });
                this.isLoading = false;
              } else {
                this.$confirm("未搜索到信息!", [
                  {
                    text: "手动录入",
                    onPress: () => {
                      this.state = false;
                      this.name = v;
                    },
                  },
                  {
                    text: "重新搜索",
                    onPress: () => {
                      this.name = "";
                    },
                  },
                ]);
              }
            })
            .catch((e) => {
              this.$confirm("未搜索到信息!", [
                {
                  text: "手动录入",
                  onPress: () => {
                    this.state = false;
                    this.name = v;
                  },
                },
              ]);
            });
        } catch (e) {
          this.state = false;
        }
      }
    },
    sureData() {
      if (window.baseConfig.versionType.indexOf("连云港") !== -1) {
        this.$http
          .post(
            "/commonQuery/company/query/js_lyg",
            {
              qc: this.name,
            },
            { errorHandle: false }
          )
          .then((res) => {
            console.log(res);
            this.person = res.datas[0].name;
            this.card = res.datas[0].uniscid;
            this.txdz = res.datas[0].dom;
            // this.frdbzjmc = res.resultData[0].FRDBZJMC;
            // this.frdbzjhm = res.resultData[0].FRDBZJHM;
            //this.sshy = res.resultData[0].SSHY;
          });
      } else {
        this.$http
          .post(
            "/commonQuery/company/query/ah_tls",
            {
              qc: this.name,
            },
            { errorHandle: false }
          )
          .then((res) => {
            console.log(res);
            this.person = res.resultData[0].FRDBMC;
            this.card = res.resultData[0].ZJHM;
            // this.frdbzjmc = res.resultData[0].FRDBZJMC;
            // this.frdbzjhm = res.resultData[0].FRDBZJHM;
            this.sshy = res.resultData[0].SSHY;
          });
      }
    },
  },
};
</script>