<template>
  <div style="height: 100%;padding: 0px;overflow:hidden" v-if="iframeUrl">
    <iframe :src="iframeUrl" frameborder="0" width="100%" height="100%" ></iframe>
  </div>
</template>
<script>
export default {
  data() {
    return {
      iframeUrl:''
    };
  },
  created() {
	if(this.$route.query.iframeUrl){
    if(this.$route.query.iframeUrl)
		this.iframeUrl= decodeURIComponent(this.$route.query.iframeUrl);
	}else{
		this.$message.error('跳转失败,请稍后重试!');
		let timer = setTimeout(()=>{
			clearTimeout(timer);
			this.$bit.router.back();
		},1500)
	}
  },
  methods: {}
};
</script>
<style lang="scss" scoped></style>
