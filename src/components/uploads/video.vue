<template>
  <v-container>
    <v-form style="margin-top:20%" v-if="hasVideo">
      <v-row style="display:flex;justify-content: center;">
          <div style="width:320px;height:320px;position: relative;display:flex;justify-content: center;align-items:center;background:#fff;border-radius:10px;flex-direction: column;">
              <video-player :options="videoOptions"/>
              <div style="margin-top:16px">
                  <button v-if='showDelete' style="color: #fff;background: #E91E63;border-radius: 6px;width: 70px;height:30px;" @click="deleteImg">删除</button>
                  <button style="color: #fff;background: #4CAF50;border-radius: 6px;width: 70px;height:30px;margin-left:24px" @click="stopRecord">确定</button>
              </div>
          </div>
      </v-row>
    </v-form>
    <v-form>
      <input ref="inputVideo" type="file" accept="video/*" @change="uploadMp4($event)" title style="display:none"/>
      <v-row align="center">
        <v-col v-for="(item1, index1) in uoloadList" :key="index1" cols="4" lg="2" xl="1" style="position: relative">
          <div style="width:100px;height:100px"  @click="playVideo(item1,index1)">
            <img src="../../assets/mp4.png" width="100" height="100" class="content"/>
          </div>
          <!-- <img src="../../assets/delete.png" v-if="uploadAble" style="
              cursor: pointer;
              position: absolute;
              top: 15px;
              left: 85px;
              z-index: 2;
            " width="25" height="25" @click="deleteImg($event, item1.wjxh)" /> -->
        </v-col>
        <v-col cols="4" lg="2" xl="1">
          <div class="upload" @click="uploadVideo">
            <img src="../../assets/add.png" alt />
          </div>
        </v-col>
      </v-row>
    </v-form>
  </v-container>
</template>
<script>

import axios from "axios";
import "@/components/preview/skin.css";
import VideoPlayer from '../videoupload/components/videoplayer.vue'
/*eslint-disable*/
// import axios from "axios";
export default {
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      videoWjxh:'',
      videolist:null,
      valueUrl: "",
      uoloadList: this.imgdata,
      isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
      hasVideo:false,
                  videoOptions: {
                width:280,
                height:260,
                language: 'zh-CN', // 设置语言
                muted: false, // 是否静音
                inactivityTimeout: false,
                autoplay: false,
                controls: true,
                playbackRates: [0.5, 1, 1.5, 2, 2.5],//倍速
                sources: [
                    {
                        src:"",
                        type: "video/mp4",
                    }
                ]
            }
    };
  },
      components: {
        VideoPlayer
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
    showDelete:{
      type:Boolean,
      default: true,
    }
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
    //上传视频
    uploadVideo(){
            const that=this
            let u = navigator.userAgent;
            let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
            let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
            if(window.cordova){
               //开始录像(最长录制时间：15秒)
               navigator.device.capture.captureVideo(onSuccess, onError, {limit: 1,duration: 15,quality: 1});
               //录制成功
               async function onSuccess(mediaFiles) {
                  var i, path, len;
                  //遍历获取录制的文件(iOS只支持一次录制一个视频或音频)
                  for (i = 0, len = mediaFiles.length; i < len; i += 1) {
                    path = mediaFiles[i].fullPath;
                    if(isIOS){
                        path='file:///'+'var'+path.split('/var')[1]
                    }
                    that.$loading.show()
                    await window.resolveLocalFileSystemURI(path,
                        function (fileEntry) {
                            fileEntry.file(
                                function(file) {
                                    var reader = new FileReader();
                                    reader.onloadend = function (evt) {
                                        var base64 = evt.target.result; // this is your Base64 string
                                        that.$loading.hide()
                                        that.$http.post("/file/uploadVoiceCollection", {
                                            imgdata: base64.split(",")[1],
                                            czzt:that.grInfo.grqch,
                                            czztdm:that.grInfo.zjhm,
                                            wjbm:that.wjbm,
                                            suffix:'mp4'
                                        }).then((res) => {
                                            that.videolist=res
                                            if(that.videolist){
                                                that.videoOptions.sources[0].src=that.videolist.zjlj
                                                that.videoWjxh=res.wjxh
                                                that.hasVideo=true
                                            }
                                        });
                                    };
                                    reader.readAsDataURL(file);
                                }, 
                                function (evt) { 
                                    //failed to get file
                                    that.$loading.hide()
                                    that.$confirm(`读取视频文件错误`,[{
                                        text:'知道了'
                                    }])
                                }
                            );
                        },
                        // error callback
                        function (err) { 
                            that.$loading.hide()
                            alert(err)
                            alert(JSON.stringify(err))
                            that.$confirm(`读取视频文件失败`,[{
                                text:'知道了'
                            }])
                        }
                    );
                  }
               }
                //录制失败
                function onError(error) {
                    that.$confirm(`操作失败,错误码:${error.code}`,[{
                        text:'知道了'
                    }])
                }
            }else{
                this.$refs.inputVideo.click();
            }
    },
    //点击button实现调起录制摄像头
    uploadMp4(e) {
            // let file = Array.from(e.target.files)[0];
            // let reader = new FileReader();
            // reader.readAsDataURL(file);
            // const that = this
            // reader.onload = async function () {
            //     that.valueUrl = this.result;
            //     await that.$http
            //     .post("/file/uploadVoiceCollection", {
            //         imgdata: that.valueUrl.split(",")[1],
            //         czzt:that.grInfo.grqch,
            //         czztdm:that.grInfo.zjhm,
            //         wjbm:that.wjbm,
            //         suffix:'mp4'
            //     })
            //     .then((res) => {
            //         that.videolist=res
            //         if(that.videolist){
            //             that.videoOptions.sources[0].src=that.videolist.zjlj
            //             that.hasVideo=true
            //         }
            //         that.$refs.inputVideo.value = "";
            //     });
            // };



      let file = Array.from(e.target.files)[0];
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
            that.videoOptions.sources[0].src=res.zjlj
            that.videoWjxh=res.wjxh
            that.hasVideo=true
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
    playVideo(item, index){
      this.videoWjxh=item.wjxh
      this.hasVideo=true
      this.videoOptions.sources[0].src=item.zjlj
    },
    stopRecord(){
      this.hasVideo=false
    },
    //删除视频
    deleteImg() {
      this.$confirm('确定删除视频?',[{
        text:'取消'
      },{
        text:'确定',
        onPress:()=>{
          this.hasVideo=false
          this.$http.get(`/file/delete?id=${this.videoWjxh}`).then((res) => {
            this.uoloadList.splice(
              this.uoloadList.findIndex((val) => val.wjxh && val.wjxh === this.videoWjxh),
              1
            );
          });
        }
      }])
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
