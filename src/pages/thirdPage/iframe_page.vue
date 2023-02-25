<template>
  <div v-if="iframeUrl" style="height: 100%;padding: 0px;overflow:scroll">
    <iframe
      :src="iframeUrl"
      frameborder="0"
      width="100%"
      height="100%"
      scrolling="auto"
    ></iframe>
  </div>
</template>
<script>
export default {
  data() {
    return {
      iframeUrl: '',
    }
  },
  created() {
    if (this.$route.query.iframeUrl) {
      this.iframeUrl = decodeURIComponent(this.$route.query.iframeUrl)
    } else {
      this.$message.error('跳转失败,请稍后重试!')
      let timer = setTimeout(() => {
        clearTimeout(timer)
        this.$bit.router.back()
      }, 1500)
    }
  },
  methods: {}
}
</script>
<style lang="scss" scoped>
</style>
