<template>
  <div>
    <div ref="reportHTML" v-html="htmlText" class="web-con"></div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      htmlText: '',
    }
  },
  created() {
    if (localStorage.getItem('callbackHTML')) {
      this.htmlText = localStorage.getItem('callbackHTML')
      //使用正则获取js内容
      //   let JSScript = ''
      //   this.htmlText.replace(
      //     /<script.*?>([\s\S]+?)<\/script>/img,
      //     function (_, js) {
      //       //正则匹配出script中的内容
      //       JSScript = js
      //     }
      //   )
      //   // 这里需要使用$nextTick  需要等dom更新后才能操作reportHTML
      //   this.$nextTick(() => {
      //     // 将js脚本内容插入到标签当中
      //     var newElement = document.createElement('script')
      //     newElement.innerHTML = JSScript
      //     this.$refs.reportHTML.append(newElement)
      //   })
    }
  },
  methods: {},
}
</script>