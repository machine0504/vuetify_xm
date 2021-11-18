<template>
  <div style="height: 100%;padding: 0px;overflow:scroll" v-if="allurl">
    <iframe :src="allurl" frameborder="0" width="100%" height="200%" ></iframe>
  </div>
</template>
<script>
export default {
  data() {
    return {
      allurl:''
    };
  },
  created() {
    console.log('11-18')
	if(this.$route.query.payUrl){
		this.allurl= this.$route.query.payUrl;
		console.log(this.allurl)
	}else{
		this.$message.error('支付跳转失败,请稍后重试。015HZJ');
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
