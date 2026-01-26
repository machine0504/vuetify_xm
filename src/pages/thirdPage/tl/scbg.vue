<template>
  <div>
    <template v-if="!thirdPage">
      <div></div>
    </template>
    <template v-else>
      <div class="wrap">
        <a :href="thirdPage" target="_blank" class="content" ref="myLink">点击立即前往</a>
      </div>
    </template>
  </div>
</template>
<script>
export default {
  data() {
    return {
      thirdPage: "",
    };
  },
  created() {
    if (this.$bit.deviceType == "Mobile") {
      if (window.baseConfig.versionType.indexOf("铜陵") != -1) {
        // let url = encodeURIComponent(`http://60.173.22.133:8080/cadastralmap/`)
        // this.$bit.router.push('/iframe_page', { iframeUrl: url })
        if(localStorage.getItem("_wstToken")&&localStorage.getItem("_wstToken")!='null'){
            let wstToken = localStorage.getItem("_wstToken");
            let payUrl= `https://www.tlsbdc.cn/ylbdc_web/index_min.html?token=${wstToken}`;
            var a=document.createElement('a')
            a.setAttribute('href',payUrl)
            document.body.appendChild(a)
            a.click()
            // this.$refs.myLink.click()
        }else{
            this.$confirm('皖事通token不存在!',[{
                text:'知道了'
            }])
        }
      }
    } else {
      if (window.baseConfig.versionType.indexOf("铜陵") != -1) {
        
        if(localStorage.getItem("_wstToken")&&localStorage.getItem("_wstToken")!='null'){
          let wstToken = localStorage.getItem("_wstToken");
          let url = `https://www.tlsbdc.cn/ylbdc_web/index_min.html?token=${wstToken}`;
          console.log(url)
          window.open(url, "_blank");
          this.$router.replace("/index");
            // this.$refs.myLink.click()
        }else{
            this.$confirm('皖事通token不存在!',[{
                text:'知道了'
            }])
        }
      }
    }
  },
};
</script>
<style scoped>
.wrap {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>