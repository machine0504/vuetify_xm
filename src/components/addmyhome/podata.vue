<template>
  <v-container fluid>
    <v-form ref="form" lazy-validation v-model="valid">
      <v-card class="mx-auto" elevation="12" max-width="1200">
          <v-container>
            <v-row>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input
                  label="姓名"
                  :rules="formrules.namerules"
                  v-model="po.grqch"
                ></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input
                  label="居民身份证"
                  :rules="formrules.cardrules"
                  v-model="po.zjhm"
                  :autoGrow="true"
                ></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input
                  label="联系电话"
                  :rules="formrules.mobilerules"
                  v-model="po.lxdh"
                ></bit-input>
              </v-col>
            </v-row>
          </v-container>
      </v-card>
    </v-form>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      valid: true,
      po:{
          grqch: "",
          zjhm: "",
          lxdh: "",
        },
      formrules: {
        namerules: [(v) => !!v || "姓名不能为空"],
        mobilerules: [
          (v) => !!v || "联系电话不能为空",
          (v) => /^1[3456789]\d{9}$/.test(v) || "联系电话格式不正确",
        ],
        cardrules: [
          (v) => !!v || "居民身份证不能为空",
          (v) =>
            /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
            "居民身份证格式不正确",
        ],
      },
    };
  },
  props:{
    dialog:{
      type:Boolean
    }
  },
  methods: {
    saveData() {
      if (this.$refs.form.validate()) {
          return true
      }else{
          return false
      }
    },
  },
};
</script>