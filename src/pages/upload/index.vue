<template>
  <v-container>
    <myUpload :imgdata="imgdata1" :ywbh="ywbh" :wjxh="wjxh" :wjmc="wjmc"></myUpload>
  </v-container>
</template>
<script>
/*eslint-disable*/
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
      url: "http://192.168.125.14:1989/adi/jkpz/pdf/111.pdf",
      src: "",
    };
  },
  components: {
    myUpload
  },
  created() {
  },
  methods: {
    close() {
      this.terms = false;
    }
  }
};
</script>