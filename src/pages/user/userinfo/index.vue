<template>
  <v-container>
    <v-row dense>
      <v-col cols="12">
        <v-card color="#64b5f6" dark elevation="8">
          <v-card-title class="headline">个人基本资料</v-card-title>
          <v-form>
            <v-container>
              <v-row>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="dlzh"
                    label="登录账号"
                    disabled
                    dense
                    prepend-icon="mdi-account-outline"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="grlb"
                    label="登录角色"
                    disabled
                    dense
                    prepend-icon="mdi-badge-account-horizontal-outline"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="grqch"
                    label="登录姓名"
                    disabled
                    dense
                    prepend-icon="mdi-account-box"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="grxh"
                    label="用户ID"
                    disabled
                    dense
                    prepend-icon="mdi-numeric"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="lxdh"
                    label="联系电话"
                    disabled
                    dense
                    prepend-icon="mdi-tablet-android"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="zjlb"
                    label="证件类别"
                    disabled
                    dense
                    prepend-icon="mdi-text-box"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="zjhm"
                    label="证件号码"
                    disabled
                    dense
                    prepend-icon="mdi-numeric"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6" style="display:flex">
                  <v-text-field
                    v-model="dwmc"
                    label="绑定单位"
                    disabled
                    dense
                    prepend-icon="mdi-bank"
                  ></v-text-field>
                  <v-btn depressed color="#673AB7" dark ripple @click="nobind">解除绑定</v-btn>
                </v-col>
              </v-row>
            </v-container>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      dlzh: "",
      grlb: "",
      grqch: "",
      grxh: "",
      lxdh: "",
      zjlb: "",
      zjhm: "",
      dwmc: ""
    };
  },
  methods:{
      nobind(){
          this.$http.get('/v1/user/account/unBindOrg').then(res=>{
              console.log(res)
          }).catch(err=>{
              console.log(err)
          })
      }
  },
  created() {
    this.$http.get("/v1/user/getSession").then(res => {
      this.dlzh = res.userinfo.dlzh;
      this.grlb = res.userinfo.grlb;
      this.grqch = res.userinfo.grqch;
      this.grxh = res.userinfo.grxh;
      this.lxdh = res.userinfo.lxdh;
      this.zjlb = res.userinfo.zjlb;
      this.zjhm = res.userinfo.zjhm;
      this.dwmc=res.dwinfo.dwqch
    });
  }
};
</script>