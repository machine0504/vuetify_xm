<template>
<div class="conetnt_bg" ref="searchWrap">
  <v-container fluid style="padding:0" ref="searchText">
    <v-row no-gutters>
      <v-col cols="12">
        <v-form>
            <template v-if="clfarr.length>0">
              <div class="cont_clf">
                <div class="group">
                  <div class="tag"></div>
                  <span class="text">二手房业务</span>
                </div>
                <div class="line"></div>
                <v-row>
                    <v-col
                    :cols="cols"
                    align="center"
                    justify="center"
                    v-for="(item, k) in clfarr"
                    :key="k"
                    md="2"
                    @click="item.fn"
                    >
                    <v-img
                        width="40"
                        height="40"
                        :src="item.src"
                        lazy-src="../../assets/loading.gif"
                    ></v-img>
                    <span class="icon-text">{{ item.name }}</span>
                    </v-col>
                </v-row>
                </div>
            </template>
          <!-- <v-chip class="ma-2" color="#ffb85b" label outlined>
            一手商品现房业务
          </v-chip> -->
          <div class="cont_clf">
                <div class="group">
                  <div class="tag"></div>
                  <span class="text">一手商品现房业务</span>
                </div>
          <div class="line"></div>
          <v-row>
            <v-col :cols="cols" align="center" justify="center" md="2" @click="jfjbzFn('15951')">
                <v-img
                    width="40"
                    height="40"
                    :src="require('../../assets/icon1.svg')"
                    lazy-src="../../assets/loading.gif"
                ></v-img>
                <span class="icon-text">交房即发证(全款)</span>
            </v-col>
            <v-col :cols="cols" align="center" justify="center" md="2" @click="jfjbzFn('17709')">
                <v-img
                    width="40"
                    height="40"
                    :src="require('../../assets/icon1.svg')"
                    lazy-src="../../assets/loading.gif"
                ></v-img>
                <span class="icon-text">交房即发证(贷款)</span>
            </v-col>
          </v-row>
          </div>
          <!-- 是否展示期房业务 -->
            <template v-if="qfarr.length>0">
                <!-- <v-chip class="ma-2" color="#ffb85b" label outlined>
                    一手商品期房业务
                </v-chip> -->
                          <div class="cont_clf">
                <div class="group">
                  <div class="tag"></div>
                  <span class="text">一手商品期房业务</span>
                </div>
                <div class="line"></div>
                <v-row>
                    <v-col
                    :cols="cols"
                    align="center"
                    justify="center"
                    v-for="(item, k) in qfarr"
                    :key="k"
                    md="2"
                    @click="item.fn"
                    >
                    <v-img
                        width="40"
                        height="40"
                        :src="item.src"
                        lazy-src="../../assets/loading.gif"
                    ></v-img>
                    <span class="icon-text banjian">{{ item.name }}</span>
                    </v-col>
                </v-row>
              </div>
            </template>
            <!-- 展示非期、现、存业务 -->
            <!-- <template v-if="qtarr.length>0">
                <v-chip class="ma-2" color="#ffb85b" label outlined>
                    常规业务
                </v-chip>
                <v-row>
                    <v-col
                    :cols="cols"
                    align="center"
                    justify="center"
                    v-for="(item, k) in qtarr"
                    :key="k"
                    md="2"
                    @click="item.fn"
                    >
                    <v-img
                        width="40"
                        height="40"
                        :src="item.src"
                        lazy-src="../../assets/loading.gif"
                    ></v-img>
                    <span class="icon-text">{{ item.name }}</span>
                    </v-col>
                </v-row>
            </template> -->
          <!-- <v-chip class="ma-2" color="#ffb85b" label outlined>
            业务查询
          </v-chip> -->
              <div class="cont_clf">
                <div class="group">
                  <div class="tag"></div>
                  <span class="text">业务查询</span>
                </div>
                <div class="line"></div>
          <v-row>
            <template v-if="grInfo.dwinfo &&(grInfo.dwinfo.dwlb=='有房家庭'||grInfo.dwinfo.dwlb=='牵头单位')&&gr_dwxj.length>0">
              <v-col :cols="cols" align="center" justify="center" md="2" @click="item.fn" v-for="(item,index) in gr_dwxj" :key="index">
                  <v-img
                      width="40"
                      height="40"
                      :src="require('../../assets/单位新建(填写).svg')"
                      lazy-src="../../assets/loading.gif"
                  ></v-img>
                  <span class="icon-text banjian">{{item.name}}</span>
              </v-col>
            </template>
            <!-- <v-col :cols="cols" align="center" justify="center" md="2" @click="seeHome" v-if="grInfo.dwinfo &&(grInfo.dwinfo.dwlb=='有房家庭'||grInfo.dwinfo.dwlb=='有房单位')">
                <v-img
                    width="40"
                    height="40"
                    :src="require('../../assets/房屋查询.svg')"
                    lazy-src="../../assets/loading.gif"
                ></v-img>
                <span class="icon-text banjian">个人房产查询</span>
            </v-col> -->
                <v-col :cols="cols" align="center" justify="center" md="2" @click="golist">
                    <v-img width="40" height="40" src="../../assets/办件查询.svg" lazy-src="../../assets/loading.gif"></v-img>
                    <span class="icon-text banjian">办件查询</span>
                </v-col>
                <v-col
                    :cols="cols"
                    align="center"
                    justify="center"
                    md="2"
                    v-if="grInfo.dwinfo && grInfo.dwinfo.dwlb == '开发企业'"
                    @click="myyslist"
                >
                    <v-img width="40" height="40" src="../../assets/预售许可反馈.svg" lazy-src="../../assets/loading.gif"></v-img>
                    <span class="icon-text banjian">预售许可反馈</span>
                </v-col>
                <v-col
                    :cols="cols"
                    align="center"
                    justify="center"
                    md="2"
                    v-if="sfk_zj"
                    @click="
                        () => {
                            $router.push('/list_collection_pay');
                        }
                    "
                >
                    <v-img width="40" height="40" src="../../assets/收付款.svg" lazy-src="../../assets/loading.gif"></v-img>
                    <span class="icon-text">收/付款</span>
                </v-col>
                <v-col
                    :cols="cols"
                    align="center"
                    justify="center"
                    md="2"
                    v-if="(wfqtest === '511022198203255536' || wfqtest === '510311199505042334' || wfqtest === '513021198907262174')"
                    @click="
                        () => {
                            $router.push('/apitest');
                        }
                    "
                >
                    <v-img width="40" height="40" src="../../assets/API测试.svg" lazy-src="../../assets/loading.gif"></v-img>
                    <span class="icon-text">API测试</span>
                </v-col>
          </v-row>
          </div>
          <!-- <v-col
							:cols="cols"
							align="center"
							justify="center"
							md="2"
							v-if="lygcqaz"
							@click="
								() => {
									$router.push('/list_xf?ywxh=15951&ywxlxh=18297');
								}
							"
						>
							<v-img
								width="40"
								height="40"
								:src="versionType.indexOf('盐城') != -1 ? require('../../assets/iconYanCheng.png') : require('../../assets/icon.png')"
								lazy-src="../../assets/loading.gif"
							></v-img>
							<span class="icon-text">拆迁安置房办证</span>
						</v-col>-->
        </v-form>
      </v-col>
    </v-row>
  </v-container>
    <div :class="!offsetclass?'bottom_content_fixed':'bottom_content'">
        <div class="bottom_content_text" v-if="jszw_show">苏服办</div>
        <div class="bottom_content_text">本服务由连云港市政务服务管理办公室提供</div>
    </div>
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
  showMenu1,
  showMenu2,
  showMenu3,
  showMenu4,
  setting,
  menuNum,
  homegroup
} from './func_lyg'
export default {
  components: {},
  name:'home',
  data() {
    return {
      versionType: window.baseConfig.versionType,
      grInfo: {},
      height: 150,
      //用户ID
      dlzh: '',
      cols: 3,
      typeArray: [],
      newarr: [],
      isdwadmin: false, //是否单位管理员：true是，false否
      isfrdb: false, //是否法定代表人
      dwxh: null,
      wfqtest: '',
      //当前单位审核状态
      shzt: '',
      //
      versionType: window.baseConfig.versionType,
      //连云港拆迁安置
      lygcqaz: false,
      cordova: '',
      //根据roleid 判断用户角色
      roles: null,
      //住建不展示收/付款
      sfk_zj: true,
      //是否展示期房业务
      isQf:true,
      qfarr:[],
      //是否展示存量房业务
      isClf:true,
      clfarr:[],
      //首页展示其它业务
      qtarr:[],
      //有房家庭-单位新建(填写)
      gr_dwxj:[],
      //江苏政务网
      jszw_show:false,
      offsetclass:false
    }
  },
  async created() {
    console.log('5666466')
    //重新加载以后清除掉  vuex中不需要加载的参数
    await this.$store.commit("appBar/clearNokeepdata", 'home')
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //!!!created 不要添加任何代码!!!
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //判断屏幕大小 向下兼容5s等小屏设备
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
    //苏服办
		let ua = navigator.userAgent
		if(ua.indexOf('hanweb')!=-1){
      this.jszw_show=true
      if(!sessionStorage.getItem('jszw_refresh')){
        window.location.reload()
        sessionStorage.setItem('jszw_refresh','first_refresh')
      }
    }
    //判断是否登录没有登录跳往登录页
    if (
      this.$bit.storage.getItem('isToken') &&
      this.$bit.storage.getItem('isLogin')
    ) {
      await this.$loading.show()
      await this.$api
        .getGrInfo()
        .then(async (res) => {
          console.log(54555, res)
          this.roles = res.roles
          res.userinfo.dqdwlb = res.dqdwlb[0].dwlb
          //存到vuex
          await this.$store.commit('userInfo/set', res)
          this.grInfo = res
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
      this.wfqtest = JSON.parse(localStorage.getItem('_userinfo')).zjhm
      if (
        JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf(
          '住建/房管'
        ) !== -1
      ) {
        this.sfk_zj = false
      }
			let dqjs = JSON.parse(localStorage.getItem('_userinfo')).dwinfo
				? JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('有房家庭') !== -1
					? '购房家庭和有房家庭'
					: JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('有房单位') !== -1
					? '购房企业和有房企业'
					: JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('住建/房管') !== -1
					? '住建/房管局-' + JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch
					: JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('权籍调查企业') !== -1
					? '权调企业-'+ JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch
					: JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb+ '-' +JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch
				: '游客';
      let dqgr = JSON.parse(localStorage.getItem('_userinfo')).grqch
      let dq_dw_data={
        dqjs:dqjs,
        dqgr:dqgr
      }
      sessionStorage.setItem('dq_dw_data',JSON.stringify(dq_dw_data))
      this.$emit('dqdata', dqjs, dqgr)
      if (
        JSON.parse(localStorage.getItem('_userinfo')).dwinfo &&
        JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb ===
          '有房家庭' &&
        this.versionType.indexOf('连云港') != -1
      ) {
        this.lygcqaz = true
      } else {
        this.lygcqaz = false
      }
    }
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //!!!created 不要添加任何代码!!!
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  },
  methods: {
      //个人房产查询
    seeHome(){
        this.$router.push('/user/myhouses')
    },
    //角色菜单
    async rolesData(e) {
      await this.$http.get('/v1/user/getDqdwlbByGrxh').then((res) => {
        this.shzt = res[0].zt
      })
      if (e.dwinfo !== undefined) {
        if (e.dwinfo.dwlb === '住建/房管' || e.dwinfo.dwlb === '行政审批局'|| e.dwinfo.dwlb === '牵头单位') {
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              console.log(res)
              this.typeArray = menuRouter3(res, this.typeArray, this.shzt)
              let arrdata = this.typeArray
              //临时显示图标
              let menuarr = [
                  '期房买卖抵(买卖)-申请',
                  '期房买卖-申请',
                  '存量房买卖抵(买卖)-申请',
                  '存量房转移（买卖）-申请',
                  '单位新建-审核',
                  '单位新建-反馈'
                ]
              this.typeArray = showMenu(menuarr, this.typeArray, this.roles)
              // this.typeArray = showMenu1(this.typeArray, this.roles)
              //中文拼音排序
              // this.typeArray = spellRow(this.typeArray)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              this.typeArray.forEach(v=>{
                if(v.name.indexOf('单位新建')!=-1){
                  this.gr_dwxj.push(v)
                }
              })
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        } else if (e.dwinfo.dwlb === '资规局') {
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              console.log(res)
              this.typeArray = menuRouter3(res, this.typeArray, this.shzt)
              let arrdata = this.typeArray
              this.typeArray = showMenu2(this.typeArray, this.roles)
              //中文拼音排序
              // this.typeArray = spellRow(this.typeArray)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        } else if (e.dwinfo.dwlb === '开发企业') {
          //开发企业
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              //菜单+路由
              console.log(res)
              this.typeArray = menuRouter(
                res,
                e.dwinfo.dwlb,
                this.typeArray,
                this.shzt
              )
              let arrdata = this.typeArray
              //临时显示图标
              let menuarr = [
                  '期房买卖抵(买卖)',
                  '期房买卖',
                  '存量房买卖抵(买卖)',
                  '存量房转移（买卖）',
                ]
              this.typeArray = showMenu(menuarr, this.typeArray, this.roles)
              //中文拼音排序
              // this.typeArray = spellRow(this.typeArray)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        } else if (e.dwinfo.dwlb === '银行') {
          //银行
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              console.log(res)
              this.typeArray = menuRouter(
                res,
                e.dwinfo.dwlb,
                this.typeArray,
                this.shzt
              )
              let arrdata = this.typeArray
              //临时显示图标
              let menuarr = [
                  '期房买卖抵(买卖)',
                  '期房买卖',
                  '存量房买卖抵(买卖)',
                  '存量房转移（买卖）',
              ]
              this.typeArray = showMenu(menuarr, this.typeArray, this.roles)
              //中文拼音排序
              // this.typeArray = spellRow(this.typeArray)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        } else if (e.dwinfo.dwlb === '权籍调查企业') {
          //银行
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter(
                res,
                e.dwinfo.dwlb,
                this.typeArray,
                this.shzt
              )
              let arrdata = this.typeArray
              this.typeArray = showMenu3(this.typeArray, this.roles)
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        } else if (e.dwinfo.dwlb === '测绘企业') {
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter(
                res,
                e.dwinfo.dwlb,
                this.typeArray,
                this.shzt
              )
              this.typeArray = showMenu4(this.typeArray, this.roles)
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              let arrdata = this.typeArray
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        } else if (e.dwinfo.dwlb === '法院') {
          //法院
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter(
                res,
                e.dwinfo.dwlb,
                this.typeArray,
                this.shzt
              )
              let arrdata = this.typeArray
              //中文拼音排序
              let menuarr = ['首次登记', '注销登记']
              this.typeArray = showMenu(menuarr, this.typeArray, this.roles)
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        } else if (
          e.dwinfo.dwlb === '有房单位' ||
          e.dwinfo.dwlb === '有房家庭'
        ) {
          //有房单位/有房家庭
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              //菜单+路由
              this.typeArray = menuRouter(
                res,
                e.dwinfo.dwlb,
                this.typeArray,
                this.shzt
              )
              let arrdata = this.typeArray
                //20220210 李祥通知 连云港 个人 不需要展示新购商品房(现房买卖)菜单
              let menuarr = [
                  '期房买卖抵(买卖)',
                  '期房买卖',
                  '存量房买卖抵(买卖)',
                  '存量房转移（买卖）',
                  '单位新建-填写'
                ]

              this.typeArray = showMenu(menuarr, this.typeArray, this.roles)
              this.typeArray.forEach(v=>{
                if(v.name.indexOf('单位新建')!=-1){
                  this.gr_dwxj.push(v)
                }
              })
              //中文拼音排序
              // this.typeArray = spellRow(this.typeArray)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        } else if (e.dwinfo.dwlb === '经纪企业') {
          //经纪企业
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              //菜单+路由
              this.typeArray = userRouter(
                res,
                e.grlb,
                this.typeArray,
                this.shzt
              )
              let arrdata = this.typeArray
              //临时添加
              let menuarr = [
                  '期房买卖抵(买卖)',
                  '期房买卖',
                  '存量房买卖抵(买卖)',
                  '存量房转移（买卖）',
                ]
              this.typeArray = showMenu(menuarr, this.typeArray, this.roles)
              //中文拼音排序
              // this.typeArray = spellRow(this.typeArray)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        } else if (e.dwinfo.dwlb === '体验师') {
          //体验师
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter1(
                res,
                e.dwinfo.dwlb,
                this.typeArray,
                this.shzt
              )
              let arrdata = this.typeArray
              // //临时显示图标
              let menuarr = [
                '卖抵期房',
                '买抵期房',
                '卖期房',
                '买期房',
                '卖抵现房',
                '买抵现房',
                '卖现房',
                '买现房',
                '转出抵存量房',
                '转入抵存量房',
                '转出存量房',
                '转入存量房',
              ]
              this.typeArray = showMenu(menuarr, this.typeArray, this.roles)
              // //中文拼音排序
              this.typeArray = spellRow(this.typeArray)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        } else if (e.dwinfo.dwlb === '房地产协会') {
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              //菜单+路由
              this.typeArray = menuRouter3(res, this.typeArray, this.shzt)
              let arrdata = this.typeArray
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        } else {
          //其它
          await this.$http
            .post('/qx/tree/getGrantMenus', {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              //菜单+路由
              this.typeArray = menuRouter2(res, this.typeArray, this.shzt)
              let arrdata = this.typeArray
              //临时显示图标
              let menuarr = [
                  '期房买卖抵(买卖)',
                  '期房买卖',
                  '存量房买卖抵(买卖)',
                  '存量房转移（买卖）',
                ]
              this.typeArray = showMenu(menuarr, this.typeArray, this.roles)
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb, this.typeArray)
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray)
              this.groupFunc(this.typeArray)
              arrdata = setting(e.dwinfo.dwlb, arrdata)
              arrdata = spellRow(arrdata)
              let testdata = []
              testdata = menuNum(arrdata)
              this.$emit('homedata', testdata)
            })
        }
      }
    },
    async useInitFn() {
      let res = JSON.parse(localStorage.getItem('_userinfo'))
      await this.rolesData(res)
      await this.getoffset()
    },
    getoffset(){
      if(this.$refs.searchText.offsetHeight>this.$refs.searchWrap.offsetHeight-70){
        console.log(this.$refs.searchText.offsetHeight,this.$refs.searchWrap.offsetHeight)
        this.offsetclass=true
      }
    },
    golist(){
        if(this.$bitconfig.showES()){
            this.eslist()
        }else{
            this.mylist()
        }
    },
    mylist() {
      this.$router.push('list_history')
    },
    eslist() {
      this.$router.push('list_history')
    },
    myyslist() {
      this.$router.push('list_yslsjl')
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
    //交房即办证
    jfjbzFn(ywxh) {
      if (this.$bit.isStaffFn() === '是') {
        this.$bit.router.push(`/list_staff?ywxh=${ywxh}&jfjfz=1`)
      } else {
        this.$bit.router.push(`/list_xf?ywxh=${ywxh}&jfjfz=1&type=agent`)
      }
    },
    //统一封装方法
    groupFunc(data){
        //接收数据
        let liarr=homegroup(data)
        this.clfarr=liarr.clf
        this.qfarr=liarr.qf
        this.qtarr=liarr.qt
    }
  },
}
</script>
<style lang="scss" scoped>
.conetnt_bg{
  width: 100vw;
  height: calc(100vh - 60px);
  background-color: rgb(245, 245, 245);
  position: relative;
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
.bottom_content{
  // position: absolute;
  // bottom: 0px;
  width:100%;
  height:50px;
  background-color: rgb(245, 245, 245);
  padding: 8px;
}
.bottom_content_fixed{
  position: fixed;
  bottom: 70px;
  width:100%;
  height:50px;
  background-color: rgb(245, 245, 245);
  padding: 8px;
}
.bottom_content_text{
  text-align: center;
  color: #808080;
  font-size: 13px;
  font-family: SimSun,"宋体",sans-serif;
}
</style>
