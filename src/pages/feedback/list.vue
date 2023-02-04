<template>
  <div class="page-list pa-4">
    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="goQuesDetail()" v-if="grInfo.dqdwlb.indexOf('住建') == -1&&grInfo.dqdwlb.indexOf('资规') == -1">
      新增
    </v-btn>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" no-data-text="未查询到任何数据" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
          <template v-slot:item.wt="{ item }">
            <span>{{item.wt? item.wt.length>20? item.wt.slice(0,60)+'...':item.wt:''}}</span>
          </template>
          <template v-slot:item.btns="{ item }">
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="goQuesDetail(item)">
              查看详情
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="answer(item)" v-if="!item.jd&&(grInfo.dqdwlb.indexOf('住建') != -1 ||
              grInfo.dqdwlb.indexOf('资规局') != -1 ||
              grInfo.dqdwlb.indexOf('行政审批局') != -1 ||
              grInfo.dqdwlb.indexOf('税务局') != -1 ||
              grInfo.dqdwlb.indexOf('公积金中心') != -1)">
              回答
            </v-btn>
          </template>
        </v-data-table>
      </div>
    </template>
    <v-dialog v-model="dialog" max-width="500" class="bit-app-update">
      <v-card>
        <v-card-title>
          <span class="headline">解决方案</span>
        </v-card-title>
        <v-textarea solo label="请填写问题解决方案" v-model="content" rows="10" auto-grow :rules="content_rules"></v-textarea>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="saveAnswer">
            提交
          </v-btn>
          <v-btn color="primary" @click="cancel">
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <template v-if="!codeShow&&showCode">
      <div class="code-div-1" style="cursor: pointer;" title="查看二维码" @click="codeShow = true">
        <img v-if="codeObj" :src="codeObj.zjlj" style="width: 50px;height: 50px" />
      </div>
    </template>
    <template v-if="codeShow&&showCode">
      <div class="code-div-2" v-if="codeObj">
				<template  v-if="(grInfo.dqdwlb.indexOf('住建') != -1 || grInfo.dqdwlb.indexOf('资规局') != -1 || grInfo.dqdwlb.indexOf('行政审批局') != -1)" >
					<span style="padding-top: 5px;;cursor:pointer;color: #6595f4;" @click="isShow=true">重新上传二维码</span>
					<span style="font-size: 12px;line-height: 12px;color: #ff5252;">申请人微信群</span>
				</template>
				<template v-else>
					<span style="padding-top: 5px;">进群沟通更便捷</span>
					<span style="font-size: 12px;line-height: 12px;color: #ff5252;">请使用微信扫描此二维码</span>
				</template>
        <span style="position: absolute;top: 0;right: 5px;cursor: pointer;" title="关闭" @click="closeCodeFn">
          <v-icon size="30" color="error">mdi-close</v-icon>
        </span>
        <img :src="codeObj.zjlj" style="width: 220px;height: 220px;margin-bottom: 5px;" />
      </div>
      <div v-if="!codeObj" class="code-div-2">
        <span style="padding-top: 5px;">请上传申请人微信群二维码</span>
        <img :src="addpng" style="width: 100px;height: 100px;margin-bottom: 55px;cursor:pointer;" @click="isShow=true" />
      </div>
    </template>
    <div class="mask" v-if="isShow">
      <div class="idcard-wrap">
        <div class="message" style="position:relative">
          <span class="title">请上传二维码:</span>
          <img src="../../assets/close.png" alt="" width="30" height="30" style="position:absolute;top:16px;right:16px" @click="closeYW">
        </div>
        <div>
          <div class="upload" @click="takePhoto()" data-cy="upload_z">
            <img :src="addpng" alt width="200" height="150" />
          </div>
        </div>
      </div>
      <div class="file-wrap" v-if="dialog1">
        <div class="file">
          <span>相册上传</span>
          <input type="file" @change="uploadFile1($event)" title class="upload-file" ref="inputer" :capture="platform ? ios : android" accept="image/*" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'list',
  data() {
    return {
      showCode: true,
      codeShow: false,
      timer: null,
      // codeUrl: window.baseConfig.baseUrl + `/common/QRCode?content=${encodeURIComponent('微信群')}`,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      headers: [],
      listData: [],
      dialog: false,
      currentQues: '',
      content: '',
      currentDate: '',
      content_rules: [(v) => {
        if (v) {
          return !!v
        } else {
          return '解决方案不能为空!'
        }
      }],
      platform: true,
      android: "camera",
      ios: false,
      isShow: false,
      addpng: require("../../assets/add.png"),
      dialog1: false,
      codeValue: "",
      codeObj: ''
    };
  },
  created() {
    this.cordovash = this.$app();
    if (/iphone/i.test(navigator.userAgent)) {
      this.platform = true;
    } else if (/Android/i.test(navigator.userAgent)) {
      this.platform = false;
    }
  },
  async mounted() {
    await this.init();
  },
  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.listData = [];
      await this.listTypeFn();
      await this.getList()
      await this.getCurrentDate()
      await this.getCode()
    },
    listTypeFn() {
      this.headers = [
        { text: '序号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'xh' },
        { text: '问题描述', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wt', },
        { text: '填写日期', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'txsj' },
        { text: '单位类别', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wtfl' },
        { text: '操作', value: 'btns', align: 'center', class: 'bit-table-header', sortable: false }
      ]
    },
    async getList() {
      await this.$loading.show();
      let obj = {}
      if (this.grInfo.dqdwlb.indexOf('住建') == -1 &&
        this.grInfo.dqdwlb.indexOf('资规局') == -1 &&
        this.grInfo.dqdwlb.indexOf('行政审批局') == -1 &&
        this.grInfo.dqdwlb.indexOf('税务局') == -1 &&
        this.grInfo.dqdwlb.indexOf('公积金中心') == -1) {
        obj = {
          txrxh: this.grInfo.grxh,
          ywdyxh: 22315
        }
      } else {
        obj = {
          wtfl: this.grInfo.dqdwlb.indexOf('住建') == -1 ? this.grInfo.dqdwlb : '住建/房管局',
          ywdyxh: 22315
        }
      }
      this.$http.post("/wyd/findByParam", obj).then(async res => {
        this.listData = res;
        await this.$loading.hide();
      })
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
    goQuesDetail(item) {
      if (item) {
        this.$router.push(`/feedBack?xh=${item.xh}`)
      } else {
        this.$router.push(`/feedBack`)
      }
    },
    answer(item) {
      this.currentQues = item
      this.dialog = true
    },
    cancel() {
      this.currentQues = ''
      this.dialog = false
    },
    saveAnswer() {
      if (this.content) {
        this.$http.post('/wyd/saveYjjyDf', {
          "xh": this.currentQues.xh,
          "jdsj": this.currentDate,
          "jd": this.content,
        }).then(async res => {
          this.$message.success(`提交成功`);
          this.currentQues = ''
          this.dialog = false
          this.getList()
        })
      } else {
        this.$message.error('解决方案不能为空！')
      }
    },
    getCode() {
      this.$http.get("/dzzz/queryWeiXinEwm", {
      }).then((res) => {
        this.codeObj = ''
        if (res.length > 0) {
          this.codeObj = res[0];
          this.codeShow = true;
          this.timer = setTimeout(() => {
            if (this.timer) {
              clearTimeout(this.timer);
            }
            if (this.codeShow) {
              this.codeShow = false;
            }
          }, 5000)
        } else {
          if (this.grInfo.dqdwlb.indexOf('住建') == -1 &&
            this.grInfo.dqdwlb.indexOf('资规局') == -1 &&
            this.grInfo.dqdwlb.indexOf('行政审批局') == -1) {
            this.showCode = false
          }
        }
        this.codeShow = true;
      })
    },
		closeCodeFn(){
			if (this.timer) {
				clearTimeout(this.timer);
			}
			this.codeShow = false;
		},
    deleteCode() {
      this.$http.post("/dzzz/deleteWeiXinEwm", {
        wjxh: this.codeObj.wjxh
      }).then((res) => {

      })
    },
    /*eslint-disable*/
    closeYW() {
      this.isShow = false
    },
    takePhoto() {
      this.dialog1 = true;
    },
    //相册上传
    async uploadFile1(e) {
      this.dialog1 = false;
      let file = Array.from(e.target.files)[0];
      let reader = new FileReader();
      reader.readAsDataURL(file);
      const that = this;
      reader.onload = function () {
        that.codeValue = this.result;
        let img = new Image();
        img.src = that.codeValue;
        img.onload = async function () {
          if (that.codeObj) {
            await that.deleteCode()
          }
          await that.$bit.dealImage(that.codeValue, 1400, (imageData) => {
            that.$http
              .post("/dzzz/uploadWeiXinEwm", {
                erwm: imageData,
                wjmc: '微信群'
              })
              .then((res) => {
                if (res) {
                  that.dialog1 = false
                  that.isShow = false
                  that.getCode()
                  that.$message.success('上传成功!');
                }
                else {
                  that.$message.error(res.msg);
                }
              })
          })
        }
      }
    },
  }
}
</script>

<style lang="scss" scoped>
.code-div-1 {
  outline: 1px solid transparent;
  width: 50px;
  height: 50px;
  position: fixed;
  top: calc(50% - 115px);
  right: 16px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}
.code-div-2 {
  outline: 1px solid #ccc;
  width: 250px;
  height: 280px;
  position: fixed;
  top: calc(50% - 115px);
  right: 16px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}
.btn-div {
  margin-bottom: 5px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.l0 {
  letter-spacing: 0 !important;
}

.create-btn-div {
  position: fixed;
  right: 60px;
  bottom: 30px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.create-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #1976d2;
  color: #fff;
  width: 50px;
  height: 50px;
  border-radius: 2px;
  overflow: hidden;
  opacity: 1;
  position: relative;
  cursor: pointer;
  margin-top: 1px;
  font-size: 15px;
}

@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
    .l {
      width: 100%;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      flex-wrap: nowrap;
      padding: 0 8px;
      .search-input {
        flex: 2;
        margin-right: 10px;
        &.type {
          flex: 1;
        }
      }
    }
    .r {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: nowrap;
      padding: 0 8px;
      margin-bottom: 10px;
      .search-input {
        flex: 2;
        margin-right: 20px;
      }
    }
  }
}
@media screen and (max-width: 959px) {
  .search-div {
    .r {
      text-align: right;
    }
  }
}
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
</style>
