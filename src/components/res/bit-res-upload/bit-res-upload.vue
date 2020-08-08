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
            <v-row justify="center" v-if="uploadUnable">
              <v-col>
                <v-img
                  src="../../../assets/deleteerr.png"
                  width="25"
                  height="25"
                  @click="deleteImg($event,item1.wjxh)"
                ></v-img>
              </v-col>
            </v-row>
          </v-img>
        </v-col>
        <v-col cols="4" lg="2" xl="1" v-if="uploadUnable">
          <div class="upload">
            <img src="../../../assets/add.png" alt />
			<!-- 适用所有类型文件的上传 -->
			<input type="file" @change="uploadFile1($event)" class="upload-file" ref="inputer" mutiple="mutiple" :capture="platform?ios:android"/>
            <!-- <input type="file" @change="uploadFile1($event)" class="upload-file" ref="inputer" accept="image/*" mutiple="mutiple" :capture="platform?ios:android"/> -->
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
import { zy_upload,zy_delete } from '@/apis/ctt-yw/zy.js'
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
      imgload: require("../../../assets/loading.gif"),
      uoloadList: this.imgdata,
      platform: true, //终端判断
      android: "camera",
      ios: false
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
    uploadUnable: {
      type: Boolean,
      default: false
    },
    errimgsrc: {
      type: String,
      default: "../../../assets/imgerr.jpg"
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
  created(){
      if (/iphone/i.test(navigator.userAgent)) {
        this.platform = true;
      } else if (/Android/i.test(navigator.userAgent)) {
        this.platform = false;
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
			  let pdata={
			  	zjxh: that.wjxh,
				ywbh: that.ywbh,
				zjmc: that.wjmc,
				imgdata: that.valueUrl.split(",")[1]
			  }
			  zy_upload(pdata).then(res => {
			  	console.log(that.wjxh,res)
			  	that.uoloadList.push(res);
			  	that.loading.uploadIsLoading = false;
			  })
            };
          }
        }
      } else {
		  const that = this;
		  console.log('打印下这个文件的file')
		let file = e.target.files[0]
		  console.log(file)
		  let suffix = file.name.substring(file.name.lastIndexOf('.')+1)
		  console.log(suffix)
		  this.getBase64(file).then(resBase64 => {
		  	let pdata={
		  		zjxh: that.wjxh,
		  		ywbh: that.ywbh,
		  		zjmc: that.wjmc,
		  		imgdata: resBase64.split(',')[1],
				
				zylx:'zd',
				zyid:2535,
				suffix:suffix
		  	}
		  	zy_upload(pdata).then(res => {
		  		console.log(that.wjxh,res)
		  		that.uoloadList.push(res);
		  		that.loading.uploadIsLoading = false;
		  	})
		  })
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
	  let pdata={
	      zjxh: this.wjxh,
	      ywbh: this.ywbh,
	      zjmc: this.wjmc,
	      imgdata: dataURL.split(",")[1]
	  }
	  zy_upload(pdata).then(res => {
	  	    console.log(res);
	  	    this.uoloadList.push(res);
	  	    this.loading.uploadIsLoading = false;
	  })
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
        this.uoloadList=this.uoloadList.filter(v=>{
          return v.wjxh!==item
        })
      });
    },
    //预览图片
    previewImg(index) {
      let newarray = [];
      newarray=this.uoloadList.map(v=>{
        return this.$bit.returnImgUrl(v)
      })
      this.$imagePreview({
        images: newarray,
        index: index
      });
    },
    //图片地址错误，默认显示代替
    imgError(item1) {
      // this.imgshow=true
      // item1.zjlj = require("../../../assets/imgerr.jpg");
      item1.zjlj = this.$bit.returnImgUrl(item1);
    },
	//
	getBase64(file) {
		return new Promise((resolve, reject) => {
			let reader = new FileReader();
			let fileResult = "";
			reader.readAsDataURL(file);
			reader.onload = function() {
				fileResult = reader.result;
			};
			reader.onerror = function(error) {
				reject(error);
			};
			reader.onloadend = function() {
				resolve(fileResult);
			};
		});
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