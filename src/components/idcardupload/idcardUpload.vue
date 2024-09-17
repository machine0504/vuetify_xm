<template>
  <div class="mask" v-if="isShow">
    <div class="idcard-wrap">
      <div class="message" style="position:relative">
        <span class="title">本人身份证:</span>
        <button type="text" class="btn" @click="getdzzj" v-if="versionType.indexOf('盐城') !== -1||versionType.indexOf('连云港') !== -1">
          获取电子证照
        </button>
        <template>
          <button @click="carmerShow = false" v-if="
              (dqgrInfo.dqdwlb.indexOf('资规') != -1 ||
                dqgrInfo.dqdwlb.indexOf('住建') != -1) &&
              $bit.deviceType == 'PC' &&
              carmerShow&&versionType.indexOf('盐城') == -1
            " class="closegpy">
            关闭高拍仪
          </button>
          <button @click="highCarmer" v-if="
              (dqgrInfo.dqdwlb.indexOf('资规') != -1 ||
                dqgrInfo.dqdwlb.indexOf('住建') != -1) &&
              $bit.deviceType == 'PC' &&
              !carmerShow&&versionType.indexOf('盐城') == -1&&versionType.indexOf('邢台') == -1&&versionType.indexOf('济源') == -1
            " class="opengpy">
            使用高拍仪
          </button>
        </template>
        <img src="../../assets/close.png" alt="" width="30" height="30" style="position:absolute;top:16px;right:16px" @click="closeYW">
      </div>
      <div>
        <div class="upload" @click="takePhoto(1)" v-if="!imgsrczok" data-cy="upload_z">
          <img :src="imgsrcz" alt width="200" height="150" />
        </div>
        <div class="upload" v-else style="position: relative">
          <img v-lazy="compressImg(imgsrczobj, 0)" width="200" height="150" class="content" :large="compressImg(imgsrczobj, 1)" :preview="imgsrczobj.fjwjxh" :preview-text="imgsrczobj.wjmc" />
          <img src="../../assets/delete.png" class="delete" width="30" height="30" @click="deleteImgz($event, imgsrczobj.wjxh)" />
        </div>
        <hr />
        <template v-if="!dzzj">
          <div class="upload" @click="takePhoto(2)" v-if="!imgsrcfok" data-cy="upload_f">
            <img :src="imgsrcf" alt width="200" height="150" />
          </div>
          <div class="upload" v-else style="position: relative">
            <img v-lazy="compressImg(imgsrcfobj, 0)" width="200" height="150" class="content" :large="compressImg(imgsrcfobj, 1)" :preview="imgsrcfobj.fjwjxh" :preview-text="imgsrcfobj.wjmc" />
            <img class="delete" src="../../assets/delete.png" width="30" height="30" @click="deleteImgf($event, imgsrcfobj.wjxh)" />
          </div>
        </template>
      </div>
      <div class="submit" v-if="submitBtn">
        <button class="btn" @click="nextStep" data-cy="nextStep">下一步</button>
      </div>
    </div>
    <div class="file-wrap" v-if="dialog">
      <div class="file">
        <span>相册上传</span>
        <input type="file" @change="uploadFile1($event)" title class="upload-file" ref="inputer" :capture="platform ? ios : android" accept="image/*" />
      </div>
      <div class="file" v-if="cordovash" @click="carmerFold">
        <span>拍照上传</span>
      </div>
    </div>
    <!-- 高拍仪 -->
    <template v-if="carmerShow">
      <div style="
          position: absolute;
          top: 110px;
          right: 100px;
          cursor: pointer;
          z-index: 99;
        " v-drag>
        <img style="width: 800px; height: 600px" class="xform" src="http://127.0.0.1:38088/video=stream&camidx=0" />
        <br />
      </div>
    </template>
    <externalDevices ref="externalDevices" v-show="false"></externalDevices>
  </div>
</template>
<script>
import axios from "axios";
//引入图片预览插件
import preview from "@/components/preview/vue-photo-preview.js";
import Vue from "vue";
import "@/components/preview/skin.css";
import externalDevices from "@/components/externalDevices/externalDevices.vue";
var options = {
  fullscreenEl: false, //关闭全屏按钮
};
Vue.use(preview, options);
export default {
  data() {
    return {
      versionType: window.baseConfig.versionType,
      isShow: false,
      zjlistData: null,
      http: null,
      ywbh: null,
      wjxh: "",
      wjmc: "",
      grInfo: null,
      dqgrInfo: JSON.parse(localStorage.getItem("_userinfo")),
      dzzj: false,
      imgzf: 1, //上传代身份证 1正面 2反面
      imgsrcz: require("../../assets/idcardz.png"),
      imgsrczok: false,
      imgsrczobj: null,
      imgsrcf: require("../../assets/idcardf.png"),
      imgsrcfok: false,
      imgsrcfobj: null,
      platform: true, //终端判断
      android: "camera",
      ios: false,
      dialog: false,
      cordovash: true,
      valueUrl: "",
      submitBtn: false,
      carmerShow: false,
      //
      lb: window.baseConfig.lb,
      //是否调用图片合成方法
      mergeImg:true,
      base64z:'',
      base64f:''
    };
  },
  components: { externalDevices },
  created() {
    this.cordovash = this.$app();
    if (/iphone/i.test(navigator.userAgent)) {
      this.platform = true;
    } else if (/Android/i.test(navigator.userAgent)) {
      this.platform = false;
    }
    //高拍仪
    this.http = axios.create();
    this.http.interceptors.request.use(
      (config) => {
        config.headers["Content-Type"] =
          "text/plain;application/json;application/x-www-form-urlencoded; charset=UTF-8";
        if (config.method === "post") {
          config.data = JSON.stringify(config.data);
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
    this.http.interceptors.response.use(
      async (response) => {
        let res = response.data;
        if (res.code == "0") {
          return Promise.resolve(res);
        } else {
          return Promise.reject(res);
        }
      },
      (error) => Promise.reject(error)
    );
    //启动不切边
    this.noCutPage();
  },
  directives: {
    drag: (el) => {
      el.onmousedown = function (e) {
        var l;
        var t;
        //计算出元素距离上边和左边的距离（鼠标点击的位置-元素的位置）
        //这个应该能理解吧
        var disX = e.clientX - el.offsetLeft;
        var disY = e.clientY - el.offsetTop;
        document.onmousemove = function (e) {
          //鼠标要按住不松开移动才行，松开就会触发onmouseup的事件
          //计算出元素移动后的位置（鼠标位置-元素初始的disX/disY）
          l = e.clientX - disX;
          t = e.clientY - disY;
          el.style.left = l + "px";
          el.style.top = t + "px";
        };
        document.onmouseup = function (e) {
          document.onmousemove = null;
          document.onmouseup = null;
          el.style.left = l + "px";
          el.style.top = t + "px";
        };
        //取消掉H5拖拽事件
        document.ondragstart = function (ev) {
          ev.preventDefault();
        };
        document.ondragend = function (ev) {
          ev.preventDefault();
        };
      };
      //预览区域禁用鼠标右键
      try {
        el.oncontextmenu = function (e) {
          console.log("oncontextmenu");
          return false;
        };
      } catch (e) {
        return false;
      }
    },
  },
  watch: {
    imgsrczok(nval, oval) {
      if (!this.dzzj) {
        if (nval && this.imgsrcfok) {
          this.submitBtn = true;
        } else {
          this.submitBtn = false;
        }
      }
    },
    imgsrcfok(nval, oval) {
      if (!this.dzzj) {
        if (nval && this.imgsrczok) {
          this.submitBtn = true;
        } else {
          this.submitBtn = false;
        }
      }
    },
  },
  methods: {
    /*eslint-disable*/
    //关闭窗口
    closeYW() {
      if(this.$bit.deviceType == "PC"){
        // 创建自定义事件
        var event = document.createEvent("HTMLEvents");
        // 初始化testEvent事件
        event.initEvent("idcard", false, true);
        event.data = { idcard: this.submitBtn };
        document.querySelector(".mask").remove();
        // 触发自定义事件
        window.dispatchEvent(event);
      }else{
        this.isShow = false
      }
    },
    //使用高拍仪
    async highCarmer() {
      this.carmerShow = !this.carmerShow;
    },
    //拍照
    async GrabImage() {
      return new Promise((resolve, reject) => {
        let params = {
          camidx: this.camidx,
          make_uuid: "0", //是否生成UUID
          image_storage_info: {
            xdpi: "500", //图像 dpi。默认"200"。
            ydpi: "500", //图像 dpi。默认"200"。
            jpg_quality: "72", //图片质量10-100
          },
          image_process_info: {
            cut_type: "1", //切边方式："0"不切边：即不对页面进行裁剪 "1"自动切边：主要针对文档/证件采集时，根据材料边缘进行自动裁剪 "2" 自定义切边 "3" 书刊展平：对曲面书籍进行展平处理。 该功能仅对部分型号提供支持 "4" 人脸切边：对人脸自动进行裁剪
            multi_object: "1", //是否启用多图像输出，默认不启用。当 cut_type 为"1"时，可能会裁剪出多个子图像。此时该参数指示是否同时将这些图像输出，若否，则输出最大的图像。"0"或"false"：不启用,"1"或"true"：启用
            rotate: "0", //旋转角度，必须为 90 的倍数，默认为"0"。
          },
        };
        let url = "http://127.0.0.1:38088/video=grabimage";
        this.http
          .post(url, params)
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            reject(err);
          });
      });
    },
    //不切边
    async noCutPage() {
      let params = { cutpage: "false" };
      let url = "http://127.0.0.1:38088/param=set";
      await this.http.post(url, params,{ bitload: false,errorHandle: false }).then((res) => {
        console.log(3223, res);
      });
    },
    takePhoto(id) {
      this.imgzf = id;
      //小程序环境
      if(window.__wxjs_environment == 'miniprogram'){
         window.bitPlugins.wxChooseImage().then(data=>{
          console.log('wxChooseImage',data)
            this.$bit.dealImage( data,1400,
              (dataurl) => {
                this.uploadImg(dataurl);
              }
            );
         })
      }else{
        //判断是否是盐城app
        if (
          window.baseConfig.versionType.indexOf("盐城") != -1 &&
          this.$bit.deviceType == "Mobile" &&
          !this.cordovash
        ) {
          window.bitPlugins.uploadFile().then((data) => {
            data.forEach(async (v) => {
              await this.$bit.dealImage(
                "data:image/jpeg;base64," + v,
                1400,
                (dataurl) => {
                  this.uploadImg(dataurl);
                }
              );
            });
          });
        } else {
          //高拍仪
          if (this.carmerShow) {
            this.GrabImage().then(async (res) => {
              this.carmerData = res.images[0].base64;
              await this.$bit.dealImage(
                "data:image/jpeg;base64," + this.carmerData,
                1400,
                (dataurl) => {
                  this.uploadImg(dataurl);
                }
              );
            });
          } else {
            //盐城一体机高拍仪
            if (
              window.baseConfig.versionType.indexOf("盐城") != -1 &&
              this.$bit.deviceType == "PC" &&
              (this.dqgrInfo.dqdwlb.indexOf('资规') != -1||this.dqgrInfo.dqdwlb.indexOf('银行') != -1)&&window.location.href.indexOf('staff')!=-1
            ) {
              /*王剑峰20220513-003 盐城线下身份证上传图片不清晰 不合并身份证 mergeImg:false*/
              this.mergeImg=false
              if (this.$refs.externalDevices) {
                this.externalDevices = this.$refs.externalDevices;
                let data = {
                  uuid: this.$bit.uuid(),
                  sysIp: localStorage.getItem('deviceNo')
                };
                this.externalDevices
                  .gpyRequest1(data)
                  .then((res) => {
                    if (res.length > 1) {
                      this.$confirm("请只拍摄一张", [
                        {
                          text: "知道啦",
                        },
                      ]);
                    } else {
                      this.$bit.dealImage(
                        "data:image/jpeg;base64," + res[0],
                        1400,
                        (dataurl) => {
                          this.uploadImg(dataurl);
                        }
                      );
                    }
                  })
                  .catch((err) => {
                    this.$message.error(err);
                  });
              }
            } else {
              this.dialog = true;
            }
          }
        }
      }
    },
    //相册上传
    uploadFile1(e) {
      this.dialog = false;
      let file = Array.from(e.target.files)[0];
      let reader = new FileReader();
      reader.readAsDataURL(file);
      const that = this;
      reader.onload = function () {
        that.valueUrl = this.result;
        let img = new Image();
        img.src = that.valueUrl;
        img.onload = function () {
          that.$bit.dealImage(that.valueUrl, 1400, (dataurl) => {
            that.uploadImg(dataurl);
          });
        };
      };
    },
    //压缩后上传
    async uploadImg(dataURL) {
      await this.$http
        .post("/file/upload", {
          zjxh: this.wjxh,
          ywbh: this.ywbh,
          zjmc: this.wjmc,
          czzt: this.grInfo.grqch,
          czztdm: this.grInfo.zjhm,
          imgdata: dataURL,
          sjly: "现场拍摄"
        })
        .then((res) => {
          if (this.imgzf == 1) {
            this.imgsrczobj = res;
            this.imgsrczok = true;
            this.base64z=dataURL
          } else {
            this.imgsrcfobj = res;
            this.imgsrcfok = true;
            this.base64f=dataURL
          }
          this.$previewRefresh();
        });
    },
    //处理图片-缩略图
    compressImg(item, id) {
      if (item.zjlj && id == 0) {
        let a = item.zjlj;
        a = a.split(".jpg")[0];
        return a + "_slt.jpg";
      } else {
        return item.zjlj;
      }
    },
    //删除图片、pdf
    deleteImgz(e, wjxh) {
      //阻止冒泡
      e.stopPropagation();
      this.$http.get(`/file/delete?id=${wjxh}`).then((res) => {
        this.imgsrczok = false;
        this.imgsrczobj = null;
        this.dzzj = false
      });
    },
    deleteImgf(e, wjxh) {
      //阻止冒泡
      e.stopPropagation();
      this.$http.get(`/file/delete?id=${wjxh}`).then((res) => {
        this.imgsrcfok = false;
        this.imgsrcfobj = null;
      });
    },
    //拍照上传
    carmerFold() {
      this.dialog = false;
      let cordova = window.cordova;
      const that = this;
      if (cordova) {
        navigator.camera.getPicture(takeSuccess, onFail, {
          quality: 50, //像素质量[0,100]
          destinationType: Camera.DestinationType.DATA_URL,
        });
        //成功回调
        function takeSuccess(imageData) {
          that.$bit.dealImage(
            "data:image/jpeg;base64," + imageData,
            1400,
            (dataurl) => {
              that.uploadImg(dataurl);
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
    //拉取身份证电子证照
    async getdzzj() {
      await this.$http
        .post("/adiAllPost/dsj-dzzz-zzxz", {
          CertificateHolderCode: this.grInfo.zjhm,
          CertificateHolderName: this.grInfo.grqch,
          ywbh: this.ywbh,
          CertificateNumber: '', //证照编号
          CertificateType: "中华人民共和国居民身份证",
        })
        .then((res) => {
          if (res.dataList) {
            //证件压缩
            this.$bit.dealImage(
              "data:image/jpeg;base64," + res.dataList[0].imgBase64,
              1400,
              (dataurl) => {
                this.$http
                  .post("/file/upload", {
                    zjxh: this.wjxh,
                    ywbh: this.ywbh,
                    zjmc: this.wjmc,
                    czzt: this.grInfo.grqch,
                    czztdm: this.grInfo.zjhm,
                    imgdata: dataurl,
                    sjly: '大数据中心'
                  })
                  .then((res) => {
                    this.imgsrczobj = res;
                    this.imgsrczok = true;
                    this.dzzj = true;
                    this.submitBtn = true;
                    this.mergeImg=false
                    this.$previewRefresh();
                  });
              }
            );
          } else {
            this.$confirm("未找到,请手动上传.014MDX", [
              {
                text: "知道啦",
              },
            ]);
          }
        });
    },
    async nextStep() {
      //图片合成方法
      if(this.mergeImg){
        await this.$bit.mergeImgs(["data:image/jpeg;base64,"+this.base64z,"data:image/jpeg;base64,"+this.base64f]).then(async res=>{
          await this.$http.post("/file/upload", {
              zjxh: this.wjxh,
              ywbh: this.ywbh,
              zjmc: this.wjmc,
              czzt: this.grInfo.grqch,
              czztdm: this.grInfo.zjhm,
              imgdata: res,
              sjly: "现场拍摄"
            }).then(async res1 => {
                await this.$http.get(`/file/delete?id=${this.imgsrczobj.wjxh}`).then(res2 => {})
                await this.$http.get(`/file/delete?id=${this.imgsrcfobj.wjxh}`).then(res3 => {})
              })
            })
      }
      // 创建自定义事件
      var event = document.createEvent("HTMLEvents");
      // 初始化testEvent事件
      event.initEvent("idcard", false, true);
      event.data = { idcard: this.submitBtn };
      document.querySelector(".mask").remove();
      // 触发自定义事件
      window.dispatchEvent(event);
    },
  },
};
</script>
<style scoped >
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
}
.idcard-wrap {
  width: 80%;
  max-width: 400px;
  height: auto;
  background-color: #ffffff;
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.idcard-wrap .message {
  display: flex;
  align-items: center;
}
.idcard-wrap .message .title {
  margin-left: 10px;
  height: 40px;
  line-height: 40px;
  font-size: 18px;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
}
.idcard-wrap .message .btn {
  color: #2196f3;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 14px;
  margin-left: 5px;
  height: 40px;
  line-height: 40px;
  outline: none;
}
.closegpy {
  background: #f44336;
  color: #ffffff;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 14px;
  text-align: center;
  height: 24px;
  width: 100px;
  line-height: 24px;
  outline: none;
  border-radius: 5px;
  margin-left: 50px;
}
.opengpy {
  background: #2196f3;
  color: #ffffff;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 14px;
  text-align: center;
  height: 24px;
  width: 100px;
  line-height: 24px;
  outline: none;
  border-radius: 5px;
  margin-left: 50px;
}
.upload {
  margin: 10px 0;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}
.upload .delete {
  cursor: pointer;
  position: absolute;
  top: 15px;
  left: calc(50% + 50px);
  z-index: 2;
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
.file-wrap {
  display: flex;
  /* justify-content: space-around; */
  flex-direction: column;
  align-items: center;
  width: 40%;
  max-width: 300px;
  height: auto;
  background-color: #bdbdbd;
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.file {
  position: relative;
  display: inline-block;
  background: #ffffff;
  /* border: 1px solid #99d3f5; */
  border-radius: 6px;
  padding: 4px 12px;
  overflow: hidden;
  color: #000;
  font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
  line-height: 20px;
  margin: 10px 0;
}
.file input {
  position: absolute;
  font-size: 100px;
  right: 0;
  top: 0;
  opacity: 0;
  cursor: pointer;
}
.submit {
  display: flex;
  width: 100%;
  height: 60px;
  justify-content: center;
  align-items: center;
}
.submit .btn {
  background: #2196f3;
  color: #ffffff;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 16px;
  text-align: center;
  height: 30px;
  width: 80px;
  line-height: 30px;
  outline: none;
  border-radius: 5px;
}
img{ pointer-events: auto !important; }
</style>