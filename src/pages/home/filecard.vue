<template>
  <v-container fluid style="padding:0">
    <v-row no-gutters>
      <v-col cols="12">
        <v-form>
          <v-row cols="12" class="pa-6 headerImg">
            <v-col>
              <h3 class="text-center" style="color:#ffffff">安全、高效、便捷，只为给您最优质的服务</h3>
            </v-col>
          </v-row>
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
                :src="imgNames[k%10]"
                @click="()=>{$router.push(`${urinfo.dwinfo===undefined?'list?ywxh='+item.ywdyxh:urinfo.dwinfo.dwlb==='住建/房管'?item.hddyymxh:'list?ywxh='+item.ywdyxh}`)}"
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
      initeTypeArray:this.$bit.router.get(this).data,
      imgNames: [
        require("../../assets/buysell.svg"),
        require("../../assets/buy.svg"),
        require("../../assets/sell.svg"),
        require("../../assets/buysell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/sell1.svg")
      ],
      cols: 3,
      urinfo:''
    };
  },
  created() {
    if (document.body.clientWidth <= 320) {
      this.cols = 4;
    } else {
      this.cols = 3;
    }
    this.$http.get('/v1/user/getSession').then(res=>{
      this.urinfo=res
    })
  }
};
</script>
<style scoped>
.headerImg {
  background-image: url(../../assets/home_header_bg.jpg);
  background-repeat: no-repeat; /*   背景略平铺1_1 */
  background-size: 100% 100%; /*   背景略平铺1_2 */
  -moz-background-size: 100% 100%; /*   背景略平铺1_3 */
}
</style>