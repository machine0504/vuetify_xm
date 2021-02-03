<template>
<v-container fluid>
  <v-card class="mx-auto" width="90%" tile>
    <v-list>
      <v-subheader style="font-size: 18px; color: orange">排名</v-subheader>
      <v-list-item-group color="primary" v-model="selectedItem">
        <v-list-item v-for="(item, i) in items" :key="i" @click="item.fn">
          <v-list-item-icon>
            <v-icon v-text="item.icon"></v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list-item-group>
    </v-list>
  </v-card>
</v-container>
</template>
<script>
export default {
  data() {
    return {
      selectedItem:0,
      items: [
        { text: "开发企业", icon: "mdi-chemical-weapon",fn:()=>{
            this.$router.push('kfqyrank')
        } },
        { text: "银行", icon: "mdi-bank",fn:()=>{
            this.$router.push('yhrank')
        } },
        { text: "中介", icon: "mdi-account",fn:()=>{
            this.$router.push('zjrank')
        } },
      ],
    };
  },
};
</script>
<style scoped>
</style>