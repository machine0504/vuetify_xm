<template>
  <v-container>
    <v-text-field label="姓名" v-model="grqch"></v-text-field>
    <v-text-field label="身份证号码" v-model="Idcard"></v-text-field>
    <v-img v-if="imgSrc" :src="imgSrc"></v-img>
    <v-text-field label="options" v-model="options"></v-text-field>
		<bit-input v-model="testInput" label="测试"  :rules="[v => !!( v + '' ) || '不能为空',v => !!( v ) || '不能为空',]"></bit-input>
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="test1"
      >人脸测试</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="wxpay"
      >微信支付测试</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="test2"
      >二维码测试</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="test3"
      >分享测试</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="test4"
      >app更新及定位测试</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="test5"
      >commjs测试</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="test6"
      >alert定位111</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="test7"
      >alert定位2</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="test8"
      >人脸测试2</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="test9('aaa')"
      >人脸测试3</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="test10"
      >测试4</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="test11"
      >测试5</v-btn
    >
    <v-btn
      color="info"
      style="margin-right: 16px; margin-bottom: 12px"
      @click="ReadIDCard"
      >读卡测试</v-btn
    >
		<v-btn
		  color="success"
		  style="margin-right: 16px; margin-bottom: 12px"
		  @click="test12"
		  >测试12</v-btn
		>
		<v-btn
		  color="success"
		  style="margin-right: 16px; margin-bottom: 12px"
		  @click="test13"
		  >测试13</v-btn
		>
		<bit-pagenation :currentPage="2" :pageSize="20" :total="333" @sizeChange="sizeChange" @currentPageChange="currentPageChange"></bit-pagenation>
  </v-container>
</template>
<script>
/*eslint-disable*/
import axios from 'axios'
export default {
  data() {
    return {
      grqch: '',
      Idcard: '',
      options: "{'sycj':'mdm'}",
      testInput: "",
      appShow: true,
      dqCity: '',
      cityOpts: [],
      imgSrc: '',
      cellSpanOption: {
        bodyCellSpan: this.bodyCellSpan,
      },
      columns: [
        {
          field: 'qsc',
          key: 'lc',
          title: '楼层',
          align: 'center',
          fixed: 'left',
          width: 100,
        },
        {
          field: 'dy',
          key: 'dy',
          title: '单元',

          children: [
            {
              field: 'h1',
              key: 'h1',
              renderBodyCell: ({ row, column, rowIndex }) => {
                return this.fhRenderFn(row, column, rowIndex)
              },
            },
            {
              field: 'h2',
              key: 'h2',
              renderBodyCell: ({ row, column, rowIndex }) => {
                return this.fhRenderFn(row, column, rowIndex)
              },
            },
            {
              field: 'h3',
              key: 'h3',
              renderBodyCell: ({ row, column, rowIndex }) => {
                return this.fhRenderFn(row, column, rowIndex)
              },
            },
          ],
        },
      ],
      tableData: [],
      //
      //高拍仪
      http: null,
    }
  },
  created() {
    var vConsole = new window.VConsole()
  },
  methods: {
		sizeChange(e){
			console.log(e)
		},
		currentPageChange(e){
			console.log(e)
		},
    async ReadIDCard() {
      await this.$bit.sfzduka().then(res=>{
        console.log(res)
      }).catch(err=>{
        this.$message.error(err)
      })
    },
    async getConfigJson(callback) {
      this.dqCity = window.baseConfig.versionType
      let res = [
        {
          name: '北京市',
          sship: '117.60.146.227',
          sshport: '8443',
          testenv: {
            type: 'bj-test',
            h5apiurl: '',
            androidversion: '',
          },
          prodenv: {
            type: 'bj-prod',
            h5apiurl: '',
            androidversion: '',
          },
        },
        {
          name: '南京市',
          sship: '117.60.146.227',
          sshport: '8443',
          testenv: {
            type: 'nj-test',
            h5apiurl: '',
            androidversion: '',
          },
          prodenv: {
            type: 'nj-prod',
            h5apiurl: '',
            androidversion: '',
          },
        },
        {
          name: '宝鸡市',
          sship: '117.60.146.227',
          sshport: '8443',
          testenv: {
            type: 'bj-test',
            h5apiurl: 'http://113.200.250.16/ii-ui/',
            androidversion: '',
          },
          prodenv: {
            type: 'bj-prod',
            h5apiurl: 'http://113.200.250.16/ii-ui/',
            androidversion: '',
          },
        },
        {
          name: '盐城市',
          sship: '117.60.146.227',
          sshport: '8443',
          testenv: {
            type: 'yc-test',
            h5apiurl: '',
            androidversion: '',
          },
          prodenv: {
            type: 'yc-prod',
            h5apiurl: '',
            androidversion: '',
          },
        },
        {
          name: '连云港市',
          sship: '117.60.146.227',
          sshport: '8443',
          testenv: {
            type: 'lyg-test',
            h5apiurl: 'http://bdc.mylyg.cn/ii-ui',
            androidversion: '',
          },
          prodenv: {
            type: 'lyg-prod',
            h5apiurl: 'http://bdc.mylyg.cn/ii-ui',
            androidversion: '',
          },
        },
        {
          name: '北海市',
          sship: '180.142.131.11',
          sshport: '8443',
          testenv: {
            type: 'bh-test',
            h5apiurl: 'http://180.142.131.11:8080/ii-ui',
            androidversion: '',
          },
          prodenv: {
            type: 'bh-prod',
            h5apiurl: 'http://180.142.131.11:8080/ii-ui',
            androidversion: '',
          },
        },
        {
          name: '铜陵市',
          sship: '111.38.12.221',
          sshport: '8084',
          testenv: {
            type: 'tl-test',
            h5apiurl: 'http://ythtest.tlsbdc.cn:8080/ii-ui',
            androidversion: '',
          },
          prodenv: {
            type: 'tl-prod',
            h5apiurl: 'http://ythtest.tlsbdc.cn:8080/ii-ui',
            androidversion: '',
          },
        },
        {
          name: 'aws',
          sship: '172.31.3.230',
          sshport: '22022',
          devenv: {
            type: 'aws-test',
            h5apiurl: 'http://yth.bit-service.com:30999/ii-ui',
            androidversion:
              'http://yth.bit-service.com:30987/download/apk/version.json',
          },
          testenv: {
            type: 'aws-prod',
            h5apiurl: 'http://yth.bit-service.com:30997/ii-ui',
            androidversion:
              'http://yth.bit-service.com:30988/download/apk/version.json',
          },
        },
      ]
      res.forEach((val) => {
        for (let obj in val) {
          if (val[obj] && val[obj].type) {
            if (
              val[obj].type.split('-')[1] ==
              window.baseConfig.versionType.split('-')[1]
            ) {
              this.cityOpts.push({
                name: val.name,
                baseUrl: val[obj].h5apiurl,
                versionType: val[obj].type,
              })
            }
          }
        }
      })
      this.cityOpts.forEach((val) => {
        if (val.versionType == window.baseConfig.versionType) {
          this.dqCity = val.name
          alert(this.dqCity)
        }
      })
      await this.$loading.hide()
      if (callback) {
        callback()
      }
    },
    //更新APP
    async updateAppFn() {
      let _this = this
      if (window.cordova && !this.appShow) {
        //苹果不更新
        if (/(iPhone|iPad|iPod|iOS)/i.test(navigator.userAgent)) {
          this.appShow = true
          return
        }
        alert('进入cordova')
        document.addEventListener(
          'deviceready',
          () => {
            console.log('cordova初始化完成')
            window.cordova.getAppVersion
              .getVersionNumber()
              .then(async (version) => {
                //当前版本
                let _version = +(version + '').split('.').join('')
                this.dqversion = version
                console.log('获取当前版本成功：', version)
                await this.$http
                  .get(window.baseConfig.versionUrl, {
                    headers: { 'Cache-Control': 'no-cache' },
                  })
                  .then(async (response) => {
                    let res
                    if (typeof response == 'string') {
                      res = JSON.parse(response)
                    } else {
                      res = response
                    }
                    console.log('获取配置文件成功：', JSON.stringify(res))
                    this.updateData.name = res.name
                    this.updateData.version = +(res.version + '')
                      .split('.')
                      .join('')
                    this.fwversion = res.version
                    this.updateData.date = res.date
                    this.updateData.fileName = res.fileName
                    this.updateData.downUrl = res.downUrl
                    if (res.desc == '') {
                      this.updateData.desc = ['修复已知BUG']
                    }
                    console.log('版本对比：', _version, this.updateData.version)
                    this.$store.commit('appBar/setVersion', {
                      dqversion: this.dqversion,
                      fwversion: this.fwversion,
                    })
                    await this.$loading.hide()
                    if (_version < this.updateData.version) {
                      this.updateData.await = false
                      console.log('版本开始更新')
                      await this.delFile(this.updateData.fileName)
                    } else {
                      let timer = setTimeout(async () => {
                        clearTimeout(timer)
                        if (window.plugins && window.plugins.launchmyapp) {
                          window.plugins.launchmyapp.getLastIntent(
                            function (success) {
                              console.log(
                                '获取APP URL成功:',
                                JSON.stringify(success)
                              )
                              if (
                                success &&
                                success != undefined &&
                                success != 'undefined'
                              ) {
                                let toURL = ''
                                if (success.indexOf('bityth://') == 0) {
                                  toURL =
                                    decodeURIComponent(success).split(
                                      'bityth://'
                                    )[1]
                                  console.log('测试版本：', toURL)
                                } else if (
                                  success.indexOf('bityth-dev://') == 0
                                ) {
                                  toURL =
                                    decodeURIComponent(success).split(
                                      'bityth-dev://'
                                    )[1]
                                  console.log('开发版本：', toURL)
                                }
                                if (toURL.indexOf('bitscan') != -1) {
                                  console.log(
                                    'APP跳转的地址:',
                                    toURL.split('bitscan')[1]
                                  )
                                  _this.$bit.storage.setItem(
                                    '_topath',
                                    toURL.split('bitscan')[1]
                                  )
                                } else {
                                  console.log('APP不跳转')
                                }
                              }
                              _this.appShow = true
                              _this.test4()
                            },
                            function (err) {
                              console.log(
                                '获取APP URL失败:',
                                JSON.stringify(err)
                              )
                              _this.appShow = true
                              _this.test4()
                            }
                          )
                        } else {
                          _this.appShow = true
                          _this.test4()
                        }
                      }, 0)
                    }
                  })
                  .catch((err) => {
                    console.log('获取配置文件失败：', JSON.stringify(err))
                    alert('获取配置文件失败,请重新打开APP!')
                  })
              })
              .catch((err) => {
                console.log('获取版本失败：', JSON.stringify(err))
                alert('获取版本失败,请重新打开APP!')
              })
          },
          false
        )
      }
    },
    test1() {
      window.bitPlugins.bitKyc({
          grqch: this.grqch, //姓名
          zjhm: this.Idcard, //身份证号
          options: this.options,
        })
        .then((res) => {
          // if (res.msg == "活体核验成功") {
          //   this.$message.success("核验成功");
          // } else {
          //   this.$message.error(res.msg);
          // }
          alert(JSON.stringify(res))
          this.$message.success('核验成功')
        })
        .catch((err) => {
          this.$message.error(err)
        })
    },
    wxpay(){
      window.bitPlugins.wxPay().then(res=>{
        this.$message.success(res)
      }).catch(err=>{
        this.$message.error(err)
      })
    },
    test2() {
      window.bitPlugins
        .bitScan()
        .then((url) => {
          if (url.result.indexOf('bitscan') != -1) {
            if (this.$route.path == '/index') {
              this.$bit.router.replace(url.result.split('bitscan')[1])
            } else {
              this.$bit.storage.setItem(
                '_topath',
                url.result.split('bitscan')[1]
              )
              this.$bit.router.replace('/index')
            }
          } else {
            this.$confirm(url.result, [{ text: '好的' }])
          }
        })
        .catch((err) => {
          this.$message.error(err)
        })
    },
    test3() {
       this.$popPanel( '人脸识别未通过,补录现场照后可继续！1234', ( res ) => {
      	alert(JSON.stringify(res))
      } )
    },
    async test4() {
      await this.getConfigJson(async () => {
        if (window.cordova) {
          this.appShow = false
          await this.updateAppFn()
        }
      })
    },
    async test5() {
      let urlObj = {
        YWLX: '300001',
        XM: '张三',
        SXBM: 'LYGSXD',
        YWBH: '20210611000012',
        ZJHM: '320721199312111010',
      }
      this.$api
        .postAdi('yth-sdx-rlsb-post', {
          ...urlObj,
          RXZP: '1233',
          SBJG: 0,
        })
        .then(async (res1) => {
          alert(JSON.stringify(res1))
        })
      // await this.$bit.bitKycFn({sfsmrz:1},{grqch:this.grqch,zjhm:this.zjhm}).then(res=>{
      // 	alert(res.data.card_photo)
      // 	this.imgSrc = 'data:image/jpg;base64,'+res.data.card_photo;
      // }).catch(err=>{
      // 	alert(JSON.stringify(err))
      // })
    },
    test6() {
      alert(this.$bit.storage.getItem('amapLocation'))
    },
    async test7() {
      let config = {
        // ios配置
        locationTimeout: 10, // 定位Timeout(s)
        reGeocodeTimeout: 10, // 地址信息Timeout(s)
        iosAccuracy: 1000, // 精确度(m)
        distanceFilter: 10, // 连续定位最小位移(m)
        watchWithReGeocode: false, // 连续定位是否返回地址信息
        iosBackground: true, // 后台定位
        // android配置
        interval: 2000, // 连续定位时间间隔（ms）
        androidAccuracy: 1, // 精确度 0. Battery_Saving 1. Hight_Accuracy, 2. Device_Sensors
        needAddress: true, // 是否返回地址信息
      }
      await window.AmapLocation.getCurrentPosition(config, (res) => {
        alert(res.adCode + '')
      })
    },
    async test8() {
      this.$bit
        .bitKycFn({ sfsmrz: 1 }, { grqch: this.grqch, zjhm: this.Idcard })
        .then((res) => {})
        .catch((err) => {})
    },
    async test9(a) {
      await this.$bit.bitFaceSignUpload(
        '2021091300015',
        { sfsmrz: 1 },
        { grqch: '缪代旭', zjhm: '510311199505042334' }
      )
    },
    async test10() {},
    async test11() {
      let shareConfig1 = {
        config1: '坐落:',
        config2: '测试',
        config11: '业务编号:',
        config22: 2022070500041,
        config3: `请共有人使用APP应用扫描此二维码`,
      }
      this.$bit.shareCodeFn(
        shareConfig1,
        '/validatecode_qf',
        `ywbh=2022070500041&ywxh=15791&autofill=yd_syq`
      )
    },
		async test12(){
			console.log(this.testInput.replaceAll(' ',''))
		},
		async test13(){
			
		}
  },
}
</script>
