<template>
  <div>
    <!--POS机刷卡缴费页面：参数ywbh   支付成功后跳转上一级页面-->
    <ahtljsyhpospay :ywbh2="ywbh" :visible="ahtljsyhVisible" :pagetype="pagetype" @returnPage="returnPage"></ahtljsyhpospay>
    <jsycjsyhpospay :ywbh2="ywbh" :visible="jsycjsyhVisible" @returnPage="returnPage"></jsycjsyhpospay>


    <span v-if="ahtljsyhVisible == false && jsycjsyhVisible == false">对不起，此地区暂不支持POS机支付功能</span>
  </div>




</template>

<script>
import Ahtljsyhpospay from "@/pages/pay/pospay/ahtljsyhpospay";
import jsycjsyhpospay from "@/pages/pay/pospay/jsycjsyhpospay";

export default {
  name: "goPosPay",
  components: {Ahtljsyhpospay,jsycjsyhpospay},
  data(){
    return{
      ywbh:'',//业务编号
      ahtljsyhVisible:false,
      pagetype:'支付',
      jsycjsyhVisible:false,
      versionType: window.baseConfig.versionType,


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
      // this.ahtljsyhVisible = true


      //判断需要打开的组件
      if(this.versionType.indexOf('盐城')!==-1){ //盐城
        this.jsycjsyhVisible = true
      }
      if(this.versionType.indexOf('铜陵')!==-1){ //铜陵
        this.ahtljsyhVisible = true
      }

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