<template>
  <div class="contenta">
    <div class="headerd">
      <div class="box">
        <div class="icon" @click="exit"></div>
        <div class="title" @click="exit">
          <div class="two" v-if='!isdfq'>
            盐城市不动产登记网上“一窗办事”平台
            <span></span>
          </div>
          <div class="two" v-else>
            大丰区不动产登记网上“一窗办事”平台
            <span></span>
          </div>
        </div>
        <div class="back-button" @click="exit">
          <div class="img"></div>
          返回网站首页
        </div>
        <!-- <div class='right' @click='intext'>操作指南</div> -->
        <div class="right" @click="inuser">用户中心</div>
        <div class="right" @click="openWeb(3)">操作指南</div>
        <div class="right" @click="exitLogin">退出登录</div>
      </div>
    </div>
    <div class="content-body">
      <div class="one">
        <span class="welcome-word">欢迎您！ {{ grInfo.grqch }}</span>
        <span>联系电话：{{ grInfo.lxdh }}</span>
        <span>证件号码：{{ grInfo.zjhm }}</span>
        <span>当前单位类型：{{ userdwlb }}</span>
        <v-menu open-on-hover offset-y :max-height="340">
          <template v-slot:activator="{ on, attrs }">
            <v-btn color="primary" dark v-bind="attrs" v-on="on">
              切换单位
            </v-btn>
          </template>

          <v-list>
            <v-list-item v-for="(item, index) in DwItems" :key="index" @click="loginFn(item.grxh, item.dwlb)">
              <v-list-item-title>{{ item.dwlb }}-{{ item.dwqch }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </div>
      <div class="carouselView-box">
        <div class="carouselView-left">
          <v-btn fab @click="moveLeft" small color="#1d87d1">
            <v-icon color="#fff">mdi-chevron-left</v-icon>
          </v-btn>
        </div>
        <div class="carouselView">
          <div class="carouselView-content" ref="listScrollRef">
            <div class="item" v-for="item in imgdata" :key="item.text" @click="entenin(item)">
              <div class="img"><img :src="item.img" /></div>
              <div class="text">{{ item.text }}</div>
            </div>
          </div>
        </div>
        <div class="carouselView-left">
          <v-btn fab @click="moveRight" small color="#1d87d1">
            <v-icon color="#fff">mdi-chevron-right</v-icon>
          </v-btn>
        </div>
      </div>

      <div class="table-content">
        <div class="left">
          <div @click="checkTab(1)" class="item" :class="{ isInfoActive: isActive == '我的申请' }">
            <div class="img">
              <img v-if="isActive != '我的申请'" src="../../../assets/wdsq.png" />
              <img v-else src="../../../assets/shengqing-hover.png" />
            </div>
            <div class="infotext">我的申请</div>
          </div>

          <div class="item" @click="checkTab(2)" :class="{ isInfoActive: isActive == '我的电子证照' }">
            <img v-if="isActive != '我的电子证照'" src="../../../assets/zfxxcxlb.png" />
            <img v-else src="../../../assets/zfxxcxlb-hover.png" />
            <span>我的电子证照</span>
          </div>

          <div class="item" :class="{ isInfoActive: isActive == '我的预约' }" @click="checkTab(3)">
            <img v-if="isActive != '我的预约'" src="../../../assets/sxddate1.png" />
            <img v-else src="../../../assets/sxddate.png" />
            <span>我的预约</span>
          </div>

          <div class="item" :class="{ isInfoActive: isActive == '统计报表' }" @click="checkTab(4)" v-if="grInfo.dwinfo.dwlb.indexOf('资规') != -1">
            <img v-if="isActive != '统计报表'" src="../../../assets/wdsq.png" />
            <img v-else src="../../../assets/shengqing-hover.png" />
            <span>统计报表</span>
          </div>
        </div>
        <div class="right">
          <div class="right-first" v-if="isActive == '我的申请'">
            <div class="check-zt">
              <div class="check-zt-left border-left" @click="checkzt('在办')" :class="{'check-zt-right':isSucess=='在办'}">在办</div>
              <div class="check-zt-left border-right" @click="checkzt('办结')" :class="{'check-zt-right':isSucess=='办结'}">办结</div>
            </div>
            <div class="table">
              <v-data-table :headers="headers" :items="listData" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort class="elevation-1" no-data-text="无申请">
                <!-- 业务名称 -->
                <template v-slot:item.sjywmc="{ item }">
                  <span>{{ nameExit(item.sjywmc) }}</span>
                </template>
                <!-- 时间 -->
                <template v-slot:item.cjsj="{ item }">
                  <span>{{ $bit.bitDateFormat(item.cjsj) }}</span>
                </template>
                <template v-slot:item.btns="{ item }">

                  <template v-if='item.ywbh.length==13'>
                    <button class="button-s button-cancel" v-if="lcArr.indexOf(item.hdmc)!=-1&&item.isFQR=='是'&&((item.sjywmc.indexOf('抵(买卖)') == -1)||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw!='是')||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw=='是'&&item.hdmc=='申请'))" @click="revokeFn(item)">
                      撤件
                    </button>
                    <button class="button-s button-cancel" v-if="item.hdmc=='申请'&&item.isFQR=='是'&&((item.sjywmc.indexOf('抵(买卖)') == -1)||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw!='是')||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw=='是'&&item.hdmc=='申请'))" @click="cancelFn(item)">删除</button>
                  </template>
                  <button v-if='item.ywbh.length==13' class="button-s" style="margin-left: 5px;" @click="goProcessFn(item)">进度</button>
                  <button v-if='item.ywbh.length==13' class="button-s" style="margin-left: 5px;" @click="goDetailFn(item)">详情</button>
                </template>
              </v-data-table>
            </div>
            <div class="page">
              <div class="pagebutton margin-r" @click="changePageno(1)">上一页</div>
              <div class="pageNumber">{{ pageData.currPageNo }}</div>
              <div class="pagebutton margin-l" @click="changePageno(2)">下一页</div>
              <div class="page-input">
                <span>到第</span>
                <input type="number" v-model="pageNo" />
                <div @click="toPageNo">确定</div>
                <span>页</span>
              </div>
              <div class="total">
                共
                <span>{{ pageData.total }}</span>
                条
              </div>
            </div>
          </div>
          <div class="right-second" v-if="isActive == '我的电子证照'">
            <v-data-table :headers="imgHeaders" :items="cardImgArr" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort class="elevation-1" no-data-text="无电子证照">
              <template v-slot:item.zjhm="{ item }">
                <template v-if="item.type&&item.type=='中华人民共和国居民身份证'">
                  <span>{{item.zjhm}}</span>
                </template>
                <template v-else>
                  <span>{{item.bdcdjdydm}}</span>
                </template>
              </template>
              <template v-slot:item.btns="{ item }">
                <button class="button-s" style="margin-left: 5px;" @click="showCardImg(item)">查看</button>
              </template>
            </v-data-table>
            <div class="page">
              <div class="button-s" @click="getImgBase">刷新</div>
            </div>
          </div>

          <div class="right-third" v-if="isActive == '我的预约'">
            <v-data-table :headers="imgHeaders" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort class="elevation-1" no-data-text="无预约信息"></v-data-table>
          </div>
          <div class="right-second" v-if="isActive == '统计报表'">
            <v-row>
              <v-col cols="5">
                <bit-date label="开始时间" v-model="startTime" clearable :today="false"></bit-date>
              </v-col>
              <v-col cols="5">
                <bit-date label="结束时间" v-model="endTime" clearable :today="false"></bit-date>
              </v-col>
              <v-col cols="2">
                <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getstatisticsData">
                  查询
                </v-btn>
              </v-col>
            </v-row>
            <v-data-table :headers="statisticsHeaders" :items="statisticsArr" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort class="elevation-1" no-data-text="无统计数据">
            </v-data-table>
          </div>
        </div>
      </div>
    </div>

    <!-- 展示证件照 -->
    <v-dialog v-model="showImg" max-width="1000px">
      <div style="height:600px;background:#fff;display:flex;flex-flow: column">
        <div class="dialog-title">电子证照</div>
        <div class="dialog-img" v-if="!showImgBox" ref="pdfbox">
          <div :id="`demo_${uuid}`"></div>
        </div>
        <div class="dialog-img" v-else><img :src="'data:image/png;base64,' + shouwImgSrc" /></div>
        <div class="dialog-button"><button @click="showImg = false">确定</button></div>
      </div>
    </v-dialog>
  </div>
</template>

<script>
import img1 from '../../../assets/zfxxcx.png';
import img2 from '../../../assets/bdcdj.png';
import img3 from '../../../assets/yuyue02.png';
import img4 from '../../../assets/yitihua.png';
import img5 from '../../../assets/fuwu-3.png';
import img6 from '../../../assets/xianfang.png';
import { nameExit } from '@/pages/apply/name';

import listHistoryFn from './list_history.js';

import { http_noLoadingAndErrorMsg } from '../../../common/http';

import Pdfh5 from 'pdfh5';
export default {
  name: 'user',

  data() {
    return {
      uuid: this.$bit.uuid(),
      nameExit,
      isActive: '我的申请',
      imgdata: [{ img: img1, text: '不动产登记资料查询' }, { img: img3, text: '预约' }, { img: img2, text: '交房即发证(贷款)' }, { img: img2, text: '交房即发证(全款)' }],
      headers: [
        { text: '创建时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cjsj' },
        { text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
        { text: '业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjywmc' },
        { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zl' },
        { text: '当前步骤', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hdmc' },
        { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '200px', value: 'btns' }
      ],
      imgHeaders: [
        { text: '电子证照编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zjhm' },
        { text: '证件类型', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'certificateType' },
        { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '100px', value: 'btns' }
      ],
      yuyueHeaders: [
        { text: '预约人', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'bdcdjdydm' },
        { text: '预约时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'certificateType' },
        { text: '预约地点', align: 'center', sortable: false, class: 'bit-table-header', width: '100px', value: '' }
      ],
      statisticsHeaders: [
        { text: '业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywmc' },
        { text: '业务量', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywl' },
      ],
      listData: [],

      searchData: {
        grqch: '',
        dqdwlb: '',
        zjhm: '',
        zl: ''
      },
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      pageData: {
        currPageNo: 1, //当前页
        pageSize: 10, //每页显示多少
        pageTotal: 0, //总页数
        total: 0 //总数
      },

      pageNo: 1,

      positionNumber: 0,
      cardImgArr: [],
      cardList: ['婚姻登记电子证照', '营业执照', '中华人民共和国房地产开发企业资质证书', '中华人民共和国建筑工程施工许可证', '中华人民共和国居民身份证', '建设工程规划许可证'],
      showImg: false,
      shouwImgSrc: '',
      showImgBox: false,
      isshowDIANZI: true,

      userdwlb: '',
      Maxright: 0,
      DwItems: [],
      routerArr: [
        { text: '预告预抵押合并登记', router: '/list_qf', query: { ywxh: 17554 }, img: img5 },//期房买卖抵(买卖)
        { text: '不动产登记资料查询', router: '/user/myhouses', query: { isSuxiaodeng: true }, img: img1 },
        { text: '有房无房查询', router: '/user/yfwfcx', query: { isSuxiaodeng: true }, img: img1 },
        { text: '未成年人不动产查询', router: '/user/wcnselect', query: { isSuxiaodeng: true }, img: img1 },
        { text: '不动产证书状态查询', router: '/bdcselect', query: { isSuxiaodeng: true }, img: img1 },
        { text: '地籍图查询', router: '地籍图查询', query: { isSuxiaodeng: true }, img: img1 },
        { text: '预购商品房预告登记', router: '/list_qf', query: { ywxh: 15791 }, img: img5 },//期房买卖
        { text: '存量房转移、抵押组合登记', router: '/list_clf', query: { ywxh: 17869 }, img: img6 },//存量房买卖抵(买卖)
        { text: '存量房买卖转移登记', router: '/list_clf', query: { ywxh: 15991 }, img: img6 },//存量房转移（买卖）
        { text: '新建商品房转移登记', router: '/list_xf', query: { ywxh: 15951, jfjfz: 1, type: 'agent' }, img: img2 },//现房买卖
        { text: '预告商品房期转现(所有权、抵押权)', router: '/list_xf', query: { ywxh: 17709, jfjfz: 1, type: 'agent' }, img: img2 },//现房买卖抵(买卖)
        { text: '房屋抵押权首次登记', router: '/list_clf', query: { ywxh: 16071 }, img: img6 },//存量房抵押
        { text: '抵押权注销登记', router: '/list_clf', query: { ywxh: 16076 }, img: img6 },

        //20240723 盐城苏小登添加功能
       // { text: '商品房业主共有部分首次登记(开发商)', router: '/list_clf', query: { ywxh: 16076 }, img: img5 },
      ],

      isshowTabdw: false,

      lcArr: ['受理', '交款', '审批'],

      isFirstImg: true,

      isdfq: false,
      startTime: '',
      endTime: '',
      statisticsArr: [],

      isSucess:'在办'
    };
  },
  async created() {
    this.$bit.storage.setItem('isfromSxd', 0)
    this.$loading.show()
    if (!localStorage.getItem('isLogin')) {
      this.$confirm('请先填写登录信息', [{ text: '确定' }]);
      this.$router.push('/govlogin');
    }
  },
  async mounted() {
    try {
      console.log(localStorage.getItem('panduandfq'))
      let dfq = localStorage.getItem('panduandfq')
      console.log(dfq)
      if (dfq == 'true') {
        this.isdfq = true
        /*注意routerArr*/
        this.routerArr[1].query.isdfq = this.isdfq
      } else {
        this.isdfq = false
        /*注意routerArr*/
        this.routerArr[1].query.isdfq = this.isdfq
      }
    } catch (error) {
      this.isdfq = false
      /*注意routerArr*/
      this.routerArr[1].query.isdfq = this.isdfq
    }
    this.init();

    this.showButtonUserFn();
    let res = JSON.parse(localStorage.getItem('_userinfo'));
    this.userdwlb = res.dqdwlb;

    this.initUserDw();
  },
  watch: {
    startTime(val, oldVal) {
      if (this.endTime) {
        if (new Date(val).getTime() > new Date(this.endTime).getTime()) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$confirm(`开始时间不能晚于结束时间!`, [{ text: '知道了' }]);
          })
        }
      }
    },
    endTime(val, oldVal) {
      if (this.startTime) {
        if (new Date(val).getTime() < new Date(this.startTime).getTime()) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$confirm(`结束时间不能早于开始时间!`, [{ text: '知道了' }]);
          })
        }
      }
    }
  },
  methods: {
    inuser() {
      this.$router.push('/govlogintuser');
    },
    openWeb(index) {
      this.$router.push({
        path: '/govlogintext/text',
        query: {
          type: index
        }
      });
    },

    initUserDw() {
      this.$http.get('/v1/user/getSsdwlbByGrxh').then(res => {
        this.DwItems = res;
        let hash = {};
        this.DwItems = this.DwItems.reduce((preVal, curVal) => {
          hash[curVal.dwxh] ? '' : (hash[curVal.dwxh] = true && preVal.push(curVal));
          return preVal;
        }, []);
        this.DwItems = this.DwItems.filter(item => {
          return item.dwqch && item.dwqch != null && item.dwqch != undefined && item.dwqch != '';
        });
      });
    },
    exit() {
      let isdfq = localStorage.getItem('panduandfq')
      if (isdfq == 'true') {
        this.$router.push('/govlogin?dfq=true');
      } else {
        this.$router.push('/govlogin');
      }
    },
    intext() {
      this.$router.push('/govlogintext/text');
    },
    exitLogin() {
      this.$confirm('确定要退出登录', [
        {
          text: '取消',
          onPress: () => { }
        },
        {
          text: '确定',
          onPress: () => {
            //清除后台token
            this.$http.get('/sys/login/logout').then(res => {

              let deviceNo = localStorage.getItem('deviceNo');
              let deviceType = localStorage.getItem('deviceType');
              this.$bit.storage.clear();
              this.$bit.session.clear();
              localStorage.setItem('deviceNo', deviceNo);
              localStorage.setItem('deviceType', deviceType);
              let isdfq = localStorage.getItem('panduandfq')
              if (isdfq == 'true') {
                this.$router.push('/govlogin?dfq=true');
              } else {
                this.$router.push('/govlogin');
              }

              this.userInfo = null;
            });
          }
        }
      ]);
    },
    //显示对应的图标
    showButtonUserFn() {
      let res = JSON.parse(localStorage.getItem('_userinfo'));
      this.imgdata = [{ img: img3, text: '预约' }];
      let pushData = [];
      if (res.dqdwlb == '开发企业') {
        pushData = ['商品房业主共有部分首次登记(开发商)','不动产登记资料查询', '预告预抵押合并登记', '预购商品房预告登记', '预告商品房期转现(所有权、抵押权)', '新建商品房转移登记'];
      }
      if (res.dqdwlb == '有房家庭') {
        pushData = ['房屋抵押权首次登记', '预告预抵押合并登记', '预购商品房预告登记', '不动产登记资料查询', '有房无房查询', '未成年人不动产查询', '不动产证书状态查询','地籍图查询', '存量房转移、抵押组合登记', '存量房买卖转移登记', '预告商品房期转现(所有权、抵押权)', '新建商品房转移登记'];
      }
      if (res.dqdwlb == '银行') {
        pushData = ['不动产登记资料查询', '抵押权注销登记'];
      }
      if (res.dqdwlb == '有房单位') {
        pushData = ['不动产登记资料查询', '有房无房查询', '不动产证书状态查询', '存量房转移、抵押组合登记', '存量房买卖转移登记', '预告商品房期转现(所有权、抵押权)', '新建商品房转移登记', '房屋抵押权首次登记'];
      }
      // if(res.dqdwlb=='经纪企业'){
      //    pushData = ['存量房转移、抵押组合登记','存量房买卖转移登记','预告商品房期转现(所有权、抵押权)','新建商品房转移登记','预告预抵押合并登记','预购商品房预告登记',]
      //      this.imgdata.push( {text:'房屋抵押权首次登记',router:'/list_clf',query:{ ywxh:16071},img:img6})
      // }
      pushData.forEach(item => {
        this.routerArr.forEach((itemt, index) => {
          if (item == itemt.text) {
            this.imgdata.push(this.routerArr[index]);
          }
        });
      });
    },
    showTabdw() {
      this.isshowTabdw = !this.isshowTabdw;
    },

    //切换左侧tab方法
    checkTab(index) {
      if (index == 1) {
        this.isActive = '我的申请';
      } else if (index == 2) {
        if (this.isshowDIANZI) {
          this.isshowDIANZI = false;
        }
        this.isActive = '我的电子证照';
        if (this.isFirstImg) {
          this.getImgBase();
          this.isFirstImg = false;
        }
      } else if (index == 4) {
        this.isActive = '统计报表';
      } else {
        // this.$confirm('该功能正在开发当中', [{ text: '确定' }]);
        // this.isActive = '我的预约'
      }
    },

    //页码点击切换
    changePageno(index) {
      if (index == 1) {
        if (this.pageData.currPageNo > 1) {
          this.pageData.currPageNo = this.pageData.currPageNo - 1;
          this.getListDataFn();
        }
      } else {
        if (this.pageData.currPageNo < this.pageData.pageTotal) {
          this.pageData.currPageNo = this.pageData.currPageNo + 1;
          this.getListDataFn();
        }
      }
    },
    //页码输入切换
    toPageNo() {
      if (this.pageNo <= this.pageData.pageTotal) {
        this.pageData.currPageNo = this.pageNo;
        this.getListDataFn();
      } else {
        this.pageData.currPageNo = this.pageData.pageTotal;
        this.getListDataFn();
      }
    },
    //上方按钮事件
    entenin(item) {
      if (item.text == '预约') {
        // this.$confirm('该功能正在开发当中', [{ text: '确定' }]);
      } else {
        if (item.text == '预告预抵押合并登记' || item.text == '预购商品房预告登记') {
          if (this.userdwlb == '有房家庭') {
            this.$confirm(`${item.text}由开发企业发起，无需个人网上申请`, [{ text: '知道了' }]);
            return
          }
        }
        if(item.router.indexOf('地籍图')!=-1){
          if(!this.isdfq ){
            window.location.href=`http://106.14.236.174:8077/proof-server/loginSso?appId=YCYTH&token=${localStorage.getItem('isToken')}`
          }else{
            window.location.href=`http://218.206.157.245:8077/proof-server/mapplat`
          }
        }else{
          this.$bit.storage.setItem('isfromSxd', 1)
          this.$router.push({
            path: item.router,
            query: item.query
          });
        }
      }
    },
    moveLeft() {
      if (this.positionNumber < 0) {
        this.$refs.listScrollRef.style.left = this.positionNumber + 180 + 'px';
        this.positionNumber = this.positionNumber + 180;
      }
    },
    moveRight() {
      if (this.imgdata.length > 5) {
        this.Maxright = (this.imgdata.length - 5) * 180
      } else {
        this.Maxright = 0
      }
      if (this.positionNumber > -this.Maxright) {
        this.$refs.listScrollRef.style.left = this.positionNumber - 180 + 'px';
        this.positionNumber = this.positionNumber - 180;
      }

    },

    //国图电子证照查询
    async getImgBase() {
      this.$loading.show();
      this.cardImgArr = [];
      let obj = {
        grqch: this.grInfo.grqch,
        grzjhm: this.grInfo.zjhm
      };
      try {
        let res = await http_noLoadingAndErrorMsg.post('/adiAllPost/bdc-dzzz-zzxx', obj)
        console.log(res)
        this.cardImgArr = res.dataList;
      } catch (e) {
        this.$confirm('该用户无宗地图，不动产权证，房屋分层分户图，个人房产证，宗地图等相关电子证照信息', [
          {
            text: '知道了'
          }
        ]);
      }

      this.getimg();
    },
    //获取业务量统计数据
    async getstatisticsData() {
      this.$loading.show();
      let res1 = await http_noLoadingAndErrorMsg.post('/bms/bigData/getSearchClickCount', {
        qxmc: this.isdfq ? '大丰区' : '盐城市',
        beginTime: this.startTime,
        endTime: this.endTime,
      })
      let res2 = await http_noLoadingAndErrorMsg.post('/bms/bigData/queryYwCount', {
        qxmc: this.isdfq ? '大丰区' : '盐城市',
        llywmc: ["商品期房转移：网签资管备案|收款|预告登记新建"],
        sjywmc: ["期房买卖抵(买卖)"],
        beginTime: this.startTime,
        endTime: this.endTime,
      })
      let res3 = await http_noLoadingAndErrorMsg.post('/bms/bigData/queryYwCount', {
        qxmc: this.isdfq ? '大丰区' : '盐城市',
        llywmc: ["商品期房转移：网签资管备案|收款|预告登记新建"],
        sjywmc: ["期房买卖"],
        beginTime: this.startTime,
        endTime: this.endTime,
      })
      let res4 = await http_noLoadingAndErrorMsg.post('/bms/bigData/queryYwCount', {
        qxmc: this.isdfq ? '大丰区' : '盐城市',
        llywmc: ["存量房抵押：网签资管备案|收款|登记新建"],
        sjywmc: ["存量房抵押"],
        beginTime: this.startTime,
        endTime: this.endTime,
      })
      console.log(res2, res3, res4)
      this.statisticsArr = [
        {
          ywmc: '不动产登记资料查询',
          ywl: res1.count
        }, {
          ywmc: '预告预抵押合并登记',
          ywl: res2[0].count
        }, {
          ywmc: '预购商品房预告登记',
          ywl: res3[0].count
        }, {
          ywmc: '房屋抵押权首次登记',
          ywl: res4[0].count
        },];
      this.$loading.hide();
    },
    saveData(data, filename) {
      var raw = window.atob(data);
      let rawLength = raw.length;
      //转换成pdf.js能直接解析的Uint8Array类型
      let uInt8Array = new Uint8Array(rawLength);
      for (let i = 0; i < rawLength; ++i) {
        uInt8Array[i] = raw.charCodeAt(i);
      }
      let blob = new Blob([uInt8Array], { type: 'application/pdf' });
      let objectUrl = URL.createObjectURL(blob);
      let aLink = document.createElement('a'); //新添加的  尝试

      aLink.download = filename; //新添加的  尝试
      aLink.href = objectUrl;
      aLink.click();
      console.log('aa2');
     
    },

    //系统内部电子证照
    async getimg() {
      let numberIndex = 0;
      let that = this
      let imgarr = ['婚姻登记电子证照', '中华人民共和国居民身份证',]
      let imgarrtwo = ['营业执照', '中华人民共和国房地产开发企业资质证书', '中华人民共和国建筑工程施工许可证', '建设工程规划许可证']
      if (this.userdwlb == '有房家庭') {
        imgarr.forEach((item, index) => {
          setTimeout(() => {
            this.$http
              .post('/adiAllPost/dsj-dzzz-zzxz', {
                CertificateHolderCode: this.grInfo.zjhm,
                CertificateNumber: '', //证照编号
                CertificateType: item
              })
              .then(res => {
                if (res.dataList) {

                  let obj = {
                    type: item,
                    zjhm: this.grInfo.zjhm,
                    imgSrc: res.dataList[0].imgBase64,
                    name: res.dataList[0].certificateType,
                    certificateType: res.dataList[0].certificateType,
                    bdcdjdydm: res.dataList[0].certificateNumber,
                    fileFormat: 'img'
                  };
                  that.cardImgArr.push(obj);
                  console.log(8889999, that.cardImgArr)
                }
                numberIndex = numberIndex + 1;
                if (numberIndex == 2) {
                  this.$loading.hide();
                } else {
                  this.$loading.show();
                }
              })
              .catch(err => {
                numberIndex = numberIndex + 1;
                if (numberIndex == 2) {
                  this.$loading.hide();
                } else {
                  this.$loading.show();
                }
              });
          }, index * 100);
        });
      } else {
        imgarrtwo.forEach((item, index) => {
          this.$http
            .post('/adiAllPost/dsj-dzzz-zzxz', {
              CertificateHolderCode: this.grInfo.dwinfo.zjhm,
              CertificateNumber: '', //证照编号
              CertificateType: item
            })
            .then(res => {

              if (res.dataList) {
                let obj = {
                  imgSrc: res.dataList[0].imgBase64,
                  name: res.dataList[0].certificateType,
                  certificateType: res.dataList[0].certificateType,
                  bdcdjdydm: res.dataList[0].certificateNumber,
                  fileFormat: 'img'
                };
                that.cardImgArr.push(obj);

              }
              numberIndex = numberIndex + 1;
              if (numberIndex == 6) {
                this.$loading.hide();
              } else {
                this.$loading.show();
              }
            })
            .catch(err => {
              numberIndex = numberIndex + 1;
            });
        });
        imgarr.forEach((item, index) => {

          this.$http
            .post('/adiAllPost/dsj-dzzz-zzxz', {
              CertificateHolderCode: this.grInfo.zjhm,
              CertificateNumber: '', //证照编号
              CertificateType: item
            })
            .then(res => {
              if (res.dataList) {
                console.log('a')
                let obj = {
                  imgSrc: res.dataList[0].imgBase64,
                  name: res.dataList[0].certificateType,
                  certificateType: res.dataList[0].certificateType,
                  bdcdjdydm: res.dataList[0].certificateNumber,
                  fileFormat: 'img'
                };
                that.cardImgArr.push(obj);

              }
              numberIndex = numberIndex + 1;

              if (numberIndex == 6) {
                this.$loading.hide();
              } else {
                this.$loading.show();
              }

            })
            .catch(err => {
              numberIndex = numberIndex + 1;

            });
        }
        );

      }

    },

    //将base64转换成可以查看的pdf流
    base64ToArrayBuffer(base64) {
      let binary_string = window.atob(base64);
      let rawLength = binary_string.length;
      let array = new Uint8Array(new ArrayBuffer(rawLength));
      for (var i = 0; i < rawLength; i++) {
        array[i] = binary_string.charCodeAt(i) & 0xff;
      }
      return array;
    },
    //查看电子证照方法
    showCardImg(item) {
      this.showImg = true;
      console.log(item)
      if (item.fileFormat == 'pdf') {
        //if(item.certificateType=='不动产权证'){
        this.showImgBox = false;
        let blob = this.base64ToArrayBuffer(item.base64);
        let that = this;
        this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
          data: blob
        });
        //这里判断电子证照是否显示，若不显示  则用图片的方式显示
        setTimeout(() => {
          if (that.$refs.pdfbox.firstChild.scrollHeight < 50) {
            this.showImgBox = true;
            this.shouwImgSrc = item.base64;
          }
        }, 100);

      } else {
        if (item.imgSrc) {
          this.shouwImgSrc = item.imgSrc;
        } else {
          this.shouwImgSrc = item.base64;
        }
        this.showImgBox = true;

      }
    },

    //交款即发证方法
    jfjbzFn(ywxh) {
      if (this.$bit.isStaffFn() === '是') {
        this.$bit.router.push(`/list_staff?ywxh=${ywxh}&jfjfz=1`);
      } else {
        this.$bit.router.push(`/list_xf?ywxh=${ywxh}&jfjfz=1&type=agent`);
      }
    },

    //办件列表查询数据
    async init() {
      this.listData = []
      if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
        this.searchData.grqch = this.grInfo.grqch;
        this.searchData.zjhm = this.grInfo.zjhm;
        this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
      } else {
        this.searchData.grqch = this.grInfo.dwinfo.dwqch;
        this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
        this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
      }
      await this.$loading.show();
      this.getListDataFn();
    },
    async getListDataFn() {
      let getData = {
        pageSize: this.pageData.pageSize,
        currPageNo: this.pageData.currPageNo,
        zt: 0
        //type: this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1 ? '' : 'company',
        //query: {...this.searchData}
      };
      if(this.isSucess == '在办'){
        getData.zt = 0
      }else{
        getData.zt = 1
      }
      await this.$http
        .post('/bms/search/pageSearch', getData)
        .then(async res => {
          this.listData = res.rows.filter(val => { val.uuid = this.$bit.uuid(); val.isFQR = this.isFQRFn(val); return val });
          console.log(this.listData)
          this.pageData.total = res.total;
          this.pageData.pageTotal = res.pageTotal;
          this.pageNo = this.pageData.currPageNo;
          this.listLoad = false;
          await this.$loading.hide();
        })
        .catch(async err => {
          await this.$loading.hide();
        });
    },
    isFQRFn(item) {
      let isFQR = false;
      let grqch = item.xgrqc;
      let zjhm = item.xgrzjhm;
      let qllb = item.hdczqllb;
      let dwlb = item.xgrdwjs;
      let dwqch = item.xgrdwqc;
      console.log(this.grInfo)
      if (qllb != '限制权') {
        if ((qllb == '抵押权' && item.xgr && item.sjywmc.indexOf('注销') == -1) || (!grqch || !zjhm)) {
          if (item.xgr && item.xgr.jd_xgr) {
            dwlb = item.xgr.jd_xgr.dwlb;
            dwqch = item.xgr.jd_xgr.dwqch;
            grqch = item.xgr.jd_xgr.grqch;
            zjhm = item.xgr.jd_xgr.zjhm;
          } else if (item.xgr && item.xgr.yd_xgr) {
            dwlb = item.xgr.yd_xgr.dwlb;
            dwqch = item.xgr.yd_xgr.dwqch;
            grqch = item.xgr.yd_xgr.grqch;
            zjhm = item.xgr.yd_xgr.zjhm;
          }
        }
        if (grqch == this.grInfo.grqch && zjhm == this.grInfo.zjhm && dwlb == this.grInfo.dwinfo.dwlb && dwqch == this.grInfo.dwinfo.dwqch) {
          isFQR = true;
        }
      } else {
        if (this.grInfo.dwinfo && (this.grInfo.dwinfo.dwlb.indexOf('法院') != -1 || this.grInfo.dwinfo.dwlb.indexOf('住建') != -1 || this.grInfo.dwinfo.dwlb.indexOf('资规') != -1)) {
          isFQR = true;
        }
      }
      return isFQR ? '是' : '否';
    },


    //撤回方法
    async revokeFn(item) {
      await this.$confirm(`业务编号:${item.ywbh},确认撤回此业务?`, [
        { text: '暂不撤回' },
        {
          text: '确认撤回',
          onPress: async () => {
            await this.$loading.show();
            await this.$api.ywRevoke({ ywbh: item.ywbh, hddyxh: item.hddyxh }).then(async res => {
              await this.$loading.hide();
              await this.$confirm('撤回成功!', [
                {
                  text: '知道了',
                  onPress: async () => {
                    this.$loading.show()
                    this.listData = [];
                    this.init();
                  }
                }
              ]);
            });
          }
        }
      ]);
    },
    //取消
    async cancelFn(item) {
      await this.$confirm(`业务编号:${item.ywbh},确认取消此业务?`, [
        { text: '暂不取消' },
        {
          text: '确认取消',
          onPress: async () => {
            await this.$loading.show();
            await this.$api.ywCancel({ ywbh: item.ywbh, hddyxh: item.hddyxh }).then(async res => {
              this.$loading.show()
              this.listData = [];
              this.init();
            });
          }
        }
      ]);
    },
    //进度
    async goProcessFn(item) {
      console.log(item);
      await this.$loading.show();
      if (item.xtmc == '一体化') {
        this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else {
        this.$bit.router.push('/ctt/yw/pubyw/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }
    },

    //详情
    async goDetailFn(item) {
      await this.$loading.show();
      if (item.llywmc.indexOf('测绘成果备案新建') != -1 && item.hdmc == '申请') {
        this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else {
        if (item.llywmc.indexOf('资金监管协议') != -1) {
          this.$bit.router.push('/zjjg_create', { ywbh: item.ywbh, ywxh: item.ywmcxh });
        } else if (item.llywmc.indexOf('资金监管收款') != -1) {
          this.$bit.router.push('/zjjg_collect', { ywbh: item.ywbh, ywxh: item.ywmcxh });
        } else if (item.llywmc.indexOf('资金监管付款') != -1) {
          this.$bit.router.push('/zjjg_pay', { ywbh: item.ywbh, ywxh: item.ywmcxh });
        } else if (item.llywmc.indexOf('预售许可') != -1) {
          this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('建设进度查勘') != -1) {
          this.$bit.router.push('/detailys_jsjd', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('幢价格会商') != -1) {
          this.$bit.router.push('/detailys_zjghs', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('现售许可') != -1) {
          this.$bit.router.push('/detailXianShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else {
          if (this.$bit.isStaffFn({}, item) === '是') {
            this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.xgrdwjs && item.xgrdwjs.indexOf('经纪企业') != -1 && item.sjywmc.indexOf('抵(抵押)') == -1 && item.jfjfz != '是') {
            this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('现房') != -1) {
            this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('期房') != -1) {
            this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('存量房') != -1) {
            this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else {
            this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
        }
      }
    },

    //角色切换
    async loginFn(logData, dwlb) {
      await this.$loading.show();
      await this.$http
        .get(`/sys/login/changeRoleType?grxh=${logData}`, { bitload: false })
        .then(async res1 => {
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          await this.$bit.storage.setItem('isLogin', true);
          await this.$bit.storage.setItem('isToken', res1);
          await this.$store.commit('isLogin', true);
          await this.$store.commit('isToken', res1);
          let timer = setTimeout(async () => {
            clearTimeout(timer);
            await this.$api.getGrInfo().then(async res => {
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              //存到vuex
              await this.$store.commit('userInfo/set', res);
              if (res.dwinfo) {
                res.userinfo.dwinfo = res.dwinfo;
                res.userinfo.dwinfo.dwid = res.dwid;
              }

              this.grInfo = res.userinfo
              await this.$loading.hide();
              await this.$message.success('账号切换成功!');
              await this.$router.replace('/govlogintuser');
              this.pageData.currPageNo = 1;
              let resa = JSON.parse(localStorage.getItem('_userinfo'));
              this.userdwlb = resa.dqdwlb;
              this.initUserDw();
              this.showButtonUserFn();
              this.init();
              this.isActive = '我的申请'
              this.isshowTabdw = false;
              this.isFirstImg = true
              this.$refs.listScrollRef.style.left = 0;
            });
          }, 1000);
        })
        .catch(async err => {
          await this.$loading.hide();
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          await this.$confirm('角色切换失败,请重新登录.014MDX', [
            {
              text: '知道了',
              onPress: async () => {
                if (window.baseConfig.versionType.indexOf('体验区') !== -1) {
                  await this.$router.replace('/govlogin');
                }
              }
            }
          ]);
        });
    },
    checkzt(text){
      if( this.isSucess!=text){
        this.isSucess = text
        this.getListDataFn()
      }
    }
  }
};
</script>

<style lang="scss" scoped>
@import "./pdfh5.css";
.contenta {
  width: 100%;
  padding-bottom: 20px;
  background: #eaf4fe;
  overflow-x: scroll;
  .content-body {
    width: 1200px;
    margin-left: auto;
    margin-right: auto;
    background: #eaf4fe;
  }
  .one {
    height: 56px;
    line-height: 56px;
    box-sizing: border-box;
    border-bottom: 1px solid #ccc;
    color: #1d87d1;
    font-size: 20px;
    padding: 0 20px;

    text-overflow: ellipsis;
    white-space: nowrap;
    background: #fff;
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .welcome-word {
      margin-right: 20px;
      display: inline-block;
      font-size: 22px;
      font-weight: 700;
      max-width: 560px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      vertical-align: bottom;
    }
    span {
      margin-right: 20px;
    }
  }
  .carouselView-box {
    width: 100%;
    height: 140px;
  }
  .carouselView-left {
    width: 70px;
    float: left;
    height: 140px;
    background: #fff;
    display: flex;
    padding-top: 30px;
    box-sizing: border-box;
    padding-left: 20px;
  }
  .carouselView {
    background: #fff;
    float: left;
    box-sizing: border-box;
    height: 140px;
    width: 1060px;
    overflow: hidden;
    position: relative;

    box-sizing: border-box;
    .carouselView-content {
      height: 140px;
      width: 5000px;
      position: absolute;
      top: 0px;
      left: 0px;
      transition: left 0.5s;
    }
    .item {
      float: left;
      height: 140px;
      width: 180px;
      display: flex;
      align-items: center;
      padding-top: 10px;
      box-sizing: border-box;
      flex-direction: column;
      cursor: pointer;
      .img {
        width: 60px;
        height: 60px;
        margin-bottom: 10px;
      }
      .text {
        font-size: 16px;
        line-height: 20px;
        width: 100%;
        padding-left: 40px;
        padding-right: 40px;
        box-sizing: border-box;
        text-align: center;
      }
      .texttwo {
        padding-left: 50px;
        padding-right: 50px;
      }
    }
  }
  .table-content {
    height: 610px;
    width: 1200px;
    margin-left: auto;
    margin-right: auto;
    margin-top: 10px;
    .left {
      float: left;
      width: 240px;
      height: 610px;
      background: #eaedf1;
      .item {
        width: 240px;
        font-size: 16px;
        height: 75px;
        position: relative;
        box-sizing: border-box;
        padding-left: 40px;
        padding-right: 15px;
        line-height: 75px;
        text-align: center;
        cursor: pointer;
        img {
          position: absolute;
          left: 35px;
          top: 23px;
        }
      }
      .isInfoActive {
        background: #1d87d1;
        color: #fff;
      }
    }
    .right {
      width: 950px;
      margin-left: 10px;
      height: 610px;
      float: left;
      background: #fff;
      padding: 10px;
      box-sizing: border-box;
      .right-first {
        width: 100%;
        height: 100%;
      }
      .right-second {
        width: 100%;
        height: 100%;
        .noImgArr {
          width: 100%;
          height: 100%;
          text-align: center;
          font-size: 20px;
          line-height: 60px;
        }
        .img-box {
          height: 200px;
          width: 300px;
          margin-right: 10px;
          float: left;
          margin-bottom: 10px;
          box-shadow: 0 3px 1px -2px rgb(0 0 0 / 20%),
            0 2px 2px 0 rgb(0 0 0 / 14%), 0 1px 5px 0 rgb(0 0 0 / 12%);
          img {
            width: 300px;
            height: 150px;
          }
          div {
            height: 40px;
            width: 100%;
            line-height: 40px;
            text-align: center;
            font-size: 14px;
          }
        }
      }
      .right-third {
        width: 100%;
        height: 100%;
      }
    }
  }
}

//分页器样式
.page {
  width: 100%;
  height: 30px;

  margin-top: 10px;
  display: flex;
  justify-content: center;
  .pagebutton {
    height: 28px;
    width: 68px;
    border: 1px solid #e2e2e2;
    float: left;
    line-height: 28px;
    font-size: 12px;
    text-align: center;
    cursor: pointer;
  }
  .margin-r {
    margin-right: -1px;
  }
  .margin-l {
    margin-left: -1px;
  }
  .pageNumber {
    float: left;
    height: 30px;
    width: 40px;
    border: 1px solid #e2e2e2;
    line-height: 28px;
    font-size: 12px;
    text-align: center;
    background: #1d87d1;
    color: #fff;
    margin-top: -1px;
    border-radius: 2px;
  }
  .total {
    height: 30px;
    float: left;
    margin-left: 10px;
    font-size: 12px;
    line-height: 30px;
    span {
      margin: 0 5px;
    }
  }
  .page-input {
    padding-left: 10px;
    height: 30px;
    line-height: 30px;
    text-align: left;
    font-size: 12px;
    float: left;
    input {
      height: 28px;
      width: 30px;
      padding: 0 3px;
      margin: 0 10px;
      border: 1px solid #e2e2e2;
      outline: none;

      text-align: center;
      font-size: 12px;
    }
    div {
      width: 46px;
      font-size: 12px;
      border: 1px solid #e2e2e2;
      height: 28px;
      line-height: 28px;
      float: right;
      text-align: center;
      margin-left: 10px;
      cursor: pointer;
    }
  }
}

//头部组件样式
.headerd {
  height: 60px;
  width: 100%;
  background: #1d87d1;
  padding-bottom: 20px;
  .box {
    width: 1200px;
    height: 60px;
    display: flex;
    margin-left: auto;
    margin-right: auto;
    align-items: center;

    .icon {
      width: 40px;
      height: 40px;
      float: left;
      background: url("../../../assets/govloginlogo.png");
      background-repeat: no-repeat;
      background-size: 40px 40px;
    }
    .title {
      width: 700px;
      height: 40px;
      float: left;
      padding-left: 10px;
      color: #fff;

      .onee {
        height: 16px;
        width: 100%;
        font-size: 14px;
        line-height: 14px;
        .text1 {
          float: left;
          height: 100%;
          line-height: 16px;
        }
        .text2 {
          float: left;
          height: 100%;
          line-height: 16px;
        }
        .circle {
          width: 10px;
          height: 100%;
          float: left;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-right: 2px;
          margin-left: 2px;
          .circle-item {
            width: 6px;
            height: 6px;
            background: #fff;
            border-radius: 50%;
          }
        }
      }
      .two {
        height: 40px;
        font-size: 24px;
        line-height: 40px;
        cursor: pointer;
        font-weight: 30px;
      }
    }
    .back-button {
      height: 26px;
      box-sizing: border-box;
      cursor: pointer;
      width: 127px;
      line-height: 24px;
      float: left;

      border: 1px solid #d6e5f4;
      border-radius: 5px;
      text-align: center;
      font-size: 14px;
      color: #d6e5f4;
      position: relative;
      padding-left: 22px;
      margin-right: 10px;
      .img {
        width: 17px;
        height: 13px;
        position: absolute;
        transform: translate(0, -50%);
        top: 50%;
        left: 5px;
        background: url("../../../assets/huitui.png");
      }
    }
    .right {
      width: 104px;
      height: 60px;
      float: right;
      line-height: 60px;
      padding: 0 20px;
      color: #fff;
      font-size: 14px;
      cursor: pointer;
    }
    .right:hover {
      background: #1675b8;
    }
  }
}

//苏小登修改组件样式
.v-application .elevation-1 {
  box-shadow: none !important;
}
.v-data-table-header {
  height: 40px;
}
.v-data-table {
  border-radius: 0px;
  border: 1px solid #e6e6e6;
  th {
    height: 40px !important;
  }
}
.v-data-table thead tr th {
  height: 40px !important;
}

::v-deep th {
  height: 40px !important;
  background: #f2f2f2;
  border-right: 1px solid #e6e6e6;
  text-align: center !important;
  box-sizing: border-box;
}
::v-deep td {
  height: 40px !important;
  background: #fff;
  border-right: 1px solid #e6e6e6;
  text-align: center !important;
  box-sizing: border-box;
}
::v-deep .text-start {
  text-align: center !important;
}
.dialog-title {
  height: 50px;
  font-size: 20px;
  line-height: 50px;
  text-align: center;
}
.dialog-img {
  width: 800px;
  height: 450px;
  overflow-y: auto;

  border: 2px solid #e2e2e2;
  margin-left: auto;
  margin-right: auto;

  img {
    width: 800px;
  }
}
.dialog-button {
  height: 70px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 500;
  button {
    padding: 0 20px;
    height: 40px;
    line-height: 40px;
    text-align: center;
    background: #1d87d1;
    border-radius: 2px;
    color: #fff;
    font-size: 14px;
  }
}
::v-deep .v-dialog {
  overflow: hidden !important;
}
.button-s {
  padding: 0 10px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  background: #1d87d1;
  border-radius: 2px;
  color: #fff;
  font-size: 14px;
  position: relative;
  cursor: pointer;
  .list-box {
    box-sizing: border-box;
    transition: height 2s;
    position: absolute;
    flex-direction: column;
    top: 30px;
    right: 0px;
    z-index: 20;
    border: 1px solid #d2d2d2;
    background: #fff;
    display: none;
    .list-box-item {
      line-height: 30px;
      font-size: 14px;
      text-align: left;
      color: #000;
      padding-left: 10px;
      padding-right: 10px;
    }
    .list-box-item:hover {
      background: #1d87d1;
      color: #fff;
    }
  }
}
.button-s:hover {
  .list-box {
    display: flex;
  }
}
.button-cancel {
  background: #f54743;
}
::v-deep .v-btn--fab.v-btn--contained {
  box-shadow: none;
}
@media screen and (max-width: 1200px) {
  .headerd {
    width: 1200px;
  }
}
.check-zt{
  height: 40px;
  width: 200px;
  margin-bottom: 10px;
  display: flex;

  .check-zt-left{
    width: 70px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #606266;;
    font-size: 14px;
    border: 1px solid #dcdfe6;
  }
  .check-zt-right{
    width: 70px;
    height: 40px;
    background: #409eff;;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 14px;
  }
  .border-left{
    border-radius: 4px 0 0 4px;
  }
  .border-right{
    border-radius: 0 4px 4px 0;
  }
}
</style>
