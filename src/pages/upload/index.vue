<template>
  <v-container>
    <div style="text-align: center;">
      <h3
        style="margin-top: 60px"
      >Your browser fingerprint with default settings (canvas, screen resolutin, activeX disabled)</h3>
      <h1 id="fp1">{{val1}}</h1>
    </div>
    <div style="text-align: center;">
      <h3 style="margin-top: 20px">Your browser fingerprint with canvas enabled is:</h3>
      <h1 id="fp2">{{val2}}</h1>
    </div>
    <div style="text-align: center;">
      <h3 style="margin-top: 20px">Your browser fingerprint with ie_activex enabled is:</h3>
      <h1 id="fp3">{{val3}}</h1>
    </div>
    <div style="text-align: center;">
      <h3 style="margin-top: 20px">Your browser fingerprint with screen_resolution enabled is:</h3>
      <h1 id="fp4">{{val4}}</h1>
    </div>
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
      val1: "",
      val2: "",
      val3: "",
      val4: ""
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
    // var canvas = document.createElement('canvas');
    // var ctx = canvas.getContext('2d');
    // var txt = 'http://security.tencent.com/';
    // ctx.textBaseline = "top";
    // ctx.font = "14px 'Arial'";
    // ctx.textBaseline = "tencent";
    // ctx.fillStyle = "#f60";
    // ctx.fillRect(125,1,62,20);
    // ctx.fillStyle = "#069";
    // ctx.fillText(txt, 2, 15);
    // ctx.fillStyle = "rgba(102, 204, 0, 0.7)";
    // ctx.fillText(txt, 4, 17);
    // var b64 = canvas.toDataURL().replace("data:image/png;base64,","");
    // var bin = atob(b64);
    // var re=/[\u4E00-\u9FA5]/;
    // var ar=[];
    // for(let i in bin){
    //   var a=''
    //   if(re.test(bin.charAt(i))){
    //     a=encodeURI(bin.charAt(i).replace(/%/g, ''))
    //   }else{
    //     a=bin.charAt(i).toString(16)
    //   }
    //   ar.push(a)
    // }
    // var crc=ar.join('')
    // console.log(crc);
  },
  methods: {
    close() {
      this.terms = false;
    }
  }
};
</script>