<template>
  <v-container fluid>
    <v-row>
      <v-card class="mx-auto">
        <go-back></go-back>
        <v-img
          class="white--text align-end"
          height="200px"
          src="https://cdn.vuetifyjs.com/images/cards/docks.jpg"
        >
          <v-card-title>我的个人信息</v-card-title>
        </v-img>
        <v-card-text class="text--primary">
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field dense prepend-icon="mdi-account" label="我的全称" color="#9575cd" v-model="userinfo.grqch" disabled></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field dense prepend-icon="mdi-google-maps" label="我的地址" color="#9575cd"></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field dense prepend-icon="mdi-domain" label="我的开户银行" color="#9575cd"></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field dense prepend-icon="mdi-account-box" label="我的银行账号" color="#9575cd"></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field dense prepend-icon="mdi-account-box-outline" label="我的公积金账号" color="#9575cd"></v-text-field>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="info">修改</v-btn>
            <v-btn color="success">保存</v-btn>
        </v-card-actions>
      </v-card>
    </v-row>
  </v-container>
</template>
<script>
export default {
    data(){
        return{
            userinfo:JSON.parse(localStorage.getItem('_userinfo'))
        }
    }
}
</script>