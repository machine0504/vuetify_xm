<template>
  <div style="width: 100%;height: 100%;padding: 0px; overflow: hidden;" v-if="allurl">
    <iframe :src="allurl" frameborder="0" width="100%" height="100%" scrolling="no"></iframe>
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
    let viewerUrl = window.location.href.split('#/')[0].replace('index.html','') + 'pdfjs/web/viewer.html'
		let pdfUrl = 'http://bdc.mylyg.cn/ii-ui/export/file/download?isup=1&wjxh=50&wjbm=2020081200004&id=1057&ywbh=2020081200004' ;
		this.allurl=viewerUrl + '?file=' + window.encodeURIComponent(pdfUrl);
		console.log(this.allurl)
  },
  methods: {}
};
</script>
<style lang="scss" scoped></style>
