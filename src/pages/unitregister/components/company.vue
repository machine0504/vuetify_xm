<template>
  <v-row>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-domain"
        dark
        placeholder="*请输入单位名称"
        color="#9575cd"
        v-model="name"
        :rules="unitrules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-badge-account-horizontal-outline"
        dark
        placeholder="*请输入统一社会信用代码"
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
        prepend-icon="mdi-domain"
        dark
        placeholder="请输入企业资质证书号"
        color="#9575cd"
        v-model="book"
      ></v-text-field>
    </v-col>
        <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-domain"
        dark
        placeholder="请选择企业资质生效日期"
        color="#9575cd"
        v-model="startDate"
      ></v-text-field>
      <!-- <v-date-picker v-model="picker"></v-date-picker> -->
      <!-- <bit-date :placeholder="dataplaceholder"></bit-date> -->
    </v-col>
        <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-domain"
        dark
        placeholder="请选择企业资质失效日期"
        color="#9575cd"
        v-model="endDate"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-tablet-android"
        dark
        placeholder="请输入法定代表人"
        color="#9575cd"
        v-model="person"
      ></v-text-field>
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
    </v-col>
  </v-row>
</template>
<script>
/*eslint-disable*/
export default {
  data() {
    return {
      unitrules: [v => !!v || "单位名称不能为空"],
      Companyrules: [v => !!v || "社会信用代码不能为空"],
      // bookrules: [v => !!v || "企业资质证书号不能为空"],
      // personrules: [v => !!v || "法定代表人不能为空"],
      // Mobilerules: [
      //   v => !!v || "手机号不能为空",
      //   v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
      // ],
      // addressrules: [v => !!v || "地址不能为空不能为空"],
      name: "",
      zjlb:"统一社会信用代码",
      card:"",
      book: "",
      startDate:"",
      endDate:"",
      person: "",
      mobile: "",
      address: "",
      picker: new Date().toISOString().substr(0, 10),
      dataplaceholder:'资质证书生效时间'
    };
  },
  components:{
    upload:()=>import('../../../components/uploads/test')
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
    }
  }
};
</script>