<template>
    <div class="mask" v-if="isShow">
        <v-form style="margin-top:20%" v-if="hasVideo">
            <v-row style="display:flex;justify-content: center;">
                <div style="width:300px;height:300px;position: relative;display:flex;justify-content: center;align-items:center;background:#fff;border-radius:10px;flex-direction: column;">
                    <template v-if="$bit.deviceType=='Mobile'"> 
                        <img src="../../assets/视频下载.svg" width="200" height="200" class="content" title="点击下载视频"/>
                    </template>
                    <template v-else>
                        <img src="../../assets/视频下载.svg" width="200" height="200" class="content" title="点击下载视频" @click="download"/>
                    </template>
                    <img src="../../assets/delete.png" style="
                        cursor: pointer;
                        position: absolute;
                        top: 15px;
                        left: calc(50% - 18px);
                        z-index: 2;
                    " width="36" height="36" @click="deleteImg($event)" />
                    <button style="color: #fff;background: #4CAF50;border-radius: 6px;width: 80px;height:36px;margin-top:16px" @click="stopRecord">确定</button>
                    <!-- <video-player :options="videoOptions"/> -->
                </div>
            </v-row>
        </v-form>
        <input ref="inputVideo" type="file" accept="video/*" @change="uploadMp4($event)" title style="display:none"/>
        <div style="display:flex;justify-content: center;align-items:center;width:100%;height:100%" v-if="!hasVideo">
            <div style="padding:16px;width:80%;min-height:60%;border:2px dashed #000;background:#fff;border-radius:10px;display:flex;flex-direction: column;justify-content: center;">
                <div style="color:orange;font-size:22px;font-weight:500;text-align:center;">请点击开始,对准自己,拍摄视频并用普通话大声朗读以下内容:</div>
                <div style="text-align:center;font-size:18px;color:#000;font-weight:500;margin-top:16px">本人XX,身份证号码xxxxxxxxxxxxxxxxxx,承诺自愿申请不动产登记,申请资料真实有效</div>
                <div style="display:flex;justify-content: space-around;margin-top:20px">
                    <button class="cancel" @click="cancel">取消</button>
                    <button class="start" @click="startRecord">开始</button>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
/*eslint-disable*/
import axios from "axios";
import VideoPlayer from './components/videoplayer.vue'
export default {
    data(){
        return{
            isShow:false,
            ywbh:'',
            grInfo:null,
            zjxh:'',
            zjmc:'',
            videolist:null,
            hasVideo:false,
            submitBtn:false,
            isAndroid:false,
            isiOS:false,
            videoOptions: {
                width:300,
                height:300,
                language: 'zh-CN', // 设置语言
                muted: false, // 是否静音
                inactivityTimeout: false,
                autoplay: true,
                controls: true,
                playbackRates: [0.5, 1, 1.5, 2, 2.5],//倍速
                sources: [
                    {
                        src:"//vjs.zencdn.net/v/oceans.mp4",
                        type: "video/mp4",
                        poster: '//vjs.zencdn.net/v/oceans.png'
                    }
                ]
            }
        }
    },
    components: {
        VideoPlayer
    },
    created(){
        let ua = navigator.userAgent.toLowerCase();
        //android终端
        this.isAndroid = ua.indexOf('Android') > -1 || ua.indexOf('Adr') > -1; 
        //ios终端
        this.isiOS = !!ua.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);
    },
    methods:{
        cancel() {
            // 创建自定义事件
            var event = document.createEvent("HTMLEvents");
            // 初始化testEvent事件
            event.initEvent("video", false, true);
            event.data = { video: this.submitBtn };
            document.querySelector(".mask").remove();
            // 触发自定义事件
            window.dispatchEvent(event);
        },
        uploadMp4(e) {
            let file = e.target.files[0];
            let reader = new FileReader();
            reader.readAsDataURL(file);
            const that = this
            reader.onload = async function () {
                that.valueUrl = this.result;
                await that.$http
                .post("/file/upload", {
                    zjxh: that.zjxh,
                    ywbh: that.ywbh,
                    zjmc: that.zjmc,
                    imgdata: that.valueUrl.split(",")[1],
                    czzt:that.grInfo.grqch,
                    czztdm:that.grInfo.zjhm,
                    suffix: "mp4",
                    sjly: "现场拍摄",
                })
                .then((res) => {
                    that.videolist=res
                    if(that.videolist){
                        that.hasVideo=true
                        that.submitBtn=true
                    }
                    that.$refs.inputVideo.value = "";
                });
            };
        },
        download() {
            let suffix = this.videolist.zjlj.substring(this.videolist.zjlj.length - 7, this.videolist.zjlj.length).split('.')[1]
            let url = window.baseConfig.baseUrl + `/file/download?id=${this.videolist.wjxh}`
            this.$loading.show()
            axios.get(url, {
                responseType: 'arraybuffer'
            }).then(res => {
                this.$loading.hide()
                let blob = new Blob([res.data], { type: `application/${suffix};charset=UTF-8` })
                let fileNamet = this.videolist.wjmc + `.${suffix}`
                var link = document.createElement('a');
                link.href = window.URL.createObjectURL(blob);
                link.download = fileNamet;
                link.click();
                window.URL.revokeObjectURL(link.href) //释放内存
            })
        },
        //删除视频
        deleteImg(e) {
            //阻止冒泡
            e.stopPropagation();
            this.$http.get(`/file/delete?id=${this.videolist.wjxh}`).then((res) => {
                this.hasVideo=false
                this.submitBtn=false
                this.videolist=null
            });
        },
        //开始录制
        startRecord(){
            const that=this
            if(window.cordova){
            try{
               //开始录像(最长录制时间：15秒)
               navigator.device.capture.captureVideo(onSuccess, onError, {limit: 1,duration: 15,quality: 1});
               //录制成功
               async function onSuccess(mediaFiles) {
                alert(1)
                  var i, path, len;
                  //遍历获取录制的文件(iOS只支持一次录制一个视频或音频)
                  for (i = 0, len = mediaFiles.length; i < len; i += 1) {
                    path = mediaFiles[i].fullPath;
                    that.$loading.show()
                    await window.resolveLocalFileSystemURI(path,
                        function (fileEntry) {
                            fileEntry.file(
                                function(file) {
                                    var reader = new FileReader();
                                    reader.onloadend = function (evt) {
                                        var base64 = evt.target.result; // this is your Base64 string
                                        that.$loading.hide()
                                        that.$http.post("/file/upload", {
                                            zjxh: that.zjxh,
                                            ywbh: that.ywbh,
                                            zjmc: that.zjmc,
                                            imgdata: base64.split(",")[1],
                                            czzt:that.grInfo.grqch,
                                            czztdm:that.grInfo.zjhm,
                                            suffix: "mp4",
                                            sjly: "现场拍摄",
                                        }).then((res) => {
                                            that.videolist=res
                                            if(that.videolist){
                                                that.hasVideo=true
                                                that.submitBtn=true
                                            }
                                        });
                                    };
                                    reader.readAsDataURL(file);
                                }, 
                                function (evt) { 
                                    //failed to get file
                                    that.$confirm(`读取视频文件错误`,[{
                                        text:'知道了'
                                    }])
                                }
                            );
                        },
                        // error callback
                        function () { 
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
               }
               catch(err){
                    alert(err)
                    alert(JSON.stringify(err))
               }
            }else{
                this.$refs.inputVideo.click();
            }
        },
        //结束录制
        stopRecord(){
            // 创建自定义事件
            var event = document.createEvent("HTMLEvents");
            // 初始化testEvent事件
            event.initEvent("video", false, true);
            event.data = { video: this.submitBtn };
            document.querySelector(".mask").remove();
            // 触发自定义事件
            window.dispatchEvent(event);
        }
    }
}
</script>
<style scoped>
.mask{
    width: 100%;
    height: 100%;
    position: fixed;
    z-index: 900;
    left: 0px;
    top: 0px;
    background: rgba(0, 0, 0, 0.2);
}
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
.cancel{
    color: #fff;
    background: #D81B60;
    border-radius: 18px;
    width: 60px;
    height: 36px;
    display: block;
}
.start{
    color: #fff;
    background: #4CAF50;
    border-radius: 18px;
    width: 60px;
    height: 36px;
    display: block;
}
</style>