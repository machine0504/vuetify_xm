<template>
  <div class="info-box-item">
    <div class='info-title'><span></span>文件上传</div>
    <div class='info-file'>
      <div class='input' v-if="fileName==''">
        <label for='shuju'></label>
        <input type="file" id="shuju" @change="uploadFileExcel($event)" accept=".csv,.fcy, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />
      </div>
      <div class='upload-file' v-if="fileName==''">
        <img src="../../assets/add.png" alt />
      </div>
      <div class='upload-file' v-if="fileName!=''" @click="dialog=true">
        <img src="../../assets/excel.jpg" alt />
        <div class='file-title'>{{fileName}}</div>
      </div>
    </div>
    <v-btn color="primary" @click="downloadTemplate" class="download">
      下载模板
    </v-btn>
    <v-dialog v-model="dialog" max-width="290">
      <v-list>
        <v-list-item-group color="primary">
          <v-list-item style="relative">
            <input @change="uploadFileExcel($event)" accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" type="file" title class="upload-filet" ref="inputer" multiple />
            <v-list-item-icon>
              <v-icon>mdi-folder-image</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>
                <v-list-item-title>重新上传文件</v-list-item-title>
              </v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-dialog>
    <v-col class="fix d-flex justify-space-around" cols="12">
      <v-btn color="primary" @click="submit">
        提交
      </v-btn>
      <v-btn color="primary" @click="back">
        返回
      </v-btn>
    </v-col>
  </div>
</template>
<script>
export default {
  name: '',
  data() {
    return {
      fileName: '',
      wjxh: '',
      ywbh: '',
      zjlj: '',
      dialog: false
    }
  },

  mounted() {

  },
  methods: {
    uploadFileExcel(e) {
      let that = this
      let file = Array.from(e.target.files)[0]
      if (file.name.toUpperCase().indexOf(".FCY") > 0 || file.type.split("/")[1].indexOf('sheet') != -1 || file.type.split("/")[1].indexOf('excel') != -1) {
        this.$loading.show()
        let fileType = ''
        let fileName = file.name
        this.fileName = fileName
        this.wjxh = ''
        if (file.type == 'application/vnd.ms-excel') {
          fileType = 'xls'
        } else {
          fileType = 'xlsx'
        }
        let inpos = fileName.toUpperCase().indexOf(".FCY");
        if (inpos > 0) {
          fileType = "mdb";
          fileName = fileName.substring(0, inpos) + ".mdb";
        }
        this.dialog = false
        let reader = new FileReader();
        reader.readAsDataURL(file);    // 解析成base64格式
        reader.onload = function () {
          that.$http.post('/file/excelUpload', {
            excelDate: this.result.split('base64,')[1],
            fileName: fileName,
            suffix: fileType
          }).then(res => {
            that.wjxh = res.wjxh
            that.ywbh = res.ywbh
            that.zjlj = res.zjlj
            that.$loading.hide()
          })
        }
      } else {
        this.$message.error("上传格式不正确.014MDX");
      }
    },
    submit() {
      this.$http.post('/myhouse/business/house/fwqscxzm', {
        "wjmc": this.fileName,
        "ywbh": this.ywbh,
        "wjxh": this.wjxh,
        "zjlj": this.zjlj
      }).then(res => {
        this.$http.get('/file/getExcel?wjxh=' + res.wjxh).then(res1 => {
          if (res1.excelDate != null && res1.excelDate != undefined) {
            this.$confirm(`查询结果已生成`, [
              {
                text: '下载', onPress: () => {
                  this.saveData(res1.excelDate, res1.fileName)
                }
              },
            ]);

          } else {
            this.$message.error('导出文件失败')
          }
        })
      })
    },
    downloadTemplate() {
      this.$confirm(`模板必须填写序号、姓名、身份证号。其他不要填写，否则可能导致识别失败！`, [
        {
          text: '下载模板', onPress: () => {
            let a = document.createElement('a');
            a.download = "房屋权属证明批量查询模板.xls"
            a.href = "/ii/房屋权属证明批量查询模板.xls"
            a.click()
            // document.body.removeChild(a)
          }
        },
      ]);
    },
    saveData(data, filename) {
      let byteString = atob(data); //base64 解码
      let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
      let intArray = new Uint8Array(arrayBuffer); //创建视图
      for (let i = 0; i < byteString.length; i++) {
        intArray[i] = byteString.charCodeAt(i);
      }
      let blob = new Blob([intArray], { type: "application/vnd.ms-excel;charset=utf-8;" })
      let objectUrl = URL.createObjectURL(blob);
      let aLink = document.createElement('a');//新添加的  尝试
      let evt = document.createEvent("HTMLEvents");
      evt.initEvent("click", true, true);
      aLink.download = filename;//新添加的  尝试
      aLink.href = objectUrl;
      aLink.click()
      // document.body.removeChild(aLink)
    },
    back() {
      this.$router.back()
    },
  },

}
</script>
<style lang="scss" scoped>
.info-box-item {
  width: 100%;
  padding-left: 20px;
  box-sizing: border-box;
  margin-top: 20px;
  .info-title {
    width: 100%;
    height: 24px;
    span {
      display: inline-block;
      width: 6px;
      height: 13px;
      background-color: #ffb25a;
      margin-right: 8px;
    }
  }
  .info-file {
    padding: 12px;
    height: 126px;
    box-sizing: border-box;
    position: relative;
    .input {
      position: absolute;
      z-index: 10;
      left: 12px;
      top: 12px;
      width: 102px;
      height: 102px;
      background: none;
      cursor: pointer;
      input {
        display: none;
      }
      label {
        display: inline-block;
        width: 100%;
        height: 100%;
        cursor: pointer;
      }
    }
    .upload-file {
      width: 102px;
      height: 102px;
      border: 1px dashed #8a8a8a;
      padding-top: 0px;
      box-sizing: border-box;
      margin-top: 0px;
      border-radius: 10px;
      position: relative;
      cursor: pointer;
      img {
        width: 100px;
        height: 100px;
      }
      .file-title {
        position: absolute;
        bottom: -30px;
        left: -10px;
        height: 30px;
        text-align: center;
        font-size: 16px;
        line-height: 30px;
        width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        margin-left: 10px;
      }
      .delete-img {
        position: absolute;
        top: -15px;
        right: -15px;
        width: 30px;
        height: 30px;
        cursor: pointer;
      }
    }
  }
}
//弹出框样式
.upload-filet {
  width: 258px !important;
  height: 56px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
  cursor: pointer;
  position: absolute;
}

::v-deep .v-text-field__details {
  display: none;
}
.fix {
  position: absolute;
  bottom: 50px;
  left: 0;
  right: 0;
  margin: 0 auto;
}
.download {
  position: absolute;
  right: 50px;
  top: 20px;
}
</style>