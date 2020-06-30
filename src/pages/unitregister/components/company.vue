<template>
  <v-row>
    <!-- <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-domain"
        dark
        placeholder="*请输入单位名称"
        color="#9575cd"
        v-model="name"
        :rules="unitrules"
        @blur="selectName"
      ></v-text-field>
    </v-col>-->
    <v-col cols="12" sm="6">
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
        placeholder="请输入单位名称"
        prepend-icon="mdi-domain"
        dark
        dense
        flat
        cache-items
        solo-inverted
        filled
        item-color
        @change="sureData"
      ></v-autocomplete>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-account"
        dark
        placeholder="请输入法定代表人"
        color="#9575cd"
        v-model="person"
      ></v-text-field>
    </v-col>
            <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-book-open-outline"
        dark
        placeholder="请输入法人代表证件名称"
        color="#9575cd"
        v-model="frdbzjmc"
      ></v-text-field>
    </v-col>
                <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-book-open-outline"
        dark
        placeholder="请输入法人代表证件号码"
        color="#9575cd"
        v-model="frdbzjhm"
      ></v-text-field>
    </v-col>
                    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-book-open-outline"
        dark
        placeholder="请输入法人代表联系电话"
        color="#9575cd"
        v-model="frdblxdh"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-badge-account-horizontal-outline"
        dark
        placeholder="请输入统一社会信用代码"
        color="#9575cd"
        clearable
        v-model="card"
        :rules="Companyrules"
        @blur="testUnitIsExist"
      ></v-text-field>
    </v-col>
                    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-book-open-outline"
        dark
        placeholder="请输入所属行业"
        color="#9575cd"
        v-model="sshy"
      ></v-text-field>
    </v-col>
                    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-book-open-outline"
        dark
        placeholder="请输入发证机关"
        color="#9575cd"
        v-model="fzjg"
      ></v-text-field>
    </v-col>
    <!-- <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-book-open-outline"
        dark
        placeholder="请输入企业资质证书号"
        color="#9575cd"
        v-model="book"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-menu
        v-model="menu1"
        :close-on-content-click="false"
        :nudge-right="40"
        transition="scale-transition"
        offset-y
        min-width="290px"
      >
        <template v-slot:activator="{ on, attrs }">
          <v-text-field
            v-model="date1"
            label="请选择企业证书生效日期"
            prepend-icon="mdi-clock-time-three-outline"
            readonly
            v-bind="attrs"
            dense
            dark
            v-on="on"
            color="#9575cd"
          ></v-text-field>
        </template>
        <v-date-picker
          v-model="date1"
          no-title
          scrollable
          locale="zh-cn"
          :day-format="val => {return val.split('-')[2]}"
          @input="menu1 = false"
        ></v-date-picker>
      </v-menu>
    </v-col>
    <v-col cols="12" sm="6">
      <v-menu
        v-model="menu2"
        :close-on-content-click="false"
        :nudge-right="40"
        transition="scale-transition"
        offset-y
        min-width="290px"
      >
        <template v-slot:activator="{ on, attrs }">
          <v-text-field
            v-model="date2"
            label="请选择企业证书失效日期"
            prepend-icon="mdi-clock-time-ten-outline"
            readonly
            v-bind="attrs"
            dense
            dark
            v-on="on"
            color="#9575cd"
          ></v-text-field>
        </template>
        <v-date-picker
          v-model="date2"
          no-title
          scrollable
          locale="zh-cn"
          :day-format="val => {return val.split('-')[2]}"
          @input="menu2 = false"
        ></v-date-picker>
      </v-menu>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-tablet-android"
        dark
        placeholder="请输入单位联系电话"
        color="#9575cd"
        v-model="mobile"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-home-circle"
        dark
        placeholder="请输入地址"
        color="#9575cd"
        v-model="address"
      ></v-text-field>
    </v-col>-->
  </v-row>
</template>
<script>
/*eslint-disable*/
export default {
  data() {
    return {
      unitrules: [v => !!v || "单位名称不能为空"],
      Companyrules: [v => !!v || "社会信用代码不能为空"],
      bookrules: [v => !!v || "企业资质证书号不能为空"],
      personrules: [v => !!v || "法定代表人不能为空"],
      Mobilerules: [
        v => !!v || "手机号不能为空",
        v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
      ],
      addressrules: [v => !!v || "地址不能为空不能为空"],
      name: "",
      zjlb: "统一社会信用代码",
      card: "",
      book: "",
      startDate: "",
      endDate: "",
      person: "",
      mobile: "",
      address: "",
      items: [],
      timer: "",
      isLoading: false,
      search: null,
      frdbzjmc:"",
      frdbzjhm:"",
      frdblxdh:"",
      sshy:"",
      fzjg:"",
      date1: new Date().toISOString().substr(0, 10),
      date2: new Date().toISOString().substr(0, 10),
      menu1: false,
      menu2: false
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
    //查询单位是否已注册过
    testUnitIsExist() {
      // this.$http
      //   .post("/organization/isExist", {
      //     dwqch: this.name,
      //     zjlb: this.zjlb,
      //     zjhm: this.card
      //   })
      //   .then(res => {
      //     if (res.data) {
      //       this.$message.show("单位已经注册过");
      //     }
      //   });
    },
    selectUnit(v) {
      this.$http
        .post("/commonQuery/company/query/ah_tls", {
          qc: v
        })
        .then(res => {
          console.log(res);
          this.items = [];
          for (let i in res.resultData) {
            if (i > 9) {
              break;
            } else {
              this.items.push(`${res.resultData[i].QYQCH}`);
            }
          }
          this.isLoading = false;
        });
      // if (this.timer) {
      //   clearTimeout(this.timer);
      // }
      // this.isLoading = true
      // this.timer = setTimeout(() => {
      //   this.$http
      //     .post("/commonQuery/company/query/ah_tls", {
      //       qc: v
      //     })
      //     .then(res => {
      //       console.log(res);
      //       this.items = [];
      //       for (let i in res.resultData) {
      //         if (i > 9) {
      //           break;
      //         } else {
      //           this.items.push(`${res.resultData[i].QYQCH}`);
      //         }
      //       }
      //       this.isLoading = false;
      //     });
      //   clearTimeout(this.timer);
      // }, 1000);
    },
    sureData() {
      this.$http
        .post("/commonQuery/company/query/ah_tls", {
          qc: this.name
        })
        .then(res => {
          this.person = res.resultData[0].FRDBMC;
          this.card = res.resultData[0].ZJHM;
          this.frdbzjmc=res.resultData[0].FRDBZJMC;
          this.frdbzjhm=res.resultData[0].FRDBZJHM;
          this.frdblxdh=res.resultData[0].FRDBLXDH;
          this.sshy=res.resultData[0].SSHY;
          this.fzjg=res.resultData[0].FZJG;
        });
    }
  }
};
</script>