<template>
  <div>
    <!--POS机刷卡缴费页面：参数ywbh   支付成功后跳转上一级页面-->
    <ahtljsyhpospay :ywbh2="ywbh" :visible="ahtljsyhVisible" :pagetype="pagetype" @returnPage="returnPage"></ahtljsyhpospay>
  </div>




</template>

<script>
import Ahtljsyhpospay from "@/pages/pay/pospay/ahtljsyhpospay";

export default {
  name: "goPosPay",
  components: {Ahtljsyhpospay},
  data(){
    return{
      ywbh:'',//业务编号
      ahtljsyhVisible:false,
      pagetype:'支付',


    };
  },
  async mounted() {
    this.ywbh = this.$route.query.ywbh;
    let pagetype=this.$route.query.pagetype;
    if (!this.isEmpty(pagetype)){
      this.pagetype=pagetype;
    }

    if(!this.isEmpty(this.ywbh)){
      this.pageInit();
    }else {
      this.$message.error("业务编号为空")
    }

  },
  methods:{
    //确认需要调用的POS机组件
    pageInit(){
      this.ahtljsyhVisible = true

    },
    //判断是否为空
    isEmpty(val){
      if(val == null || val == ''){
        return true
      }
      return false
    },
    //返回上一个页面
    returnPage(){
      this.$router.go(-1);
    }


  }

}
</script>

<style scoped>

</style>