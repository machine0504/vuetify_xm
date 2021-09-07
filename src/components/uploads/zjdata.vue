<!-- 上传资料 -->
<template>
  <div>
    <div v-if="!uploadState || !uploadEdit">
      <div class="bit-title" v-if="!notitle">
        <bit-title title="附件资料">
          <template slot="btn" v-if="uploadEdit">
            <v-btn class="add-btn" depressed text color="primary" @click="getList" v-if="isgetList && $bit.deviceType == 'Mobile'">
              <span style="font-size: 16px">获取电子证照</span>
            </v-btn>
          </template>
          <template slot="btn">
            <v-btn color="error" @click="carmerShow = false" v-if="
                (grInfo.dqdwlb.indexOf('资规') != -1 ||
                  grInfo.dqdwlb.indexOf('住建') != -1) &&
                $bit.deviceType == 'PC' &&
                carmerShow &&
                versionType.indexOf('盐城') == -1
              ">关闭高拍仪</v-btn>
            <v-btn color="primary" @click="highCarmer" v-if="
                (grInfo.dqdwlb.indexOf('资规') != -1 ||
                  grInfo.dqdwlb.indexOf('住建') != -1) &&
                $bit.deviceType == 'PC' &&
                uploadEdit&&
                !carmerShow &&
                versionType.indexOf('盐城') == -1&&versionType.indexOf('北海') == -1
              ">使用高拍仪</v-btn>
            <!-- <v-btn icon color="primary" @click="refresh">
              <v-icon>mdi-cached</v-icon>
            </v-btn> -->
          </template>
        </bit-title>
      </div>
      <template v-if="$bit.deviceType != 'PC'&&uploadEdit">
        <v-btn icon color="primary" @click="refresh" style="position: fixed; top: 140px; right: 30px">
          <v-icon>mdi-cached</v-icon>
        </v-btn>
      </template>
      <template v-if="$bit.deviceType == 'PC'&&uploadEdit">
        <v-tooltip bottom>
          <template v-slot:activator="{ on, attrs }">
            <v-icon color="primary" @click="refresh" dark v-bind="attrs" v-on="on" style="position: fixed; top: 140px; right: 70px">
              mdi-cached
            </v-icon>
          </template>
          <span>刷新</span>
        </v-tooltip>
      </template>
      <template>
      </template>
      <template v-if="$bit.deviceType == 'PC'&&grInfo.dqdwlb.indexOf('资规')==-1&&grInfo.dqdwlb.indexOf('住建')==-1&&uploadEdit">
        <v-tooltip bottom>
          <template v-slot:activator="{ on, attrs }">
            <v-icon color="primary" @click="scanUpload" v-bind="attrs" v-on="on" dark style="position: fixed; top: 140px; right: 30px">
              mdi-cellphone-android
            </v-icon>
          </template>
          <span>扫码上传</span>
        </v-tooltip>
      </template>
      <div class="modules-content pt-3" v-for="(up, index) in zjlistData" :key="index">
        <template v-if="up.wjmc !== '电子签名'">
          <span style="
              color: #f0ad4e;
              font-size: 14px;
              display: block;
              margin-left: 10px;
            " v-if="
              (confirm.isJJr == '是' ||
                grInfo.dqdwlb.indexOf('资规') != -1 ||
                grInfo.dqdwlb.indexOf('住建') != -1) &&
              zjSet(up.wjmc) &&
              versionType.indexOf('盐城') !== -1
            ">请转出方、转入方都授权/录入完毕以后再拉取</span>
          <div class="zj-title" style="display: flex; align-items: center">
            <span>{{ up.wjmc }}:</span>
            <v-btn class="add-btn" color="primary" depressed text @click="getYCmarry(up.wjmc, up.wjxh, index)" v-if="
              versionType.indexOf('盐城') !== -1 &&
                zjSet(up.wjmc) &&
                uploadEdit&&zjEdit(up.wjmc)
              "><span style="font-size: 16px">获取电子证照</span>
            </v-btn>
            <v-btn class="add-btn" color="primary" depressed text @click="openTLDialog(up.wjmc, up.wjxh, index)" v-if="
              versionType.indexOf('铜陵') !== -1  &&
                zjSet(up.wjmc) &&
                uploadEdit&&zjEdit(up.wjmc)
              "><span style="font-size: 16px">获取电子证照</span>
            </v-btn>
          </div>
          <up-load :uploadAble="uploadEdit" :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList" :carmerShow="carmerShow" :modulesData="modulesData"></up-load>
        </template>
      </div>
      <template v-if="captureDeviceTlShow">
        <capture-device-tl :data="zjlistData" :ywbh="ywbh" @upload="captureUploadFn" @hide="hideFn"></capture-device-tl>
      </template>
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
    </div>
    <zjupload :ywbh="ywbh" v-if="uploadState && uploadEdit" @ZJdetail="editZj"></zjupload>
    <!-- 铜陵电子证照token输入 -->
    <v-dialog v-model="TLDialog" max-width="290">
      <v-card>
        <v-card-text>
          <bit-input v-model="authToken" placeholder="请使用扫码枪扫描获取token"></bit-input>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="()=>{this.TLDialog = false;this.authToken = ''}">
            取消
          </v-btn>
          <v-btn color="green darken-1" text @click="getTLmarry">
            确认
          </v-btn>
        </v-card-actions>
      </v-card>

    </v-dialog>
  </div>
</template>
<script>
import axios from "axios";
import { getZjList } from "@/common/getZjList";
export default {
  name: "uploads",
  components: {
    upLoad: () => import("@/components/uploads/index"),
    captureDeviceTl: () =>
      import("@/components/captureDeviceTl/captureDeviceTl"),
    zjupload: () => import("@/pages/staff/components/zjupload"),
  },
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      isgetList: true,
      zjlistData: [],
      isDisplay: true,
      captureDeviceTlShow: false,
      versionType: window.baseConfig.versionType,
      uploadState: false,
      //能否上传证件
      uploadEdit: true,
      //高拍仪
      http: null,
      carmerShow: false,
      dwlistData: [],
      externalDevices: null,
      camidx: "0", // "0" 代表采集文档摄像头的图像 "1" 代表采集人像摄像头的图像 "2" 代表采集第二人像摄像头的图像
      resolutionOptions: [],
      //拖拽
      dragFlag: false,
      offsetX: 0,
      offsetY: 0,
      uuid: this.$bit.uuid(),
      modulesData: {},
      //非代理业务 身份证不在上传资料中上传
      disSfz: true,
      lb: window.baseConfig.lb,
      //铜陵电子证照token
      authToken: '',
      TLDialog: false,
      currentItem: {}
    };
  },
  props: {
    zjlbData: {
      type: Array,
    },
    ywbh: {
      type: [String, Number],
    },
    uploadAble: {
      type: [Boolean, String],
      default: true,
    },
    notitle: {
      type: Boolean,
      default: false,
    },
    ywxlxh: {
      type: [String, Number],
      default: "",
    },
    confirm: {
      type: Object,
      default: () => {
        return {};
      },
    },
    hddy: {
      type: Object,
      default: () => {
        return {};
      },
    },
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  async created() {
    console.log(this.$bit.deviceType)
    await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async (res) => {
      this.modulesData = await this.$bit.modulesDataFn(res);
    });

    if (this.$root.$children[0].$refs.externalDevices) {
      this.externalDevices = this.$root.$children[0].$refs.externalDevices;
    }
    //是否拉取电子证件照
    this.zjlistData = this.zjlbData;
    if (window.baseConfig.versionType.indexOf("铜陵") != -1) {
      this.isgetList = true;
    } else {
      this.isgetList = false;
    }
    this.isDisplay = this.display;
    if (JSON.stringify(this.hddy) != "{}") {
      if (
        this.hddy.llywmc.indexOf("期房") != -1 &&
        this.hddy.sjywmc.indexOf("注销") != -1
      ) {
        this.uploadEdit = false;
      } else {
        this.uploadEdit = this.uploadAble;
      }
    } else {
      this.uploadEdit = this.uploadAble;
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
  watch: {
    display(nVal, oVal) {
      this.isDisplay = nVal;
    },
    zjlbData(nVal, oVal) {
      this.zjlistData = nVal;
    },
    zjlistData(nVal, oVal) {
      if (this.isgetList) {
        if (this.ywxlxh == "18297") {
          nVal.forEach((v) => {
            if (v.wjmc == "不动产权证") {
              v.wjmc = "不动产权证+申请表";
            }
          });
          this.zjlistData = nVal;
        }
      }
    },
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
  methods: {
    /*eslint-disable*/
    //扫码上传
    scanUpload() {
      this.uploadState = true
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
            xdpi: "200", //图像 dpi。默认"200"。
            ydpi: "200", //图像 dpi。默认"200"。
            jpg_quality: "72", //图片质量10-100
          },
          image_process_info: {
            cut_type: "0", //切边方式："0"不切边：即不对页面进行裁剪 "1"自动切边：主要针对文档/证件采集时，根据材料边缘进行自动裁剪 "2" 自定义切边 "3" 书刊展平：对曲面书籍进行展平处理。 该功能仅对部分型号提供支持 "4" 人脸切边：对人脸自动进行裁剪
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
      await this.http.post(url, params).then((res) => {
        console.log(3223, res);
      });
    },
    editZj(data) {
      this.uploadState = data;
    },
    //手动刷新
    async refresh() {
      await this.$api.getZjList({ ywbh: this.ywbh }).then((res) => {
        this.zjlistData = res.total;
        this.$forceUpdate();
      });
    },
    //拉取电子证件照
    async getList() {
      await getZjList(this.grInfo, this.zjlistData, this.ywbh);
      await this.$api.getZjList({ ywbh: this.ywbh }).then((res) => {
        this.zjlistData = res.total;
      });
    },
    //设备上传
    captureUploadFn(e) {
      console.log("设备上传图片成功");
      this.zjlistData.forEach((val) => {
        if (val.wjxh == e.wjxh) {
          console.log(123);
          val.uploadList.push(e.res);
        }
      });
    },
    hideFn() {
      this.captureDeviceTlShow = false;
    },
    showFn() {
      this.captureDeviceTlShow = true;
    },
    //盐城电子证照
    getYCmarry(wjmc, wjxh, index, CertificateNumber = "") {
      //中介操作
      if (
        this.confirm.isJJr == "是" ||
        this.grInfo.dqdwlb.indexOf("资规") != -1 ||
        this.grInfo.dqdwlb.indexOf("住建") != -1
      ) {
        let sqr_zj = this.data.yd_ql.syq.concat(this.data.jd_ql.syq);
        //传入中介的证件号码
        // if(this.confirm.isJJr == "是"){
        //   if(wjmc.indexOf('身份证')!=-1){
        //     sqr_zj.push({
        //       zjhm:this.grInfo.zjhm,
        //       grqch:this.grInfo.grqch
        //     })
        //   }
        // }
        sqr_zj.forEach(async (v) => {
          await this.$http
            .post("/adiAllPost/dsj-dzzz-zzxz", {
              CertificateHolderCode: v.zjhm,
              CertificateNumber: CertificateNumber, //证照编号
              CertificateType: this.zjName(wjmc),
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
                        zjxh: wjxh,
                        ywbh: this.ywbh,
                        zjmc: wjmc,
                        imgdata: dataurl,
                        sjly: "大数据中心"
                      })
                      .then((res) => {
                        this.zjlistData[index].uploadList.push(res);
                      });
                  }
                );
              } else {
                this.$confirm(
                  `未找到尾号${v.zjhm.substr(-4)}的证件,请手动上传.014MDX`,
                  [
                    {
                      text: "知道啦",
                    },
                  ]
                );
              }
            });
        });
      } else {
        this.$http
          .post("/adiAllPost/dsj-dzzz-zzxz", {
            CertificateHolderCode: this.grInfo.dwinfo.zjhm,
            CertificateNumber: CertificateNumber, //证照编号
            CertificateType: this.zjName(wjmc),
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
                      zjxh: wjxh,
                      ywbh: this.ywbh,
                      zjmc: wjmc,
                      imgdata: dataurl,
                      sjly: "大数据中心"
                    })
                    .then((res) => {
                      this.zjlistData[index].uploadList.push(res);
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
      }
    },
    openTLDialog(wjmc, wjxh, index) {
      this.currentItem = {
        wjmc,
        wjxh,
        index
      }
      this.TLDialog = true
    },
    //铜陵电子证照
    getTLmarry() {
      let token = ''
      if (this.authToken.indexOf('/wst/') != -1) {
        token = this.authToken.split('/wst/')[1]
      } else {
        token = this.authToken
      }
      this.$api.getAdi('dsj-dzzz-zzxz', {
        CertificateType: this.zjName(this.currentItem.wjmc),
        authToken: token
      }).then(async res => {
        if (res.dataList) {
          //证件压缩
          this.$bit.dealImage(
            "data:image/jpeg;base64," + res.dataList[0].imgBase64,
            1400,
            (dataurl) => {
              this.$http
                .post("/file/upload", {
                  zjxh: this.currentItem.wjxh,
                  ywbh: this.ywbh,
                  zjmc: this.currentItem.wjmc,
                  imgdata: dataurl,
                  sjly: "大数据中心"
                })
                .then((res) => {
                  this.zjlistData[this.currentItem.index].uploadList.push(res);
                  this.currentItem = {}
                  this.authToken = ''
                  this.TLDialog = false
                });
            }
          );
        } else {
          this.currentItem = {}
          this.authToken = ''
          this.TLDialog = false
          this.$confirm("未找到,请手动上传.014MDX", [
            {
              text: "知道啦",
            },
          ]);
        }
      })
    },
    //拉取电子证照配置
    zjSet(wjmc) {
      //上传清单所需材料名称
      let wjmcList = [
        "婚姻证明",
        "营业执照",
        "建设工程规划许可证",
        "开发企业资质证书",
        "建设工程施工许可证",
        "土地使用权证书",
        "不动产权证",
        "身份证",
        "户口簿"
      ];
      if (wjmcList.indexOf(wjmc) !== -1) {
        return true;
      } else {
        return false;
      }
    },
    //传递参数名称
    zjName(wjmc) {
      switch (wjmc) {
        case "婚姻证明":
          return "婚姻登记电子证照";
        case "营业执照":
          return "营业执照";
        case "建设工程规划许可证":
          return "建设工程规划许可证";
        case "开发企业资质证书":
          return "中华人民共和国房地产开发企业资质证书";
        case "建设工程施工许可证":
          return "中华人民共和国建筑工程施工许可证";
        case "土地使用权证书":
          return "不动产权证书";
        case "不动产权证":
          return "不动产权证书";
        case "身份证":
          return "中华人民共和国居民身份证";
        case "户口簿":
          return "居民户口簿"
      }
    },
    //非代理业务 身份证不在上传资料中上传
    zjEdit(wjmc) {
      if (wjmc.indexOf("身份证") != -1) {
        if (
          this.$bit.isAgentFn(this.modulesData) == "否" &&
          this.$bit.isMiddlemanFn(this.modulesData) == "否"
        ) {
          this.disSfz = false;
        } else {
          this.disSfz = true;
        }
        return this.disSfz
      } else {
        return true
      }
    },
  },
};
</script>
<style scoped>
.zj-title {
  padding: 0 10px;
  color: #999;
}
</style>