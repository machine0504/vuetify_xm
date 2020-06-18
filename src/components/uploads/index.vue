<template>
  <v-container>
    <v-form v-for="(item,index) in imgdata" :key="index">
      <bit-title :title="item.wjmc"></bit-title>
      <v-row>
        <v-col v-for="(item1,index1) in item.uploadList" :key="index1" cols="4" lg="2" xl="1">
          <v-img
            :src="item1.zjlj"
            v-if="item1.zjlj"
            width="100"
            height="100"
            @click="previewImg(index1,item.uploadList)"
            class="content"
            @error="imgError(item1)"
          >
            <v-row justify="center">
              <v-col>
                <v-img
                  src="../../assets/deleteerr.png"
                  width="25"
                  height="25"
                  @click="deleteImg($event,item1.wjxh)"
                ></v-img>
              </v-col>
            </v-row>
          </v-img>
        </v-col>
        <v-col cols="4" lg="2" xl="1">
          <div class="upload">
            <img src="../../assets/add.png" alt />
            <v-file-input
              class="upload-file"
              v-model="fileInfo"
              required
              full-width
              height="80"
              :rules="[v => !!v || '文件必选']"
              show-size
              accept=".jpg, .png, .jpeg"
              @change="uploadFile(item.wjxh,item.wjmc)"
              :disabled="loading.uploadIsLoading"
              :loading="loading.uploadIsLoading"
              label="点击选择文件，文件格后缀为：.jpg、.png .jpeg"
            ></v-file-input>
          </div>
        </v-col>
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
        uploadIsLoading: false
      },
      show: false,
      imgshow: false
    };
  },
  props: {
    ywbh: String,
    imgdata: Array
  },
  methods: {
     uploadFile(zjxh, zjmc) {
      //检测是否选择文件
      if (this.fileInfo !== undefined) {
        //超过10M，无法上传
        if (Math.floor(this.fileInfo.size / 1024) > 1024 * 10) {
          this.$message.error("图片过大，无法上传");
        } else {
          //超过2M，压缩上传
          if (Math.floor(this.fileInfo.size / 1024) > 1024 * 2) {
            this.loading.uploadIsLoading = true;
            console.log(this.fileInfo);
            const that = this;
            const reader = new FileReader(); // 创建读取文件对
            reader.readAsDataURL(this.fileInfo); // 发起异步请求，读取文件
            reader.onload = function() {
              // 文件读取完成后
              // 读取完成后，将结果赋值给img的src
              that.valueUrl = this.result;
              let img = new Image();
              img.src = that.valueUrl;
             img.onload = function() {
                //图片加载完毕
                that.compressEvent(img, dataurl => {
                  athat.uploadImg(dataurl, that.fileInfo, zjxh, zjmc);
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
               that.$http
                .post("/file/upload", {
                  zjxh: zjxh,
                  ywbh: that.ywbh,
                  zjmc: zjmc,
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
    uploadImg(dataURL, file, zjxh, zjmc) {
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
          zjxh: zjxh,
          ywbh: this.ywbh,
          zjmc: zjmc,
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
    deleteImg(e, item) {
      //阻止冒泡
      e.stopPropagation();
      this.$http.get(`/file/delete?id=${item}`).then(res => {
        console.log(res);
      });
    },
    //预览图片
    previewImg(index, item) {
      let newarray = [];
      for (let i in item) {
        newarray.push(item.zjlj);
      }
      this.$imagePreview({
        images: newarray,
        index: index
      });
    },
    //图片地址错误，默认显示代替
    imgError(item1) {
      // this.imgshow=true
      item1.zjlj = require("../../assets/imgerr.jpg");
    }
  }
};
</script>
<style scoped>
.upload-file {
  width: 100px !important;
  height: 100px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
}
.upload {
  width: 100px;
  height: 100px;
  border: 1px dashed #8a8a8a;
  border-radius: 10px;
  position: relative;
  display: flex;
  flex-wrap: wrap;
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