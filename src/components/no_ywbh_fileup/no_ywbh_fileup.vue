<template>
<div>
  <div class="modules-content pt-3" v-for="(up, index) in uoloadList" :key="index">
    <div class="zj-title" style="display: flex; align-items: center">
      <span ><span v-if="up.sfbc==1" style="color:red;">*</span>{{ up.wjmc }}:</span>
    </div>
    <v-container>
      <v-form>
        <v-row align="center">
            <template v-for="(item1, index1) in up.uploadList" >
            <v-col v-if="!grxx||item1.czztdm == zjhm" :key="index1" class="333"  cols="4" lg="2" xl="1" style="position: relative">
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
                " v-lazy="compressImg(item1, 0)" :src="$bit.returnImgUrl(item1)" width="100" height="100"  @click="priviewImg(item1)" />
                <!-- <img v-else-if="$bit.returnImgUrl(item1).substring($bit.returnImgUrl(item1).length - 3) == 'dwg'" src="../../assets/cad.png" width="100" height="100" class="content" /> -->
                <v-img v-else src="../../assets/Pdf.png" width="100" height="100" class="content" @click="seePDF(item1, item1.wjxh)" />
                <v-img src="../../assets/delete.png" v-if="(uploadAble )" style="
                    cursor: pointer;
                    position: absolute;
                    top: 15px;
                    left: 85px;
                    z-index: 2;
                " width="25" height="25" @click="deleteImg($event, item1.wjxh,up)" />
            
                <div v-if="!uploadAble && $bit.returnImgUrl(item1).substring($bit.returnImgUrl(item1).length - 3) == 'dwg'" style="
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
          </template>
            <v-col cols="4" lg="2" xl="1" v-if="uploadAble ">
                <div class="upload" @click="takePhoto(up)">
                    <img src="../../assets/add.png" alt />
                </div>
            </v-col>
           
        
        </v-row>
    
      </v-form>
      
    </v-container>
  </div>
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
           
              <!-- <v-list-item @click="carmerFold" v-if="cordovash">
                <v-list-item-icon>
                  <v-icon>mdi-smoke-detector</v-icon>
                </v-list-item-icon>
                <v-list-item-content style="margin-left:-32px">
                  <v-list-item-title>拍照上传</v-list-item-title>
                </v-list-item-content>
              </v-list-item> -->
            </v-list-item-group>
          </v-list>
    </v-dialog>
</div>
   
</template>

<script>
    export default {
        data() {
          return {
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            cordovash: true,
            dialog:false,
            wjmc:'',
            wjxh:"",
            activeList:[]
          }
        },
        created() {
            this.cordovash = this.$app()
        },
        props: {
          ywbh: {
            type: String | Number,
            required: true,
          },
          uoloadList: {
            type: Array,
            required: true,
          },
          uploadAble:{
            type:Boolean,
            default: () => {
              return true;
            }
          },
          grxx:{
            type:Boolean,
            default: () => {
              return false;
            }
          },
          zjhm:{
            type:String,
            default: () => {
              return '';
            }
          },
          grqc:{
            type:String,
            default: () => {
              return '';
            }
          },

        },
        methods:{
          priviewImg(item) {
            let imglist = []
            this.uoloadList.forEach(list=>{
              list.uploadList.forEach(file=>{
                if(this.$bit.returnImgUrl(file).substring(this.$bit.returnImgUrl(file).length - 3) != 'pdf'&&this.$bit.returnImgUrl(file).substring(this.$bit.returnImgUrl(file).length - 3) != 'PDF'){
                  imglist.push(this.$bit.returnImgUrl(file))
                }
              })
            })
            let url = this.$bit.returnImgUrl(item)
            let index = imglist.indexOf(url)
            this.$hevueImgPreview({multiple: true, nowImgIndex: index, imgList:imglist})
          },
          seePDF(item, wjxh) {
         
            //20230521 PC端预览pdf为打开一个新的窗口
            if(this.$bit.deviceType == 'PC'&&window.baseConfig.versionType.indexOf('重庆')<0){
              let url = window.location.href.split('/ii/#')[0] + '/ii/#/pdf-view?pdfUrl=' + encodeURIComponent(window.baseConfig.baseUrl + `/file/download?id=${wjxh}`)
              window.open(url)
            }else{
              this.$bit.router.push('/pdf-view', {
              pdfUrl: encodeURIComponent(
                window.baseConfig.baseUrl + `/file/download?id=${wjxh}`
              ),
              downloadurl: encodeURIComponent(item.zjlj),
            })
            }
                  
                
          },
          takePhoto(item) {
            this.wjmc = item.wjmc
            this.wjxh = item.wjxh
            this.activeList = item.uploadList
              if (
                window.baseConfig.versionType.indexOf('北海') != -1 &&
                this.$bit.deviceType == 'Mobile' &&
                !this.cordovash
              ) {
                //调用北海app原生相机方法
                window.bitPlugins.camera().then(async (res) => {
                  res.forEach(async (v) => {
                    await this.$bit.dealImage( v.file,1400,
                      (dataurl) => {
                        this.uploadImg(dataurl)
                      }
                    );
                  });
                })
              } else {
                  //北海线下住建代办业务
                  if (
                  (window.baseConfig.versionType.indexOf('北海') != -1) &&
                  this.$bit.deviceType == 'PC' &&
                  (this.grInfo.dqdwlb.indexOf('住建') != -1||this.grInfo.dqdwlb.indexOf('资规') != -1)&&this.zjchange!='change'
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
                      this.dialog = true
                  }
              }
          
          },

            //上传图片、pdf
          uploadFile1(e) {
              this.dialog = false
              let file = Array.from(Array.from(e.target.files))
              file.forEach((v) => {
                  let type = v.type.split('/')[1]
                  console.log(type)
                  if(file.type=='application/vnd.ms-excel'){
                    fileType='xls'
                  }
                  if(file.type=='application/vnd.ms-excel'){
                      fileType='xls'
                  }
                  if (
                    type == 'png' ||
                    type == 'jpg' ||
                    type == 'jpeg' ||
                    type == 'gif' ||
                    type == 'bmp' ||
                    type == 'pdf' ||
                    type == 'xls' ||
                    type == 'vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
                    v.name.indexOf('dwg')!=-1
                  ) {
                  if (v.size > 1024 * 1024 * 80) {
                      //大文件分片上传
                      this.segmentedUpload(v)
                  } else {
                      if (type != 'pdf'&&v.name.indexOf('dwg')==-1) {
                          let reader = new FileReader()
                          reader.readAsDataURL(v)
                          const that = this
                          reader.onload = function () {
                              that.valueUrl = this.result
                              that.$bit.dealImage(that.valueUrl, 1400, (dataurl) => {
                                  that.uploadImg(dataurl)
                              })
                          }
                      }else  {
                          if(v.name.indexOf('dwg')!=-1){
                              let reader = new FileReader()
                              reader.readAsDataURL(v)
                              const that = this
                              reader.onload = async function () {
                                that.valueUrl = this.result
                                let info = {zjxh: that.wjxh,ywbh: that.ywbh,zjmc: that.wjmc, imgdata: that.valueUrl.split(',')[1], sjly: '现场拍摄',suffix: 'dwg'}
                                if(this.grxx){
                                  info.czztdm = that.zjhm
                                }
                                await that.$http.post('/file/upload', {...info}).then((res) => {
                                  that.activeList.push(res)
                                  that.$refs.inputer.value = ''
                                  that.$previewRefresh()
                                })
                              }
                          }else{
                              let reader = new FileReader()
                              reader.readAsDataURL(v)
                              const that = this
                              reader.onload = async function () {
                                that.valueUrl = this.result
                                let info = {zjxh: that.wjxh,ywbh: that.ywbh,zjmc: that.wjmc, imgdata: that.valueUrl.split(',')[1], sjly: '现场拍摄',suffix: 'pdf',}
                                if(this.grxx){
                                  info.czztdm = that.zjhm
                                }
                                await that.$http.post('/file/upload', {...info}).then((res) => {
                                  that.activeList.push(res)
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
          //压缩后上传
          async uploadImg(dataURL) {
              let herader = {}
              if(this.zjchange=='change'){
                  herader = {headers:{change_data:this.grInfo.zjhm}}
              }
              //重庆修改附件需要添加 头部参数
              let info = {zjxh: this.wjxh,ywbh: this.ywbh,zjmc: this.wjmc, imgdata: dataURL, sjly: '现场拍摄'}
              if(this.grxx){
                info.czztdm = this.zjhm
              }
              await this.$http.post('/file/upload', {...info},herader).then((res) => {
                      this.activeList.push(res)
                      if (this.$refs.inputer) {
                          this.$refs.inputer.value = ''
                      }
                      this.$previewRefresh()
                  })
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

          changeFile(){
            this.$emit('changeFile')
          },
          //删除图片、pdf
          deleteImg(e, id,item) {
            //阻止冒泡
            e.stopPropagation()
            this.$http.get(`/file/delete?id=${id}`).then((res) => {
              item.uploadList.splice(
                item.uploadList.findIndex((val) => val.wjxh && val.wjxh === id),
                1
              )
            })
          },
          
        },
    }
</script>


<style scoped>
.modules-content{
  padding-bottom: 100px;
  position: relative;
  padding: 50px;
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
.img-index{
  z-index: 500;
}
/* 图片无法点击的时候就加入这个参数 */
img{ pointer-events: auto !important; }
.zj-title {
  padding: 0 10px;
  color: #999;
}
</style>