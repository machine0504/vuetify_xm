<template>
  <v-container>
    <Code :url="url" :dwqch="dwqch" :shm="shm" :grqch="grqch" :content="content"></Code>
  </v-container>
</template>
<script>
/*eslint-disable*/
import Code from "../../../components/code/index";
export default {
  data() {
    return {
      //接口返回参数
      url:'',
      dwid:0,
      userid:0,
      dwqch:'',
      shm:"",
      grqch:"",
      content:""
    };
  },
  components: {
    Code
  },
  async created() {
    await this.$http.get("/v1/user/getSession").then(res=>{
        console.log(res)
        this.shm=res.userinfo.shm||res.userinfo.grlb
        this.grqch=res.userinfo.grqch
        this.dwid=res.dwid
        this.userid=res.userid
        this.dwqch=res.dwinfo.dwqch
    })
    // let content = `${window.location.href.replace(window.location.hash,'')}#/user/joinunit?dwid=${this.dwid}&dwqch=${this.dwqch}`;
    let content = `bitscan/user/joinunit?dwid=${this.dwid}&dwqch=${this.dwqch}`;
    this.content=content
    let formdata = new FormData();
    formdata.append("content", content);
    formdata.append("type", "base64");
    await this.$http.post("/common/QRCode", formdata).then(res => {
      this.url='data:image/jpeg;base64,'+res
    });
  },
  methods: {

  }
};
</script>