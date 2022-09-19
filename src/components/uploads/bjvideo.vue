<template>
  <v-form>
    <v-row align="center">
      <v-col
        v-for="(item, index) in uoloadList"
        :key="index"
        xs="12"
        sm="6"
        md="4"
        lg="3"
        xl="2"
        style="position: relative"
      >
        <video-player :options="getVideoParams(item.zjlj)" />
        <img
          src="../../assets/cloud-download.svg"
          v-if="$bit.deviceType == 'PC'"
          style="
            cursor: pointer;
            position: absolute;
            top: 15px;
            left: 260px;
            z-index: 2;
          "
          width="36"
          height="36"
          @click="download(item)"
        />
      </v-col>
    </v-row>
  </v-form>
</template>
<script>
import VideoPlayer from '../videoupload/components/videoplayer.vue'
import axios from 'axios'
/*eslint-disable*/
export default {
  data() {
    return {
      uoloadList: this.imgdata,
      videoOptions: {
        width: 300,
        height: 300,
        language: 'zh-CN', // 设置语言
        muted: false, // 是否静音
        inactivityTimeout: false,
        autoplay: false,
        controls: true,
        playbackRates: [0.5, 1, 1.5, 2, 2.5], //倍速
        sources: [
          {
            src: '',
            type: 'video/mp4',
          },
        ],
      },
    }
  },
  components: {
    VideoPlayer,
  },
  props: {
    imgdata: {
      type: Array,
      required: true,
    },
  },
  watch: {
    imgdata(val) {
      this.uoloadList = val
    },
  },
  methods: {
    getVideoParams(zjlj) {
      this.videoOptions.sources[0].src = zjlj
      return this.videoOptions
    },
    download(item) {
      let suffix = item.zjlj
        .substring(item.zjlj.length - 7, item.zjlj.length)
        .split('.')[1]
      let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
      this.$loading.show()
      axios
        .get(url, {
          responseType: 'arraybuffer',
        })
        .then((res) => {
          this.$loading.hide()
          let blob = new Blob([res.data], {
            type: `application/${suffix};charset=UTF-8`,
          })
          let fileNamet = item.wjmc + `.${suffix}`
          var link = document.createElement('a')
          link.href = window.URL.createObjectURL(blob)
          link.download = fileNamet
          link.click()
          window.URL.revokeObjectURL(link.href) //释放内存
        })
    },
  },
}
</script>

