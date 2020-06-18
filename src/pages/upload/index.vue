<template>
  <v-container>
    <myUpload :ywbh="ywbh" :imgdata="imgdata" :wjxh="wjxh" :wjmc="wjmc" :display="true"></myUpload>
  </v-container>
</template>
<script>
import myUpload from "../../components/uploads/index";
export default {
  data() {
    return {
      ywbh: 2020061800001,
      imgdata: [],
      wjxh: 113,
      wjmc: "居民身份证",
      display: true
    };
  },
  components: {
    myUpload
  },
  created() {
    this.$http.get("/file/getYwZjLb/upload?ywbh=2020061800001").then(res => {
      console.log(res.seller);
      this.imgdata = res.seller[0].uploadList;
    });
  }
};
</script>