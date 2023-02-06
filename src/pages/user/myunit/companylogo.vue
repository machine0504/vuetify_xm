<template>
  <v-container fluid>
    <v-row>
      <v-col cols="6" style="display:flex;justify-content: center;align-items: center;" v-if="imgZjlj">
        <div style="width:50%;">
            <img
            width="180"
            height="60"
            v-lazy="imgZjlj"
            :large="imgZjlj"
            :preview="imgWjxh"
            :preview-text="imgWjmc"
            />
        </div>
        <div style="width:50%"> 
            <p style="color:orange">1.企业LOGO将在愉快住平台展示,点击可预览图片</p>
            <p style="color:orange">2.点击右边上传按钮可更换企业LOGO</p>
        </div>
      </v-col>
      <v-col cols="6" style="display:flex;align-items: center;flex-direction: column;justify-content: center;">
        <div class="upload" @click="takePhoto">
          <img src="../../../assets/add.png" alt />
        </div>
        <div v-if="!imgZjlj">
            <p style="color:orange">1.点击+号上传企业LOGO</p>
            <p style="color:orange">2.上传LOGO图片大小应为180*60像素</p>
            <p style="color:orange">3.仅支持JPG图片格式上传</p>
        </div>
      </v-col>
      <v-dialog v-model="dialog" max-width="290">
        <v-list>
          <v-list-item-group color="primary">
            <v-list-item style="relative">
              <input
                type="file"
                @change="uploadFile1($event)"
                accept="image/*,application/pdf"
                title
                class="upload-file"
                ref="inputer"
                multiple
              />
              <v-list-item-icon>
                <v-icon>mdi-folder-image</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title>
                  <v-list-item-title>相册上传</v-list-item-title>
                </v-list-item-title>
              </v-list-item-content>
            </v-list-item>
            <v-list-item @click="carmerFold" v-if="cordova">
              <v-list-item-icon>
                <v-icon>mdi-smoke-detector</v-icon>
              </v-list-item-icon>
              <v-list-item-content style="margin-left: -32px">
                <v-list-item-title>拍照上传</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-list-item-group>
        </v-list>
      </v-dialog>
    </v-row>
    <canvas id="myCanvas" v-show="show"></canvas>
  </v-container>
</template>
<script>
//引入图片预览插件
import preview from '@/components/preview/vue-photo-preview.js'
import Vue from 'vue'
import '@/components/preview/skin.css'
var options = {
  fullscreenEl: false, //关闭全屏按钮
}
Vue.use(preview, options)
/*eslint-disable*/
export default {
  data() {
    return {
      show: false,
      dialog: false,
      cordova: false,
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      imgZjlj: '',
      imgWjmc: '',
      imgWjxh: '',
    }
  },
  created() {
    if (window.cordova) {
      this.cordova = true
    }
    this.getHeadImg()
  },
  methods: {
    //获取图片
    getHeadImg(){
        this.$http
        .post('/organization/management/getDwLogImg', {
            dwxh: this.grInfo.dwxh,
        })
        .then((res) => {
            console.log(res)
            if (res.zjlj) {
            this.imgZjlj = res.zjlj
            this.imgWjmc = res.wjmc
            this.imgWjxh = res.wjxh
            this.$previewRefresh()
            }
        })
    },
    //上传JPG图片
    uploadFile1(e) {
      this.dialog = false
      let file = Array.from(e.target.files)
      console.log(file)
      file.forEach((v) => {
        let type = v.type.split('/')[1]
        //龙长红需求0708
        if (type == 'jpeg') {
          let reader = new FileReader()
          reader.readAsDataURL(v)
          const that = this
          reader.onload = function () {
            that.valueUrl = this.result
            var image = new Image(); 
            image.src= that.valueUrl;
            image.onload=function(){
              var width = image.width;
              var height = image.height;  
              if(width==180&&height==60){
                  that.$bit.dealImage(that.valueUrl, 1400, (dataurl) => {
                  that.uploadImg(dataurl)
                })
              }else{
                //不提供图像生成180*60像素的方法 为了避免上传的图像失真 而不能使用
                that.$confirm('上传LOGO图片大小应为:180*60像素!.014MDX',[{
                  text:'知道了',
                  onPress:()=>{
                    that.$refs.inputer.value = "";
                  }
                }])
              }
            }
          }
        } else {
          this.$message.error('请上传JPG格式图片!.014MDX')
          this.$refs.inputer.value = "";
        }
      })
    },
    //拍照上传
    carmerFold() {
      this.dialog = false
      const that = this
      if (this.cordova) {
        navigator.camera.getPicture(takeSuccess, onFail, {
          quality: 50, //像素质量[0,100]
          destinationType: Camera.DestinationType.DATA_URL,
        })
        //成功回调
        function takeSuccess(imageData) {
          if(imageData.substr(0,3)=='/9j'){
            var image = new Image(); 
            image.src= 'data:image/jpeg;base64,' + imageData;
            image.onload=function(){
              var width = image.width;
              var height = image.height;  
              if(width==180&&height==60){
                  that.$bit.dealImage('data:image/jpeg;base64,' + imageData,1400,(dataurl) => {
                      that.uploadImg(dataurl)
                    })
              }else{
                //不提供图像生成180*60像素的方法 为了避免上传的图像失真 而不能使用
                that.$confirm('上传LOGO图片大小应为:180*60像素!.014MDX',[{
                  text:'知道了'
                }])
              }
            }
          }else{
            this.$message.error('请上传JPG格式图片!.014MDX')
          }
        }
        //失败回调
        function onFail(message) {
          that.$message.error('拍照失败.014MDX')
        }
      } else {
        that.$message.error('请在app中进行操作.014MDX')
      }
    },
    //盐城APP上传
    takePhoto() {
        this.dialog = true
    },
    //压缩后上传
    async uploadImg(dataURL) {
      await this.$http
        .post('/organization/management/uploadDwLog', {
          dwxh: this.grInfo.dwxh,
          dwlog: dataURL,
        })
        .then((res) => {
            this.getHeadImg()
            this.$previewRefresh()
        })
    },
  },
}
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