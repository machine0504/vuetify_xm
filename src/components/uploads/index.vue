<template>
  <v-form>
    <div class="upload">
      <v-file-input
        class="upload-file"
        v-model="fileInfo"
        required
        full-width
        height="80"
        :rules="[v => !!v || '文件必选']"
        show-size
        accept=".jpg, .png, .jpeg"
        @change="uploadFile"
        :disabled="loading.uploadIsLoading"
        :loading="loading.uploadIsLoading"
        label="点击选择文件，文件格后缀为：.jpg、.png .jpeg"
      ></v-file-input>
    </div>
    <v-row>
      <v-col v-for="(item,index) in imglist" :key="index">
        <v-img :src="item" v-if="item" width="150" height="150" @click="previewImg(index)">
          <v-row justify="center">
            <v-col>
              <v-img
                src="../../assets/delete.png"
                width="30"
                height="30"
                @click="deleteImg(index,$event)"
              ></v-img>
            </v-col>
          </v-row>
        </v-img>
      </v-col>
    </v-row>
    <canvas id="myCanvas" v-show="show"></canvas>
  </v-form>
</template>
<script>
/*eslint-disable*/
import axios from "axios";
export default {
  data() {
    return {
      valueUrl: "",
      fileInfo: [],
      loading: {
        uploadIsLoading: false
      },
      imglist: [],
      show: false
    };
  },
  methods: {
    uploadFile() {
      //超过10M，无法上传
      if (this.fileInfo !== undefined) {
        if (Math.floor(this.fileInfo.size / 1024) > 1024 * 10) {
          this.$message.error("图片过大，无法上传");
        } else {
          //超过2M，压缩上传
          if (Math.floor(this.fileInfo.size / 1024) > 500) {
            this.loading.uploadIsLoading = true;
            console.log(this.fileInfo);
            const that = this;
            const reader = new FileReader(); // 创建读取文件对
            reader.readAsDataURL(this.fileInfo); // 发起异步请求，读取文件
            reader.onload = function() {
              // 文件读取完成后
              // 读取完成后，将结果赋值给img的src
              that.valueUrl = this.result;
              that.imglist.push(that.valueUrl);
              let img = new Image();
              img.src = that.valueUrl;
              img.onload = function() {
                //图片加载完毕
                that.compressEvent(img, dataurl => {
                  that.uploadImg(dataurl, that.fileInfo);
                });
              };
            };
          } else {
            this.loading.uploadIsLoading = true;
            console.log(this.fileInfo);
            const that = this;
            const reader = new FileReader(); // 创建读取文件对
            reader.readAsDataURL(this.fileInfo); // 发起异步请求，读取文件
            reader.onload = function() {
              // 文件读取完成后
              // 读取完成后，将结果赋值给img的src
              that.valueUrl = this.result;
              that.imglist.push(that.valueUrl);
              that.$http
                .post("/file/upload", {
                  zjxh: 1,
                  ywbh: "2020061600004",
                  zjmc: "居民身份证",
                  imgdata: that.valueUrl.split(",")[1]
                })
                .then(res => {
                  console.log(res);
                  that.loading.uploadIsLoading = false;
                });
            };
          }
        }
      } else {
        this.$message.error("请选择文件");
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
    uploadImg(dataURL, file) {
      console.log(dataURL);
      let blob = this.dataURItoBlob(dataURL);
      let formData = new FormData();
      formData.append("file", blob, file.name);
      //   const instance = axios.create({ withCredentials: true });
      //   let config = { headers: { "Content-Type": "multipart/form-data" } };
      //   instance
      //     .post("/api/msgreply/UploadImg", formData, config)
      //     .then(res => {
      //       //success
      //     })
      //     .catch(err => {
      //       //fail
      //     });
      this.$http
        .post("/file/upload", {
          zjxh: 1,
          ywbh: "2020061600004",
          zjmc: "居民身份证",
          imgdata: dataURL.split(",")[1]
        })
        .then(res => {
          console.log(res);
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
    deleteImg(index, e) {
      //阻止冒泡
      e.stopPropagation();
      let newarray = [];
      for (let i = 0; i < this.imglist.length; i++) {
        if (i !== index) {
          newarray.push(this.imglist[i]);
        }
      }
      console.log(newarray);
      this.imglist = newarray;
      this.fileInfo = [];
    },
    //预览图片
    previewImg(index) {
      this.$imagePreview({
        images: this.imglist,
        index: index
      });
    }
  }
};
</script>
<style scoped>
.upload-file {
  width: 80px !important;
  height: 80px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
}
.upload {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-image: url("../../assets/upload.png");
  background-position: center;
  background-size: 100%;
  background-repeat: no-repeat;
}
</style>