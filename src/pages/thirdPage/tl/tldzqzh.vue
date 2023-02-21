<template>
  <div class="wrap">
    <template v-if="dataList.length > 0">
      <div v-for="(item, index) in dataList" :key="index" class="content">
        <span>{{ item.certificateNumber }}</span>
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
          this.dataList = res.dataList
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
    padding: 16px;
    width: 80%;
    height: auto;
    border: 1px dashed #000;
    border-radius: 16px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    span {
      display: block;
      width: 100%;
      height: 36px;
      line-height: 36px;
      text-align: center;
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
