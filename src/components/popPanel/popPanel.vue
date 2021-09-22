<template>
  <div class="mask" v-if="isShow">
    <div class="confirm-wrap">
      <div class="message">{{ msg }}</div>
      <div class="handle">
        <div class="btn" @click="takePhoto">补录现场照</div>
      </div>
    </div>
    <v-dialog v-model="dialog" max-width="290">
      <v-list>
        <v-list-item-group color="primary">
          <v-list-item style="relative">
            <input
              type="file"
              @change="uploadFile1($event)"
              accept="image/*"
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
      callBack: () => {},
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

    async takePhoto() {
      if (this.$bit.deviceType == "Mobile") {
        let imgArr = [];
        //判断是否是盐城app
        if (
          window.baseConfig.versionType.indexOf("盐城") == -1 &&
          !this.cordovash
        ) {
<<<<<<< HEAD
        //   window.bitPlugins.uploadFile().then((data) => {
        //     data.forEach(async (v) => {
        //       await this.$bit.dealImage(
        //         "data:image/jpeg;base64," + v,
        //         1400,
        //         (dataurl) => {
        //           imgArr.push(dataurl);
        //         }
        //       );
        //     });
        //   });
		this.dialog=true
=======
          window.bitPlugins.uploadFile().then((data) => {
            data.forEach(async (v) => {
              await this.$bit.dealImage(
                "data:image/jpeg;base64," + v,
                1400,
                (dataurl) => {
                  imgArr.push(dataurl);
                }
              );
            });
						//返回图片数组
						this.isShow = false;
						this.callBack(imgArr);
          });
>>>>>>> 8d488b41a3ba6397389c35279faedb0b001556d8
        } else if (
          window.baseConfig.versionType.indexOf("北海") != -1 &&
          !this.cordovash
        ) {
          //调用北海app原生相机方法
          window.bitPlugins.camera().then(async (res) => {
            await this.$bit.dealImage(res, 1400, (dataurl) => {
              imgArr.push(dataurl);
            });
						//返回图片数组
						this.isShow = false;
						this.callBack(imgArr);
          });
        } else {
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
        async function takeSuccess(imageData) {
          await that.$bit.dealImage(
            "data:image/jpeg;base64," + imageData,
            1400,
            (dataurl) => {
              imgArr.push(dataurl);
            }
          );
					//返回图片数组
					this.isShow = false;
					this.callBack(imgArr);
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
      let file = e.target.files;
      file.forEach((v) => {
        let reader = new FileReader();
        reader.readAsDataURL(v);
        const that = this;
        reader.onload = function () {
          let valueUrl = this.result;
          that.$bit.dealImage(valueUrl, 1400, (dataurl) => {
            imgArr.push(dataurl);
          });
					//返回图片数组
					that.isShow = false;
					that.callBack(imgArr);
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
  z-index: 1;
  cursor: pointer;
  position: absolute;
}
</style>
