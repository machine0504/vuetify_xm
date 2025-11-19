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
      <div class="item-box">
        <div class="item" v-for="(item,index) in data.itemArr" :key="'item' + index" :style="index+1%4==0? 'margin-right:0':''" @click="tiaozhuan(item)">
          <div class="item-icon" :style="'background:url(' + item.bg + ') no-repeat center;'">
            <div class="icon">
              <img :width="item.width" :height="item.height" :src="item.icon" />
            </div>
          </div>
          <div class="item-text">
            <span>{{item.text}}</span>
          </div>
        </div>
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
import { BaoJi, Currency, Beihai, Yanan, YanCheng, TongLing, JiYuan,HePu } from '../common.js'
export default {
  data() {
    return {
      data: '',
      selectType: 1,
      city: window.baseConfig.versionType
    }
  },
  created() {
    if (this.city.indexOf('宝鸡') != -1) {
      this.data = BaoJi
    } else if (this.city.indexOf('合浦') != -1) {
      this.data = HePu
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
  methods: {
    changeType(type) {
      this.selectType = type
    },
    tiaozhuan(item) {
      if (!item.url) {
        this.$message.error('功能开发中！')
        return
      }
      if (item.url.indexOf('http') == -1) {
        window.open(this.$router.resolve({
          path: item.url
        }).href, '_self')
        return
      }
      const link = document.createElement('a')
      link.href = item.url
      link.target = '_self'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }
}
</script>
<style lang="scss" scoped>
@media screen and (min-width: 960px) {
  .head {
    width: 100%;
    height: 200px;
    background: url("./images/head-bg.png") no-repeat center;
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
    background: url("./images/main-bg.png") no-repeat center;
    padding: 60px 0 0 0;
    .item-box {
      width: 65%;
      display: flex;
      justify-content: flex-start;
      flex-wrap: wrap;
      margin: auto;
      .item {
        width: 270px;
        height: 190px;
        margin-bottom: 36px;
        margin-right: 36px;
        cursor: pointer;
        .item-icon {
          height: 150px;
          position: relative;
          .icon {
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            right: 0;
            margin: auto;
            height: 60px;
            width: 60px;
            background-color: #fff;
            border-radius: 4px 4px 4px 4px;
            display: flex;
            justify-content: center;
            align-items: center;
          }
        }
        .item-text {
          height: 40px;
          background-color: #fff;
          color: #333333;
          font-weight: bold;
          font-size: 14px;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      }
      .item:hover {
        animation: jello 1.5s linear infinite;
      }
      @keyframes jello {
        0%,
        11.1%,
        100% {
          -webkit-transform: translateZ(0);
          transform: translateZ(0);
        }
        22.2% {
          -webkit-transform: skewX(-12.5deg) skewY(-12.5deg);
          transform: skewX(-12.5deg) skewY(-12.5deg);
        }
        33.3% {
          -webkit-transform: skewX(6.25deg) skewY(6.25deg);
          transform: skewX(6.25deg) skewY(6.25deg);
        }
        44.4% {
          -webkit-transform: skewX(-3.125deg) skewY(-3.125deg);
          transform: skewX(-3.125deg) skewY(-3.125deg);
        }
        55.5% {
          -webkit-transform: skewX(1.5625deg) skewY(1.5625deg);
          transform: skewX(1.5625deg) skewY(1.5625deg);
        }
        66.6% {
          -webkit-transform: skewX(-0.78125deg) skewY(-0.78125deg);
          transform: skewX(-0.78125deg) skewY(-0.78125deg);
        }
        77.7% {
          -webkit-transform: skewX(0.390625deg) skewY(0.390625deg);
          transform: skewX(0.390625deg) skewY(0.390625deg);
        }
        88.8% {
          -webkit-transform: skewX(-0.1953125deg) skewY(-0.1953125deg);
          transform: skewX(-0.1953125deg) skewY(-0.1953125deg);
        }
      }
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
    background: url("./images/head-bg.png") no-repeat center;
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
    background: url("./images/main-bg.png") no-repeat center;
    padding: 40px 0 0 0;
    .item-box {
      width: 90%;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      margin: auto;
      .item {
        width: 170px;
        height: 170px;
        margin-bottom: 24px;
        cursor: pointer;
        .item-icon {
          height: 130px;
          position: relative;
          .icon {
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            right: 0;
            margin: auto;
            height: 50px;
            width: 50px;
            background-color: #fff;
            border-radius: 4px 4px 4px 4px;
            display: flex;
            justify-content: center;
            align-items: center;
          }
        }
        .item-text {
          height: 40px;
          background-color: #fff;
          color: #333333;
          font-weight: bold;
          font-size: 14px;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      }
      .item:hover {
        animation: jello 1.5s linear infinite;
      }
      @keyframes jello {
        0%,
        11.1%,
        100% {
          -webkit-transform: translateZ(0);
          transform: translateZ(0);
        }
        22.2% {
          -webkit-transform: skewX(-12.5deg) skewY(-12.5deg);
          transform: skewX(-12.5deg) skewY(-12.5deg);
        }
        33.3% {
          -webkit-transform: skewX(6.25deg) skewY(6.25deg);
          transform: skewX(6.25deg) skewY(6.25deg);
        }
        44.4% {
          -webkit-transform: skewX(-3.125deg) skewY(-3.125deg);
          transform: skewX(-3.125deg) skewY(-3.125deg);
        }
        55.5% {
          -webkit-transform: skewX(1.5625deg) skewY(1.5625deg);
          transform: skewX(1.5625deg) skewY(1.5625deg);
        }
        66.6% {
          -webkit-transform: skewX(-0.78125deg) skewY(-0.78125deg);
          transform: skewX(-0.78125deg) skewY(-0.78125deg);
        }
        77.7% {
          -webkit-transform: skewX(0.390625deg) skewY(0.390625deg);
          transform: skewX(0.390625deg) skewY(0.390625deg);
        }
        88.8% {
          -webkit-transform: skewX(-0.1953125deg) skewY(-0.1953125deg);
          transform: skewX(-0.1953125deg) skewY(-0.1953125deg);
        }
      }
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
