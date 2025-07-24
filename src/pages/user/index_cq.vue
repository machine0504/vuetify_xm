<template>
  <div class="content">
    <div>
      <v-img :src="topImg" width="100%" :height="$bit.deviceType == 'PC'?'200px':'180px'"></v-img>
    </div>
    <div class="content_ren">
      <v-img src="../../assets/cq/user_page_ren.svg" width="70px" height="70px"></v-img>
    </div>
    <div class="content_grqch">
      <span>{{grInfo.grqch}}</span>
    </div>
    <div class="content_dwlb">
      <span>{{ dwlb }}</span>
    </div>
    <v-list shaped>
      <v-list-item-group color="primary">
        <v-list-item v-for="(item, i) in items" :key="i" :to="item.to">
          <v-list-item-icon>
            <v-icon v-text="item.icon" :color="versionType.indexOf('宝鸡')==-1?'info':'#66A077'"></v-icon>
          </v-list-item-icon>
          <v-list-item-content v-if="item.text === '退出登录'" @click="logout">
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
          <v-list-item-content v-else-if="item.text === '账号注销'" @click="deregister">
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
          <v-list-item-content v-else>
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item v-if="cordova && dqversion">
          <v-list-item-icon>
            <v-icon color="info">mdi-copyright</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title v-if="dqversion < fwversion">{{
              dqversion + '→' + fwversion
            }}</v-list-item-title>
            <v-list-item-title v-else>{{ dqversion }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list-item-group>
    </v-list>
  </div>
</template>
<script>
export default {
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      dwlb: '',
      items: [],
      dqversion: '',
      fwversion: '',
      cordova: '',
      versionType: window.baseConfig.versionType,
      topImg: require('../../assets/cq/user_page_bg.svg')
    }
  },
  created() {
    console.log(555666777888)
    this.$emit('dqbotval', 2)
    //给app.vue传递值表示是新版界面 
    this.$emit('newpage', true)
    this.grInfo.grqch = this.$bit.desensitizeName(this.grInfo.grqch);
    if (this.versionType.indexOf('宝鸡') != -1) {
      if (this.$bit.deviceType == 'PC') {
        this.topImg = require('../../assets/cq/bj_user_page_bg_pc.svg')
      } else {
        this.topImg = require('../../assets/cq/bj_user_page_bg.svg')
      }
    } else {
      if (this.$bit.deviceType == 'PC') {
        this.topImg = require('../../assets/cq/user_page_bg_pc.svg')
      }
    }
    this.dwlb =
      this.grInfo.dqdwlb.indexOf('消费者') !== -1
        ? '游客'
        : this.grInfo.dqdwlb.indexOf('有房家庭') !== -1
          ? '个人'
          : this.grInfo.dqdwlb.indexOf('有房单位') !== -1
            ? '购房企业和有房企业'
            : this.grInfo.dqdwlb.indexOf('住建/房管') !== -1
              ? '住建/房管局'
              : this.grInfo.dqdwlb.indexOf('权籍调查企业') !== -1
                ? '权调企业'
                : this.grInfo.dqdwlb
    this.dqversion = this.$store.getters['appBar/get'].version.dqversion
    this.fwversion = this.$store.getters['appBar/get'].version.fwversion
    this.cordova = window.cordova
    //配置菜单
    let ua=navigator.userAgent
    if (this.grInfo.dqdwlb.indexOf('有房家庭') !== -1 || this.grInfo.dqdwlb.indexOf('有房单位') !== -1) {
      if ((this.cordova || this.$bit.deviceType == 'PC' || window.baseConfig.lb.indexOf('测试') != -1)&&ua.indexOf('hanweb') == -1) {
        this.items = [
          { text: '返回首页', icon: 'mdi-home', to: '/index' },
          { text: '修改密码', icon: 'mdi-lock', to: '/user/resetpassword' },
          { text: '修改手机', icon: 'mdi-tablet-android', to: '/user/resetmobile/mobile', },
          { text: this.versionType.indexOf('重庆') != -1 ? '我的账号' : '我的单位', icon: 'mdi-account', to: '/user/myunit' },
          { text: '意见反馈', icon: 'mdi-message-text', to: '/feedbackList', },
          { text: '我的收藏', icon: 'mdi-android-messages', to: '/list_collect', },
          { text: '退出登录', icon: 'mdi-handball', to: '' },
        ]
      } else {
        this.items = [
          { text: '返回首页', icon: 'mdi-home', to: '/index' },
          { text: this.versionType.indexOf('重庆') != -1 ? '我的账号' : '我的单位', icon: 'mdi-account', to: '/user/myunit' },
          { text: '意见反馈', icon: 'mdi-message-text', to: '/feedList', },
          { text: '我的收藏', icon: 'mdi-android-messages', to: '/list_collect', },
        ]
      }
      if (window.baseConfig.versionType.indexOf('宝鸡') != -1) {
        this.items.push({
          text: "我的预约", icon: "mdi-message-text", to: "/appointment",
        })
      }
    } else {
      if ((this.cordova || this.$bit.deviceType == 'PC' || window.baseConfig.lb.indexOf('测试') != -1)&&ua.indexOf('hanweb') == -1) {
        this.items = [
          { text: '返回首页', icon: 'mdi-home', to: '/index' },
          { text: '修改密码', icon: 'mdi-lock', to: '/user/resetpassword' },
          { text: '修改手机', icon: 'mdi-tablet-android', to: '/user/resetmobile/mobile', },
          { text: this.versionType.indexOf('重庆') != -1 ? '我的账号' : '我的单位', icon: 'mdi-account', to: '/user/myunit' },
          { text: '意见反馈', icon: 'mdi-message-text', to: '/feedbackList', },
          { text: '退出登录', icon: 'mdi-handball', to: '' },
        ]
      } else {
        this.items = [
          { text: '返回首页', icon: 'mdi-home', to: '/index' },
          { text: this.versionType.indexOf('重庆') != -1 ? '我的账号' : '我的单位', icon: 'mdi-account', to: '/user/myunit' },
          { text: '意见反馈', icon: 'mdi-message-text', to: '/feedList', },
        ]
      }
      if (window.baseConfig.versionType.indexOf('宝鸡') != -1) {
        if (this.grInfo.dqdwlb.indexOf('住建') != -1 || this.grInfo.dqdwlb.indexOf('资规') != -1) {
          this.items.push({
            text: "全部预约", icon: "mdi-message-text", to: "/appointment",
          })
          this.items.push(
            { text: '账号注销', icon: 'mdi-handball', to: '' },
          )
        } else {
          this.items.push({
            text: "我的预约", icon: "mdi-message-text", to: "/appointment",
          })
          this.items.push(
            { text: '账号注销', icon: 'mdi-handball', to: '' },
          )
        }
      }
    }
    //重庆移除返回首页按钮
    if (this.versionType.indexOf('连云港') == -1) {
      if(this.versionType.indexOf('宝鸡') != -1 && this.$bit.deviceType != 'PC'){
        this.items.shift()
      }
    }
    //移除我的收藏
    if (this.versionType.indexOf('重庆') != -1 && (this.grInfo.dqdwlb.indexOf('有房家庭') !== -1 || this.grInfo.dqdwlb.indexOf('有房单位') !== -1)) {
      let index = -1
      this.items.map((v, m) => {
        if (v.text == '我的收藏') {
          index = m
        }
      })
      if (index > -1) {
        this.items.splice(index, 1)
        console.log(this.items)
      }
    }
    //超级管理员
    if (this.grInfo.grxh === 1) {
      this.items.push({
        text: '管理设置',
        icon: 'mdi-youtube-studio',
        to: '/user/setting',
      })
      this.items.push({
        text: '菜单设置',
        icon: 'mdi-folder',
        to: '/user/menu',
      })
    }
    //移除意见反馈
    if (this.versionType.indexOf('重庆') != -1 || this.versionType.indexOf('汉中') != -1) {
      this.items = this.items.filter(item => {
        return item.text != '意见反馈' || item.text != '我的收藏'
      })
    }
    //小程序环境 添加 退出登录
    if(window.__wxjs_environment == 'miniprogram'&& window.baseConfig.lb.indexOf('测试') == -1){
      this.items.push({
        text: '退出登录',
        icon: 'mdi-handball',
        to: '',
      })
    }
  },
  methods: {
    //退出登录
    logout() {
      this.$confirm('确定要退出登录?', [
        {
          text: '取消',
          onPress: () => { },
        },
        {
          text: '确定',
          onPress: () => {
            //清除后台token
            this.$http.get('/sys/login/logout').then((res) => {
              let deviceNo = localStorage.getItem('deviceNo')
              let deviceType = localStorage.getItem('deviceType')
              let dlzh = localStorage.getItem('dlzh')
              this.$bit.storage.clear()
              this.$bit.session.clear()
              localStorage.setItem('dlzh', dlzh)
              localStorage.setItem('deviceNo', deviceNo)
              localStorage.setItem('deviceType', deviceType)
              this.$router.push('/login')
            })
          },
        }
      ])
    },
    //账户注销
    deregister() {
      this.$confirm('确定要注销账号?', [
        {
          text: '取消',
          onPress: () => { },
        },
        {
          text: '确定',
          onPress: () => {
            //清除后台token
            this.$http.get('/sys/login/deregister').then((res) => {
              let deviceNo = localStorage.getItem('deviceNo')
              let deviceType = localStorage.getItem('deviceType')
              let dlzh = localStorage.getItem('dlzh')
              this.$bit.storage.clear()
              this.$bit.session.clear()
              localStorage.setItem('dlzh', dlzh)
              localStorage.setItem('deviceNo', deviceNo)
              localStorage.setItem('deviceType', deviceType)
              this.$router.push('/login')
            })
          },
        }
      ])
    },
  },
}
</script>
<style lang="scss" scoped>
.content {
  position: relative;
}
.content_ren {
  position: absolute;
  top: 67px;
  left: 32px;
  z-index: 99;
}
.content_grqch {
  height: 28px;
  text-align: center;
  position: absolute;
  top: 71px;
  left: 113px;
  z-index: 99;
  span {
    font-size: 20px;
    line-height: 28px;
    font-family: PingFang SC-Medium, PingFang SC;
    font-weight: 500;
    color: #ffffff;
  }
}
.content_dwlb {
  height: 22px;
  text-align: center;
  position: absolute;
  top: 111px;
  left: 113px;
  z-index: 99;
  span {
    font-size: 16px;
    line-height: 22px;
    font-family: PingFang SC-Medium, PingFang SC;
    font-weight: 500;
    color: #ffffff;
  }
}
</style>