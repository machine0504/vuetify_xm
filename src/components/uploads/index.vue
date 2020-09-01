<template>
  <v-container>
    <v-form>
      <v-row align="center">
        <v-col v-for="(item1, index1) in uoloadList" :key="index1" cols="4" lg="2" xl="1">
          <v-img
            :src="$bit.returnImgUrl(item1)"
            v-if="item1"
            width="100"
            height="100"
            :lazy-src="imgload"
            @click="previewImg(index1)"
            class="content"
            @error="imgError(item1)"
          >
            <v-row justify="center" v-if="uploadAble">
              <v-col>
                <v-img
                  style="cursor: pointer;"
                  src="../../assets/deleteerr.png"
                  width="25"
                  height="25"
                  @click="deleteImg($event, item1.wjxh)"
                ></v-img>
              </v-col>
            </v-row>
          </v-img>
        </v-col>
        <v-col cols="4" lg="2" xl="1" v-if="uploadAble">
          <div class="upload" @click="takePhoto">
            <img src="../../assets/add.png" alt />
            <!-- <input type="file" @change="uploadFile1($event)" class="upload-file" ref="inputer" accept="image/*" :multiple="false"/> -->
            <!-- <input
              type="file"
              @change="uploadFile1($event)"
              title
              class="upload-file"
              ref="inputer"
              accept="image/*"
              mutiple="mutiple"
              :capture="platform ? ios : android"
            />-->
          </div>
        </v-col>
        <v-dialog v-model="dialog" max-width="290">
          <v-list>
            <v-list-item-group color="primary">
              <v-list-item>
                <v-list-item-icon>
                  <v-icon>mdi-folder-image</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title style="position:relative">
                    <div style="position:absolute">相册上传</div>
                    <input
                      type="file"
                      @change="uploadFile1($event)"
                      title
                      class="upload-file"
                      ref="inputer"
                      accept="image/*"
                      mutiple="mutiple"
                      :capture="platform ? ios : android"
                    />
                  </v-list-item-title>
                </v-list-item-content>
              </v-list-item>
              <v-list-item @click="carmerFold" v-if="cordovash">
                <v-list-item-icon>
                  <v-icon>mdi-smoke-detector</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>拍照上传</v-list-item-title>
                </v-list-item-content>
              </v-list-item>
            </v-list-item-group>
          </v-list>
        </v-dialog>
      </v-row>
      <canvas id="myCanvas" v-show="show"></canvas>
    </v-form>
  </v-container>
</template>
<script>
/*eslint-disable*/
// import axios from "axios";
export default {
  data() {
    return {
      valueUrl: "",
      fileInfo: [],
      loading: {
        uploadIsLoading: false,
      },
      show: false,
      imgshow: false,
      imgload: require("../../assets/loading.gif"),
      uoloadList: this.imgdata,
      platform: true, //终端判断
      android: "camera",
      ios: false,
      dialog: false,
      cordovash: true,
    };
  },
  props: {
    ywbh: {
      type: String | Number,
      required: true,
    },
    imgdata: {
      type: Array,
      required: true,
    },
    uploadAble: {
      type: Boolean,
      default: true,
    },
    errimgsrc: {
      type: String,
      default: "../../assets/imgerr.jpg",
    },
    wjxh: {
      type: String | Number,
      required: true,
    },
    wjmc: {
      type: String,
      required: true,
    },
  },
  created() {
    this.cordovash = this.$app();
    if (/iphone/i.test(navigator.userAgent)) {
      this.platform = true;
    } else if (/Android/i.test(navigator.userAgent)) {
      this.platform = false;
    }
  },
  methods: {
    takePhoto() {
      this.dialog = true;
    },
    //拍照上传
    carmerFold() {
	  this.dialog = false;
	  alert(123)
      let cordova = window.cordova;
      if (cordova) {
        navigator.camera.getPicture(takeSuccess, onFail, {
          quality: 50, //像素质量[0,100]
          destinationType: Camera.DestinationType.DATA_URL
        });
        //成功回调
        function takeSuccess(imageData) {
          alert(imageData);
          this.$http
            .post("/file/upload", {
              zjxh: this.wjxh,
              ywbh: this.ywbh,
              zjmc: this.wjmc,
              imgdata: imageData,
            })
            .then((res) => {
			  alert(res)
              this.uoloadList.push(res);
            });
        }
        //失败回调
        function onFail(message) {
          this.$message.error("拍照失败");
        }
      } else {
        this.$message.error("请在app中进行操作");
      }
    },
    uploadFile1(e) {
      this.dialog = false;
      let file = e.target.files[0];
      let type = file.type.split("/")[0];
      if (type === "image") {
        if (Math.floor(file.size / 1024) > 1024 * 10) {
          this.$message.error("图片大于10m,无法上传");
        } else {
          if (Math.floor(file.size / 1024) > 1024 * 2) {
            let reader = new FileReader();
            reader.readAsDataURL(file);
            const that = this;
            reader.onload = function () {
              that.valueUrl = this.result;
              let img = new Image();
              img.src = that.valueUrl;
              img.onload = function () {
                that.compressEvent(img, (dataurl) => {
                  that.uploadImg(dataurl, file);
                });
              };
            };
          } else {
            let reader = new FileReader();
            reader.readAsDataURL(file);
            const that = this;
            reader.onload = function () {
              that.valueUrl = this.result;
              that.$http
                .post("/file/upload", {
                  zjxh: that.wjxh,
                  ywbh: that.ywbh,
                  zjmc: that.wjmc,
                  imgdata: that.valueUrl.split(",")[1],
                })
                .then((res) => {
                  console.log(158, res);
                  that.uoloadList.push(res);
                  that.loading.uploadIsLoading = false;
                });
            };
          }
        }
      } else {
        this.$message.error("上传了非图片");
      }
    },
    compressEvent(img, callback) {
      let that = this;
      let canvas = document.getElementById("myCanvas");
      let ctx = canvas.getContext("2d");
      let initSize = img.src.length;
      let width = img.width;
      let height = img.height;
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      let dataURL = canvas.toDataURL("image/jpeg", 0.1);
      callback ? callback(dataURL) : null; //调用回调函数
    },
    uploadImg(dataURL, file, zjxh, zjmc, index) {
      let blob = this.dataURItoBlob(dataURL);
      let formData = new FormData();
      formData.append("file", blob, file.name);
      this.$http
        .post("/file/upload", {
          zjxh: this.wjxh,
          ywbh: this.ywbh,
          zjmc: this.wjmc,
          imgdata: dataURL.split(",")[1],
        })
        .then((res) => {
          console.log(res);
          this.uoloadList.push(res);
          this.loading.uploadIsLoading = false;
        });
    },
    dataURItoBlob(dataurl) {
      //dataurl是base64格式
      var arr = dataurl.split(","),
        mime = arr[0].match(/:(.*?);/)[1],
        bstr = atob(arr[1]),
        n = bstr.length,
        u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      return new Blob([u8arr], { type: mime });
    },
    deleteImg(e, item) {
      //阻止冒泡
      e.stopPropagation();
      this.$http.get(`/file/delete?id=${item}`).then((res) => {
        this.uoloadList.splice(
          this.uoloadList.findIndex((val) => val.wjxh && val.wjxh === item),
          1
        );
      });
    },
    //预览图片
    previewImg(index) {
      let newarray = [];
      newarray = this.uoloadList.map((v) => {
        return this.$bit.returnImgUrl(v);
      });
      this.$imagePreview({
        images: newarray,
        index: index,
      });
    },
    //图片地址错误，默认显示代替
    imgError(item1) {
      // this.imgshow=true
      // item1.zjlj = require("../../assets/imgerr.jpg");
      item1.zjlj = this.$bit.returnImgUrl(item1);
    },
  },
};
</script>
<style scoped>
.upload-file {
  width: 202px !important;
  height: 20px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
  cursor: pointer;
}
.upload {
  width: 90px;
  height: 100px;
  border: 1px dashed #8a8a8a;
  border-radius: 10px;
  position: relative;
  display: flex;
  flex-wrap: wrap;
  cursor: pointer;
}
.upload img {
  width: 30px;
  height: 30px;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 20px;
}
</style>
