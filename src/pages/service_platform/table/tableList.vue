<template>
  <v-container fluid style="padding:0">
    <header class="head">
      <div class="head-box">
        <img :src="data.logo" v-if="data.logo" style="border-radius:50%" />
        <div class="title-box">
          <p class="title-en">SERVICE PLATFORM</p>
          <p class="title-cn">{{data.title? data.title:city+'房屋交易监管和服务平台'}}</p>
        </div>
      </div>
    </header>
    <section class="section">
      <div class="flex">
        <v-col cols="12" sm="12" md="8" lg="8" v-if="!isLoad">
          <v-data-table :headers="headers" :items="listData" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort class="elevation-1" no-data-text="暂无数据">
            <template v-slot:item.dateString="{ item }">
              <v-icon @click="fileExport(item)" style="width: 10px; margin-top: 1.5px;margin-right:20px;">mdi-download</v-icon>
              <span>{{item.dateString}}</span>
            </template>
          </v-data-table>
          <div class="flex-r">
            <div class="ml btn" @click="first">首页</div>
            <div class="ml btn" @click="prev">上一页</div>
            <div class="ml btn" @click="next">下一页</div>
            <div class="ml btn" @click="last">尾页</div>
            <span class="ml-x">总共&nbsp;&nbsp;{{pageTotal}}&nbsp;&nbsp;页</span>
            <div class="ml-30 flex1"><span>转到第&nbsp;&nbsp; </span>
              <bit-input v-model="page" hint='' style="width:50px;"></bit-input><span>&nbsp;&nbsp;页</span>
            </div>
            <div class="ml btn" @click="tiaozhuan">跳转</div>
          </div>
        </v-col>
      </div>
    </section>
    <div class="side-box">
      <div class="side-left">
        <img width="76" height="76" :src="selectType==1? data.codeApp:data.codeGzh" />
        <p>{{selectType==1?'扫码下载APP':'扫码关注公众号'}}</p>
      </div>
      <div class="side-right">
        <img width="32" height="32" :src="selectType==1?data.appSelect:data.app" @click="changeType(1)" />
        <div class="line"></div>
        <img width="32" height="32" :src="selectType==2?data.gzhSelect:data.gzh" @click="changeType(2)" />
      </div>
    </div>
    <footer class="foot">
      <div class="f-flex">
        <p v-if="data.zhuguan">主管：{{data.zhuguan}}</p>
        <p v-if="data.zhuban">主办：{{data.zhuban}}</p>
      </div>
      <div class="f-flex">
        <p v-if="data.beian">备案号：<a href="https://beian.miit.gov.cn/#/Integrated/index" target="_blank">{{data.beian}}</a></p>
        <p v-if="data.contactAddress">联系地址：{{data.contactAddress}}</p>
      </div>
      <div class="f-flex">
        <p>技术支持：西安必特思维软件有限公司</p>
      </div>
    </footer>
  </v-container>
</template>
<script>
import { BaoJi, Currency, Beihai, Yanan, YanCheng, TongLing, JiYuan } from '../common.js'
export default {
  name: "Editor",
  data() {
    return {
      data: '',
      selectType: 1,
      city: window.baseConfig.versionType,
      isLoad: false,
      allData: [],
      listData: [],
      headers: [
        {
          text: "资料下载", align: 'left', value: "fileName"
        },
        {
          text: "更新时间", align: 'right', value: "dateString"
        }
      ],
      pageSize: 30,
      currpageno: 1,
      total: 0,
      pageTotal: 0,
      page: 1
    }
  },
  created() {
    if (this.city.indexOf('宝鸡') != -1) {
      this.data = BaoJi
    } else if (this.city.indexOf('北海') != -1) {
      this.data = Beihai
    } else if (this.city.indexOf('延安') != -1) {
      this.data = Yanan
    } else if (this.city.indexOf('盐城') != -1) {
      this.data = YanCheng
    } else if (this.city.indexOf('铜陵') != -1) {
      this.data = TongLing
    } else if (this.city.indexOf('济源') != -1) {
      this.data = JiYuan
    } else {
      this.data = Currency
    }
  },
  mounted() {
    this.getTableList()
  },
  methods: {
    changeType(type) {
      this.selectType = type
    },
    //获取表格列表
    getTableList() {
      this.$loading.show()
      this.isLoad = true
      this.$http.get('/file/file/file/list?sm=表格下载文件上传').then(res => {
        this.allData = res
        this.pageTotal = Math.ceil(this.allData.length / this.pageSize)
        this.listData = this.allData.slice(this.pageSize * this.currpageno - this.pageSize, this.pageSize * this.currpageno)
        this.isLoad = false
        this.$loading.hide()
      })
    },
    async fileExport(item) {
      let filetype = item.suffix
      let filename = item.fileName
      let data = await this.$http.get('/file/file/file/download/path?path=' + item.path)
      if (filetype == 'xls' || filetype == 'xlsx') {
        let byteString = atob(data.data); //base64 解码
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
        aLink.download = filename + '.' + filetype;//新添加的  尝试
        aLink.href = objectUrl;
        aLink.click()
        // document.body.removeChild(aLink)
      } else if (filetype == 'pdf') {
        let byteString = atob(data.data);
        let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
        let intArray = new Uint8Array(arrayBuffer); //创建视图
        for (let i = 0; i < byteString.length; i++) {
          intArray[i] = byteString.charCodeAt(i);
        }
        let blob = new Blob([intArray], { type: 'application/pdf;charset=UTF-8' })
        let objectUrl = URL.createObjectURL(blob);
        let aLink = document.createElement('a');//新添加的  尝试
        let evt = document.createEvent("HTMLEvents");
        evt.initEvent("click", true, true);
        aLink.download = filename;//新添加的  尝试
        aLink.href = objectUrl;
        aLink.click()

      } else if (filetype == 'doc' || filetype == 'docx') {
        let byteString = atob(data.data);
        let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
        let intArray = new Uint8Array(arrayBuffer); //创建视图
        for (let i = 0; i < byteString.length; i++) {
          intArray[i] = byteString.charCodeAt(i);
        }
        let blob = new Blob([intArray], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' })
        let objectUrl = URL.createObjectURL(blob);
        let aLink = document.createElement('a');//新添加的  尝试
        let evt = document.createEvent("HTMLEvents");
        evt.initEvent("click", true, true);
        aLink.download = filename;//新添加的  尝试
        aLink.href = objectUrl;
        aLink.click()
      }
    },
    first() {
      if (this.currpageno == 1) {
        return
      }
      this.currpageno = 1
      this.getTableList()
    },
    prev() {
      if (this.currpageno == 1) {
        return
      }
      this.currpageno--
      this.getTableList()
    },
    next() {
      if (this.currpageno == this.pageTotal) {
        return
      }
      this.currpageno++
      this.getTableList()
    },
    last() {
      if (this.currpageno == this.pageTotal) {
        return
      }
      this.currpageno = this.pageTotal
      this.getTableList()
    },
    tiaozhuan() {
      this.currpageno = this.page || 1
      this.getTableList()
    }
  },
};
</script>
<style lang="scss" scoped>
.flex1 {
  display: flex;
  align-items: center;
}
::v-deep .v-data-table th {
  font-size: 18px !important;
}
@media screen and (min-width: 960px) {
  .head {
    width: 100%;
    height: 200px;
    background: url("../baoji/images/head-bg.png") no-repeat center;
    user-select: none;
    .head-box {
      width: 65%;
      display: flex;
      justify-content: flex-start;
      flex-wrap: nowrap;
      margin: auto;
      padding-top: 30px;
      img {
        width: 100px;
        height: 100px;
      }
      .title-box {
        height: 100px;
        display: flex;
        justify-content: space-between;
        flex-direction: column;
        margin-left: 20px;
        padding-bottom: 5px;
        .title-en {
          font-size: 30px;
          line-height: 36px;
          font-weight: 400;
          color: #ffffff;
          margin-bottom: 0px;
          letter-spacing: 3px;
        }
        .title-cn {
          font-size: 35px;
          line-height: 48px;
          font-weight: bold;
          color: #ffffff;
          letter-spacing: 5px;
          margin-bottom: 0px;
        }
      }
    }
  }

  .section {
    width: 100%;
    min-height: calc(100vh - 350px);
    padding: 20px 0 0 0;
    .flex {
      display: flex;
      justify-content: center;
    }
    .txt {
      cursor: pointer;
    }
    .txt:hover {
      color: red;
      text-decoration: underline;
    }
    .flex-r {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      margin-top: 20px;
      font-size: 15px;
    }
    .btn {
      border: 1px solid #dddddd;
      border-radius: 4px 4px 4px 4px;
      padding: 5px 15px;
      cursor: pointer;
    }
    .ml {
      margin-left: 5px;
    }
    .ml-x {
      margin-left: 30px;
    }
    .ml-30 {
      margin-left: 30px;
    }
  }

  .side-box {
    position: fixed;
    right: 5%;
    bottom: 10%;
    width: 190px;
    height: 130px;
    background-color: #fff;
    display: flex;
    .side-left {
      width: 130px;
      height: 130px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0 14px 0;
      border-right: 1px solid #dcdcdc;
      p {
        color: #333333;
        font-size: 12px;
        margin-bottom: 0;
      }
    }
    .side-right {
      width: 60px;
      height: 130px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 17px 0 16px 0;
      .line {
        width: 30px;
        height: 0px;
        border: 1px solid #dcdcdc;
      }
      img {
        cursor: pointer;
      }
    }
  }

  .foot {
    width: 100%;
    height: 150px;
    box-sizing: border-box;
    background: #d8d6d6;
    padding-top: 27px;
    .f-flex {
      width: 65%;
      margin: auto;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 15px;
      p {
        text-align: center;
        color: #333333;
        font-weight: 400;
        font-size: 16px;
        margin-right: 20px;
        margin-bottom: 0;
      }
    }
  }
}
@media screen and (max-width: 959px) {
  .head {
    width: 100%;
    height: 150px;
    background: url("../baoji/images/head-bg.png") no-repeat center;
    user-select: none;
    .head-box {
      width: 90%;
      display: flex;
      justify-content: flex-start;
      flex-wrap: nowrap;
      margin: auto;
      padding-top: 30px;
      img {
        width: 75px;
        height: 75px;
      }
      .title-box {
        height: 75px;
        display: flex;
        justify-content: space-between;
        flex-direction: column;
        margin-left: 20px;
        padding-bottom: 5px;
        .title-en {
          font-size: 18px;
          line-height: 18px;
          font-weight: 400;
          color: #ffffff;
          margin-bottom: 0px;
          letter-spacing: 3px;
        }
        .title-cn {
          font-size: 24px;
          font-weight: bold;
          line-height: 28px;
          color: #ffffff;
          letter-spacing: 5px;
          margin-bottom: 0px;
          margin-top: 5px;
        }
      }
    }
  }

  .section {
    width: 100%;
    min-height: calc(100vh - 300px);
    padding: 20px 0 0 0;
    .flex {
      display: flex;
      justify-content: center;
    }
    .txt {
      cursor: pointer;
    }
    .txt:hover {
      color: red;
      text-decoration: underline;
    }
    .flex-r {
      display: flex;
      justify-content: flex-start;
      flex-wrap: wrap;
      align-items: center;
      margin-top: 20px;
      font-size: 15px;
    }
    .btn {
      border: 1px solid #dddddd;
      border-radius: 4px 4px 4px 4px;
      padding: 5px 15px;
      cursor: pointer;
    }
    .ml {
      margin-left: 5px;
    }
    .ml-x {
      margin-left: 10px;
    }
    .ml-30 {
      margin-left: 30px;
    }
  }

  .side-box {
    position: fixed;
    right: 5%;
    bottom: 10%;
    width: 190px;
    height: 130px;
    background-color: #fff;
    display: flex;
    .side-left {
      width: 130px;
      height: 130px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0 14px 0;
      border-right: 1px solid #dcdcdc;
      p {
        color: #333333;
        font-size: 12px;
        margin-bottom: 0;
      }
    }
    .side-right {
      width: 60px;
      height: 130px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 17px 0 16px 0;
      .line {
        width: 30px;
        height: 0px;
        border: 1px solid #dcdcdc;
      }
      img {
        cursor: pointer;
      }
    }
  }

  .foot {
    width: 100%;
    height: 150px;
    box-sizing: border-box;
    background: #d8d6d6;
    padding-top: 18px;
    p {
      text-align: center;
      margin-bottom: 5px;
      color: #333333;
      font-weight: 400;
      font-size: 14px;
    }
  }
}
</style>