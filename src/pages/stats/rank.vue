<template>
<v-container fluid>
  <v-card class="mx-auto" width="90%" tile>
    <v-list>
      <v-subheader style="font-size: 18px; color: orange" >排名</v-subheader>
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
   <div v-if='isShowTest'>

    <div @click='testAllClear' style='margin-top:100px'>测试all方法</div>
    <div @click='testbtn' >ccccccccc</div>
   </div>
    
</v-container>
</template>
<script>
export default {
  data() {
    return {
      selectedItem:0,
      isShowTest:false,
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
  methods:{
    testAllClear(){
      const aaa =()=> this.$http.get("/v1/user/getDqdwlbByGrxh")
       this.$http.all([aaa(),this.$api.getGrInfo()]).then(res=>{
        console.log(res)
      })
    },
    testbtn(){
      this.$router.push('/quertlistt')
    }
  }
};
</script>
<style scoped>
</style>