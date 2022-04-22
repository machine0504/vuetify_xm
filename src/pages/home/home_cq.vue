<template>
    <div class="conetnt_bg">
    <v-container fluid style="padding:0">
        <v-row no-gutters>
        <v-col cols="12">
            <v-form>
                <template v-if="typeArray.length>0">
                <div class="cont_clf" v-for="(item,i) in typeArray" :key="i">
                    <div class="group">
                    <div class="tag"></div>
                    <span class="text">{{item.name}}</span>
                    </div>
                    <div class="line"></div>
                    <v-row>
                        <template v-if="item.data.length>0">
                            <v-col
                            :cols="cols"
                            align="center"
                            justify="center"
                            v-for="(item1, k) in item.data"
                            :key="k"
                            md="2"
                            @click="item1.fn"
                            v-show="item1.show"
                            >
                            <v-img
                                width="40"
                                height="40"
                                :src="item1.src"
                                lazy-src="../../assets/loading.gif"
                            ></v-img>
                            <span class="icon-text">{{ item1.name}}</span>
                            </v-col>
                        </template>
                    </v-row>
                    </div>
                </template>
            </v-form>
        </v-col>
        </v-row>
    </v-container>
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
      height: 150,
      //用户ID
      cols: 3,
      typeArray: [],
      //当前单位审核状态
      shzt: '',
      //根据roleid 判断用户角色
      roles: null,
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
      this.cols = 4
    } else {
      this.cols = 3
    }
    if (document.body.clientWidth > 600) {
      this.height = 300
    } else {
      this.height = 150
    }
    //判断是否登录没有登录跳往登录页
    if (
      this.$bit.storage.getItem('isToken') &&
      this.$bit.storage.getItem('isLogin')
    ) {
      await this.$loading.show()
      await this.$api.getGrInfo().then(async (res) => {
          console.log(54555, res)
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
				? JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('有房家庭') !== -1
					? '个人'
					: JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('有房单位') !== -1
					? '购房企业和有房企业'
					: JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('住建/房管') !== -1
					? '住建/房管局-' + JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch
					: JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('权籍调查企业') !== -1
					? '权调企业-'+ JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch
					: JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb+ '-' +JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch
				: '游客';
      let dqgr = JSON.parse(localStorage.getItem('_userinfo')).grqch
      this.$emit('dqdata', dqjs, dqgr)
    }
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //!!!created 不要添加任何代码!!!
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  },
  methods: {
    //角色菜单统一封装方法
    encapsulation(e,res){
        let arrdata = this.typeArray
        this.typeArray = showMenu(this.typeArray, this.roles,e.dwinfo.dwlb)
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
           await this.$http.post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            }).then((res) => {
              console.log(res)
                if (e.dwinfo.dwlb === '住建/房管' || e.dwinfo.dwlb === '行政审批局' || e.dwinfo.dwlb === '资规局') {
                    this.typeArray = menuRouter3(res, this.typeArray, this.shzt)
                    this.encapsulation(e,res)
                }else if (e.dwinfo.dwlb === '开发企业' || e.dwinfo.dwlb === '银行' || e.dwinfo.dwlb === '权籍调查企业' ||
                          e.dwinfo.dwlb === '测绘企业' || e.dwinfo.dwlb === '法院' || e.dwinfo.dwlb === '有房单位' ||
                          e.dwinfo.dwlb === '有房家庭') {
                //开发企业
                    this.typeArray = menuRouter(res,e.dwinfo.dwlb,this.typeArray,this.shzt)
                    this.encapsulation(e,res)
                }else if (e.dwinfo.dwlb === '经纪企业') {
                //经纪企业
                    this.typeArray = userRouter(res,e.grlb,this.typeArray,this.shzt)
                    this.encapsulation(e,res)
                } else if (e.dwinfo.dwlb === '体验师') {
                //体验师
                    this.typeArray = menuRouter1(res,e.dwinfo.dwlb,this.typeArray,this.shzt)
                    this.encapsulation(e,res)
                } else if (e.dwinfo.dwlb === '房地产协会') {
                    this.typeArray = menuRouter3(res, this.typeArray, this.shzt)
                    this.encapsulation(e,res)
                } else {
                //其它
                    this.typeArray = menuRouter2(res, this.typeArray, this.shzt)
                    this.encapsulation(e,res)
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
.conetnt_bg{
  width: 100vw;
  height: calc(100vh - 60px);
  background-color: rgb(245, 245, 245);
}
.icon-text {
  // overflow: hidden; /*自动隐藏文字*/
  // text-overflow: ellipsis; /*文字隐藏后添加省略号*/
  // white-space: nowrap; /*强制不换行*/
  // width: 100%;
  // display: inline-block;
  font-size: 14px;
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
.group{
  width: 100%;
  height: 30px;
  display: flex;
  align-items: center;
  // border-bottom: 1px solid #ccc;
  .tag{
    width: 6px;
    height: 24px;
    background-color: #6595f4;
    border-radius: 2px;
    margin-right: 10px;
  }
  .text{
    color: rgb(51, 51, 51);
    font-size: 16px;
    font-weight: bolder;
    display: block;
  }
}
.cont_clf{
  width: auto;
  height: auto;
  background-color: #fff;
  padding: 12px 12px 0 12px;
  margin-bottom: 10px;
  .line{
    width: 100vw;
    height: 1px;
    background-color: rgba($color: #ccc, $alpha: 0.5);
  }
}
</style>
