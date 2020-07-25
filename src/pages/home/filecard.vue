<template>
  <v-container fluid style="padding:0">
    <v-row no-gutters>
      <v-col cols="12">
        <v-form>
          <v-img src="../../assets/banner.png" width="100%" :height="height"></v-img>
          <v-row>
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              v-for="(item, k) in initeTypeArray"
              :key="k"
              md="2"
            >
              <v-img
                width="40"
                height="40"
                :src="imgNames[k%6]"
                @click="()=>{$router.push(`${urinfo.dwinfo===undefined?'list?ywxh='+item.ywdyxh:urinfo.dwinfo.dwlb==='住建/房管'?item.hddyymxh:item.hddyymxh.split('~')[0]+item.ywdyxh}`)}"
              ></v-img>
              <span class="icon-text">{{ item.hdmc }}</span>
            </v-col>
          </v-row>
        </v-form>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      // initeTypeArray: this.$route.params.data,
      initeTypeArray: this.$bit.router.get(this).data,
      imgNames: [
        require("../../assets/buysell.svg"),
        require("../../assets/buy.svg"),
        require("../../assets/sell.svg"),
        require("../../assets/buysell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg")
      ],
      cols: 3,
      urinfo: "",
      height: 150
    };
  },
  created() {
    if (document.body.clientWidth <= 320) {
      this.cols = 4;
    } else {
      this.cols = 3;
    }
    if (document.body.clientWidth > 600) {
      this.height = 300;
    } else {
      this.height = 150;
    }
    this.$http.get("/v1/user/getSession").then(res => {
      this.urinfo = res;
    });
  }
};
</script>
<style scoped>

</style>