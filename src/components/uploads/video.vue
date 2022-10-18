<template>
  <v-container>
    <v-form>
      <input ref="inputVideo" type="file" name="video" id="video-input" accept="video/*" capture="camera" @change="uploadMp4" v-show="false" />
      <v-row align="center">
        <v-col v-for="(item1, index1) in uoloadList" :key="index1" cols="4" lg="2" xl="1" style="position: relative">
          <template v-if="$bit.deviceType=='Mobile'">
            <img src="../../assets/mp4.png" width="100" height="100" class="content" title="点击下载视频" />
          </template>
          <template v-else>
            <img src="../../assets/mp4.png" width="100" height="100" class="content" @click="download(item1,index1)" title="点击下载视频" />
          </template>
          <img src="../../assets/delete.png" v-if="uploadAble" style="
              cursor: pointer;
              position: absolute;
              top: 15px;
              left: 85px;
              z-index: 2;
            " width="25" height="25" @click="deleteImg($event, item1.wjxh)" />
        </v-col>
        <v-col v-if="uploadAble" cols="4" lg="2" xl="1" style="position: relative" @click="()=>{dialog=true}">
          <div class="upload">
            <img src="../../assets/add.png" alt />
          </div>
        </v-col>
        <v-dialog v-model="dialog" max-width="60%" min-height="65%">
          <v-card>
            <v-card-title>
              <span class="headline" style="color: orange">请用普通话大声朗读一下内容：</span>
            </v-card-title>
            <v-container>
              <p>本人XX，身份证号码xxxxxxxxxxxxxxxxxx，承诺填写内容真实有效</p>
            </v-container>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="red darken-1" text @click="cancel" style="font-size: 20px">
                取消
              </v-btn>
              <v-btn color="green darken-1" text @click="onVideo" style="font-size: 20px">
                开始录制
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-row>
    </v-form>
  </v-container>
</template>
<script>

import axios from "axios";
import "@/components/preview/skin.css";
/*eslint-disable*/
// import axios from "axios";
export default {
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      valueUrl: "",
      uoloadList: this.imgdata,
      dialog: false,
      isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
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
  watch: {
    imgdata(val) {
      this.uoloadList = val;
      this.$previewRefresh();
    },
  },
  mounted() {
    //异步插入的图片
    this.$previewRefresh();
  },
  methods: {
    cancel() {
      this.dialog = false
    },
    //点击button实现调起录制摄像头
    onVideo() {
      this.$refs.inputVideo.click();
    },
    uploadMp4() {
      let file = document.getElementById('video-input').files[0];
      let reader = new FileReader();
      reader.readAsDataURL(file);
      const that = this;
      reader.onload = async function () {
        that.valueUrl = this.result;
        await that.$http
          .post("/file/upload", {
            zjxh: that.wjxh,
            ywbh: that.ywbh,
            zjmc: that.wjmc,
            imgdata: that.valueUrl.split(",")[1],
            suffix: "mp4",
            sjly: "现场拍摄",
          })
          .then((res) => {
            that.uoloadList.push(res);
            that.$refs.inputVideo.value = "";
            that.dialog = false
            that.$previewRefresh();
          });
      };
    },
    download(item, index) {
      let suffix = item.zjlj.substring(item.zjlj.length - 7, item.zjlj.length).split('.')[1]
      let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
      this.$loading.show()
      axios.get(url, {
        responseType: 'arraybuffer'
      }).then(res => {
        this.$loading.hide()
        let blob = new Blob([res.data], { type: `application/${suffix};charset=UTF-8` })
        let fileNamet = item.wjmc + (index + 1) + `.${suffix}`
        var link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = fileNamet;
        link.click();
        window.URL.revokeObjectURL(link.href) //释放内存
      })
    },
    //删除视频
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
  },
};
</script>
<style scoped>
.upload-file {
  width: 258px !important;
  height: 56px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
  cursor: pointer;
  position: absolute;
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
