<template>
  <v-container>
    <Code :url="url"></Code>
  </v-container>
</template>
<script>
/*eslint-disable*/
import Code from "../../../components/code/index";
export default {
  data() {
    return {
      ywbh: 2020061800003,
      imgdata1: [],
      imgdata2: [],
      wjxh: 113,
      wjmc: "居民身份证",
      display: true,
      //接口返回参数
      url:'',
    };
  },
  components: {
    Code
  },
  created() {
    let content = "http://www.baidu.com";
    let formdata = new FormData();
    formdata.append("content", content);
    formdata.append("type", "base64");
    this.$http.post("/common/QRCode", formdata).then(res => {
      console.log(res);
      this.url='data:image/jpeg;base64,'+res
    });
  },
  methods: {
      
  }
};
</script>