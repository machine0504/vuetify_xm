<template>
  <div style="width: 100%;height: 100%;padding: 0px; overflow: hidden;" v-if="allurl">
    <iframe :src="allurl" frameborder="0" width="100%" height="100%" scrolling="no"></iframe>
  </div>
</template>
<script>


import baseUrl from '@/common/baseurl'

export default {
  data() {
    return {
      allurl:''
    };
  },
  created() {
	if(this.$route.query.pdfUrl){
        let viewerUrl = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
		let pdfUrl = decodeURIComponent(this.$route.query.pdfUrl) ;
		console.log(pdfUrl)
		this.allurl=viewerUrl + '?file=' + window.encodeURIComponent(pdfUrl);
		//alert(this.allurl)
	}else{
		this.$message.error('paf路径不存在');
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
