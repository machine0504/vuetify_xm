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
      <div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
            <bit-input v-model="wjmc" class="search-input"  label="关键字"  auto-grow  ></bit-input>
              <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
                  <v-icon  size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                  搜索
              </v-btn>
					</div>
					
				</div>
			</div>
      <div class="flex" v-if="total>0">
        <v-col cols="12" sm="12" md="8" lg="8" v-if="!isLoad">
          <v-data-table :headers="headers" :items="listData" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort class="elevation-1" no-data-text="暂无数据">
            <!-- 自定义行模板，支持桌面端和移动端 -->
            <template v-slot:item="{ item }">
              <tr v-if="$vuetify.breakpoint.mdAndUp">
                <td>{{item.wjmc}}</td>
                <td class="text-right">
                  <v-icon @click="fileExport(item)" style="width: 10px; margin-top: 1.5px;margin-right:20px; cursor: pointer;">mdi-download</v-icon>
                  <span>{{item.sxrq}}</span>
                </td>
              </tr>
              <tr v-else>
                <td colspan="2">
                  <div class="mobile-item">
                    <div class="mobile-title">
                      <span>{{item.wjmc}}</span>
                      <v-icon @click="fileExport(item)" color="primary" class="mobile-download-icon">mdi-download</v-icon>
                    </div>
                    <div class="mobile-date">{{item.sxrq}}</div>
                  </div>
                </td>
              </tr>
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
    <div class="side-box" v-if="city.indexOf('铜陵') == -1">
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
import { BaoJi, Currency, Beihai, Yanan, YanCheng, TongLing, JiYuan, HePu } from '../common.js'
export default {
  name: "Editor",
  data() {
    return {
      data: '',
      selectType: 1,
      city: window.baseConfig.versionType,
      isLoad: false,
      listData: [],
      headers: [
        // {
        //   text: "资料下载", align: 'left', value: "wjmc"
        // },
        // {
        //   text: "更新时间", align: 'right', value: "sxrq"
        // }
      ],
      pageSize: 30,
      currpageno: 1,
      total: 0,
      pageTotal: 0,
      page: 1,
      wjmc:'',
      llywmc:''
    }
  },
  created() {
    this.llywmc=this.$route.query.llywmc
    this.headers=[
        {
          text: this.llywmc, align: 'left', value: "wjmc"
        },
        {
          text: "更新时间", align: 'right', value: "sxrq"
        }
    ]
    if (this.city.indexOf('宝鸡') != -1) {
      this.data = BaoJi
    } else if (this.city.indexOf('北海') != -1&&this.city.indexOf('合浦') == -1) {
      this.data = Beihai
    } else if (this.city.indexOf('合浦') != -1){
      this.data=HePu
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
        //搜索时点击的方法
    searchDataFn(){
        this.getTableList()
    },
    changeType(type) {
      this.selectType = type
    },
    timeCheck(time) {
        var date = new Date(time).toJSON();
        var newDate = new Date(+new Date(date) + 8 * 3600 * 1000).toISOString().replace(/T/g, ' ').replace(/\.[\d]{3}Z/, '');
        return newDate
    },
    //获取表格列表
    getTableList() {
      this.$loading.show()
      this.isLoad = true
      this.$http.post('/file/file/file/list',{
          llywmc:this.llywmc,
          currpageno:this.currpageno,
          pagesize:this.pageSize,
          wjmc:this.wjmc
      }).then(res => {
        if(res.rows.length>0){
            this.listData = res.rows.map(item => {
                item.sxrq = this.timeCheck(item.sxrq)
                return item
            })
        }else{
          this.$confirm('暂未查询到数据!',[{
            text:'知道了',
          }])
        }
        this.pageTotal = res.pageTotal
        this.total = res.total
        this.isLoad = false
        this.$loading.hide()
      })
    },
    async fileExport(item) {
      try {
        this.$loading.show()
        let filetype = item.wjbm
        let filename = item.wjmc
        let data = await this.$http.get('/file/file/file/download/path?path=' + item.zjlj)
        
        // 检测设备类型和浏览器
        const userAgent = navigator.userAgent
        const isIOS = /iPad|iPhone|iPod/.test(userAgent)
        const isAndroid = /Android/.test(userAgent)
        const isSafari = /Safari/.test(userAgent) && !/Chrome/.test(userAgent)
        const isChrome = /Chrome/.test(userAgent)
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent)
        const isTablet = /iPad|Android/i.test(userAgent) && window.innerWidth >= 768
        
        let mimeType = ''
        let fileExtension = ''
        
        if (filetype == 'xls' || filetype == 'xlsx') {
          mimeType = 'application/vnd.ms-excel'
          fileExtension = '.' + filetype
        } else if (filetype == 'pdf') {
          mimeType = 'application/pdf'
          fileExtension = '.pdf'
        } else if (filetype == 'doc' || filetype == 'docx') {
          mimeType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
          fileExtension = '.' + filetype
        } else {
          mimeType = 'application/octet-stream'
          fileExtension = '.' + filetype
        }
        
        let byteString = atob(data.data)
        let arrayBuffer = new ArrayBuffer(byteString.length)
        let intArray = new Uint8Array(arrayBuffer)
        for (let i = 0; i < byteString.length; i++) {
          intArray[i] = byteString.charCodeAt(i)
        }
        
        let blob = new Blob([intArray], { type: mimeType })
        let objectUrl = URL.createObjectURL(blob)
        
        // 针对不同设备和浏览器使用不同的下载策略
        if (isIOS && isSafari) {
          // iOS Safari 特殊处理
          const reader = new FileReader()
          reader.onload = function() {
            const dataUrl = reader.result
            const newWindow = window.open()
            newWindow.document.write(`
              <html>
                <head><title>${filename + fileExtension}</title></head>
                <body>
                  <h3>请长按下方链接选择下载</h3>
                  <a href="${dataUrl}" download="${filename + fileExtension}">${filename + fileExtension}</a>
                </body>
              </html>
            `)
          }
          reader.readAsDataURL(blob)
        } else if (isMobile || isTablet) {
          // 移动设备和平板设备通用处理
          let aLink = document.createElement('a')
          aLink.style.display = 'none'
          aLink.href = objectUrl
          aLink.download = filename + fileExtension
          aLink.target = '_blank'
          aLink.rel = 'noopener noreferrer'
          
          // 添加到DOM中
          document.body.appendChild(aLink)
          
          // 使用用户交互触发下载
          const clickEvent = new MouseEvent('click', {
            view: window,
            bubbles: true,
            cancelable: true
          })
          
          setTimeout(() => {
            aLink.dispatchEvent(clickEvent)
            
            // 如果直接下载失败，尝试其他方式
            setTimeout(() => {
              if (isAndroid) {
                // Android设备尝试新窗口下载
                const newWindow = window.open(objectUrl, '_blank')
                if (!newWindow) {
                  // 如果弹窗被阻止，提供手动下载提示
                  this.$confirm('下载链接已准备就绪，请点击确定后手动下载', [{
                    text: '确定',
                    callback: () => {
                      window.location.href = objectUrl
                    }
                  }])
                }
              } else {
                // 其他移动设备提供手动下载选项
                this.$confirm('如果文件没有自动下载，请点击确定手动下载', [{
                  text: '确定',
                  callback: () => {
                    window.open(objectUrl, '_blank')
                  }
                }])
              }
            }, 1000)
            
            // 清理资源
            setTimeout(() => {
              try {
                document.body.removeChild(aLink)
                URL.revokeObjectURL(objectUrl)
              } catch (e) {
                console.log('清理资源时出错:', e)
              }
            }, 5000)
          }, 100)
        } else {
          // 桌面设备标准处理
          let aLink = document.createElement('a')
          aLink.style.display = 'none'
          aLink.href = objectUrl
          aLink.download = filename + fileExtension
          
          document.body.appendChild(aLink)
          aLink.click()
          
          setTimeout(() => {
            document.body.removeChild(aLink)
            URL.revokeObjectURL(objectUrl)
          }, 1000)
        }
        
        this.$loading.hide()
        
        // 成功提示
        this.$confirm('文件下载已开始!', [{
          text: '确定'
        }])
        
      } catch (error) {
        this.$loading.hide()
        console.error('下载失败:', error)
        this.$confirm('下载失败，请重试!', [{
          text: '确定'
        }])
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

/* 移动端样式 */
.mobile-item {
  padding: 16px 12px;
  border-bottom: 1px solid #e0e0e0;
}

.mobile-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 16px;
  font-weight: 500;
}

.mobile-download-icon {
  cursor: pointer;
  padding: 12px;
  border-radius: 50%;
  background-color: #f5f5f5;
  min-width: 44px;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-download-icon:hover {
  background-color: #e3f2fd;
}

.mobile-download-icon:active {
  background-color: #bbdefb;
}

.mobile-date {
  color: #666;
  font-size: 14px;
}

/* 确保移动端表格行的点击区域 */
@media screen and (max-width: 959px) {
  ::v-deep .v-data-table tbody tr {
    border-bottom: none !important;
  }
  
  ::v-deep .v-data-table tbody td {
    padding: 0 !important;
    border-bottom: none !important;
  }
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
    .search-div {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: nowrap;
      flex-direction: column;
      margin-top: 6px;
      .r {
        width: 80%;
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
    .search-div {
      margin-top: 6px;
      .r {
        text-align: right;
      }
    }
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