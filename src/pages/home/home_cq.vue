<template>
  <div class="content_bg" style="position: relative">
    <div>
      <v-img width="100%" :height="$bit.deviceType == 'Mobile'?'240px':'300px'" :src="topBannerImg"></v-img>
    </div>
    <div class="content_name_dwlb" style="position: absolute; top: 40px; left: 10%" v-if="grInfo">
      <span class="grqch_span">{{ grInfo.grqch }}</span>
      <span class="line_span">|</span>
      <span class="dwqch_span">{{ grInfo.dqdwlb == '有房家庭' ? '个人' :grInfo.dwinfo.dwqch}}</span>
    </div>
    <div style="position: absolute; top: 40px; right: 5%;z-index:99;cursor: pointer" @click="drawer = !drawer">
      <img src="../../assets/cq/more_icon.svg" alt="">
    </div>
    <v-container fluid :style="$bit.deviceType == 'Mobile'?'padding: 0 2.5%':'padding:0'">
      <v-row no-gutters>
        <v-col cols="12">
          <v-form>
            <template v-if="typeArray.length > 0">
              <div :style="$bit.deviceType == 'Mobile'?'margin-top:-20px;width:100%;height:auto':''" class="cont_card">
                <v-card v-for="(item, i) in typeArray" :key="i" style="border-radius: 10px;box-shadow: 0px 1px 6px 1px rgba(0, 0, 0, 0.16);">
                  <div class="cont_clf" :style="$bit.deviceType == 'Mobile'?'':'width:80%;margin-left:10%'">
                    <div class="group">
                      <div class="tag"></div>
                      <span class="text">{{ item.name }}</span>
                    </div>
                    <v-row style="padding:0 0 8px 0">
                      <template v-if="item.data.length > 0">
                        <v-col :cols="cols" v-for="(item1, k) in item.data" :key="k" md="3" @click="item1.fn" v-show="item1.show" class="cont_col" style="display: flex;justify-content: center;">
                          <v-card width="160px" height="60px" style="
                            display: flex;
                            align-items: center;
                            border-radius: 10px;
                          ">
                            <div>
                              <v-img v-if="item1.src" width="40" height="40" :src="item1.src" lazy-src="../../assets/loading.gif" style="margin-left:15px"></v-img>
                            </div>
                            <span class="icon-text" style="display: block">{{
                            item1.name
                          }}</span>
                          </v-card>
                        </v-col>
                      </template>
                    </v-row>
                  </div>
                </v-card>
              </div>
            </template>
          </v-form>
        </v-col>
      </v-row>
    </v-container>
    <div style="width:100%;height:85px"></div>
    <v-dialog v-model="drawer" fullscreen hide-overlay transition="dialog-bottom-transition">
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="drawer = false">
            <v-icon style="color: #fff;">mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-expansion-panels accordion focusable v-model="panel">
          <v-expansion-panel v-for="(item,i) in allData" :key="i">
            <v-expansion-panel-header>{{item.name}}
              <template v-slot:actions>
                <v-icon color="primary">$expand</v-icon>
              </template>
            </v-expansion-panel-header>
            <v-expansion-panel-content>
              <v-expansion-panels focusable accordion v-if="item.data[0].data">
                <v-expansion-panel v-for="(item1,i) in item.data" :key="i">
                  <v-expansion-panel-header>{{item1.name}}
                    <template v-slot:actions>
                      <v-icon color="primary">$expand</v-icon>
                    </template>
                  </v-expansion-panel-header>
                  <v-expansion-panel-content>
                    <v-list rounded dense>
                      <v-list-item-group color="primary">
                        <v-list-item v-for="(item2, i) in item1.data" :key="i" @click="()=>{drawer=false;item2.fn()}">
                          <v-list-item-icon>
                            <v-icon color="primary">mdi-home</v-icon>
                          </v-list-item-icon>
                          <v-list-item-content>
                            <v-list-item-title v-text="item2.name"></v-list-item-title>
                          </v-list-item-content>
                        </v-list-item>
                      </v-list-item-group>
                    </v-list>
                  </v-expansion-panel-content>
                </v-expansion-panel>
              </v-expansion-panels>
              <v-list rounded dense v-else>
                <v-list-item-group color="primary">
                  <v-list-item v-for="(item1, i) in item.data" :key="i" @click="()=>{drawer=false;item1.fn()}">
                    <v-list-item-icon>
                      <v-icon color="primary">mdi-home</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content>
                      <v-list-item-title v-text="item1.name"></v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                </v-list-item-group>
              </v-list>
            </v-expansion-panel-content>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import axios from "axios";
/* eslint-disable */
import {
  menuRouter,
  menuRouter1,
  menuRouter2,
  menuRouter3,
  spellRow,
  userRouter,
  showMenu,
  menuNum,
  addBlackCard,
  getData
} from './func_cq'
export default {
  components: {},
  data() {
    return {
      //用户ID
      cols: 3,
      typeArray: [],
      //当前单位审核状态
      shzt: '',
      //根据roleid 判断用户角色
      roles: null,
      grInfo: null,
      drawer: false,
      panel: 0,
      allData: [],
      topBannerImg: require('../../assets/cq/home_pc.svg'),
    }
  },
  async mounted() {
    // this.$http.post('/qx/getGrantMenusGrouped',{}).then(res=>{
    //   console.log(512,res)
    // })
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //!!!created 不要添加任何代码!!!
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //判断屏幕大小 向下兼容5s等小屏设备
    // var str = "今天是星期" + "日一二三四五六".charAt(new Date().getDay());
    // console.log(str)
    if (document.body.clientWidth <= 320) {
      this.cols = 6
    } else {
      this.cols = 6
    }
    if (this.$bit.deviceType == 'Mobile') {
      this.topBannerImg = require('../../assets/cq/home_mobile.svg')
    }
    this.$emit('dqbotval', 0)
    //2022-6-16 愉快办单点登录一体化
    if (this.$route.query.accessLink) {
      await this.$http.get('v1/user/silent/login', { headers: { 'accessLink': this.$route.query.accessLink } }).then( async res => {
        let deviceNo = localStorage.getItem('deviceNo');
        let deviceType = localStorage.getItem('deviceType');
        await this.$bit.storage.clear();
        await this.$bit.session.clear();
        await this.$bit.storage.setItem('deviceNo', deviceNo);
        await this.$bit.storage.setItem('deviceType', deviceType);
        await this.$bit.storage.setItem('isLogin', true);
        await this.$bit.storage.setItem('isToken', JSON.parse(res).token);
        let isLogin = Boolean(localStorage['isLogin']);
        this.$store.commit('isLogin', isLogin);
        this.$store.commit('isToken', JSON.parse(res).token);
        //依据本地配置参数，跳转不同首页
        //登陆之后 有目标路由就跳往目标路由
        //获取用户信息
        this.$loading.show()
        await this.$api.getGrInfo().then(async res => {
          //存到vuex
          res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
          await this.$store.commit('userInfo/set', res);
          if (this.$route.query._id) {
            this.userid = res.userid;
            this.$router.replace(`/user/joinunit?dwid=${this.$route.query.dwid}&userid=${this.userid}&dwqch=${this.$route.query.dwqch}`);
          } else {
            this.$router.replace('/index');
          }
        });
      })
    }
    //判断是否登录没有登录跳往登录页
    if (this.$bit.storage.getItem('isToken') && this.$bit.storage.getItem('isLogin')) {
      await this.$loading.show()
      await this.$api.getGrInfo().then(async (res) => {
        this.roles = res.roles
        res.userinfo.dqdwlb = res.dqdwlb[0].dwlb
        //存到vuex
        await this.$store.commit('userInfo/set', res)
        let _topath_ = this.topathFn()
        if (_topath_) {
          await this.$bit.router.push(decodeURIComponent(_topath_))
        } else {
          await this.useInitFn()
        }
      }).catch((err) => { })
    } else {
      this.$bit.storage.clear()
      this.$bit.session.clear()
      if (this.$bit.storage.getItem('_fromLogin')) {
        this.$bit.router.replace(`${this.$bit.storage.getItem('_fromLogin')}`)
      }
    }
    if (localStorage.getItem('_userinfo')) {
      this.grInfo = JSON.parse(localStorage.getItem('_userinfo'))
      let dqjs = JSON.parse(localStorage.getItem('_userinfo')).dwinfo
        ? JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf(
          '有房家庭'
        ) !== -1
          ? '个人'
          : JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf(
            '有房单位'
          ) !== -1
            ? '购房企业和有房企业'
            : JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf(
              '住建/房管'
            ) !== -1
              ? '住建/房管局-' +
              JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch
              : JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf(
                '权籍调查企业'
              ) !== -1
                ? '权调企业-' +
                JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch
                : JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb +
                '-' +
                JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch
        : '游客'
      let dqgr = JSON.parse(localStorage.getItem('_userinfo')).grqch
      this.$emit('dqdata', dqjs, dqgr)
    }
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //!!!created 不要添加任何代码!!!
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  },
  methods: {
    //角色菜单统一封装方法
    encapsulation(e) {
      let arrdata = this.typeArray
      this.typeArray = showMenu(this.typeArray, this.roles, e.dwinfo.dwlb)
      this.typeArray = addBlackCard(this.typeArray)
      arrdata = spellRow(arrdata)
      let testdata = []
      testdata = menuNum(arrdata)
      this.allData = testdata
      // this.$emit('homedata', testdata)
    },
    //角色菜单
    async rolesData(e) {
      await this.$http.get('/v1/user/getDqdwlbByGrxh').then((res) => {
        this.shzt = res[0].zt
      })
      if (e.dwinfo !== undefined) {
        await this.$http.post('/qx/tree/getGrantMenus', {
          xtmc: this.$xtmc,
        }).then((res) => {
          console.log(res)
          getData()
          if (
            e.dwinfo.dwlb === '住建/房管' ||
            e.dwinfo.dwlb === '行政审批局' ||
            e.dwinfo.dwlb === '资规局'
          ) {
            this.typeArray = menuRouter3(res, this.typeArray, this.shzt)
            console.log(this.typeArray, 3333)
          } else if (
            e.dwinfo.dwlb === '开发企业' ||
            e.dwinfo.dwlb === '银行' ||
            e.dwinfo.dwlb === '权籍调查企业' ||
            e.dwinfo.dwlb === '测绘企业' ||
            e.dwinfo.dwlb === '法院' ||
            e.dwinfo.dwlb === '有房单位' ||
            e.dwinfo.dwlb === '有房家庭'
          ) {
            //开发企业
            this.typeArray = menuRouter(
              res,
              e.dwinfo.dwlb,
              this.typeArray,
              this.shzt
            )
          } else if (e.dwinfo.dwlb === '经纪企业') {
            //经纪企业
            this.typeArray = userRouter(
              res,
              e.grlb,
              this.typeArray,
              this.shzt
            )
          } else if (e.dwinfo.dwlb === '体验师') {
            //体验师
            this.typeArray = menuRouter1(
              res,
              e.dwinfo.dwlb,
              this.typeArray,
              this.shzt
            )
          } else if (e.dwinfo.dwlb === '房地产协会') {
            this.typeArray = menuRouter3(res, this.typeArray, this.shzt)
          } else {
            //其它
            this.typeArray = menuRouter2(res, this.typeArray, this.shzt)
          }
          this.encapsulation(e)
        })
      }
    },
    async useInitFn() {
      let res = JSON.parse(localStorage.getItem('_userinfo'))
      await this.rolesData(res)
    },
    //有目标页跳转目标页
    topathFn() {
      let _topath_ = this.$bit.storage.getItem('_topath')
      this.$bit.storage.removeItem('_topath')
      if (_topath_ && _topath_ != null && _topath_ != 'null') {
        return _topath_
      } else {
        return null
      }
    },
  },
}
</script>
<style lang="scss" scoped>
.content_bg {
  width: 100vw;
  height: calc(100vh - 60px);
  background-color: #fff;
}
// .content_img_pc {
//   background-image: url('../../assets/cq/home_pc.png');
//   width: 100%;
//   height: 240px;
//   background-size: cover;
// }
// .content_img_mobile {
//   background-image: url('../../assets/cq/home_mobile.png');
//   width: 100%;
//   height: 240px;
//   background-size: cover;
// }
.content_name_dwlb {
  // width: 160px;
  // max-width: 220px;
  // min-width: 180px;
  width: 185px;
  height: auto;
  background: #c3dcfc;
  border-radius: 8px 8px 8px 8px;
  // text-align: center;
  z-index: 99;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 5px;
  span {
    font-family: PingFang SC-Regular, PingFang SC;
    font-weight: 400;
    color: #fff;
    height: auto;
    text-align: center;
    display: block;
  }
  .grqch_span {
    font-size: 16px;
    width: 35%;
    overflow: hidden; /*自动隐藏文字*/
    text-overflow: ellipsis; /*文字隐藏后添加省略号*/
    white-space: nowrap; /*强制不换行*/
  }
  .line_span {
    font-size: 18px;
    margin: 0 6px;
  }
  .dwqch_span {
    font-size: 14px;
    width: 65%;
  }
}
.icon-text {
  font-size: 14px;
  font-family: PingFang SC-Medium, PingFang SC;
  font-weight: 500;
  color: #333333;
  line-height: 20px;
  margin-left: 25px;
}
.expan {
  .v-expansion-panel-content__wrap {
    padding-right: 12px;
    padding-left: 12px;
  }
}
.wrap {
  .col {
    padding: 0;
  }
}
.banjian {
  padding: 0 8px;
  text-align: center;
  display: block;
}
.group {
  width: 100%;
  height: 30px;
  display: flex;
  align-items: center;
  // border-bottom: 1px solid #ccc;
  .tag {
    width: 5px;
    height: 22px;
    background: #73c5fe;
    border-radius: 3px 3px 3px 3px;
    opacity: 1;
    margin-right: 10px;
  }
  .text {
    font-size: 16px;
    font-family: PingFang SC-Semibold, PingFang SC;
    font-weight: 600;
    color: #707070;
    line-height: 22px;
    height: 22px;
    display: block;
  }
}
.cont_clf {
  width: auto;
  height: auto;
  background-color: #fff;
  padding: 12px 12px 0 12px;
  margin-bottom: 18px;
}
.cont_col {
  cursor: pointer;
}
</style>
