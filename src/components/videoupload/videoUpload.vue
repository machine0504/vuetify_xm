<template>
    <div class="mask" v-if="isShow">
        <v-form>
            <input ref="inputVideo" type="file" name="video" id="video-input" accept="video/*" capture="camera" @change="uploadMp4" v-show="false" />
            <v-row align="center" style="">
                <v-col cols="12" style="position: relative">
                    <img src="../../assets/mp4.png" width="100" height="100" class="content" title="点击下载视频" />
                    <img src="../../assets/delete.png" style="
                        cursor: pointer;
                        position: absolute;
                        top: 15px;
                        left: 85px;
                        z-index: 2;
                    " width="25" height="25"/>
                </v-col>
            </v-row>
        </v-form>
        <div style="display:flex;justify-content: center;align-items: center;width:100%;height:100%">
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
import axios from "axios";
export default {
    data(){
        return{
            isShow:false,
            ywbh:'',
            grInfo:null,
            zjxh:'',
            zjmc:'',
            submitBtn:false,
        }
    },
    created(){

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
                    that.$refs.inputVideo.value = "";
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
        //开始录制
        startRecord(){
            this.$refs.inputVideo.click();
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