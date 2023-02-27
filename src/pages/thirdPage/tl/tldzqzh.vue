<template>
  <div class="wrap">
    <template v-if="dataList.length > 0">
      <div v-for="(item, index) in dataList" :key="index" class="content">
        <span class="bdcqzh">{{ item.certificateNumber }}</span>
        <span class="open">点击图片可放大</span>
        <img
          :src="'data:image/png;base64,' + item.fileBase64"
          alt="点击放大"
          @click="seeImg(item.fileBase64)"
        />
      </div>
    </template>
  </div>
</template>

<script>
export default {
  data() {
    return {
      dataList: [],
    }
  },
  created() {
    if (this.$route.query.ywbh && this.$route.query.certificateType) {
      this.$http
        .post('adiAllPost/dsj-dzzz-bdcqz-pro', {
          ywbh: this.$route.query.ywbh,
          certificateType: this.$route.query.certificateType,
        })
        .then((res) => {
          if(res.dataList){
            this.dataList = res.dataList
          }else{
            this.$confirm('未找到匹配的证照信息',[{
                text:'知道了',
                onPress: () => {
                    this.$router.back()
                },
            }])
          }
        })
    } else {
      this.$confirm('参数不全!', [
        {
          text: '知道了',
          onPress: () => {
            this.$router.back()
          },
        },
      ])
    }
  },
  methods: {
    seeImg(url) {
      this.$hevueImgPreview({
        url: 'data:image/png;base64,' + url,
        mainBackground: 'rgba(0, 0, 0, .5)', // 整体背景颜色
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.wrap {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  .content {
    width: 90%;
    height: auto;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    .bdcqzh {
      display: block;
      width: 100%;
      height: 36px;
      line-height: 36px;
      font-size: 18px;
      font-weight: 400;
      text-align: center;
      word-break: break-all;
    }
    .open{
        font-size: 14px;
        color: orange;
        display: block;
        text-align: center;
        width: 100%;
        height: 24px;
        line-height: 24px;
    }
    img {
      display: block;
      width: 250px;
      max-width: 500px;
      height: 250px;
      max-height: 500px;
      cursor: pointer;
    }
  }
}
</style>>
