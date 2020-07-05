<template>
  <v-container>
    <v-form>
      <v-row align="center">
        <v-col v-for="(item1,index1) in uoloadList" :key="index1" cols="4" lg="2" xl="1">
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
            <v-row justify="center" v-if="display">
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
        <v-col cols="4" lg="2" xl="1" v-if="display">
          <div class="upload">
            <img src="../../assets/add.png" alt />
            <!-- <v-file-input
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
            ></v-file-input>-->
            <input type="file" @change="uploadFile1($event)" class="upload-file" ref="inputer" accept="image/*" :multiple="false"/>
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
      imgshow: false,
      imgload: require("../../assets/loading.gif"),
      uoloadList: this.imgdata
    };
  },
  props: {
    ywbh: {
      type: String | Number,
      required: true
    },
    imgdata: {
      type: Array,
      required: true
    },
    display: {
      type: Boolean,
      default: true
    },
    errimgsrc: {
      type: String,
      default: "../../assets/imgerr.jpg"
    },
    wjxh: {
      type: String | Number,
      required: true
    },
    wjmc: {
      type: String,
      required: true
    }
  },
  methods: {
    uploadFile1(e) {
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
            reader.onload = function() {
              that.valueUrl = this.result;
              let img=new Image()
              img.src=that.valueUrl
              img.onload=function(){
                  that.compressEvent(img, dataurl => {
                  that.uploadImg(dataurl, file);
                });
              }
            };
          } else {
            let reader = new FileReader();
            reader.readAsDataURL(file);
            const that = this;
            reader.onload = function() {
              that.valueUrl = this.result;
              that.$http
                .post("/file/upload", {
                  zjxh: that.wjxh,
                  ywbh: that.ywbh,
                  zjmc: that.wjmc,
                  imgdata: that.valueUrl.split(",")[1]
                })
                .then(res => {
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
    uploadFile() {
      //检测是否选择文件
      if (this.fileInfo !== undefined) {
        //超过10M，无法上传
        if (Math.floor(this.fileInfo.size / 1024) > 1024 * 10) {
          this.$message.error("图片过大，无法上传");
        } else {
          //超过2M，压缩上传
          if (Math.floor(this.fileInfo.size / 1024) > 1024 * 2) {
            this.loading.uploadIsLoading = true;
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
                  that.uploadImg(dataurl, that.fileInfo);
                });
              };
            };
          } else {
            this.loading.uploadIsLoading = true;
            const that = this;
            const reader = new FileReader(); // 创建读取文件对
            reader.readAsDataURL(this.fileInfo); // 发起异步请求，读取文件
            reader.onload = function() {
              // 文件读取完成后
              // 读取完成后，将结果赋值给img的src
              that.valueUrl = this.result;
              that.$http
                .post("/file/upload", {
                  zjxh: that.wjxh,
                  ywbh: that.ywbh,
                  zjmc: that.wjmc,
                  imgdata: that.valueUrl.split(",")[1]
                })
                .then(res => {
                  that.uoloadList.push(res);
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
    uploadImg(dataURL, file, zjxh, zjmc, index) {
      let blob = this.dataURItoBlob(dataURL);
      let formData = new FormData();
      formData.append("file", blob, file.name);
      this.$http
        .post("/file/upload", {
          zjxh: this.wjxh,
          ywbh: this.ywbh,
          zjmc: this.wjmc,
          imgdata: dataURL.split(",")[1]
        })
        .then(res => {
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
      this.$http.get(`/file/delete?id=${item}`).then(res => {
        let newarr = [];
        for (let i in this.uoloadList) {
          if (this.uoloadList[i].wjxh !== item) {
            newarr.push(this.uoloadList[i]);
          }
        }
        // this.imgdata = newarr;
        this.uoloadList = JSON.parse(JSON.stringify(newarr));
      });
    },
    //预览图片
    previewImg(index) {
      let newarray = [];
      for (let i in this.uoloadList) {
        //newarray.push(this.imgdata[i].zjlj);
        newarray.push(this.$bit.returnImgUrl(this.uoloadList[i]));
      }
      this.$imagePreview({
        images: newarray,
        index: index
      });
    },
    //图片地址错误，默认显示代替
    imgError(item1) {
      // this.imgshow=true
      // item1.zjlj = require("../../assets/imgerr.jpg");
      item1.zjlj = this.$bit.returnImgUrl(item1);
    }
  }
};
</script>
<style scoped>
.upload-file {
  width: 90px !important;
  height: 90px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
}
.upload {
  width: 90px;
  height: 90px;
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