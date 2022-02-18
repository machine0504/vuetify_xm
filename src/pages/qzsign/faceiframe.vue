<template>
  <div class="iframe" ref="cont">
    <!-- <a :href="urlParams">
      <span id="sp">自动点击</span>
    </a> -->
  </div>
</template>
<script>
export default {
  data() {
    return {
      urlParams:'#'
    };
  },
  // created(){
  //   console.log(window.location)
  //   console.log(window.location.origin+window.location.pathname+'#/user')
  //   // window.location.href=window.location.origin+window.location.pathname+'user'
  // }
  created() {
    //测试环境调用
    fetch("https://paasstandard.isigning.cn/gateway/paas-auth/oauth/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: "Basic Yml0LXNlcnZlcjoxMjM0NTY=",
      },
      body: "grant_type=aos_client_credentials",
    })
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        let url=window.location.href+'?ywbh=1001&ywxh=0001'
        url=url.replace(/#/,'oo').replace(/&/g,'pp')//特殊字符处理
        var domain='https://openstandard.isigning.cn/authentication/#/personal/face' //电脑端
        // var domain='https://openstandard.isigning.cn/authentication/app/#/personal/face' //移动端
        // 推荐使用 URLSearchParams 来构建url参数，这样的参数自动被 encodeURIComponent
        var params = new URLSearchParams()
        params.append('token', res.data.access_token)
        params.append('callback', window.location.origin+window.location.pathname+'#/qc_face')
        params.append('extra', JSON.stringify({key:{
          url:url,
          signType:1,
          grType:{sfyd:'已登', qllb:'所有权', grlb:'出让方'}
        }}))
        params.append('basic', JSON.stringify({realName: "缪代旭",idCardNo:"510311199505042334"}))
        // window.location.href = `${domain}?${params.toString()}`
        this.urlParams=`${domain}?${params.toString()}`
        // this.run()
        this.$cqface_mobile(this.urlParams)
        // $('body').append(`<a href=${domain}?${params.toString()}>111</a>`)
        // if (this.$bit.deviceType == "PC") {
        //   new window.axLib.AosFace({
        //     container: this.$refs.cont, // 二维码展示的容器
        //     token: res.data.access_token, // 获取paas token
        //     realName: "缪代旭", // 用户真实姓名
        //     idCardNo: "510311199505042334", // 身份证号码
        //     extra:{},
        //     callback: ({ description, rncResult, rncCategory, rncType, rncTime, serialNo, extra}) => {
        //       // console.log(description, openId, rncResult, serialNo);
        //       alert(description);
        //       alert(rncResult);
        //       alert(rncCategory);
        //       alert(rncType);
        //       alert(rncTime);
        //       alert(serialNo);
        //       alert(extra);
        //     }, // 回调函数
        //   });
        // } else {
        //   new window.axLib.AosFace({
        //     // container: this.$refs.cont, // 二维码展示的容器
        //     token: res.data.access_token, // 获取paas token
        //     realName: "缪代旭", // 用户真实姓名
        //     idCardNo: "510311199505042334", // 身份证号码
        //     extra:{},
        //     callback: ({ description, rncResult, rncCategory, rncType, rncTime, serialNo, extra}) => {
        //       // console.log(description, openId, rncResult, serialNo);
        //       alert(description);
        //       alert(rncResult);
        //       alert(rncCategory);
        //       alert(rncType);
        //       alert(rncTime);
        //       alert(serialNo);
        //       alert(extra);
        //     }, // 回调函数
        //   });
        // }
        // this.token = res.data.access_token;
      });
  },
  methods:{
    run(){
        document.getElementById("sp").click();
    }
  }
};
</script>
<style scoped>
.iframe {
  height: 100%;
}
</style>