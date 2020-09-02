<template>
  <v-container>
        <v-text-field
          v-model="value"
          name="value"
          label="订单号"
          placeholder="请输入订单号"
          color="#9575cd"
        ></v-text-field>
        <v-btn dark @click="ok">调用支付</v-btn>
  </v-container>
</template>
<script>

export default {
  components: {
    
  },
  data() {
    return {
      value:'',
    };
  },
  created() {

  },
  async mounted() {

  },
  methods: {
      ok(){
        this.$http('/pay/createOrder?ywbh=' + this.value).then(async res=>{
            console.log(res)
            // this.$router.push({ path:  res.payUrl }) 
            // window.location.href = res.payUrl; 
            window.open(res.payUrl, '_blank');
        })
      }
  }
};
</script>
<style scoped>
.aaa{
  color:#007ae1;
  float: left;
}
</style>
 