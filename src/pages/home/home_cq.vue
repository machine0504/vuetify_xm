<template>
  <div class="content_bg" style="position: relative">
    <div
      :class="
        $bit.deviceType == 'Mobile' ? 'content_img_mobile' : 'content_img_pc'
      "
    ></div>
    <div
      class="content_name_dwlb"
      style="position: absolute; top: 40px; left: 15%"
    >
      <span style="margin-right: 8px">{{ grInfo.grqch }}</span>
      <span style="margin-right: 8px">|</span>
      <span>{{ grInfo.dqdwlb == '有房家庭' ? '个人' : grInfo.dqdwlb }}</span>
    </div>
    <v-container fluid :style="$bit.deviceType == 'Mobile'?'padding: 0 2.5%':'padding:0'">
      <v-row no-gutters>
        <v-col cols="12">
          <v-form>
            <template v-if="typeArray.length > 0">
              <div :style="$bit.deviceType == 'Mobile'?'margin-top:-20px;width:100%;height:auto':''" class="cont_card">
              <v-card
                v-for="(item, i) in typeArray"
                :key="i"
                elevation="4"
                style="border-radius: 10px;"
              >
                <div class="cont_clf" :style="$bit.deviceType == 'Mobile'?'':'width:80%;margin-left:10%'">
                  <div class="group">
                    <div class="tag"></div>
                    <span class="text">{{ item.name }}</span>
                  </div>
                   <v-row>
                    <template v-if="item.data.length > 0">
                      <v-col
                        :cols="cols"
                        v-for="(item1, k) in item.data"
                        :key="k"
                        md="3"
                        @click="item1.fn"
                        v-show="item1.show"
                        class="cont_col"
                        style="display: flex;justify-content: center;"
                        >
                        <v-card
                          width="160px"
                          height="60px"
                          elevation="8"
                          style="
                            display: flex;
                            align-items: center;
                            border-radius: 10px;
                          "
                        >
                          <div>
                            <v-img
                              width="40"
                              height="40"
                              :src="item1.src"
                              lazy-src="../../assets/loading.gif"
                              style="margin-left:15px"
                            ></v-img>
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
  </div>
</template>
<script>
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
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
    }
  },
  async created() {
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
    this.$emit('dqbotval',0)
    //判断是否登录没有登录跳往登录页
    if (
      this.$bit.storage.getItem('isToken') &&
      this.$bit.storage.getItem('isLogin')
    ) {
      await this.$loading.show()
      await this.$api
        .getGrInfo()
        .then(async (res) => {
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
        })
        .catch((err) => {})
    } else {
      this.$bit.storage.clear()
      this.$bit.session.clear()
      if (this.$bit.storage.getItem('_fromLogin')) {
        this.$bit.router.replace(`${this.$bit.storage.getItem('_fromLogin')}`)
      }
    }
    if (localStorage.getItem('_userinfo')) {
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
    encapsulation(e, res) {
      let arrdata = this.typeArray
      console.log(564454,this.typeArray)
      this.typeArray = showMenu(this.typeArray, this.roles, e.dwinfo.dwlb)
      arrdata = spellRow(arrdata)
      let testdata = []
      testdata = menuNum(arrdata)
      this.$emit('homedata', testdata)
    },
    //角色菜单
    async rolesData(e) {
      await this.$http.get('/v1/user/getDqdwlbByGrxh').then((res) => {
        this.shzt = res[0].zt
      })
      if (e.dwinfo !== undefined) {
        await this.$http
          .post('/qx/tree/getGrantMenus', {
            xtmc: this.$xtmc,
          })
          .then((res) => {
            console.log(res)
            if (
              e.dwinfo.dwlb === '住建/房管' ||
              e.dwinfo.dwlb === '行政审批局' ||
              e.dwinfo.dwlb === '资规局'
            ) {
              this.typeArray = menuRouter3(res, this.typeArray, this.shzt)
              this.encapsulation(e, res)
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
              this.encapsulation(e, res)
            } else if (e.dwinfo.dwlb === '经纪企业') {
              //经纪企业
              this.typeArray = userRouter(
                res,
                e.grlb,
                this.typeArray,
                this.shzt
              )
              this.encapsulation(e, res)
            } else if (e.dwinfo.dwlb === '体验师') {
              //体验师
              this.typeArray = menuRouter1(
                res,
                e.dwinfo.dwlb,
                this.typeArray,
                this.shzt
              )
              this.encapsulation(e, res)
            } else if (e.dwinfo.dwlb === '房地产协会') {
              this.typeArray = menuRouter3(res, this.typeArray, this.shzt)
              this.encapsulation(e, res)
            } else {
              //其它
              this.typeArray = menuRouter2(res, this.typeArray, this.shzt)
              this.encapsulation(e, res)
            }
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
.content_img_pc {
  background-image: url('../../assets/cq/home_pc.png');
  width: 100%;
  height: 240px;
  background-size: cover;
}
.content_img_mobile {
  background-image: url('../../assets/cq/home_mobile.png');
  width: 100%;
  height: 240px;
  background-size: cover;
}
.content_name_dwlb {
  width: 160px;
  max-width: 200px;
  height: 30px;
  background: #a4c7f7;
  border-radius: 8px 8px 8px 8px;
  opacity: 0.5;
  text-align: center;
  z-index: 99;
  opacity: 1;
  span {
    font-size: 18px;
    font-family: PingFang SC-Regular, PingFang SC;
    font-weight: 400;
    color: #fff;
    line-height: 30px;
  }
}
.icon-text {
  // overflow: hidden; /*自动隐藏文字*/
  // text-overflow: ellipsis; /*文字隐藏后添加省略号*/
  // white-space: nowrap; /*强制不换行*/
  // width: 100%;
  // display: inline-block;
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
    width: 10px;
    height: 26px;
    background: #73c5fe;
    border-radius: 3px 3px 3px 3px;
    opacity: 1;
    margin-right: 10px;
  }
  .text {
    color: rgb(51, 51, 51);
    font-size: 16px;
    font-weight: bolder;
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
.cont_col{
  cursor: pointer;
}
</style>
