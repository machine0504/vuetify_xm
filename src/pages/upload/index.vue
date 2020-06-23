<template>
  <v-container>
    <myUpload></myUpload>
  </v-container>
</template>
<script>
import myUpload from "../../components/uploads/index";
export default {
  data() {
    return {
      ywbh: 2020061800003,
      imgdata1: [],
      imgdata2: [],
      wjxh: 113,
      wjmc: "居民身份证",
      display: true,
      terms: true,
      url: "http://192.168.125.14:1989/adi/jkpz/pdf/111.pdf"
    };
  },
  components: {
    myUpload
  },
  created() {
    // this.$http.get("/file/getYwZjLb/upload?ywbh=2020061800003").then(res => {
    //   console.log(res.seller);
    //   this.imgdata1 = res.seller[0].uploadList;
    //   this.imgdata2 = res.seller[1].uploadList;
    // });
  },
  methods: {
    close() {
      this.terms = false;
    },
  }
};
</script>