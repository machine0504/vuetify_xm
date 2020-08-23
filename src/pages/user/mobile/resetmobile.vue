<template>
  <v-container fluid>
    <v-container>
      <go-back></go-back>
      <v-row>
        <v-col cols="12">
          <v-alert type="info" elevation="12">修改手机号，需要进行验证，请选择以下其中一种验证方式</v-alert>
        </v-col>
      </v-row>
      <v-row justify="center" class="wrap">
        <v-btn
          dark
          ripple
          large
          color="#64b5f6"
          elevation="12"
          min-width="250"
          to="/user/resetmobile/idcard"
        >
          身份验证
          <v-icon dark right>mdi-badge-account-horizontal-outline</v-icon>
        </v-btn>
      </v-row>
      <v-row justify="center">
        <v-btn
          dark
          ripple
          large
          color="#64b5f6"
          elevation="12"
          min-width="250"
          to="/user/resetmobile/mobile"
        >
          手机验证
          <v-icon dark right>mdi-tablet-android</v-icon>
        </v-btn>
      </v-row>
    </v-container>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
    };
  },
};
</script>
<style scoped>
.wrap {
  margin-bottom: 20px;
}
</style>