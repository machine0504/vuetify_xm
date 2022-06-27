<template>
  <v-row class="pa-0 ma-0" v-if="!isLoad">
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <bit-select noDefault label="查档类别" v-model="classification" :items="classificationArr" :disabled="disabled" itemValue="dicvalue" itemText="dickey"></bit-select>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3" @click="dia.text = !dia.text">
      <bit-select noDefault label="查档范围" readonly v-model="range" :disabled="disabled" :items="$CT.xzqhItem" item-text="dickey" item-value="dicvalue"></bit-select>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <bit-input label="权利人名称" v-model="qlrmc" disabled></bit-input>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <bit-input label="证件号" v-model="zjhm" disabled></bit-input>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <bit-input label="联系方式" v-model="lxdh" disabled></bit-input>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3" v-if="classification!='无房证明'">
      <bit-input label="产权证号" v-model="cqzh" :disabled="disabled"></bit-input>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <familyMembers v-if="gr" :data="gr" :canEdit="!disabled"></familyMembers>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <span>上传资料</span> <span @click="xiazai1" v-if="grInfo.dwinfo.dwlb.indexOf('资规')!=-1" style="color:#1976D2;font-size:12px;cursor:pointer;">下载</span>
    </v-col>
    <template v-if="zjlbData.length>0">
      <up-load class="ml" notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="82002" :uploadAble="!disabled&&(grInfo.dwinfo.dwlb.indexOf('资规')==-1)" :sfzupload="false"></up-load>
    </template>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3" v-if="type == 1||type == 3">
      <span>查档结果</span> <span @click="xiazai2" v-if="grInfo.dwinfo.dwlb.indexOf('资规')==-1" style="color:#1976D2;font-size:12px;cursor:pointer;">下载</span>
    </v-col>
    <template v-if="sczlData.length>0 && (type == 1||type == 3)">
      <up-load class="ml" notitle :ywbh="ywbh" :zjlbData="sczlData" :ywxlxh="82002" :uploadAble="!disabled"></up-load>
    </template>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3" v-if="type == 1||type == 3">
      <p>说明(选填)</p>
      <v-textarea solo label="请填写文字说明" v-model="jd" rows="10" auto-grow :disabled="disabled"></v-textarea>
    </v-col>
    <v-col class="d-flex justify-space-around" cols="12">
      <v-btn color="primary" @click="submit" v-if="!disabled&&(!type||type==2)">
        保存
      </v-btn>
      <v-btn color="primary" @click="answer" v-if="!disabled&&type == 3">
        保存
      </v-btn>
      <v-btn color="primary" @click="dahui" v-if="!disabled&&type == 3">
        打回
      </v-btn>
      <v-btn color="primary" @click="back">
        返回
      </v-btn>
    </v-col>
    <bit-res-xzqh :ifEdit="!disabled" @getXzqh="getXzqhM" :dialog="dia"></bit-res-xzqh>
  </v-row>
</template>
<script>
import upLoad from '@/components/uploads/zjdata';
import axios from "axios";
import { gobackApi } from "@/apis/halfDayNews";
import familyMembers from '@/components/modules/familyMembers_cdzm.vue';
export default {
  name: '',
  components: {
    upLoad,
    familyMembers,
  },
  data() {
    return {
      isLoad: false,
      disabled: false,
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      classification: '',
      classificationArr: JSON.parse(this.$bit.storage.getItem('tempSelectList')).wyd_cdzm,
      gr: '',
      dia: {
        text: false
      },
      range: '',
      // rangeArr: [],
      cqzh: '',
      qlrmc: '',
      zjhm: '',
      lxdh: '',
      ywbh: '',
      zjlbAllData: [],
      zjlbData: [],
      currentDate: '',
      type: '',
      xh: '',
      sczlData: [],
      jd: '',
    }
  },
  watch: {
    classification(val) {
      if (val == '不动产查档') {
        this.zjlbData = this.zjlbAllData
      } else {
        this.zjlbData = this.zjlbAllData.filter(item => item.wjmc != '产权证图片')
      }
    },
  },
  created() {
    if (!this.$route.query.ywbh) {
      this.gr = JSON.parse(localStorage.getItem('_userinfo'))
      this.qlrmc = this.gr.grqch
      this.zjhm = this.gr.zjhm
      this.lxdh = this.gr.lxdh
    }
  },
  async mounted() {
    // this.rangeArr = JSON.parse(this.$bit.storage.getItem('allXZQH')).filter(item => item.dickey == '陕西省')[0].shiList.filter(item1 => item1.dickey == '延安市')[0].qxList
    await this.getCurrentDate()
    console.log(this.$route.query.ywbh)
    if (this.$route.query.ywbh) {
      this.ywbh = this.$route.query.ywbh
      this.type = this.$route.query.type
      if (this.$route.query.type == 1) {
        this.disabled = true
        await this.getZjlbFn()
        await this.getDetail()
      } else if (this.$route.query.type == 2) {
        await this.getZjlbFn()
        await this.getDetail()
      } else if (this.$route.query.type == 3) {
        await this.getZjlbFn()
        await this.getDetail()
      }
    } else {
      await this.getYwbh()
      await this.getZjlbFn()
    }
  },
  methods: {
    //获取业务编号
    async getYwbh() {
      this.isLoad = true
      await this.$loading.show();
      await this.$http.post('/wyd/saveCdzm', {}).then(async res => {
        console.log(res)
        this.ywbh = res.ywbh
        this.isLoad = false
        this.$loading.hide()
      })
    },
    //获取资料上传列表
    async getZjlbFn(callback) {
      this.zjlbData = [];
      await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
        this.zjlbAllData = res.total.filter(item => item.wjmc != '查档结果')
        this.zjlbData = this.zjlbAllData.filter(item => item.wjmc != '产权证图片')
        this.sczlData = res.total.filter(item => item.wjmc == '查档结果')
        if (callback) {
          callback();
        } else {
          await this.$loading.hide();
        }
      }).catch(async err => {
        await this.$loading.hide();
      });
    },
    getXzqhM(xzqh) {
      this.range = xzqh.xzqhxh;
      this.$forceUpdate();
    },
    async getCurrentDate() {
      this.now_year = new Date().getFullYear();
      this.now_month = new Date().getMonth() + 1;
      this.now_day = new Date().getDate();
      //now_time 当前日期
      let now_time = "";
      now_time += this.now_year;

      if (this.now_month < 10) {
        now_time += '-0' + this.now_month;
        if (this.now_day < 10) {
          now_time += '-0' + this.now_day;
        } else {
          now_time += '-' + this.now_day;
        }
      } else {
        now_time += '-' + this.now_month;
        if (this.now_day < 10) {
          now_time += '-0' + this.now_day;
        } else {
          now_time += '-' + this.now_day;
        }
      }
      this.currentDate = now_time
    },
    async submit() {
      if (!this.classification) {
        this.$message.error("请选择查档类别!")
        return
      }
      if (!this.range) {
        this.$message.error("请选择查档范围!")
        return
      }
      if (this.classification != '无房证明') {
        if (!this.cqzh) {
          this.$message.error("请输入产权证号!")
          return
        }
      }
      let isUploaded = true
      this.zjlbData.forEach((item, index) => {
        if (index != 0) {
          if (item.uploadList.length < 1) {
            this.$message.error(`请上传${item.wjmc}!`)
            isUploaded = false
          }
        }
      })
      if (!isUploaded) {
        return
      }
      await this.$http.post('/wyd/saveCdzm', {
        "ywbh": this.ywbh,
        "txsj": this.currentDate,
        "xzqhxh": this.range,
        "cqzh": this.cqzh,
        "wtfl": this.classification,
        "xh": this.xh,
      }).then(async res => {
        this.$message.success(`保存成功`);
        this.back()
      })
    },
    //获取详情
    async getDetail() {
      await this.$http.post(`/wyd/getCdzmByYwBh`, {
        ywbh: this.ywbh
      }).then(async res => {
        if (res) {
          console.log(res)
          this.classification = res.wtfl
          this.range = res.xzqhxh
          this.cqzh = res.cqzh
          this.gr = res.txr
          this.qlrmc = this.gr.grqch
          this.zjhm = this.gr.zjhm
          this.lxdh = this.gr.lxdh
          this.xh = res.xh
          this.jd = res.jd
          this.$forceUpdate()
        }
      })
    },
    async xiazai1() {
      this.zjlbData.forEach(item1 => {
        if (item1.wjmc != '电子签名') {
          item1.uploadList.forEach((item, index) => {
            if (this.$bit.deviceType == 'PC') {
              var strFilter = ".jpeg|.gif|.jpg|.png|.bmp|.pic|.svg|"
              let filanme = item.zjlj.substring(item.zjlj.length - 7, item.zjlj.length)
              filanme = filanme.split('.')[1]
              if (strFilter.indexOf(filanme) >= 0) {
                let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                this.$loading.show()
                axios.get(url, {
                  responseType: 'arraybuffer'
                }).then(res => {
                  this.$loading.hide()
                  let blob = new Blob([res.data], { type: `application/${filanme};charset=UTF-8` })
                  let fileNamet = item.wjmc + (index + 1) + '.' + filanme
                  var link = document.createElement('a');
                  link.href = window.URL.createObjectURL(blob);
                  link.download = fileNamet;
                  link.click();
                  window.URL.revokeObjectURL(link.href) //释放内存
                })
              } else if (filanme == 'pdf' || filanme == 'PDF') {
                let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                this.$loading.show()
                axios.get(url, {
                  responseType: 'arraybuffer'
                }).then(res => {
                  this.$loading.hide()
                  let blob = new Blob([res.data], { type: 'application/pdf;charset=UTF-8' })
                  let fileNamet = item.wjmc + (index + 1) + '.pdf'
                  var link = document.createElement('a');
                  link.href = window.URL.createObjectURL(blob);
                  link.download = fileNamet;
                  link.click();
                  window.URL.revokeObjectURL(link.href) //释放内存
                })
              }
              else {
                window.open(item.zjlj)
              }
            } else {
              var strFilter1 = ".jpeg|.gif|.jpg|.png|.bmp|.pic|.svg|"
              let filanme = item.zjlj.substring(item.zjlj.length - 7, item.zjlj.length)
              filanme = filanme.split('.')[1]
              if (strFilter1.indexOf(filanme) >= 0) {
                let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                var canvas = document.createElement('canvas');
                var img = new Image();
                img.crossOrigin = '';  //图片转canvas
                img.onload = function () {
                  canvas.height = this.height
                  canvas.width = this.width
                  var context = canvas.getContext('2d');
                  context.drawImage(this, 0, 0, this.width, this.height);
                  document.body.appendChild(canvas);
                  const aLink = document.createElement('a')
                  aLink.download = `${item.wjmc}.png`
                  aLink.href = canvas.toDataURL('image/png')
                  aLink.dispatchEvent(new MouseEvent('click', {}))
                };
                img.src = url
              } else if (filanme == 'pdf' || filanme == 'PDF') {
                let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                this.$loading.show()
                axios.get(url, {
                  responseType: 'arraybuffer'
                }).then(res => {
                  this.$loading.hide()
                  let blob = new Blob([res.data], { type: 'application/pdf;charset=UTF-8' })
                  let fileNamet = item.wjmc + '.pdf'
                  var link = document.createElement('a');
                  link.href = window.URL.createObjectURL(blob);
                  link.download = fileNamet;
                  link.click();
                  window.URL.revokeObjectURL(link.href) //释放内存
                })
              }
              else {
                window.open(item.zjlj)
              }
            }
          })
        }
      })
    },
    async xiazai2() {
      this.sczlData.forEach(item1 => {
        if (item1.wjmc != '电子签名') {
          item1.uploadList.forEach((item, index) => {
            if (this.$bit.deviceType == 'PC') {
              var strFilter = ".jpeg|.gif|.jpg|.png|.bmp|.pic|.svg|"
              let filanme = item.zjlj.substring(item.zjlj.length - 7, item.zjlj.length)
              filanme = filanme.split('.')[1]
              if (strFilter.indexOf(filanme) >= 0) {
                let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                this.$loading.show()
                axios.get(url, {
                  responseType: 'arraybuffer'
                }).then(res => {
                  this.$loading.hide()
                  let blob = new Blob([res.data], { type: `application/${filanme};charset=UTF-8` })
                  let fileNamet = item.wjmc + (index + 1) + '.' + filanme
                  var link = document.createElement('a');
                  link.href = window.URL.createObjectURL(blob);
                  link.download = fileNamet;
                  link.click();
                  window.URL.revokeObjectURL(link.href) //释放内存
                })
              } else if (filanme == 'pdf' || filanme == 'PDF') {
                let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                this.$loading.show()
                axios.get(url, {
                  responseType: 'arraybuffer'
                }).then(res => {
                  this.$loading.hide()
                  let blob = new Blob([res.data], { type: 'application/pdf;charset=UTF-8' })
                  let fileNamet = item.wjmc + (index + 1) + '.pdf'
                  var link = document.createElement('a');
                  link.href = window.URL.createObjectURL(blob);
                  link.download = fileNamet;
                  link.click();
                  window.URL.revokeObjectURL(link.href) //释放内存
                })
              }
              else {
                window.open(item.zjlj)
              }
            } else {
              var strFilter1 = ".jpeg|.gif|.jpg|.png|.bmp|.pic|.svg|"
              let filanme = item.zjlj.substring(item.zjlj.length - 7, item.zjlj.length)
              filanme = filanme.split('.')[1]
              if (strFilter1.indexOf(filanme) >= 0) {
                let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                var canvas = document.createElement('canvas');
                var img = new Image();
                img.crossOrigin = '';  //图片转canvas
                img.onload = function () {
                  canvas.height = this.height
                  canvas.width = this.width
                  var context = canvas.getContext('2d');
                  context.drawImage(this, 0, 0, this.width, this.height);
                  document.body.appendChild(canvas);
                  const aLink = document.createElement('a')
                  aLink.download = `${item.wjmc}.png`
                  aLink.href = canvas.toDataURL('image/png')
                  aLink.dispatchEvent(new MouseEvent('click', {}))
                };
                img.src = url
              } else if (filanme == 'pdf' || filanme == 'PDF') {
                let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                this.$loading.show()
                axios.get(url, {
                  responseType: 'arraybuffer'
                }).then(res => {
                  this.$loading.hide()
                  let blob = new Blob([res.data], { type: 'application/pdf;charset=UTF-8' })
                  let fileNamet = item.wjmc + '.pdf'
                  var link = document.createElement('a');
                  link.href = window.URL.createObjectURL(blob);
                  link.download = fileNamet;
                  link.click();
                  window.URL.revokeObjectURL(link.href) //释放内存
                })
              }
              else {
                window.open(item.zjlj)
              }
            }
          })
        }
      })
    },
    answer() {
      this.$loading.hide()
      this.$http.post('/wyd/saveCdzmJg', {
        xh: this.xh,
        jd: this.jd
      }).then(async res => {
        this.$api.submitData({ hdxh: 82004, ywbh: this.ywbh, yijian: "同意" }).then(res => {
          this.$message.success(`保存成功`);
          this.$loading.hide()
          this.back()
        })
      })
    },
    dahui() {
      this.$confirm("是否确认打回，不予办理?", [{
        text: "取消",
        onPress: () => {
        }
      },
      {
        text: "确认",
        onPress: () => {
          this.$loading.show();
          gobackApi({ hdxh: 82004, ywbh: this.ywbh, yijian: "打回，不予办理" }).then(res => {
            this.$http.post('/wyd/thbyjdCdzm', {
              xh: this.xh,
              sm: "打回，不予办理",
              jd: this.jd
            }).then(async res => {
              this.$message.success('打回成功')
              this.$loading.hide()
              this.back()
            })
          })
        }
      }
      ]);
    },
    back() {
      this.$router.back()
    }
  },

}
</script>
<style scoped>
@media screen and (max-width: 960px) {
  .ml {
    margin-left: 0 !important;
    width: 100%;
  }
}
.ml {
  margin-left: 25%;
  width: 100%;
}
</style>
