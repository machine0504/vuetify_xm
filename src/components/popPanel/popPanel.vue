<template>
  <div class="mask bit-popPanel" v-if="isShow">
    <div class="confirm-wrap">
      <div class="message">{{ msg }}</div>
      <div class="handle">
        <div class="btn" @click="againBackFn">重新识别</div>
        <div class="btn" @click="takePhoto">补录现场照</div>
      </div>
    </div>
    <v-dialog v-model="dialog" max-width="290">
      <v-list>
        <v-list-item-group color="primary">
          <v-list-item style="position: relative;z-index: 1;">
            <input type="file" capture="camera" @change="uploadFile1($event)" accept="image/*" class="upload-file"
              ref="inputer" multiple />
            <v-list-item-icon>
              <v-icon>mdi-folder-image</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>
                <v-list-item-title>拍照上传</v-list-item-title>
              </v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-dialog>
  </div>
</template>
<script>
/*eslint-disable*/
export default {
  name: "popPanel",
  data() {
    return {
      cordovash: null,
      msg: "",
      againBack: () => { },
      callBack: () => { },
      isShow: false,
      dialog: false,
    };
  },
  created() {
    this.cordovash = this.$app();
  },
  methods: {
    //拍照上传
    //暂不考虑线下
    againBackFn() {
      this.againBack();
      this.isShow = false;
    },
    async takePhoto() {
      //小程序环境
      if (window.__wxjs_environment == 'miniprogram') {
        window.bitPlugins.wxChooseImage().then(async data => {
          await this.$loading.show();
          console.log('wxChooseImage', data)
          this.$bit.dealImage(data, 1400,
            async (dataurl) => {
              imgArr.push(dataurl);
              if (index === data.length - 1) {
                //返回图片数组
                await this.$loading.hide();
                this.callBack(imgArr);
                this.isShow = false;
              }
            }
          );
        })
      } else {
        if (this.$bit.deviceType == "Mobile") {
          let imgArr = [];
          //判断是否是盐城app
          if (
            window.baseConfig.versionType.indexOf("盐城") != -1 &&
            !this.cordovash
          ) {
            window.bitPlugins.uploadFile().then(async (data) => {
              await this.$loading.show();
              data.forEach(async (v, index) => {
                await this.$bit.dealImage(
                  "data:image/jpeg;base64," + v,
                  1400,
                  async (dataurl) => {
                    imgArr.push(dataurl);
                    if (index === data.length - 1) {
                      //返回图片数组
                      await this.$loading.hide();
                      this.callBack(imgArr);
                      this.isShow = false;
                    }
                  }
                );
              });
            });
          }
          else if (
            window.baseConfig.versionType.indexOf("北海") != -1 &&
            !this.cordovash
          ) {
            //调用北海app原生相机方法
            window.bitPlugins.camera().then(async (res) => {
              await this.$loading.show();
              res.forEach(async (v) => {
                await this.$bit.dealImage(v.file, 1400,
                  (dataurl) => {
                    imgArr.push(dataurl);
                    //返回图片数组
                    this.$loading.hide();
                    this.callBack(imgArr);
                    this.isShow = false;
                  }
                );
              });
            });
          }
          else {
            if (this.cordovash) {
              this.carmerFold(imgArr);
            } else {
              this.dialog = true;
            }
          }
        } else {
          this.isShow = false;
          this.$message.error("请在app中进行操作.014MDX");
        }
      }
    },
    carmerFold(imgArr) {
      let cordova = window.cordova;
      const that = this;
      if (cordova) {
        navigator.camera.getPicture(takeSuccess, onFail, {
          quality: 50, //像素质量[0,100]
          destinationType: Camera.DestinationType.DATA_URL,
        });
        //成功回调
        function takeSuccess(imageData) {
          that.$loading.show();
          that.$bit.dealImage(
            "data:image/jpeg;base64," + imageData,
            1400,
            (dataurl) => {
              imgArr.push(dataurl);
              //返回图片数组
              that.callBack(imgArr);
              that.$loading.hide();
              that.isShow = false;
            }
          );

        }
        //失败回调
        function onFail(message) {
          that.$message.error("拍照失败.014MDX");
        }
      } else {
        that.$message.error("请在app中进行操作.014MDX");
      }
    },
    //上传图片、pdf
    uploadFile1(e) {
      this.dialog = false;
      let imgArr = [];
      let file = Array.from(e.target.files);
      file.forEach((v) => {
        let reader = new FileReader();
        reader.readAsDataURL(v);
        const that = this;
        reader.onload = function () {
          let valueUrl = this.result;
          that.$bit.dealImage(valueUrl, 1400, (dataurl) => {
            imgArr.push(dataurl);
            //返回图片数组
            that.isShow = false;
            that.callBack(imgArr);
          });

        };
      });
    },
  },
};
</script>
<style scoped>
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
}

.confirm-wrap {
  width: 80%;
  max-width: 400px;
  /* height: 150px; */
  /* height: 40%;
  max-height: 150px; */
  height: auto;
  background-color: #2e3846;
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}

.confirm-wrap .message {
  text-align: center;
  font-size: 18px;
  margin: 30px 15px 0;
  font-weight: bold;
  color: #ffffff;
  word-break: break-all;
}

.confirm-wrap .handle {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 25px;
  box-sizing: border-box;
  margin-bottom: 25px;
}

.confirm-wrap .handle .btn {
  background-color: #cfd8dc;
  font-size: 16px;
  cursor: pointer;
  color: #ffffff;
  width: 40%;
  height: 45px;
  border-radius: 5px;
  text-align: center;
  line-height: 45px;
  margin: 0 10px;
}

.confirm-wrap .handle .active {
  background-color: #4caf50;
  margin-left: 10px;
  color: #ffffff;
}

.upload-file {
  width: 258px !important;
  height: 56px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 2;
  cursor: pointer;
  position: absolute;
}
</style>
