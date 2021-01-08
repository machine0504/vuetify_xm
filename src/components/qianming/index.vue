<template>
  <div style="height: 100vh; overflow: hidden" class="bit-signature">
      <signature ref="signature"></signature>
      <div id="btns">
        <v-btn @click="returnPage" color="primary" style="margin-left: 30px;background-color: #82b1ff;color: #fff"
          >返回</v-btn
        >
        <v-btn
          @click="reset"
          color="red"
          style="margin-left: 30px; margin-right: 30px; color: #fff;background-color: #ff5252;"
          >重签</v-btn
        >
        <v-btn @click="getData" color="green" style="color: #fff;background-color: #1976d2;">确认</v-btn>
        <h3>请在下方签名</h3>
        <hr />
      </div>

  </div>
</template>

<script>
import signature from "vue-signature";
export default {
  name: "sign-in",
  data() {
    return {
      imgSrc: "",
    };
  },
  components: {
    signature,
  },
  methods: {
    returnPage(e, res) {
      // 创建自定义事件
      var event = document.createEvent("HTMLEvents");
      // 初始化testEvent事件
      event.initEvent("signatureBack", false, true);
      event.data = { imgdata: res };
      document.querySelector(".bit-signature").remove();
      // 触发自定义事件
      window.dispatchEvent(event);
    },
    reset() {
      this.$refs.signature.clear();
    },
    getData() {
      this.imgSrc = this.$refs.signature.save();
      //伪横屏处理
      if (document.documentElement.clientWidth <document.documentElement.clientHeight) {
          //图片旋转处理
        let canvas = document.createElement("canvas");
        let context = canvas.getContext("2d");
        let scale = 0.1;
        let img = new Image();
        img.src = this.imgSrc;
        const that = this;
        img.onload = function () {
          canvas.width = img.height;
          canvas.height = img.width;
          context.translate(canvas.width / 2, canvas.height / 2);
          context.rotate((-90 * Math.PI) / 180);
          context.translate(-canvas.width / 2, -canvas.height / 2);
          context.drawImage(
            img,
            canvas.width / 2 - img.width / 2,
            canvas.height / 2 - img.height / 2
          );
          context.translate(canvas.width / 2, canvas.height / 2);
          context.rotate((90 * Math.PI) / 180);
          context.translate(-canvas.width / 2, -canvas.height / 2);
          context.restore();
          let base64 = canvas.toDataURL("image/png");
          that.imgSrc = base64;
          that.returnPage(null, that.imgSrc);
        };
      }else{
        this.returnPage(null, this.imgSrc);
      }
    },
  },
};
</script>

<style scoped>
#btns {
  position: absolute;
  top: 113px;
  -webkit-transform: rotate(90deg);
  transform: rotate(90deg);
  right: -100px;
}
.bit-signature {
  position: fixed;
  top: 60px;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 4;
}
</style>