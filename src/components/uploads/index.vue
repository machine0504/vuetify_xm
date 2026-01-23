<template>
  <v-container>
    <v-form>
      <v-row align="center">
        <v-col v-for="(item1, index1) in uoloadList" :key="index1" cols="4" lg="2" xl="1" style="position: relative">
          <img v-if="
            $bit
              .returnImgUrl(item1)
              .substring($bit.returnImgUrl(item1).length - 3) != 'pdf' &&
            $bit
              .returnImgUrl(item1)
              .substring($bit.returnImgUrl(item1).length - 3) != 'PDF' &&
            $bit
              .returnImgUrl(item1)
              .substring($bit.returnImgUrl(item1).length - 3) != 'dwg'
          " v-lazy="compressImg(item1, 0)" :src="$bit.returnImgUrl(item1)" width="100" height="100"
            @click="priviewImg(item1)" />
          <!-- <img v-else-if="$bit.returnImgUrl(item1).substring($bit.returnImgUrl(item1).length - 3) == 'dwg'" src="../../assets/cad.png" width="100" height="100" class="content" /> -->
          <v-img v-else src="../../assets/Pdf.png" width="100" height="100" class="content"
            @click="seePDF(item1, item1.wjxh)" />
          <v-img src="../../assets/delete.png" v-if="(uploadAble && !disCdzm) || !xtdelete" style="
              cursor: pointer;
              position: absolute;
              top: 15px;
              left: 85px;
              z-index: 2;
            " width="25" height="25" @click="deleteImg($event, item1.wjxh)" />
          <div v-if="!uploadAble && isChongQing" style="
              cursor: pointer;
              position: absolute;
              top: 15px;
              left: 85px;
              z-index: 2;
              background: #fff;
            " width="25" height="25" @click="download(item1)">
            <v-icon size="25" style="width: 22px; height: 20px; color: #3e3e3e">mdi-arrow-down-bold-outline</v-icon>
          </div>
          <div v-if="!uploadAble && $bit.returnImgUrl(item1).substring($bit.returnImgUrl(item1).length - 3) == 'dwg'"
            style="
              cursor: pointer;
              position: absolute;
              top: 15px;
              left: 85px;
              z-index: 2;
              background: #fff;
            " width="25" height="25" @click="downloadDwg(item1)">
            <v-icon size="25" style="width: 22px; height: 20px; color: #3e3e3e">mdi-arrow-down-bold-outline</v-icon>
          </div>
        </v-col>
        <v-col cols="4" lg="2" xl="1"
          v-if="(uploadAble && !disXcz && !disSfz && !disSp && !disWszm && !disCdzm && !disWqbaht) || !xtadd">
          <div class="upload" @click="takePhoto">
            <img src="../../assets/add.png" alt />
          </div>
        </v-col>
        <v-dialog v-model="dialog" max-width="290">
          <v-list>
            <v-list-item-group color="primary">
              <v-list-item style="relative">
                <input type="file" @change="uploadFile1($event)" title class="upload-file" ref="inputer" multiple />
                <v-list-item-icon>
                  <v-icon>mdi-folder-image</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>
                    <v-list-item-title>相册上传</v-list-item-title>
                  </v-list-item-title>
                </v-list-item-content>
              </v-list-item>
              <!-- <v-list-item style="relative" v-if="ifTLXX">
                <v-list-item-content>
                  <v-list-item-title>
                    <v-list-item-title @click="goCameraPage">拍照</v-list-item-title>
                  </v-list-item-title>
                </v-list-item-content>
              </v-list-item> -->
              <v-list-item @click="carmerFold" v-if="cordovash">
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
    </v-form>

    <v-dialog v-model="dialog1" persistent width="600">
      <v-card>
        <v-card-title class="headline"> 请输入一体机上的联机编号 </v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12">
              <v-text-field prefix="联机编号：" v-model="machineCode"></v-text-field>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="goCameraPage">
            确定
          </v-btn>
          <v-btn color="green darken-1" text @click="dialog1 = false">
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="dialogIndex" persistent width="600">
      <v-card>
        <v-card-title class="headline"> 点击进入高拍仪 </v-card-title>
        <v-card-text>
          <v-row class="mx-6">
            <v-btn title="点击进入高拍仪" style="margin-right: 10px" class="search-btn mb-2 ml-2" large color="primary"
              @click="goGpy">进入高拍仪</v-btn>
            <v-btn title="返回主页" class="search-btn mb-2 ml-2" large color="primary" @click="goIndex">返回主页</v-btn>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="dialogIndex = false">
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="dialogList0" persistent width="600">
      <v-card>
        <v-card-title class="headline"> 点击获取摄像头列表 </v-card-title>
        <v-card-text>
          <v-row class="mx-6">
            <v-btn title="点击进入高拍仪" style="margin-right: 10px" class="search-btn mb-2 ml-2" large color="primary"
              @click="goList">获取摄像头列表</v-btn>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="dialogList0 = false">
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="dialogList" persistent width="600">
      <v-card>
        <v-card-title class="headline"> 请选择高拍仪 </v-card-title>
        <v-card-text>
          <v-row class="mx-6">
            <v-list>
              摄像头列表：
              <v-list-item v-for="(item, index) in cameraDeviceList" :key="index">
                <span>摄像头{{ index + 1 }}</span>
                <v-btn color="primary" x-small @click="useOneCameraDevice(item)">选择
                </v-btn>
              </v-list-item>
            </v-list>
            <v-list>
              <v-btn color="primary" class="ml-2" @click="readCameraFirstImg">拍照
              </v-btn>
            </v-list>
            <v-col cols="6">
              <v-img :src="cameraImg"></v-img>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="dialogList = false">
            确定
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialogwszm" fullscreen hide-overlay transition="fab-transition">
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="closeDialog">
            <v-icon large>mdi-close</v-icon>
          </v-btn>
          <v-btn icon dark @click="downloadPDf">
            <v-icon large>mdi-arrow-down-thick</v-icon>
          </v-btn>
          <v-spacer></v-spacer>
        </v-toolbar>
        <v-list style='position:relative' three-line subheader>
          <div class='dingge'></div>
          <v-row justify="start" class="wrap"><iframe class="pdf-iframe" :src="allUrlBazm" id="pdfIframe"
              ref="pdfIframe"></iframe></v-row>
        </v-list>
        <v-divider></v-divider>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialog_xiazai" max-width="290">
      <v-card>
        <v-card-title class="headline" style="font-size: 30px;color:#929191;">请复制链接使用浏览器打开下载</v-card-title>
        <v-card-text>
          <v-textarea solo name="input-7-4" label="Solo textarea" :value="allUrlBazm" id="form_tone"></v-textarea>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="copy">
            复制
          </v-btn>

          <v-btn color="green darken-1" text @click="dialog_xiazai = false">
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
import axios from 'axios'
import SparkMD5 from 'spark-md5'
import md5 from 'js-md5';
import MachineCodeUtil from '@/pages/ext-device/MachineCodeUtil'
/*eslint-disable*/
// import axios from "axios";
export default {
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      //预加载图片
      agoImage: [],
      valueUrl: '',
      fileInfo: [],
      show: false,
      imgshow: false,
      imgload: require('../../assets/loading.gif'),
      imgPDF: require('../../assets/Pdf.png'),
      uoloadList: this.imgdata,
      platform: true, //终端判断
      android: 'camera',
      ios: false,
      dialog: false,
      cordovash: true,

      dialogDuQu: false,
      dialogList: false,
      dialog1: false,
      machineCode: '',
      ip: '',
      http: null,
      pageInfo: 'index',
      cameraDeviceList: [],
      cameraPreviewSizeList: [],
      cameraImg: '',
      dialogIndex: false,
      valueBase64: '',
      dialogList0: false,
      ifTLXX: false, //铜陵线下
      compressNum: 0.1, //压缩比列,
      //高拍仪数据
      carmerData: null,
      externalDevices: null,
      //不用在附件资料那里在单独上传身份证、现场照
      disSfz: false,
      sfzlist: ['身份证', '居民身份证', '转入方身份证', '转出方身份证'],//不能上传的身份证列表
      disXcz: false,
      disWszm: false, //完税证明
      disCdzm: false,//查档证明
      xtadd: true,//邢台-所有业务都能补删件 除了办结一步只能补 20231229
      xtdelete: true,//邢台-所有业务都能补删件 除了办结一步只能补 20231229
      disSp: false,
      disWqbaht: false,//网签备案合同

      isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
      //
      dialogwszm: false,
      dialog_xiazai: false,
      wszmlj: '',
      allUrlBazm: '',
      govermentList: ['住建/房管', '资规局', '行政审批局']
    }
  },
  props: {
    //由传入参数决定是否需要在附件材料中上传身份证照片 默认false
    sfuploadsfz: {
      type: Boolean,
      default: true,
    },
    xczuploadxcz: {
      type: Boolean,
      default: true,
    },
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
      default: '../../assets/imgerr.jpg',
    },
    wjxh: {
      type: String | Number,
      required: true,
    },
    wjmc: {
      type: String,
      required: true,
    },
    //高拍仪状态
    carmerShow: {
      type: Boolean,
      default: false,
    },
    modulesData: {
      type: Object,
      default: () => {
        return {}
      },
    },
    zjchange: {
      type: String,
      default: '',
    },
    filelist: {
      type: Array,
      default: [],
    }
  },
  watch: {
    machineCode(val) {
      if (val) {
        this.ip = MachineCodeUtil(val)
        if (this.ip) {
          window.localStorage.setItem('ext-device-code', val)
        }
      }
    },
    imgdata(val) {
      this.uoloadList = val
      this.$previewRefresh()
    },
  },
  created() {
    console.log(15233, this.modulesData)
    if (this.wjmc.indexOf('现场照') != -1) {
      if (window.baseConfig.versionType.indexOf('邢台') != -1 && (this.modulesData.hd.sjywmc.indexOf('期房买卖注销') != -1 || this.govermentList.indexOf(this.grInfo.dqdwlb) != -1)) {
        this.disXcz = false
      } else if (window.baseConfig.versionType.indexOf('铜陵') != -1) {
        //铜陵20240905修改
        this.disXcz = false
      } else {
        this.disXcz = this.xczuploadxcz
      }
    } else {
      this.disXcz = false
    }
    if (window.baseConfig.versionType.indexOf('邢台') != -1 && this.grInfo.dqdwlb.indexOf('住建') != -1) {
      if (this.modulesData.hd.hdwzh == '尾活动' && this.modulesData.hd.zt == 1) {
        //业务最后一步
        this.xtadd = false
      } else {
        this.xtadd = false
        this.xtdelete = false
      }
    }
    if (this.wjmc.indexOf('税票') != -1 && window.baseConfig.versionType.indexOf('延安') == -1) {
      this.disSp = true
    } else {
      this.disSp = false
    }
    //只限盐城交房即发证
    if (
      this.wjmc.indexOf('完税证明') != -1 &&
      window.baseConfig.versionType.indexOf('盐城') != -1 &&
      (this.$route.query.ywxh == '15951' || this.$route.query.ywxh == '17709')
    ) {
      this.disWszm = true
    } else {
      this.disWszm = false
    }
    //网签备案合同能否上传
    if (this.modulesData.businessinfo && this.modulesData.businessinfo.sfczdsfht && this.modulesData.businessinfo.sfczdsfht == '是' && this.wjmc.indexOf('网签备案合同') != -1) {
      this.disWqbaht = true
    }
    //只限延安查档证明
    // if(window.baseConfig.versionType.indexOf('延安') != -1){
    //   if(this.modulesData.yd_ql.syq[0].djywzmzshm.indexOf('不动产权第')!=-1){
    //     if(this.wjmc.indexOf('查档证明')!=-1){
    //       this.disCdzm=true
    //     }
    //   }
    // }
    //北海 延安 重庆放开身份证上传 因为不做人证固化
    //2021016 张老师指示 铜陵线下放开身份证上传 不做人证固化
    if (window.baseConfig.versionType.indexOf('北海') != -1 || window.baseConfig.versionType.indexOf('重庆') != -1 || window.baseConfig.versionType.indexOf('延安') != -1) {
      this.disSfz = false
    } else {
      if (
        window.baseConfig.versionType.indexOf('铜陵') != -1
      ) {
        //铜陵20240905修改
        this.disSfz = false
      } else if (
        (window.baseConfig.versionType.indexOf('邢台') != -1 || window.baseConfig.versionType.indexOf('济源') != -1) &&
        this.govermentList.indexOf(this.grInfo.dqdwlb) != -1
      ) {
        this.disSfz = false
      } else {
        if (this.sfzlist.indexOf(this.wjmc) != -1) {
          if (
            this.$bit.isAgentFn(this.modulesData) == '否' &&
            this.$bit.isMiddlemanFn(this.modulesData) == '否'
          ) {
            this.disSfz = this.sfuploadsfz
          } else {
            this.disSfz = false
          }
        }
      }
    }
    //所以新增的身份证/现场照等 是否能上传的判断 都加在下方
    if (window.baseConfig.versionType.indexOf('邢台') != -1 && this.modulesData.hd.sjywmc && this.modulesData.hd.sjywmc.indexOf('期房买卖抵(抵押)') != -1 && this.grInfo.dqdwlb.indexOf('有房家庭') == -1) {
      this.disSfz = false
    }
    this.cordovash = this.$app()
    if (/iphone/i.test(navigator.userAgent)) {
      this.platform = true
    } else if (/Android/i.test(navigator.userAgent)) {
      this.platform = false
    }

    //判断铜陵线下：1.铜陵的2.PC端3.资规局的
    if (
      window.baseConfig.versionType.indexOf('铜陵') != -1 &&
      this.$bit.deviceType == 'PC' &&
      this.grInfo.dqdwlb === '资规局'
    ) {
      this.ifTLXX = true
    }
    this.http = axios.create()
    this.http.interceptors.request.use(
      (config) => {
        config.headers['Content-Type'] = 'text/plain'
        if (config.method === 'post') {
          config.data = JSON.stringify(config.data)
        }
        return config
      },
      (error) => {
        return Promise.reject(error)
      }
    )
    this.http.interceptors.response.use(
      async (response) => {
        let res = response.data
        if (res.type == 'success') {
          return Promise.resolve(res.data)
        } else {
          return Promise.reject(res.msg)
        }
      },
      (error) => Promise.reject(error)
    )
    this.machineCode = window.localStorage.getItem('ext-device-code')
  },
  mounted() {
    //异步插入的图片
    this.$previewRefresh()
  },
  methods: {
    changetest() {
      this.$message.success('成果')
    },
    //放大展示图片
    priviewImg(item) {
      let imglist = []
      this.filelist.forEach(list => {
        list.uploadList.forEach(file => {
          if (this.$bit.returnImgUrl(file).substring(this.$bit.returnImgUrl(file).length - 3) != 'pdf' && this.$bit.returnImgUrl(file).substring(this.$bit.returnImgUrl(file).length - 3) != 'PDF') {
            imglist.push(this.$bit.returnImgUrl(file))
          }
        })
      })
      let url = this.$bit.returnImgUrl(item)
      let index = imglist.indexOf(url)
      this.$hevueImgPreview({ multiple: true, nowImgIndex: index, imgList: imglist })
    },
    downloadDwg(item) {
      var a = document.createElement('a')
      a.setAttribute('href', item.zjlj)
      document.body.appendChild(a)
      a.click()
    },
    download(item) {
      console.log(item)
      var strFilter = '.jpeg|.gif|.jpg|.png|.bmp|.pic|.svg|'
      let filanme = item.zjlj.substring(item.zjlj.length - 7, item.zjlj.length)
      filanme = filanme.split('.')[1]
      if (strFilter.indexOf(filanme) >= 0) {
        let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
        var canvas = document.createElement('canvas')
        var img = new Image()
        img.crossOrigin = '' //图片转canvas
        img.onload = function () {
          canvas.height = this.height
          canvas.width = this.width
          var context = canvas.getContext('2d')
          context.drawImage(this, 0, 0, this.width, this.height)
          document.body.appendChild(canvas)
          const aLink = document.createElement('a')
          aLink.download = `${item.wjmc}.png`
          aLink.href = canvas.toDataURL('image/png')
          aLink.dispatchEvent(new MouseEvent('click', {}))
        }
        img.src = url
      } else if (filanme == 'pdf' || filanme == 'PDF') {
        let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
        this.$loading.show()
        axios
          .get(url, {
            responseType: 'arraybuffer',
          })
          .then((res) => {
            this.$loading.hide()
            let blob = new Blob([res.data], {
              type: 'application/pdf;charset=UTF-8',
            })
            let fileNamet = item.wjmc + '.pdf'
            var link = document.createElement('a')
            link.href = window.URL.createObjectURL(blob)
            link.download = fileNamet
            link.click()
            window.URL.revokeObjectURL(link.href) //释放内存
          })
      } else {
        window.open(item.zjlj)
      }
    },
    async goCameraPage() {
      if (this.ip && this.machineCode) {
        this.http
          .get(this.getServerUrl('/device2/index'))
          .then((respData) => {
            this.$message.success('成功!')
            this.pageInfo = 'index'
            this.dialog1 = false
            this.dialogIndex = true
          })
          .catch((err) => {
            this.$message.error('连接失败，请重新连接！')
            this.dialog1 = true
          })
      } else {
        this.$message.error('请输入正确的连接码！')
        this.dialog1 = true
      }
    },
    goIndex() {
      this.http
        .get(this.getServerUrl('/device2/index'))
        .then((respData) => {
          this.$message.success('成功!')
        })
        .catch((err) => {
          this.$message.error(err)
        })
    },
    goGpy() {
      this.http
        .get(this.getServerUrl('/device2/UVCCamera'))
        .then((data) => {
          this.$message.success('成功!')
          this.pageInfo = 'camera'
          this.dialogIndex = false
          this.dialogList0 = true
        })
        .catch((err) => {
          this.$message.error(err)
        })
    },
    goList() {
      this.http
        .get(this.getServerUrl('/cameraList'))
        .then(async (respData) => {
          this.cameraDeviceList = respData.list
          this.pageInfo = 'camera'
          this.dialogList0 = false
          this.dialogList = true
        })
        .catch((err) => {
          this.$message.error(err)
        })
    },
    //高拍仪 设置使用的摄像头
    useOneCameraDevice(deviceName) {
      if (this.ip && this.machineCode) {
        //将deviceName中的 去除特殊字符
        deviceName = deviceName.replace(/\//g, '')
        this.http
          .get(this.getServerUrl('/useCamera/' + deviceName))
          .then((respData) => {
            this.$message.success('摄像头已切换')
            this.pageInfo = 'camera'
          })
          .catch((err) => {
            this.$message.error(err)
          })
      } else {
        this.$message.error('请输入正确的连接码！')
      }
    },
    //高拍仪 设置使用的摄像头分辨率
    useOneCameraPreviewSize(previewSize) {
      if (this.ip && this.machineCode) {
        this.http
          .get(this.getServerUrl('/useCameraPreviewSize/' + previewSize))
          .then((respData) => {
            this.$message.success('摄像头分辨率已切换')
            this.pageInfo = 'camera'
          })
          .catch((err) => {
            this.$message.error(err)
          })
      } else {
        this.$message.error('请输入正确的连接码！')
      }
    },
    //拼接URL
    getServerUrl(url) {
      return `http://${this.ip}:8795${url}`
    },
    //读取高拍仪第一张图片，回显
    readCameraFirstImg() {
      if (this.ip && this.machineCode) {
        const that = this
        this.http
          .get(this.getServerUrl('/camera/fistImg'))
          .then((respData) => {
            this.cameraImg = this.base64ToUrl(respData.img)
            this.valueBase64 = respData.img
            this.pageInfo = 'camera'
            that.$http
              .post('/file/upload', {
                zjxh: that.wjxh,
                ywbh: that.ywbh,
                zjmc: that.wjmc,
                imgdata: that.valueBase64,
              })
              .then((res) => {
                that.uoloadList.push(res)
                that.dialogList = false
                that.$previewRefresh()
              })
          })
          .catch((err) => {
            this.$message.error(err)
          })
      } else {
        this.$message.error('请输入正确的连接码！')
      }
    },
    //将base64字符串转换位url
    base64ToUrl(base64, type = 'image/jpeg') {
      let imgBytes = window.atob(base64)
      let ab = new ArrayBuffer(imgBytes.length)
      // 生成视图（直接针对内存）：8位无符号整数，长度1个字节
      let ia = new Uint8Array(ab)

      for (let i = 0; i < imgBytes.length; i++) {
        ia[i] = imgBytes.charCodeAt(i)
      }

      return URL.createObjectURL(
        new Blob([ab], {
          type,
        })
      )
    },
    //盐城APP上传
    takePhoto() {
      //小程序环境
      if (window.__wxjs_environment == 'miniprogram') {
        window.bitPlugins.wxChooseImage().then(data => {
          console.log('wxChooseImage', data)
          this.$bit.dealImage(data, 1400,
            (dataurl) => {
              this.uploadImg(dataurl);
            }
          );
        })
      } else {
        //判断是否是盐城app
        if (
          window.baseConfig.versionType.indexOf('盐城') != -1 &&
          this.$bit.deviceType == 'Mobile' &&
          !this.cordovash
        ) {
          window.bitPlugins.uploadFile().then((data) => {
            data.forEach(async (v) => {
              await this.$bit.dealImage(
                'data:image/jpeg;base64,' + v,
                1400,
                (dataurl) => {
                  this.uploadImg(dataurl)
                }
              )
            })
          })
        } else if (
          window.baseConfig.versionType.indexOf('北海') != -1 &&
          this.$bit.deviceType == 'Mobile' &&
          !this.cordovash
        ) {
          //调用北海app原生相机方法
          window.bitPlugins.camera().then(async (res) => {
            res.forEach(async (v) => {
              await this.$bit.dealImage(v.file, 1400,
                (dataurl) => {
                  this.uploadImg(dataurl)
                }
              );
            });
          })
        } else {
          //高拍仪
          if (this.carmerShow) {
            if (this.wjmc.indexOf('身份证') != -1) {
              let sfz = '1'
              this.$parent.$parent.GrabImage(sfz).then(async (res) => {
                this.carmerData = res.images[0].base64
                //文件上传
                await this.wordOcr(this.wjmc, this.ywbh, this.carmerData)
                await this.$bit.dealImage(
                  'data:image/jpeg;base64,' + this.carmerData,
                  1400,
                  (dataurl) => {
                    this.uploadImg(dataurl)
                  }
                )
              })
            } else {
              this.$parent.$parent.GrabImage().then(async (res) => {
                this.carmerData = res.images[0].base64
                //文件上传
                await this.wordOcr(this.wjmc, this.ywbh, this.carmerData)
                await this.$bit.dealImage(
                  'data:image/jpeg;base64,' + this.carmerData,
                  1400,
                  (dataurl) => {
                    this.uploadImg(dataurl)
                  }
                )
              })
            }
          } else {
            //盐城一体机高拍仪
            if (
              window.baseConfig.versionType.indexOf('盐城') != -1 &&
              this.$bit.deviceType == 'PC' &&
              (this.grInfo.dqdwlb.indexOf('资规') != -1 || this.grInfo.dqdwlb.indexOf('银行') != -1) && window.location.href.indexOf('staff') != -1
              && (window.location.href.indexOf('file_search_apply') == -1 || window.baseConfig.lb.indexOf('测试') == -1)
            ) {
              //李木 查档证明 测试环境 调用本地的上传
              if (this.$root.$children[0].$refs.externalDevices) {
                this.externalDevices =
                  this.$root.$children[0].$refs.externalDevices
                let data = {
                  uuid: this.$bit.uuid(),
                }
                this.externalDevices
                  .gpyRequest(data)
                  .then((res) => {
                    res.forEach(async (v) => {
                      //文件上传
                      await this.wordOcr(this.wjmc, this.ywbh, v)
                      //盐城线下上传附件 不压缩20230508
                      // await this.$bit.dealImage(
                      //   'data:image/jpeg;base64,' + v,
                      //   1400,
                      //   (dataurl) => {
                      await this.uploadImg(v)
                      //   }
                      // )
                    })
                  })
                  .catch((err) => {
                    reject(err)
                  })
              }
            } else {
              //北海线下住建代办业务
              if (
                (window.baseConfig.versionType.indexOf('北海') != -1) &&
                this.$bit.deviceType == 'PC' &&
                (this.grInfo.dqdwlb.indexOf('住建') != -1 || this.grInfo.dqdwlb.indexOf('资规') != -1) && this.zjchange != 'change'
              ) {
                if (this.$root.$children[0].$refs.externalDevices) {
                  this.externalDevices =
                    this.$root.$children[0].$refs.externalDevices
                  let params = {
                    name: 'pbcarmer',
                    uuid: this.$bit.uuid(),
                  }
                  this.externalDevices.pbcarmer(params).then(async (res) => {
                    await this.$bit.dealImage(
                      'data:image/jpeg;base64,' + res.base64,
                      1400,
                      (dataurl) => {
                        this.uploadImg(dataurl)
                      }
                    )
                  })
                }
              } else {
                if (window.baseConfig.versionType.indexOf('邢台') != -1 && this.modulesData.hd.sjywmc && this.modulesData.hd.sjywmc.indexOf('期房买卖抵(抵押)') != -1 && this.grInfo.dqdwlb.indexOf('有房家庭') == -1 && this.wjmc.indexOf('身份证') != -1) {
                  this.$idcardUpload(this.ywbh, '', this.grInfo, this.wjxh, this.wjmc).then(res => {
                    this.$emit('refresh')
                  })
                } else {
                  this.dialog = true
                }
              }
            }
          }
        }
      }
    },
    //拍照上传
    carmerFold() {
      this.dialog = false
      let cordova = window.cordova
      const that = this
      if (cordova) {
        navigator.camera.getPicture(takeSuccess, onFail, {
          quality: 50, //像素质量[0,100]
          destinationType: Camera.DestinationType.DATA_URL,
        })
        //成功回调
        function takeSuccess(imageData) {
          that.$bit.dealImage(
            'data:image/jpeg;base64,' + imageData,
            1400,
            (dataurl) => {
              that.uploadImg(dataurl)
            }
          )
        }
        //失败回调
        function onFail(message) {
          that.$message.error('拍照失败.014MDX')
        }
      } else {
        that.$message.error('请在app中进行操作.014MDX')
      }
    },
    //上传图片、pdf
    uploadFile1(e) {
      this.dialog = false
      //let file = Array.from(e.target.files)[0];
      let file = Array.from(Array.from(e.target.files))
      console.log(file)
      file.forEach((v) => {
        let type = v.type.split('/')[1]
        if (
          type == 'png' ||
          type == 'jpg' ||
          type == 'jpeg' ||
          type == 'gif' ||
          type == 'bmp' ||
          type == 'pdf' ||
          v.name.indexOf('dwg') != -1
        ) {
          if (v.size > 1024 * 1024 * 80) {
            //大文件分片上传
            this.segmentedUpload(v)
          } else {
            if (type != 'pdf' && v.name.indexOf('dwg') == -1) {
              let reader = new FileReader()
              reader.readAsDataURL(v)
              const that = this
              reader.onload = function () {
                that.valueUrl = this.result
                that.$bit.dealImage(that.valueUrl, 1400, (dataurl) => {
                  that.uploadImg(dataurl)
                })
                // let img = new Image();
                // img.src = that.valueUrl;
                // img.onload = function () {
                //   // that.$bit.dealImage(that.valueUrl, 1400, (dataurl) => {
                //   //   that.uploadImg(dataurl);
                //   // });
                //   console.log(148,that.valueUrl)
                //   that.uploadImg(that.valueUrl.split(',')[1]);
                // };
              }
            } else {
              if (v.name.indexOf('dwg') != -1) {
                let herader = {}
                if (this.zjchange == 'change') {
                  herader = { headers: { change_data: this.grInfo.zjhm } }
                }
                let reader = new FileReader()
                reader.readAsDataURL(v)
                const that = this
                reader.onload = async function () {
                  that.valueUrl = this.result
                  await that.$http
                    .post('/file/upload', {
                      zjxh: that.wjxh,
                      ywbh: that.ywbh,
                      zjmc: that.wjmc,
                      imgdata: that.valueUrl.split(',')[1],
                      suffix: 'dwg',
                      sjly: '现场拍摄',
                    }, herader)
                    .then((res) => {
                      that.uoloadList.push(res)
                      that.$refs.inputer.value = ''
                      that.$previewRefresh()
                    })
                }
              } else {
                let herader = {}
                if (this.zjchange == 'change') {
                  herader = { headers: { change_data: this.grInfo.zjhm } }
                }
                let reader = new FileReader()
                reader.readAsDataURL(v)
                const that = this
                reader.onload = async function () {
                  that.valueUrl = this.result
                  await that.$http
                    .post('/file/upload', {
                      zjxh: that.wjxh,
                      ywbh: that.ywbh,
                      zjmc: that.wjmc,
                      imgdata: that.valueUrl.split(',')[1],
                      suffix: 'pdf',
                      sjly: '现场拍摄',
                    }, herader)
                    .then((res) => {
                      that.uoloadList.push(res)
                      that.$refs.inputer.value = ''
                      that.$previewRefresh()
                    })
                }
              }
            }
          }
        } else {
          this.$message.error('上传格式不正确.014MDX')
        }
      })
    },
    //大文件分片上传
    async segmentedUpload(file) {
      let _this = this
      //获取文件hash
      const retriveHash = function retriveHash(file) {
        return new Promise((resolve, reject) => {
          let spark = new SparkMD5.ArrayBuffer();
          let fr = new FileReader();
          fr.readAsArrayBuffer(file);
          fr.onload = (ev) => {
            spark.append(ev.target.result);
            let hash = spark.end();
            let suffix = file.name.indexOf('.') != -1 ? /\.([0-9a-zA-Z]+)$/.exec(file.name)[1] : '';
            resolve({
              hash,
              suffix
            });
          };
        });
      }
      // 获取切片
      const retriveChunks = function retriveChunks(file, count, maxSize) {
        return new Promise(async (resolve, reject) => {
          let chunks = [], fragmentInfos = {}
          for (var index = 0; index < count; index++) {
            if (index < count) {
              const currentIndex = index
              const blob = file.slice(currentIndex * maxSize, (currentIndex + 1) * maxSize)
              const chunk = new File([blob], currentIndex)
              const chunkHash = await retriveHash(chunk);
              const fr = new FileReader();
              fr.readAsDataURL(chunk);
              fr.onload = () => {
                chunks.push({
                  "data": fr.result,
                  "fileMd5": hash,
                  "fragmentMd5": chunkHash.hash,
                  "order": currentIndex + 1,
                  "path": null,
                  "success": false,
                  "uploadTime": 1
                })
                fragmentInfos[chunkHash.hash] = {
                  "data": "",
                  "fileMd5": hash,
                  "fragmentMd5": chunkHash.hash,
                  "order": currentIndex + 1,
                  "path": null,
                  "success": false
                }
                if (currentIndex == (count - 1)) {
                  resolve({
                    chunks,
                    fragmentInfos
                  });
                }
              }
            }
          }
        });
      }

      // 上传分片
      const uploadChunks = function uploadChunks(chunks) {
        return new Promise((resolve, reject) => {
          let overUploadFourTime = false
          chunks.forEach(item => {
            if (item.uploadTime > 4) {
              overUploadFourTime = true
            }
          })
          console.log('overUploadFourTime:', overUploadFourTime)
          if (overUploadFourTime) {
            _this.$message.error("上传发送错误，请重试！")
            resolve({
              flag: false,
              uploadFalseArr: []
            })
          } else {
            //上传分片
            axios.all(chunks.filter(chunk => chunk.success == false).map((item) => {
              return axios.post(window.baseConfig.baseUrl + '/sharding/save/fragment', {
                "data": item.data,
                "fileMd5": item.fileMd5,
                "fragmentMd5": item.fragmentMd5,
                "order": item.order,
                "path": item.path,
                "success": item.success
              }, { headers: { AITTUSERTOKEN: window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : '' } })
            }))
              .then(
                axios.spread(async (...a) => {
                  await axios.get(window.baseConfig.baseUrl + '/sharding/get/info', { headers: { "fileMd5": hash, AITTUSERTOKEN: window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : '' } })
                    .then(async (res) => {
                      let { flag, uploadFalseArr } = await uploadComplete(res.data.data.fragmentInfos)
                      console.log('flag:', flag)
                      console.log('uploadFalseArr:', uploadFalseArr)
                      resolve({
                        flag, uploadFalseArr
                      })
                    })
                })
              )
              .catch(async err => {
                console.log('error:', err)
                await axios.get(window.baseConfig.baseUrl + '/sharding/get/info', { headers: { "fileMd5": hash, AITTUSERTOKEN: window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : '' } })
                  .then(async (res) => {
                    let { flag, uploadFalseArr } = await uploadComplete(res.data.data.fragmentInfos)
                    console.log('flag:', flag)
                    console.log('uploadFalseArr:', uploadFalseArr)
                    resolve({
                      flag, uploadFalseArr
                    })
                  })
              })
          }
        });
      }
      // 判断切片是否上传完毕
      const uploadComplete = function uploadComplete(fragmentInfos) {
        return new Promise((resolve, reject) => {
          let uploadFalseArr = []
          for (var key in fragmentInfos) {
            if (!fragmentInfos[key].success) {
              chunks.forEach(item => {
                if (item.fragmentMd5 == key) {
                  item.uploadTime++
                  uploadFalseArr.push(item)
                }
              })
            }
          }
          if (uploadFalseArr.length > 0) {
            resolve({
              flag: false,
              uploadFalseArr
            })
          } else {
            resolve({
              flag: true,
              uploadFalseArr: []
            })
          }
        });
      }

      let {
        hash,
        suffix
      } = await retriveHash(file);

      let maxSize = 1024 * 1024 * 10; //10MB
      let count = Math.ceil(file.size / maxSize);
      //限制切片的数量不能超过20个，并重新计算每个切片的大小
      if (count > 20) {
        maxSize = file.size / 20;
        count = 20;
      }

      let {
        chunks,
        fragmentInfos
      } = await retriveChunks(file, count, maxSize);
      //开启切片任务
      await axios.post(window.baseConfig.baseUrl + '/sharding/start', {
        "extentionInfo": {
          zjxh: _this.wjxh,
          ywbh: _this.ywbh,
          zjmc: _this.wjmc,
          imgdata: "",
          suffix: file.type.split('/')[1] == 'pdf' ? 'pdf' : '',
          sjly: '现场拍摄',
        },
        "fileMd5": hash,
        "fileName": file.name.split('.')[0],
        "fileSize": file.size,
        "fragmentInfos": fragmentInfos,
        "numberOfFragments": count,
        "shuffix": suffix
      }, { headers: { AITTUSERTOKEN: window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : '' } })
        .then(async (res) => {
          let { flag, uploadFalseArr } = await uploadChunks(chunks)
          let flag1 = flag
          let uploadFalseArr1 = uploadFalseArr
          console.log("flag1:", flag1)
          console.log('uploadFalseArr1:', uploadFalseArr1)
          while (!flag1 && uploadFalseArr1.length > 0) {
            let { flag, uploadFalseArr } = await uploadChunks(uploadFalseArr1)
            flag1 = flag
            uploadFalseArr1 = uploadFalseArr
            console.log("flagother:", flag1)
            console.log('uploadFalseArrother:', uploadFalseArr1)
          }
          if (flag1 && uploadFalseArr1.length == 0) {
            await axios.get(window.baseConfig.baseUrl + '/sharding/merge/fragment ', { headers: { "fileMd5": hash, AITTUSERTOKEN: window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : '' } }).then(res => {
              if (res.data.data) {
                _this.uoloadList.push(res.data.data)
                if (_this.$refs.inputer) {
                  _this.$refs.inputer.value = ''
                }
                _this.$previewRefresh()
              }
            })
          }
        })
    },
    //压缩后上传
    async uploadImg(dataURL) {
      let herader = {}
      if (this.zjchange == 'change') {
        herader = { headers: { change_data: this.grInfo.zjhm } }
      }
      await this.wordOcr(this.wjmc, this.ywbh, dataURL)
      //重庆修改附件需要添加 头部参数
      await this.$http
        .post('/file/upload', {
          zjxh: this.wjxh,
          ywbh: this.ywbh,
          zjmc: this.wjmc,
          imgdata: dataURL,
          sjly: '现场拍摄',
        }, herader)
        .then((res) => {
          this.uoloadList.push(res)
          if (this.$refs.inputer) {
            this.$refs.inputer.value = ''
          }
          this.$previewRefresh()
        })
    },
    //删除图片、pdf
    deleteImg(e, item) {
      //阻止冒泡
      e.stopPropagation()
      let herader = {}
      if (this.zjchange == 'change') {
        herader = { headers: { change_data: this.grInfo.zjhm } }
      }
      this.$http.get(`/file/delete?id=${item}`, herader).then((res) => {
        this.uoloadList.splice(
          this.uoloadList.findIndex((val) => val.wjxh && val.wjxh === item),
          1
        )
      })
    },
    //预览PDF
    seePDF(item, wjxh) {
      if (window.baseConfig.versionType.indexOf('盐城') >= 0 && item.wjmc == '税票') {
        this.wszmlj = window.baseConfig.baseUrl + `/file/downloadpdf?id=${wjxh}`
        let encrypt = this.$bit.sm2EncryptionFn(`id=${wjxh}`)
        this.getNumPages(`/file/downloadpdf?encrypt=${encrypt}`);
        this.dialogwszm = true
      } else {
        //20230521 PC端预览pdf为打开一个新的窗口
        if (this.$bit.deviceType == 'PC' && window.baseConfig.versionType.indexOf('重庆') < 0) {
          let url = window.location.href.split('/ii/#')[0] + '/ii/#/pdf-view?pdfUrl=' + encodeURIComponent(window.baseConfig.baseUrl + `/file/download?id=${wjxh}`)
          window.open(url)
        } else {
          this.$bit.router.push('/pdf-view', {
            pdfUrl: encodeURIComponent(
              window.baseConfig.baseUrl + `/file/download?id=${wjxh}`
            ),
            downloadurl: encodeURIComponent(item.zjlj),
          })
        }

      }
    },
    //vue-pdf预览方法
    getNumPages(url) {
      let viewerUrlBazm = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
      let pdfUrlBazm = window.baseConfig.baseUrl + url
      console.log("pdfUrlBazm", pdfUrlBazm)
      this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(pdfUrlBazm);
      this.dialogwszm = true;
    },
    closeDialog() {
      this.dialogwszm = false;
    },
    //完税证明下载
    downloadPDf() {//下载文件
      function checkMobile() {
        var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
          "Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
          "MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
          "Opera Mini", "Opera Mobi",
          "Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
          "SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
          "Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
        var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
        var user_agent = navigator.userAgent.toString();
        for (let i = 0; i < pda_user_agent_list.length; i++) {
          if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
            return true;
          }
        }
        var appName = navigator.appName.toString();
        for (let i = 0; i < pda_app_name_list.length; i++) {
          if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
            return true;
          }
        }
        return false;
      }
      if (checkMobile()) {
        //移动端------
        let u = navigator.userAgent;
        let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
        let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
        if (isAndroid) {
          //这个是安卓操作系统
          if (window.baseConfig.versionType == '连云港') {//连云港市 我的连云港
            window.bitPlugins.openInBrowseLyg(this.wszmlj).then(res3 => {//打开外部浏览器
            })
          } else {
            window.location.href = this.wszmlj;
          }
        }
        if (isIOS) {
          //这个是ios操作系统
          this.dialog_xiazai = true;//使用复制链接的方法
        }
      } else {
        //pc端------------
        window.open(this.wszmlj);
      }
    },
    copy() {
      var copycode = document.getElementById("form_tone");
      copycode.select(); // 选择对象
      document.execCommand("Copy"); // 执行浏览器复制命令
      this.$message.success("链接复制成功!");
    },
    //处理图片-缩略图
    compressImg(item, id) {
      if (item.zjlj && id == 0) {
        let a = item.zjlj
        //如果存在内网 需要替换为内网地址 20220916 王富强提 缪代旭改
        //20221009 isapp为true 根据返回的url 否则根据baseUrl
        if (!window.baseConfig.isapp) {
          //根据文件夹名 images截取
          a = window.baseConfig.baseUrl.split('ii-ui')[0] + 'images' + a.split('/images')[1];
        }
        if (a.indexOf('jpg') != -1) {
          a = a.split('.jpg')[0]
          return a + '_slt.jpg'
        } else if (a.indexOf('png') != -1) {
          a = a.split('.png')[0]
          return a + '_slt.png'
        } else if (a.indexOf('gif') != -1) {
          a = a.split('.gif')[0]
          return a + '_slt.gif'
        } else if (a.indexOf('jpeg') != -1) {
          a = a.split('.jpeg')[0]
          return a + '_slt.jpeg'
        }
      } else {
        return item.zjlj
      }
    },
    //购房发票识别
    wordOcr(wjmc, ywbh, base64) {
      if (wjmc != '购房发票') {//延安取消销售发票的OCR识别
        return
      }
      //调用发票识别接口
      this.$http
        .post('/WordsOrc/vatInvoiceAndSave', {
          image: base64,
          ywbh: ywbh,
        })
        .then((res) => {
          console.log(323, res)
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

.dingge {
  width: 100%;
  height: 35px;
  background: #f3f3f3;
  position: absolute;
  top: 0px;
  left: 0px;
}

.pdf-iframe {
  width: 100%;
  height: calc(100vh - 60px);
  padding: 0;
  margin: 0;
  background-color: black;
}

.img-index {
  z-index: 500;
}

/* 图片无法点击的时候就加入这个参数 */
img {
  pointer-events: auto !important;
}
</style>
