<template>
  <div class="mt46 input-cells">
    <div class="flex a-center f-fl">
      <div>车架号</div>
      <input
        v-model="queryParams.vin"
        class="cell-input ml5 mr10"
        type="text"
        placeholder="请输入或扫描拍照"
      />
    </div>
    <div class="flex l-center a-left">
      <div class="qr-item mr5 ml5">
        <!--图标自用 https://www.iconfont.cn/ -->
        <i class="iconfont icon-qr f18 c-ffaa09"></i>
        <img src="#" width="20" height="20" alt />
        <input
          v-if="isUploadBarCode"
          class="qr-item-input"
          @change="toQR"
          type="file"
          accept="image/*"
          capture="camera"
        />
      </div>
    </div>
  </div>
</template>
<script>
import Quagga from "quagga";
export default {
  name: "",
  data() {
    return {
      queryParams: {
        vin: null
      },
      isUploadBarCode: true // 控制销毁
    };
  },
  mounted() {},
  methods: {
    // 图片 识别 条形码
    toQR(e) {
      const that = this;
      const file0 = e.target.files[0];
      // console.log('toQR()-file0', file0)
      this.isUploadBarCode = false;
      Quagga.decodeSingle(
        {
          inputStream: {
            name: "image",
            type: "ImageStream",
            // size: 1600, // 这里指定图片的大小，需要自己测试一下
            singleChannel: false
          },
          locator: {
            patchSize: "medium",
            halfSample: false
          },
          numOfWorkers: 1,
          decoder: {
            // ean_reader 这里指定ean条形码，就是国际13位的条形码   code39    code_128
            readers: ["code_128_reader"]
          },
          // readers: ['code_128_reader'],
          locate: true,
          src: URL.createObjectURL(file0)
        },
        result => {
          console.log("Quagga()-result", result);
          // let code = result.codeResult.code
          if (result && result.codeResult) {
            that.queryParams.vin = result.codeResult.code;
            // 执行 页面请求刷新
          } else {
            that.queryParams.vin = null;
            console.warn("识别失败，请手动输入");
          }
          this.isUploadBarCode = true;
        }
      );
    }
  }
};
</script>
<style scoped>
.input-cells {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  background-color: #fff;
  overflow: hidden;
  padding: 0.6rem 1.5rem;
  height: 3.2rem;
  line-height: 3.2rem;
  font-size: 1.4rem;
}
.input-label {
  margin-left: 0;
  font-size: 1.4rem;
  width: 9rem;
}
.input-cells > input {
  font-size: 1.4rem;
  text-align: right;
}
.input-cells > img {
  width: 0.6rem;
  height: 1rem;
  margin-right: 0.3rem;
}
.qr-item {
  width: 3rem;
  height: 100%;
  background-size: 120%;
  position: relative;
  overflow: hidden;
  border: 1px solid #dae7f6;
  background-color: #f5f5f5;
}
.qr-item-input {
  opacity: 0;
  width: 100%;
  height: 100%;
  background-size: 100%;
  position: absolute;
  top: 0;
  left: 0;
}
/*common*/
.flex {
  display: flex;
}
.a-center {
  align-items: center;
}
.f-fl {
  float: left;
}
.ml5 {
  margin-left: 0.5rem;
}
.mr10 {
  margin-right: 1rem;
}
</style>
