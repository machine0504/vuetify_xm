<template>
  <v-container fluid style="padding:0">
    <header class="head">
      <div class="head-box">
        <img width="100" height="100" src="./images/LOGO.png" />
        <div class="title-box">
          <p class="title-en">service platform</p>
          <p class="title-cn">宝鸡市不动产公共服务平台</p>
        </div>
      </div>
    </header>
    <section class="section">
      <div class="item-box">
        <div class="item" v-for="(item,index) in itemArr" :key="'item' + index" :style="index+1%4==0? 'margin-right:0':''" @click="tiaozhuan(item.url)">
          <div class="item-icon" :style="'background:url(' + item.bg + ') no-repeat center;'">
            <div class="icon">
              <img :width="item.width" :height="item.height" :src="item.icon" />
            </div>
          </div>
          <div class="item-text">{{item.text}}</div>
        </div>
      </div>
    </section>
    <div class="side-box">
      <div class="side-left">
        <img width="76" height="76" :src="selectType==1?codeApp:codeGzh" />
        <p>{{selectType==1?'扫码下载APP':'扫码关注公众号'}}</p>
      </div>
      <div class="side-right">
        <img width="32" height="32" :src="selectType==1?appSelect:app" @click="changeType(1)" />
        <div class="line"></div>
        <img width="32" height="32" :src="selectType==2?gzhSelect:gzh" @click="changeType(2)" />
      </div>
    </div>
    <footer class="foot">
      <p>主管：宝鸡市自然资源和规划局<span>主办：宝鸡市不动产登记中心</span></p>
      <p>备案号：<a href="https://beian.miit.gov.cn/#/Integrated/index" target="_blank">陕ICP备17010090号-1</a><span>联系地址：陕西省宝鸡市金台区陈仓园市民中心</span></p>
      <p>技术支持：西安必特思维软件有限公司</p>
    </footer>
  </v-container>
</template>
<script>
import BaoJi from '../common.js'
export default {
  data() {
    return {
      itemArr: [
        {
          bg: require('./images/m1.png'),
          text: '互联网+一体化登陆',
          icon: require('./images/i1.png'),
          width: 36,
          height: 36
        },
        {
          bg: require('./images/m2.png'),
          text: '商品房网上备案系统登陆',
          icon: require('./images/i2.png'),
          width: 36,
          height: 36,
          url: 'http://61.185.68.162/ytt/'
        },
        {
          bg: require('./images/m3.png'),
          text: '公示公告',
          icon: require('./images/i3.png'),
          width: 28,
          height: 36,
          url: 'http://61.185.68.162/info1.asp?channel=%B9%AB%CA%BE%B9%AB%B8%E6'
        },
        {
          bg: require('./images/m4.png'),
          text: '表格下载',
          icon: require('./images/i4.png'),
          width: 33,
          height: 34,
          url: 'http://61.185.68.162/info1.asp?channel=%B1%ED%B8%F1%CF%C2%D4%D8'
        },
        {
          bg: require('./images/m5.png'),
          text: '业务进度查询',
          icon: require('./images/i5.png'),
          width: 27,
          height: 30,
          url: 'http://61.185.68.162/bit-xxzs/xxzs/chax/bzjgcx.asp'
        },
        {
          bg: require('./images/m6.png'),
          text: '预售合同查询',
          icon: require('./images/i6.png'),
          width: 24,
          height: 30,
          url: 'http://61.185.68.162/bit-xxzs/xxzs/chax/qfqychaxun.asp'
        },
        {
          bg: require('./images/m7.png'),
          text: '现售合同查询',
          icon: require('./images/i7.png'),
          width: 24,
          height: 30,
          url: 'http://61.185.68.162/bit-xxzs/xxzs/chax/xfqychaxun.asp'
        },
        {
          bg: require('./images/m8.png'),
          text: '预售项目查询',
          icon: require('./images/i8.png'),
          width: 29,
          height: 28,
          url: 'http://61.185.68.162/bit-xxzs/xmlpzs/webissue.asp'
        },
      ],
      app: require('./images/app.png'),
      appSelect: require('./images/app-select.png'),
      gzh: require('./images/gzh.png'),
      gzhSelect: require('./images/gzh-select.png'),
      codeGzh: require('./images/code-gzh.png'),
      codeApp: require('./images/code-app.png'),
      selectType: 1
    }
  },
  methods: {
    changeType(type) {
      this.selectType = type
    },
    tiaozhuan(url) {
      if (!url) {
        return
      }
      const link = document.createElement('a')
      link.href = url
      link.target = '_blank'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }
}
</script>
<style lang="scss" scoped>
.head {
  width: 100%;
  height: 300px;
  background: url("./images/head-bg.png") no-repeat center;
  user-select: none;
  .head-box {
    width: 65%;
    display: flex;
    justify-content: flex-start;
    flex-wrap: nowrap;
    margin: auto;
    padding-top: 60px;
    .title-box {
      height: 100px;
      display: flex;
      justify-content: space-between;
      flex-direction: column;
      margin-left: 20px;
      padding-bottom: 5px;
      .title-en {
        font-size: 36px;
        line-height: 36px;
        font-weight: 400;
        color: #ffffff;
        margin-bottom: 0px;
        letter-spacing: 3px;
      }
      .title-cn {
        font-size: 48px;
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
  min-height: calc(100vh - 500px);
  background: url("./images/main-bg.png") no-repeat center;
  padding: 60px 0 200px 0;
  .item-box {
    width: 65%;
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
    margin: auto;
    .item {
      width: 268px;
      height: 190px;
      margin-right: 36px;
      margin-bottom: 36px;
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
        line-height: 40px;
        text-align: center;
        color: #333333;
        font-weight: bold;
        font-size: 14px;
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
  right: 30px;
  bottom: 150px;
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
  height: 200px;
  background: #d8d6d6;
  padding-top: 54px;
  p {
    text-align: center;
    margin-bottom: 15px;
    color: #333333;
    font-weight: 400;
    font-size: 16px;
    span {
      margin-left: 20px;
    }
  }
}
</style>
