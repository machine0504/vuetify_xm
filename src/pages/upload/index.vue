<template>
  <v-container>
    <!-- <myUpload :ywbh="ywbh" :imgdata="imgdata1" :wjxh="wjxh" :wjmc="wjmc"></myUpload> -->
    <!-- <myUpload :ywbh="ywbh" :imgdata="imgdata2" :wjxh="wjxh" :wjmc="wjmc"></myUpload> -->
    <agreeMent :terms="terms" @close="close"></agreeMent>
    <!-- <Code :terms="terms" @close="close"></Code> -->
  </v-container>
</template>
<script>
/*eslint-disable*/
import myUpload from "../../components/uploads/index";
import agreeMent from '../../components/agreement/index';
import Code from '../../components/code/index'
export default {
  data() {
    return {
      ywbh: 2020061800003,
      imgdata1: [],
      imgdata2: [],
      wjxh: 113,
      wjmc: "居民身份证",
      display: true,
      terms:true,
    };
  },
  components: {
    myUpload,agreeMent,Code
  },
  created() {
    // this.$http.get("/file/getYwZjLb/upload?ywbh=2020061800003").then(res => {
    //   console.log(res.seller);
    //   this.imgdata1 = res.seller[0].uploadList;
    //   this.imgdata2 = res.seller[1].uploadList;
    // });
  },
  methods: {
    close(){
      this.terms=false
    }
  },
};
</script>