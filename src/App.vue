<template>
  <div style="height:100%">
    <v-app   :class=" isSuxiaodeng? 'suxiaodeng':class_bar" style="position: relative;;width: 100%;height: 100%;">
      <template v-if="appShow">

        <!-- <suxiaodengtab v-if="$store.state.tabload.tabload.show&&isShowSuxiaodeng"></suxiaodengtab> -->
        <!-- appbar -->
        <!-- 暂时添加苏小登导航按钮 -->

        <v-app-bar  v-cloak :ripple="false" class="bit-app-bar" dense app v-if="$store.state.tabload.tabload.show&&(($route.path=='/index'||$route.path=='/new_index'||$route.path=='/chart'||$route.path=='/chart_max'||$route.path=='/chart_ranking'||$route.path=='/chart_scroll'||$route.path=='/chart_rosechart'||$route.path=='/chart_qt'||$route.path=='/chart_max_qt'||$route.path=='/chart_jj_qt'||$route.path=='/chart_zj_qt'||$route.path=='/chart_mj_qt'||$route.path=='/chart_ts_qt')?(dqCity.indexOf('重庆')!=-1 || is_new_page)?false:$store.state.tabload.tabload.show:$store.state.tabload.tabload.show)" height="60px">
          <div class="lyg_app_rank" v-if="$route.path==='/index'">
            <div>
              <v-app-bar-nav-icon style="color: #fff;" @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
            </div>
            <div class="lyg_app_rank_name">更多</div>
          </div>
          <v-toolbar-title class="text-uppercase" style="display: flex;justify-content: flex-start;align-items:center ">
            <div class="lyg_app_rank1">
              <div>
                <div class="lyg_app_name" @click="goUser($event)" :class="class_grqch">{{grqch}}</div>
              </div>
              <div class="lyg_app_rank_name name_len">{{dqjs}}</div>
            </div>
          </v-toolbar-title>
          <v-spacer></v-spacer>
          <v-toolbar-items style="display: flex;justify-content: center;align-items: center;">
            <template v-if="+appBar.logoType == 1">
              <div class="lyg_app_rank">
                <div>
                  <v-btn icon color="pink" style="margin: 0 1px;" @click="()=>{$router.replace('/rank')}">
                    <v-icon style="color: #fff;">mdi-chart-line</v-icon>
                  </v-btn>
                </div>
                <div class="lyg_app_rank_name">排名</div>
              </div>
              <div class="lyg_app_rank">
                <div>
                  <v-btn icon v-if="$bit.deviceType == 'Mobile'" style="margin: 0 1px;" @click="fnScan">
                    <v-icon style="color: #fff;">mdi-credit-card-scan-outline</v-icon>
                  </v-btn>
                  <v-btn icon data-cy="fileBtn" v-if="$bit.deviceType == 'PC'" style="margin: 0 1px;position: relative;z-index: 1;">
                    <input type="file" class="fileBtn" @change="handleFiles($event)" style="position: absolute; opacity:0;width:100%;height:110%;z-index:2;cursor: pointer;" capture="camera" accept=".png, .jpg, .jpeg" />
                    <v-icon style="color: #fff;">mdi-credit-card-scan-outline</v-icon>
                  </v-btn>
                </div>
                <div class="lyg_app_rank_name">扫码</div>
              </div>
              <!-- <div class="lyg_app_rank">
                <div>
                  <v-btn icon style="margin: 0 1px;" @click="openqy">
                    <v-icon style="color: #fff;">mdi-face-agent</v-icon>
                  </v-btn>
                </div>
                <div class="lyg_app_rank_name">客服</div>
              </div> -->
              <div class="lyg_app_rank">
                <div>
                  <v-btn icon style="margin: 0 1px;" @click="goUser($event)">
                    <v-icon style="color: #fff;">mdi-account</v-icon>
                  </v-btn>
                </div>
                <div class="lyg_app_rank_name">我的</div>
              </div>
            </template>
            <template v-if="+appBar.logoType > 1">
              <template v-if="$route.path!='/govlogin'&&$route.path!='/govlogintuser'&&$route.path.indexOf('/govlogintext')==-1&&(+appBar.logoType > 1)&&($route.path!='/login')&&($route.path.indexOf('/third-login')==-1&&($route.path!='/websocket'))">
                <v-btn icon class="bit-btn-back" style="margin: 0 1px;display: flex;flex-direction: column;justify-content: center;align-items: center;" @click.prevent="backFn">
                  <v-icon>mdi-arrow-left</v-icon>
                  <span>返回</span>
                </v-btn>
              </template>
            </template>
          </v-toolbar-items>
          <v-dialog v-model="drawer" fullscreen hide-overlay transition="dialog-bottom-transition">
            <v-card>
              <v-toolbar dark color="primary">
                <v-btn icon dark @click="drawer = false">
                  <v-icon style="color: #fff;">mdi-close</v-icon>
                </v-btn>
              </v-toolbar>
              <v-expansion-panels accordion focusable v-model="panel">
                <v-expansion-panel v-for="(item,i) in homedata" :key="i">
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
        </v-app-bar>
        <!-- 路由 -->
        <v-content v-if="routerShow" style="width: 100%;height:100%" :style="{'opacity':hiddenLoad?'0 !important':'1'}">
          <keep-alive :exclude="nokeep" >
            <router-view  v-if="$route.meta.keepAlive" :key="$route.fullPath"   @homedata="homeselect" @dqdata="dqselect" @dqcityselect="cityselect" @dqbotval="bottomVal" @newpage="newPageFn" @scanType="scanTypeFn">
            </router-view>
          </keep-alive>
          <router-view v-if="!$route.meta.keepAlive"  @homedata="homeselect" @dqdata="dqselect" @dqcityselect="cityselect" @dqbotval="bottomVal" :key="$route.fullPath" @newpage="newPageFn" @scanType="scanTypeFn"></router-view>
        </v-content>
        <input ref="inputSelect" type="file" @change="handleFiles($event)" style="display:none" capture="camera" accept=".png, .jpg, .jpeg" />
        <v-bottom-navigation class="bottom_btn" @change="clickImg" v-model="bot_val" app :color="dqCity.indexOf('宝鸡')!=-1?'#66A077':'#3B94FF'" grow height="70px" v-if="($route.path=='/index'||$route.path=='/user'||$route.path=='/new_index')&&(dqCity.indexOf('重庆')!=-1 || is_new_page)&&(dqCity.indexOf('宝鸡')==-1||$bit.deviceType == 'Mobile')">
          <v-btn @click="()=>{$router.replace('/index')}">
            <span style="display:block;margin-top:4px">首页</span>
            <!-- <v-icon large>mdi-home</v-icon> -->
            <img :src="indexImg" alt="">
          </v-btn>
          <v-btn v-if="$bit.deviceType == 'Mobile'" @click="fnScan">
            <span style="display:block;margin-top:4px">扫一扫</span>
            <!-- <v-icon large>mdi-qrcode-scan</v-icon> -->
            <img :src="scanImg" alt="">
          </v-btn>
          <v-btn v-if="$bit.deviceType == 'PC'" style="margin: 0 1px;position: relative;z-index: 1;">
            <input type="file" class="fileBtn" @change="handleFiles($event)" style="position: absolute; opacity:0;width:100%;height:110%;z-index:2;cursor: pointer;" capture="camera" accept=".png, .jpg, .jpeg" />
            <span style="display:block;margin-top:4px">扫一扫</span>
            <!-- <v-icon large>mdi-qrcode-scan</v-icon> -->
            <img :src="scanImg" alt="">
          </v-btn>
          <v-btn @click="()=>{$router.replace('/user')}">
            <span style="display:block;margin-top:4px">我</span>
            <!-- <v-icon large>mdi-account</v-icon> -->
            <img :src="userImg" alt="">
          </v-btn>
        </v-bottom-navigation>
        <!-- 返回 -->
        <div class="silde-tools" v-if="$route.path!='/govlogin'&&$route.path!='/govlogintuser'&&$route.path.indexOf('/govlogintext')==-1">
          <span class="tool" title="回到顶部" @click.prevent="scrollToTopFn" v-if="isShowBackTop">
            <v-icon>mdi-arrow-collapse-up</v-icon>
          </span>
          <!-- <span class="tool" title="返回上一页" @click.prevent="backFn" v-if="(+appBar.logoType > 1)&&($route.path!='/login')&&($route.path.indexOf('/third-login')==-1&&($route.path!='/websocket'))"><v-icon>mdi-arrow-left</v-icon></span> -->
        </div>
        <!-- 外设 -->
        <externalDevices ref="externalDevices" v-show="dqCity.indexOf('重庆')==-1&&$bit.deviceType=='PC'&&$route.path!='/websocket'&&$route.path!='/govlogin'&&$route.path!='/govlogintuser'&&$route.path.indexOf('/govlogintext')==-1"></externalDevices>
			</template>
      <!-- app升级 -->
      <template v-if="!appShow && !updateData.await">
        <v-dialog v-model="dialog" persistent max-width="350" class="bit-app-update">
          <v-card>
            <v-card-title class="headline" style="font-size:20px !important;">发现新版本 {{ dqversion }}→{{ fwversion }}</v-card-title>
            <v-card-text class="pb-0">
              <div class="pb-2"><span style="font-size: 16px;">本次更新内容:</span></div>
              <div class="pl-1" v-for="(d, i) in updateData.desc" :key="i">
                <span style="display: inline-block;text-indent: 8px;">{{ i + 1 }}.{{ d }}</span>
              </div>
            </v-card-text>
            <v-card-actions style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
              <div class="py-1">
                <span style="font-size: 14px;">正在更新{{updateData.loaded}}MB/{{updateData.total}}MB({{updateData.progress}}%)</span>
              </div>
              <v-progress-linear class="bit-app-update-progress-linear" color="light-blue" height="16" striped rounded value="100"></v-progress-linear>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </template>
      <!-- 环境选择 .filter(item=>{if(item.name!='aws'){return item}})-->
      <template v-if="cityOpts.length>0">
        <v-dialog class='city-box-form' v-model="overlay_city" fullscreen hide-overlay transition="dialog-bottom-transition">
          <v-card light class="mx-auto pa-4 py-2">
            <v-toolbar dark color="#3B94FF">
                <v-btn icon dark @click="overlay_city = false">
                  <v-icon style="color: #fff;">mdi-close</v-icon>
                </v-btn>
            </v-toolbar>
            <div class='city-search-box city-search-box-im'>
              <v-text-field
                  v-model="searchCityText"
                  placeholder="请输入城市名查询"
                  prepend-inner-icon="mdi-magnify"
                  filled
                  rounded
                  dense
                  color="#3B94FF"
                  background-color="#F6F7F9"
              ></v-text-field>
                <!-- <v-icon>mdi-magnify</v-icon>
                <input v-model="searchCityText" placeholder='输入城市名查询' class='city-search city-search-im' type="text" /> -->
            </div>
              <div>
                <div class='dqcity-box'>当前城市:<span>{{dqCity}}</span> </div>
                <div class='search-list' v-if='searchCiytList.length>0'>
                  <div class='search-list-title'>搜索列表：</div>
                  <div class='search-list-info'>
                    <div class='search-list-info-item' @click="changeBaseUrlByList(city.dickey)" v-for="city in searchCiytList" :key='city.dicvalue'>
                      {{city.dickey}}
                    </div>
                  </div>
                </div>
                <div class='dqcity-box-two' v-if='searchCiytList.length==0'>城市选择:</div>
                <div v-if='searchCiytList.length==0'>
                  <div v-for="group in cityOpts" :key="group.Title" :id="group.Title">
                    <div class="t-index-address__anchor">
                      <span>{{group.Title}}</span>
                    </div>
                    <div class="t-index-address__list">
                      <div v-for="(city,index) in group.List" :key="index" class="t-index-address__cell" @click="changeBaseUrlByTxl(city.versionType)">
                        <span>{{city.versionType}}</span>
                      </div>
                    </div>
                  </div>
                  <div class="t-index-address__sidebar">
                    <div class="t-index-address__index" v-for="group in cityOpts" :key="group.Title"
                    @touchstart.prevent="onTouchMove(group.Title)" @touchend.prevent="onTouchStop"
                    @touchcancel.prevent="onTouchStop">
                      <span>{{group.Title}}</span>
                    </div>
                  </div>
                  <div class="t-index-address__alert" v-if="touchmove">
                      <span>{{ activeIndex }}</span>
                  </div>
                </div>
                <!-- <div class='search-list-info' v-if='searchCiytList.length==0'>
                  <button @click="changeBaseUrl($event,city.versionType)" v-for="(city,index) in cityOpts" :key="index">
                    {{city.versionType}}
                  </button>
                </div> -->
                <!-- <v-radio-group v-if='false' v-model="dqCity">
                  <span class="my-1" v-for="(city,index) in cityOpts" :key="index" @click="changeBaseUrl($event,city.versionType)">
                    <v-radio :label="city.versionType" :value="city.versionType"></v-radio>
                  </span>
                </v-radio-group> -->
              </div>
            </v-card>
        </v-dialog>
      </template>

      <!-- rag弹窗 -->
      <v-dialog class='city-box-form' v-model="showRag"  max-width="600" min-height="65%" persistent>
        
            <v-card
              class="mx-auto"
              max-width="600"
            >
              <v-card-title>
            <span class="text-h6 font-weight-bold">{{ragTitle}}</span>
            </v-card-title>
            <v-card-text class="text-h5 ">
              <span class='font-class' v-html="ragText"></span>
            </v-card-text>
            <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn class="ml-1 l0" color="primary"  @click="showRag=!showRag" >
              关闭
            </v-btn>
          </v-card-actions>
          </v-card>
        
      </v-dialog>
      <!-- 聊天IM -->
      <bitChat v-if="$bit.deviceType == 'PC'" :isOpen="isOpen" @CloseOpen="CloseOpen" ref="bitChatRef"></bitChat>
      <div v-if="$route.path!='/third-login-tls-mobile'&&$route.path!='/login'&&isTongLing" class='ALL-icon'>
          <div class="button-box">
            <div class="button-box-icon" >
              <div  v-if="$bit.deviceType == 'Mobile'" >
                <v-img
                @click="fnScan"
								width="30"
								height="30"
								:src="require('./assets/index_send.svg')"
								lazy-src="./assets/loading.gif"
							></v-img>
              </div>
              <div v-if="$bit.deviceType == 'PC'" style="position: relative;"">
                <input type="file" class="fileBtn" @change="handleFiles($event)" style="position: absolute; opacity:0;width:100%;height:110%;z-index:2;cursor: pointer;" capture="camera" accept=".png, .jpg, .jpeg" />
                <v-img
								width="30"
								height="30"
								:src="require('./assets/index_send.svg')"
								lazy-src="./assets/loading.gif"
							></v-img>
              </div>
              
            </div>
            <div class='button-box-text'>扫码</div>
           </div>
           <div class="button-box-line"></div>
            <div class="button-box">
            <div class="button-box-icon" >
              <v-img
                @click="list_History"
								width="30"
								height="30"
								:src="require('./assets/index_list.svg')"
								lazy-src="./assets/loading.gif"
							></v-img>
            </div>
            <div class='button-box-text'>查件</div>
           </div>
           <div class="button-box-line"></div>
           <div class="button-box">
            <div class="button-box-icon" >
              <v-img
                @click="messageClick"
								width="30"
								height="30"
								:src="require('./assets/message.svg')"
								lazy-src="./assets/loading.gif"
							></v-img>
            </div>
            <div class='button-box-text'>消息</div>
           </div>
           <div class="button-box-line"></div>
           <div class="button-box">
            <div class="button-box-icon" >
              <v-img
                @click="argsClick"
								width="30"
								height="30"
								:src="require('./assets/book.svg')"
								lazy-src="./assets/loading.gif"
							></v-img>
            </div>
            <div class='button-box-text'>知识</div>
           </div>
      </div>
    </v-app>
 

 
  </div>
</template>
<script>
/*eslint-disable*/
import Vue from 'vue';
import externalDevices from '@/components/externalDevices/externalDevices.vue';
//import suxiaodengtab from '@/components/suxiaodengtab/suxiaodengtab.vue';
import bitChat from '@/components/bitChat/bitChat.vue';
import list_history from './pages/list/list_history';
// import ChineseHelper from '@/common/ChineseHelper.js'
export default {
  name: 'App',
  components: {
    externalDevices,
    bitChat,
    //suxiaodengtab
  },
  data() {
    return {
      is_new_page: true,
      bot_val: 0,
      indexImg: require('./assets/cq/index_c.svg'),
      scanImg: require('./assets/cq/scan.svg'),
      userImg: require('./assets/cq/user.svg'),
      isBaoJi: window.baseConfig.versionType.indexOf('宝鸡') != -1,
      isYancheng: window.baseConfig.versionType.indexOf('盐城') != -1,
      isSuxiaodeng: localStorage.getItem('isfromSxd') == 1,
      //class类名变量
      class_bar: 'otherCity',
      class_grqch: 'otherCity_grqch',
      isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
      isBeiHai: window.baseConfig.versionType.indexOf('北海') != -1,
      isTongLing:window.baseConfig.versionType.indexOf('铜陵') != -1,
      hiddenLoad: false,
      //导航抽屉
      drawer: false,
      dqjs: '',
      grqch: '',
      panel: 0,
      homedata: [],
      overlay_city: false,
      routerShow: true,
      dialog: true,
      //盐城帮助文档
      helpDoc: false,
      appShow: true,
      dqversion: '',
      fwversion: '',
      updateData: {
        name: '',
        version: '',
        date: '',
        fileName: '',
        downUrl: '',
        desc: '',
        loaded: 0,
        total: 0,
        progress: 0,
        await: true
      },
      dqCity: '',
      cityOpts: [],
      isShowBackTop: false,

      changeCityToPath: null,

      isShowSuxiaodeng: false,
      
      searchCityText: '',
      searchCiytList: [
        // {dickey:'北海',dicvalue:'450500'}, {dickey:'铜陵',dicvalue:'340700'}, {dickey:'连云港',dicvalue:'320700'}, {dickey:'宝鸡',dicvalue:'610300'},
        // {dickey:'盐城',dicvalue:'320900'}, {dickey:'马鞍山',dicvalue:'340500'}, {dickey:'邢台',dicvalue:'130500'},{dickey:'重庆',dicvalue:'500100'},
        // {dickey:'延安',dicvalue:'610600'},
      ],
      allCityList: [],
      hzdrawer:true,
      //				
      activeIndex: "A",
			touchmove: false,
      //
      shzt:'',
      ywmcxh:0,
      isOpen:'false',

      ragText:'',
      showRag:false,
      ragTitle:''
    };
  },
  provide() {
    return {
      showOverlayCity: this.showOverlayCity,
      hideOverlayCity: this.hideOverlayCity,
      fnScan: this.fnScan,
      handleFiles: this.handleFiles,
      refreshCurrentPageFn: this.refreshCurrentPageFn,
      hiddenLoadFn: this.hiddenLoadFn
    }
  },
  computed: {
    appBar() {
      return this.$store.getters['appBar/get'];
    },
    isLogin() {
      return Boolean(localStorage.getItem('isLogin'));
    },
    nokeep(){
      return this.$store.getters["appBar/get"].nokeepdata.toString()
    }
  },
  async created() {
    console.log(this.$store)
    // console.log(5230,window.__wxjs_environment == 'miniprogram')
    // if(window.cordova){
    //   let ua = navigator.userAgent
    //   if(ua.indexOf('hanweb')==-1){
    //     // 保证安卓第一次进入状态栏能覆盖webview
    //     document.addEventListener("deviceready", this.onDeviceReady, false)
    //   }
    // }
  },
  watch: {
  
    dqCity(nval) {
      if (nval.indexOf('盐城') != -1 || nval.indexOf('铜陵') != -1) {
        this.helpDoc = true
      }
      else {
        this.helpDoc = false
      }
      if (this.dqCity.indexOf('宝鸡') == -1) {
        this.class_bar = 'lianyungang'
        this.class_grqch = 'lianyungang_grqch'
      }
      if(this.dqCity.indexOf('宝鸡') != -1){
        this.class_bar = 'baoji'
        this.class_grqch = 'baoji_grqch'
      }
    },
    $route: function (to, from) {
      //监听路由事件
      this.$store.commit("appBar/setRouteChange", from.path);
      if (localStorage.getItem('isfromSxd') == 1) {
        this.isSuxiaodeng = true
      } else {
        this.isSuxiaodeng = false
      }
      if (localStorage.getItem('_fromLogin') == '/govlogin?suxiaodeng=1') {
        this.isShowSuxiaodeng = true
      } else {
        this.isShowSuxiaodeng = false
      }
      // if(window.cordova){
      //   let ua = navigator.userAgent
      //   //苏服办也存在Cordova
      //   if(ua.indexOf('hanweb')==-1){
      //     // cordova插件会定义一个StatusBar对象，当它只能在deviceready后才能使用
      //     if (/(Android)/i.test(navigator.userAgent)) { // 安卓需要特殊处理，参见 cordova 官方文档
      //       console.log('123-android')
      //       StatusBar.overlaysWebView(true)
      //     }
      //     document.addEventListener("deviceready", this.onDeviceReady, false)
      //   }
      // }
    },
    searchCityText: function () {
      if (this.searchCityText == '' || this.searchCityText == undefined) {
        this.searchCiytList = []
      } else {
        //console.log(this.allCityList)
        this.searchCiytList = this.allCityList.filter(city => {
          return city.dickey.indexOf(this.searchCityText) >= 0
        })
        this.searchCiytList=this.searchCiytList.filter(dq=>{
          return dq.dickey.indexOf('省') ==-1
        })
        //对象数组去重
        this.searchCiytList=this.searchCiytList.filter((item,index,self)=>{
          return self.findIndex(el=>el.dickey==item.dickey)===index
        })
      }

    },
    activeIndex(value) {
			document.getElementById(value) .scrollIntoView({ behavior: 'smooth' })
		},
    '$store.state.login.isToken':{
      //判断token信息是否发生变化 发生变化则首页和我的单位页面重新加载
      async handler(){
        await this.$store.commit("appBar/setNokeepdata", 'home')
        await this.$store.commit("appBar/setNokeepdata", 'myunit')
      }
    },
  },
  async mounted() {
    // var devicewidth=document.documentElement.clientWidth
    // var scale=devicewidth/1920
    // document.body.style.zoom=scale
    if (localStorage.getItem('_fromLogin') == '/govlogin?suxiaodeng=1') {
      this.isShowSuxiaodeng = true
    }
    this.allCityList = await this.$http.post('/queryBusinesszy/getAllXzqh', {}, { bitload: false })
    await this.getConfigFn(async () => {
      if (window.cordova) {
        this.appShow = false;
        // if(/(Android)/i.test(navigator.userAgent)){
        // 	await window.bitPlugins.bitCacheClear();
        // }
        await this.updateAppFn();
      }
    });
    window.addEventListener("scroll", this.scrollFn, false);
    if (this.dqCity.indexOf('盐城') != -1 || this.dqCity.indexOf('铜陵') != -1) {
      this.helpDoc = true
    }
    else {
      this.helpDoc = false
    }
    if (this.dqCity.indexOf('连云港') != -1 || this.dqCity.indexOf('重庆') != -1) {
      this.class_bar = 'lianyungang'
      this.class_grqch = 'lianyungang_grqch'
    }
  },
  methods: {
    //侦听设备路由变化
    // onDeviceReady () {
    //     // 根据路由动态改变状态栏样式
    //     // 我给状态栏字体色为白色的路由都设置了一个路由元meta,属性statusBgc为1
    //     this.$route.meta.statusBgc ? StatusBar.styleLightContent() : StatusBar.styleDefault()
    // },
    list_History(){
      this.$router.push('/list_history')
    },
    messageClick(){
      if(this.$bit.deviceType == 'Mobile'){
        return false
      }
      this.isOpen = 'false'
      this.isOpen = 'true'
    },
    CloseOpen(){
      this.isOpen = 'false'
    },
    async argsClick(){
      
      this.ragText = ''
      this.ragTitle = ''
      if(this.$route&&this.$route.query&&this.$route.query.ywxh){
        this.$loading.show()
        let ywdy = await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh})
        let ragflowId = ''
        let grInfo =  JSON.parse(this.$bit.storage.getItem('_userinfo'))
        if(!localStorage.getItem('ragflowid')){
          let res = await this.$http.post(`/adiAllPost/ragflow_new_conversation`,{lxdh:grInfo.lxdh})
          if(res.id){
            localStorage.setItem('ragflowid',res.id)
          }
        }
        ragflowId = localStorage.getItem('ragflowid')
        let quesition= ywdy.ywxl[0].llywmc + '-' + ywdy.ywxl[0].hdmc + '-' + ywdy.ywxl[0].hdzsmc
        this.ragTitle = ywdy.ywxl[0].hdzsmc
        this.$loading.show()
        let info = await this.$http.post('/adiAllPost/ragflow_getanswer',{id:ragflowId,question:quesition})
        this.$loading.hide()
        this.ragText =  info.answer.replace(/\n/g, '<br>')
        this.showRag = true
      }else{
        this.$message.error('未检测到您需要咨询的业务,请在办理过程中进行点击咨询!')
      }
    },
    selectInput(){
      this.$refs.inputSelect.click()
    },
    clickImg() {
      if (this.bot_val == 0) {
        this.indexImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/index_c.svg') :this.dqCity.indexOf('宝鸡') != -1?require('./assets/cq/bj_index_c.svg'): require('./assets/cq/ty_index_c.svg')
        this.scanImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/scan.svg') :require('./assets/cq/ty_scan.svg')
        this.userImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/user.svg') :require('./assets/cq/ty_user.svg')
      } else if (this.bot_val == 1) {
        this.indexImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/index.svg') : require('./assets/cq/ty_index.svg')
        this.scanImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/scan_c.svg') :this.dqCity.indexOf('宝鸡') != -1?require('./assets/cq/bj_scan_c.svg'): require('./assets/cq/ty_scan_c.svg')
        this.userImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/user.svg') : require('./assets/cq/ty_user.svg')
      } else if (this.bot_val == 2) {
        this.indexImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/index.svg') : require('./assets/cq/ty_index.svg')
        this.scanImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/scan.svg') : require('./assets/cq/ty_scan.svg')
        this.userImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/user_c.svg') :this.dqCity.indexOf('宝鸡') != -1?require('./assets/cq/bj_user_c.svg'): require('./assets/cq/ty_user_c.svg')
      }
    },
    bottomVal(data) {
      this.bot_val = data
      if (this.bot_val == 0) {
        this.indexImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/index_c.svg') :this.dqCity.indexOf('宝鸡') != -1?require('./assets/cq/bj_index_c.svg'): require('./assets/cq/ty_index_c.svg')
        this.scanImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/scan.svg') :require('./assets/cq/ty_scan.svg')
        this.userImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/user.svg') :require('./assets/cq/ty_user.svg')
      } else if (this.bot_val == 1) {
        this.indexImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/index.svg') : require('./assets/cq/ty_index.svg')
        this.scanImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/scan_c.svg') :this.dqCity.indexOf('宝鸡') != -1?require('./assets/cq/bj_scan_c.svg'): require('./assets/cq/ty_scan_c.svg')
        this.userImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/user.svg') : require('./assets/cq/ty_user.svg')
      } else if (this.bot_val == 2) {
        this.indexImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/index.svg') : require('./assets/cq/ty_index.svg')
        this.scanImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/scan.svg') : require('./assets/cq/ty_scan.svg')
        this.userImg = this.dqCity.indexOf('重庆') != -1 ? require('./assets/cq/user_c.svg') :this.dqCity.indexOf('宝鸡') != -1?require('./assets/cq/bj_user_c.svg'): require('./assets/cq/ty_user_c.svg')
      }
    },
    newPageFn(data) {
      this.is_new_page = data
    },
    scanTypeFn(data){
      this.shzt=data.shzt
      this.ywmcxh=data.ywmcxh
    },
    dqselect(data, data1) {
      if (sessionStorage.getItem('dq_dw_data')) {
        this.dqjs = JSON.parse(sessionStorage.getItem('dq_dw_data')).dqjs
        if (this.dqjs.indexOf('有房家庭') != -1) {
          this.dqjs = '个人'
        }
        this.grqch = JSON.parse(sessionStorage.getItem('dq_dw_data')).dqgr
      } else {
        this.dqjs = data
        if (this.dqjs.indexOf('有房家庭') != -1) {
          this.dqjs = '个人'
        }
        this.grqch = data1
      }
    },
    cityselect(data){
      this.dqCity=data
    },
    //打开七鱼
    openqy() {
      window.openSdk()
    },
    homeselect(data) {
      this.homedata = data
    },
    appshowdata() {
      replace
      this.$router.replace('/user')
    },
    //获取config.json
    async getConfigFn(callback) {
      this.dqCity = window.baseConfig.versionType;
      if (window.baseConfig.versionType.indexOf('宁晋') != -1) {
        window.dlqx = window.baseConfig.versionType ? window.baseConfig.versionType : '';
      } else {
        window.dlshi = window.baseConfig.versionType ? window.baseConfig.versionType : '';
      }
      let tyzyData = {}
      if (window.baseConfig.versionType == '体验区开发') {
        tyzyData.tyzybslb = '';
      }
      if (window.baseConfig.lb && window.baseConfig.lb == 'II测试服务器') {
        tyzyData.tyzybslb = 'II测试服务器';
      }
      if (window.baseConfig.lb && window.baseConfig.lb == 'II服务器') {
        tyzyData.tyzybslb = 'II服务器';
      }
      await this.$http.post('/bms/tyzygx/listMainTyzybs', tyzyData, { bitload: false }).then(async res => {
        this.cityOpts = [];
        let lastCity = this.$bit.storage.getItem('lastCity');
        let isLastCityExist = false;
        res.forEach(val => {
          let configObj = {
            versionType: '',
            baseUrl: '',
            versionUrl: '',
            lb: '',
            bm:''
          }
          if (val.tyzybs && val.tyzybs.yfwq) {
            configObj.versionType = val.tyzybs.mc;
            configObj.lb = val.tyzybs.lb;
            configObj.bm = val.tyzybs.bm;
            if (configObj.versionType == lastCity) {
              isLastCityExist = true;
            }
            val.tyzybs.yfwq.forEach(val1 => {
              if (val1.bm == 'APIURL') {
                configObj.baseUrl = val1.ip;
              }
              if (val1.bm == 'androidversion') {
                configObj.versionUrl = val1.ip;
              }
            })
            this.cityOpts.push(configObj);
          }
        })
        if(this.cityOpts.length>0){
            // let testdata=this.cityOpts
            // testdata.forEach((v,m)=>{
            //   this.cityOpts[m].szm=ChineseHelper.ConvertPinyin(v.versionType).substring(0,1)
            // })
            this.cityOpts=this.cityOpts.sort((a,b)=>a.bm.localeCompare(b.bm))
            this.cityOpts=this.formatList(this.cityOpts,'bm')
            //删除bm属性值
            this.cityOpts.forEach(v=>{
              v.List.forEach(m=>{
                delete m.bm
              })
            })
        }
        await this.$loading.hide();
        if (callback) { callback() }
      }).catch(async err => {
        await this.$loading.hide();
        if (callback) { callback() }
      })
    },
    onTouchMove(index) {
				this.activeIndex = index;
				this.touchmove = true;
			},
		onTouchStop() {
				this.touchmove = false;
			},
    //数组按首字母排序
    formatList(arr,keyword) {
      let newArr1 = [];
      let tempArr = [];
      let reg = /\b(\w)|\s(\w)/g;
      let k = 0;
      let firstWord = arr[0][keyword].charAt(0).toUpperCase();//获取第一个分类字母
      arr.map((v) => {
        v[keyword] = v[keyword].replace(reg,m=>m.toUpperCase());//首字母大写
        if(firstWord == v[keyword].charAt(0)){
          tempArr.push(v);
          newArr1[k] = {
            Title:firstWord,
            List:tempArr
          }
        }else{
          //这里循环到这表示已经第二个字母了
          firstWord = v[keyword].charAt(0);//设置第二字母
          tempArr = [];//把之前的清除掉
          tempArr.push(v);//添加第一个
          newArr1[++k] = {//自增
            Title: firstWord,
            List : tempArr
          }
        }
      });
      return newArr1;
    },
    //获取定位
    async geolocationFn() {
      await this.$loading.hide();
      //先自动切换到
      try {
        let lastcitytesttab = this.$bit.storage.getItem('lastCity')
        if (lastcitytesttab) {
          this.changeBaseUrlByTxl(lastcitytesttab)
        }
      } catch (e) {

      }
      if (window.AmapLocation) {
        console.log('开始定位...');
        // 进行定位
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
          needAddress: true // 是否返回地址信息
        }
        window.AmapLocation.getCurrentPosition(config, res => {
          console.log('定位成功====', res, res.city)
          let hasDQ = false;
          let geolocationVersionType = '';
          let hasLast = false;
          let lastCity = this.$bit.storage.getItem('lastCity');
          this.$bit.storage.setItem('amapLocation', res.adCode + '');
          window.dlshi = res.city ? res.city : '';
          window.dlqx = res.district ? res.district : '';
          this.cityOpts.forEach(val => {
            if (val.versionType == res.city || val.versionType == (res.city + '').replace('市', '')) {
              hasDQ = true;
              geolocationVersionType = val.versionType;
            }
            if (val.versionType == lastCity || val.versionType == (lastCity + '').replace('市', '')) {
              hasLast = true;
            }
          });
          // if(hasLast&&lastCity==geolocationVersionType){
          // 	this.changeBaseUrl(null,lastCity)
          // } 
          if (geolocationVersionType != window.baseConfig.versionType) {
            this.$confirm(`定位显示您在:${res.city}!`, [
              {
                text: '不切换', onPress: () => {
                  this.$loading.hide();
                }
              },
              {
                text: `切换到${res.city}`,
                onPress: () => {
                  this.changeBaseUrlByTxl(res.city)
                }
              }
            ]);
          } else {
            this.$loading.hide();
          }
        },
          e => {
            console.log('定位失败====', JSON.stringify(e));
            this.$loading.hide();
          });


      } else {
        //如果没有用定位切换当前城市 则用
        try {
          let lastcitytest = this.$bit.storage.getItem('lastCity')
          if (lastcitytest) {
            this.changeBaseUrlByTxl(lastcitytest)
          }
        } catch (e) {

        }
        this.$loading.hide();
        if (callback) { callback() }
      }
    },
    //APP环境切换-通讯录版
    async changeBaseUrlByTxl(cityname){
      this.cityOpts.forEach(v=>{
        v.List.forEach(m=>{
          if(cityname.indexOf(m.versionType)!=-1){
            window.baseConfig = {...window.baseConfig,...m};
            this.$bit.storage.setItem('lastCity', window.baseConfig.versionType);
            this.dqCity = window.baseConfig.versionType;
            this.overlay_city = false;
            this.routerShow = false;
            this.$message.success(`切换到${this.dqCity}成功`);
            this.isYancheng = window.baseConfig.versionType.indexOf('盐城') != -1;
            this.isBaoJi = window.baseConfig.versionType.indexOf('宝鸡') != -1;
            this.$bit.pluginsInit();
            let timer = setTimeout(() => {
              clearTimeout(timer);
              this.routerShow = true;
              if (this.changeCityToPath) {
                let changeCityToPath = this.changeCityToPath;
                this.changeCityToPath = null;
                this.$bit.router.push(changeCityToPath)
              } else {
                this.$bit.storage.clear();
                this.$bit.session.clear();
                this.$router.push('/login');
              }
            }, 0);
            return false;
          }
        })
      })
    },
    //APP环境切换-搜索列表版
    async changeBaseUrlByList(cityname){
      let cityIsExist = false
      this.cityOpts.forEach(v=>{
        v.List.forEach(m=>{
          if(cityname.indexOf(m.versionType)!=-1){
            this.searchCityText = '',
            this.searchCiytList = [],
            cityIsExist = true
            window.baseConfig = {...window.baseConfig,...m};
            this.$bit.storage.setItem('lastCity', window.baseConfig.versionType);
            this.dqCity = window.baseConfig.versionType;
            this.overlay_city = false;
            this.routerShow = false;
            this.$message.success(`切换到${this.dqCity}成功`);
            this.isYancheng = window.baseConfig.versionType.indexOf('盐城') != -1;
            this.isBaoJi = window.baseConfig.versionType.indexOf('宝鸡') != -1;
            this.$bit.pluginsInit();
            let timer = setTimeout(() => {
              clearTimeout(timer);
              this.routerShow = true;
              if (this.changeCityToPath) {
                let changeCityToPath = this.changeCityToPath;
                this.changeCityToPath = null;
                this.$bit.router.push(changeCityToPath)
              } else {
                this.$bit.storage.clear();
                this.$bit.session.clear();
                this.$router.push('/login');
              }
            }, 0);
            return false;
          }
        })
      })
      //搜索环境不存在 切换到体验区
      if(!cityIsExist){
        this.cityOpts.forEach(v=>{
          v.List.forEach(m=>{
            if(m.versionType.indexOf('体验')!=-1){
              this.searchCityText = '',
              this.searchCiytList = [],
              window.baseConfig = {...window.baseConfig,...m};
              this.$bit.storage.setItem('lastCity', window.baseConfig.versionType);
              this.dqCity = window.baseConfig.versionType;
              this.overlay_city = false;
              this.routerShow = false;
              this.$message.success(`切换到${this.dqCity}成功`);
              this.isYancheng = window.baseConfig.versionType.indexOf('盐城') != -1;
              this.isBaoJi = window.baseConfig.versionType.indexOf('宝鸡') != -1;
              this.$bit.pluginsInit();
              let timer = setTimeout(() => {
                clearTimeout(timer);
                this.routerShow = true;
                if (this.changeCityToPath) {
                  let changeCityToPath = this.changeCityToPath;
                  this.changeCityToPath = null;
                  this.$bit.router.push(changeCityToPath)
                } else {
                  this.$bit.storage.clear();
                  this.$bit.session.clear();
                  this.$router.push('/login');
                }
              }, 0);
              return false;
            }
          })
        })
      }
    },
    //APP环境切换
    async changeBaseUrl(ev, e, cityobj) {
      let cityname = e
      if (cityobj != null || cityobj != undefined) {
        let xzqhlist = [
          { city: '北海', key: '4505' }, { city: '铜陵', key: '3407' }, { city: '连云港', key: '3207' }, { city: '宝鸡', key: '6103' },
          { city: '盐城', key: '3209' }, { city: '马鞍山', key: '3405' }, { city: '邢台', key: '1305' }, { city: '重庆', key: '5002' },
          { city: '重庆', key: '5001' }, { city: '延安', key: '6106' },
        ]
        xzqhlist.forEach(cityitem => {
          if ((cityobj.dicvalue + '').substring(0, 4) == cityitem.key) {
            cityname = cityitem.city
          }
        })
      }
      let cityindexof = false
      this.cityOpts.forEach(val => {
        if (val.versionType == cityname || val.versionType == (cityname + '').replace('市', '')) {
          this.searchCityText = '',
            this.searchCiytList = [],
            cityindexof = true
          window.baseConfig = {...window.baseConfig,...val};
          this.$bit.storage.setItem('lastCity', window.baseConfig.versionType);
          this.dqCity = window.baseConfig.versionType;
          this.overlay_city = false;
          this.routerShow = false;
          this.$message.success(`切换到${this.dqCity}成功`);
          this.isYancheng = window.baseConfig.versionType.indexOf('盐城') != -1;
          this.isBaoJi = window.baseConfig.versionType.indexOf('宝鸡') != -1;
          this.$bit.pluginsInit();
          let timer = setTimeout(() => {
            clearTimeout(timer);
            this.routerShow = true;
            if (this.changeCityToPath) {
              let changeCityToPath = this.changeCityToPath;
              this.changeCityToPath = null;
              this.$bit.router.push(changeCityToPath)
            } else {
              this.$bit.storage.clear();
              this.$bit.session.clear();
              this.$router.push('/login');
            }
          }, 0);
          return false;
        }
      })
      if (!cityindexof) {
        this.cityOpts.forEach(val => {
          if (val.versionType == '体验区' || val.versionType == ('体验区' + '').replace('市', '')) {
            this.searchCityText = '',
              this.searchCiytList = [],
              window.baseConfig = {...window.baseConfig,...val};
            this.$bit.storage.setItem('lastCity', window.baseConfig.versionType);
            this.dqCity = window.baseConfig.versionType;
            this.overlay_city = false;
            this.routerShow = false;
            this.$message.success(`切换到${this.dqCity}成功`);
            this.isYancheng = window.baseConfig.versionType.indexOf('盐城') != -1;
            this.isBaoJi = window.baseConfig.versionType.indexOf('宝鸡') != -1;
            this.$bit.pluginsInit();
            let timer = setTimeout(() => {
              clearTimeout(timer);
              this.routerShow = true;
              if (this.changeCityToPath) {
                let changeCityToPath = this.changeCityToPath;
                this.changeCityToPath = null;
                this.$bit.router.push(changeCityToPath)
              } else {
                this.$bit.storage.clear();
                this.$bit.session.clear();
                this.$router.push('/login');
              }
            }, 0);
            return false;
          }
        })
      }
    },
    //showOverlayCity
    showOverlayCity(topath) {
      if (this.cityOpts.length > 0) {
        this.overlay_city = true;
        if (topath && (topath + '').indexOf('/') == 0) {
          this.changeCityToPath = topath;
        }
      } else {
        if (topath && (topath + '').indexOf('/') == 0) {
          this.$bit.router.push(topath)
        }
      }
    },
    //hideOverlayCity
    hideOverlayCity() {
      this.overlay_city = false;
    },
    //滚动
    scrollFn() {
      if (document && document.documentElement.scrollTop > 200) {
        this.isShowBackTop = true;
      } else {
        this.isShowBackTop = false;
      }
    },
    //回到顶部
    scrollToTopFn() {
      let timer = setInterval(() => {
        let top = document.documentElement.scrollTop;
        console.log('top=' + top)
        let speed = Math.ceil(top / 5);
        document.documentElement.scrollTop = top - speed;
        if (top == 0) {
          clearInterval(timer);
        }
      }, 15);
    },
    //扫描二维码
    fnScan() {
      if(this.shzt === '已审核'){
        if (localStorage.getItem('isYKB')) {
          var u = navigator.userAgent, app = navigator.appVersion;
          var isAndroid = u.indexOf("Android") > -1 || u.indexOf("Linux") > -1;
          //android终端或者uc浏览器器
          var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);
          //ios终端 
          if (isiOS) {
            window.webkit.messageHandlers.ScanQRCode4H5.postMessage("")
          } else {
            javascript: android.ScanQRCode4H5("")
          }
          window.ResideCode = (str) => {
            if (str.indexOf('bitscan') != -1) {
              this.$router.replace((decodeURIComponent(str)).split('bitscan')[1])
            }
            else {
              this.$confirm('扫描失败', [{ text: '好的' }]);
            }
          }
        } else if (window.baseConfig.versionType.indexOf('邢台') != -1 && !window.cordova) {
          this.$bridge.callhandler("getScan", {}, (data) => {
            if (data.indexOf('bitscan') != -1) {
              if (this.$route.path == '/index') {
                this.$bit.router.push(data.split('bitscan')[1]);
              } else {
                this.$bit.storage.setItem('_topath', data.split('bitscan')[1]);
                this.$bit.router.replace('/index');
              }
            } else {
              this.$confirm(data, [{ text: '好的' }]);
            }
          })
        } else {
          window.bitPlugins.bitScan().then(url => {
            let urlObj = this.$bit.transformUrlToObj(url.result);
            let chongqing = window.baseConfig.versionType.indexOf('重庆') != -1
            let beihai = window.baseConfig.versionType.indexOf('北海') != -1
			      let baoji = window.baseConfig.versionType.indexOf('宝鸡') != -1
            if (urlObj.SXBM) {
              //连云港 事项编码：SXBM 目前取值 LYGSXD 
              //调用方法  人脸识别 plugins.bitKyc
              if (urlObj.SXBM == 'LYGSXD') {
                window.bitPlugins.bitKyc({ grqch: urlObj.XM, zjhm: urlObj.ZJHM }).then(async res => {
                  await this.$loading.show();
                  await this.$api.postAdi('yth-sdx-rlsb-post', {
                    ...urlObj,
                    RXZP: res.cameraImage,
                    SBJG: 1
                  }).then(async res1 => {
                    await this.$loading.hide();
                    await this.$confirm('识别成功!', [{ text: '知道了' }]);
                  })
                }).catch(async err => {
                  await this.$loading.show();
                  await this.$api.postAdi('yth-sdx-rlsb-post', {
                    ...urlObj,
                    RXZP: err.cameraImage ? err.cameraImage : '0',
                    SBJG: 0
                  }).then(async res1 => {
                    await this.$loading.hide();
                    await this.$confirm(err.msg, [{ text: '知道了' }]);
                  })
                })
              } else {
                this.$confirm(`二维码无效!${url.result}`, [{ text: '知道了' }]);
              }
            } else if (url.result.indexOf('bitscan') != -1) {
              if (this.$route.path == '/index') {
                this.$bit.router.push(url.result.split('bitscan')[1]);
              } else {
                this.$bit.storage.setItem('_topath', url.result.split('bitscan')[1]);
                this.$bit.router.replace('/index');
              }
            }
            //这里添加重庆二维码扫描识别
            else if (url.result.indexOf('http') != -1 && (chongqing || beihai || baoji) && url.result.indexOf('/ii/#') != -1) {
              this.$bit.router.push(url.result.split('/ii/#')[1])
            }
            else {
              this.$confirm('二维码识别不清晰,请重试!', [{ text: '好的' }]);
            }
          }).catch(err => {
            // this.$message.error(err);
            if(!this.isTongLing){
              this.$confirm(err,[{
                text:'知道了'
              }])
            }
            
          });
        }
      }else{
        this.$confirm('请等待法定代表人或工作人员审核通过再使用扫码功能!',[{
          text:'知道了'
        }])
      }
    },
    //跳转个人页/登录页
    goUser(e) {
      e.stopPropagation();
      e.preventDefault();
      if (this.$bit.storage.getItem('isLogin') && this.$bit.storage.getItem('isToken')) {
        this.$router.push('/user');
      } else {
        if (this.$bit.storage.getItem('_fromLogin')) {
        }
      }
    },
    async backFn() {
      document.activeElement.blur();
      let current;
      let components;
      if (this.$route.matched[0]) {
        current = this.$route.matched[0].instances.default;
      }
      console.log(current)
      if (this.dqCity.indexOf('重庆') < 0&&current && current.ywdy && current.ywdy.hddy && current.ywdy.hddy.hdwzh == '首活动') {
        if (current.btnType && current.btnType.btns && current.btnType.btns.length > 0 && current.btnType.backFn != '否' && JSON.stringify(current.btnType) != '{}') {
          if (current.confirmData && ((current.confirmData.isYDXgr === '是' && current.confirmData.yd_hasty != '是') || (current.confirmData.isJDXgr === '是' && current.confirmData.jd_hasty != '是'))) {
            await this.$confirm('您可能未保存的信息,是否保存?', [
              {
                text: '取消'
              },
              {
                text: '保存并返回',
                onPress: async () => {
                  await this.$loading.show();
                  try {
                    if (current.$refs.tab_htwh_0 && current.$refs.tab_htwh_0[0] && current.$refs.tab_htwh_0[0].saveHtNolog) {
                      current.$refs.tab_htwh_0[0].saveHtNolog();
                    }
                  } catch (e) {
                    //TODO handle the exception
                  }
                  await this.$bit.saveFn(current.modulesData ? current.modulesData : current.ywData, current.ywdy.hddy, current.ywxh, current.ywbh).then(async () => {
                    if (this.$route.Path !== '/index') {
                      if (window.history.length > 1) {
                        this.$router.back();
                      } else {
                        window.close();
                      }
                    }
                  })
                }
              },
							{
							  text: '直接返回',
								onPress:async () =>{
									if (this.$route.Path !== '/index') {
									  if (window.history.length > 1) {
									    this.$router.back();
									  } else {
									    window.close();
									  }
									}
								}
							}
            ])
          } else {
            if (this.$route.Path !== '/index') {
              if (window.history.length > 1) {
                this.$router.back();
              } else {
                window.close();
              }
            }
          }
        } else {
          if (this.$route.Path !== '/index') {
            if (window.history.length > 1) {
              this.$router.back();
            } else {
              window.close();
            }
          }
        }
      } else {
        if (this.$route.Path !== '/index') {
          //跳到iframe_page界面的 点击返回直接返回首页
          if(window.location.hash.indexOf('iframe_page')!=-1){
            this.$router.replace('/index')
          }else{
            if (window.history.length > 1) {
              this.$router.back();
            } else {
              window.close();
            }
          }
        }
      }
    },
    //隐藏加载
    hiddenLoadFn(type) {
      this.hiddenLoad = type;
    },
    handleFiles(e) {
      if(this.shzt === '已审核'){
        let file = Array.from(e.target.files)[0];
        let type = file.type.split("/")[0];
        if (type === "image") {
          let reader = new FileReader();
          reader.readAsDataURL(file);
          const that = this;
          reader.onload = function () {
            let valueUrl = this.result;
            that.$http
              .post("/common/decodeQRCode", {
                qrcode: valueUrl.split(",")[1],
              })
              .then((res) => {
                console.log(res)
                if (res.decodeStr.indexOf('bitscan') != -1) {
                  that.$router.replace((decodeURIComponent(res.decodeStr)).split('bitscan')[1])
                } else {
                  if (that.isChongQing || that.isBeiHai) {
                    that.$bit.router.replace(res.decodeStr.split('/ii/#')[1])
                  }
                }
              });
          }
          e.target.value = '';
        } else {
          e.target.value = '';
          this.$message.error("上传了非图片.014MDX");
        }
      }else{
        this.$confirm('请等待法定代表人或工作人员审核通过再使用扫码功能!',[{
          text:'知道了'
        }])
      }
    },

    //更新APP
    async updateAppFn() {
      let _this = this;
      		//苏服办
      let ua = navigator.userAgent
      if (window.cordova && !this.appShow) {
        //android更新
        if (/(Android)/i.test(navigator.userAgent)&&ua.indexOf('hanweb')==-1) {
          console.log('进入cordova');
          document.addEventListener('deviceready', () => {
            console.log('cordova初始化完成');
            cordova.getAppVersion.getVersionNumber().then(async version => {
              //当前版本
              let _version = +(version + '').split('.').join('');
              this.dqversion = version;
              console.log('获取当前版本成功：', version);
              await this.$http.get(window.baseConfig.versionUrl, { headers: { 'Cache-Control': 'no-cache' } }).then(async response => {
                let res;
                if (typeof response == 'string') {
                  res = JSON.parse(response);
                } else {
                  res = response;
                }
                console.log('获取配置文件成功：', JSON.stringify(res));
                this.updateData.name = res.name;
                this.updateData.version = +(res.version + '').split('.').join('');
                this.fwversion = res.version;
                this.updateData.date = res.date;
                this.updateData.fileName = res.fileName;
                this.updateData.downUrl = res.downUrl;
                if (res.desc == '') {
                  this.updateData.desc = ['修复已知BUG'];
                }
                console.log('版本对比：', _version, this.updateData.version);
                this.$store.commit('appBar/setVersion', { dqversion: this.dqversion, fwversion: this.fwversion });
                await this.$loading.hide();
                if (_version < this.updateData.version) {
                  this.updateData.await = false;
                  console.log('版本开始更新');
                  await this.delFile(this.updateData.fileName);
                } else {
                  let timer = setTimeout(async () => {
                    clearTimeout(timer);
                    if (window.plugins && window.plugins.launchmyapp) {
                      window.plugins.launchmyapp.getLastIntent(
                        function (success) {
                          console.log('获取APP URL成功:', JSON.stringify(success));
                          if (success && success != undefined && success != 'undefined') {
                            let toURL = '';
                            if (success.indexOf('bityth://') == 0) {
                              toURL = decodeURIComponent(success).split('bityth://')[1];
                              console.log('测试版本：', toURL);
                            } else if (success.indexOf('bityth-dev://') == 0) {
                              toURL = decodeURIComponent(success).split('bityth-dev://')[1];
                              console.log('开发版本：', toURL);
                            }
                            if (toURL.indexOf('bitscan') != -1) {
                              console.log('APP跳转的地址:', toURL.split('bitscan')[1]);
                              _this.$bit.storage.setItem('_topath', toURL.split('bitscan')[1]);
                            } else {
                              console.log('APP不跳转');
                            }
                          }
                          _this.appShow = true;
                          _this.geolocationFn();
                        },
                        function (err) {
                          console.log('获取APP URL失败:', JSON.stringify(err));
                          _this.appShow = true;
                          _this.geolocationFn();
                        }
                      );
                    } else {
                      _this.appShow = true;
                      _this.geolocationFn();
                    }
                  }, 0);
                }
              }).catch(err => {
                console.log('获取配置文件失败：', JSON.stringify(err));
                alert('获取配置文件失败,请重新打开APP!');
              });
            })
              .catch(err => {
                console.log('获取版本失败：', JSON.stringify(err));
                alert('获取版本失败,请重新打开APP!');
              });
          },
            false
          );
        } else {
          this.appShow = true;
          _this.geolocationFn();
          return;
        }
      }
    },
    //删除文件
    async delFile(fileName) {
      let _this = this;
      console.log('删除文件路径：', cordova.file.externalDataDirectory + fileName);
      window.resolveLocalFileSystemURL(cordova.file.externalDataDirectory, function (fentry) {
        fentry.getFile(
          fileName,
          { create: false },
          function (fileEntry) {
            fileEntry.remove(
              function () {
                console.log('删除文件成功：');
                _this.createFile(fileName);
              },
              function () {
                console.log('删除文件失败：');
                //_this.delFile(fileName)
              }
            );
          },
          function () {
            console.log('文件不存在：');
            _this.createFile(fileName);
          }
        );
      });
    },
    //创建文件
    async createFile(fileName) {
      let _this = this;
      console.log('开始创建文件：');
      window.resolveLocalFileSystemURL(cordova.file.externalDataDirectory, function (fs) {
        fs.getFile(
          fileName,
          { create: true, exclusive: true },
          function (fileEntry) {
            console.log('创建文件成功：', JSON.stringify(fileEntry));
            _this.downLoadApp(fileEntry);
          },
          function (err) {
            console.log('创建文件失败：', JSON.stringify(err));
            this.delFile(fileName);
          }
        );
      });
    },
    //从服务器下载APP
    async downLoadApp(fileEntry) {
      let cordova = window.cordova;
      let _this = this;
      if (cordova) {
        let uri = encodeURI(_this.updateData.downUrl);
        let fileTransfer = new FileTransfer();
        //监听下载进度
        fileTransfer.onprogress = function (e) {
          if (e.lengthComputable) {
            let progress = (+(e.loaded / e.total) * 100).toFixed(2);
            progress = progress < 0 ? 0 : progress;
            progress = progress >= 99.99 ? 99.99 : progress;
            _this.$set(_this.updateData, 'loaded', (+e.loaded / 1024 / 1024).toFixed(2));
            _this.$set(_this.updateData, 'total', (+e.total / 1024 / 1024).toFixed(2));
            _this.$set(_this.updateData, 'progress', progress);
          }
        };
        //下载APK
        fileTransfer.download(
          uri,
          fileEntry.toURL(),
          function (entry) {
            if (_this.updateData.progress > 1 || _this.updateData.progress === 1) {
              console.log('下载文件成功1：', JSON.stringify(entry));
              console.log('下载文件成功2：', JSON.stringify(entry.toURL()));
              // entry.file(data=>{
              //  console.log('下载文件成功3：',JSON.stringify(data));
              //  console.log('下载文件成功4：',JSON.stringify(data.toURL()));
              //  console.log('下载文件成功5：',JSON.stringify(data));
              // })
              _this.openApp(entry.toURL());
            }
          },
          function (err) {
            throw JSON.stringify(err);
          }
        );
      } else {
        console.log('cordova不存在!!');
        alert('cordova不存在!!');
      }
    },
    //打开apk
    async openApp(filePath) {
      let cordova = window.cordova;
      let _this = this;
      if (cordova) {
        console.log('开始打开APK');
        cordova.plugins.fileOpener2.showOpenWithDialog(
          filePath,
          'application/vnd.android.package-archive',
          function (data) {
            console.log('打开APK成功');
            if (navigator.app.exitApp) {
              navigator.app.exitApp();
            }
          },
          function (err) {
            console.log('打开APK失败：', JSON.stringify(err));
            if (navigator.app.exitApp) {
              navigator.app.exitApp();
            }
          }
        );
      }
    },
    //刷新当前页
    refreshCurrentPageFn() {
      this.routerShow = false;
      let timer = setTimeout(async () => {
        this.routerShow = true;
      }, 0)
    }

  }
};
</script>
<style lang="scss" scoped>
.v-navigation-drawer__border {
  width: 0px !important;
}
[v-cloak] {
  display: none;
}
@import url("./common/common.css");
@import url("./common/ctt_dwgr.css");
.suxiaodeng {
  .theme--light.v-app-bar.v-toolbar.v-sheet {
    background-color: #1d87d1;
    box-shadow: none !important;
    color: #ffffff !important;
  }
}
.lianyungang {
  .theme--light.v-app-bar.v-toolbar.v-sheet {
    background-color: #6595f4;
    box-shadow: none !important;
    color: #ffffff !important;
  }
}
.baoji {
  .theme--light.v-app-bar.v-toolbar.v-sheet {
    background-color: #66A077;
    box-shadow: none !important;
    color: #ffffff !important;
  }
}
.otherCity {
  .theme--light.v-app-bar.v-toolbar.v-sheet {
    background-image: linear-gradient(
      to left,
      #ffb85b,
      #ff9b5b,
      #ff9652
    ) !important;
    box-shadow: none !important;
    color: #ffffff !important;
  }
}
.otherCity_grqch {
  color: #ff9b5b;
}
.yanCheng_grqch {
  color: #3fdad5;
}
.lianyungang_grqch {
  color: #6595f4;
}
.baoji_grqch{
  color: #66A077;
}
#YSF-BTN-HOLDER {
  right: 20px !important;
  top: 12px;
}
#YSF-CUSTOM-ENTRY-4 {
  background-color: #f87e33 !important;
}
#YSF-CUSTOM-ENTRY-4 img {
  width: 30px !important;
}

#file-upload-button {
  width: 24px !important;
}
* {
  font-family: "PingFangSC";
}
.silde-tools {
  position: fixed;
  right: 0;
  bottom: 140px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.silde-tools .tool {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #4c9ed9;
  color: #fff;
  width: 35px;
  height: 40px;
  border-radius: 2px;
  overflow: hidden;
  opacity: 0.5;
  position: relative;
  cursor: pointer;
  margin-top: 1px;
}
.silde-tools .tool:hover {
  background-color: #1976d2;
}
.silde-tools .tool > i {
  color: #fff;
  font-size: 22px;
}
.city-search {
  outline: none;
  border: 1px solid #f0f0f0;
  width: 100%;
  background: #ebedf0;
  height: 32px;
  padding-left: 24px;
  box-sizing: border-box;
  font-size: 14px;
  position: absolute;
  left: 0px;
  top: 0px;
}
.city-search-box {
  height: 32px;
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  i {
    z-index: 1;
    color: #000;
    font-size: 14px;
  }
}
.dqcity-box {
  font-size: 14px;
  height: 32px;
  line-height: 32px;
  color: #000;
  span {
    margin-left: 5px;
    color: rgb(25, 118, 210);
    font-size: 14px;
  }
}
.dqcity-box-two {
  font-size: 14px;
  height: 32px;

  color: #000;
  span {
    margin-left: 5px;
    color: rgb(25, 118, 210);
    font-size: 14px;
  }
}
.search-list-info {
  // max-height: 300px;
  width: 100%;
  overflow-y: scroll;
  transition: height 0.5s;
  button {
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
    margin-right: 10px;
    margin-bottom: 10px;
    border-radius: 5px;
  }
}
.search-list-title {
  height: 32px;
  font-size: 14px;
}
.search-list-info-item {
  max-height: 250px;
  height: 24px;
  font-size: 14px;
  border-bottom: 1px solid #ebedf0;
  box-sizing: border-box;
  overflow: hidden;
  cursor: pointer;
}
// 连云港
.lyg_app_name {
  background-color: #fff;
  font-size: 12px;
  width: 36px;
  height: 36px;
  border-radius: 18px;
  text-align: center;
  line-height: 36px;
  margin-bottom: 10px;
  cursor: pointer;
}
.lyg_app_rank {
  display: flex;
  flex-direction: column;
  align-items: center;
  .lyg_app_rank_name {
    position: fixed;
    top: 40px;
    color: #fff;
    font-size: 14px;
    cursor: pointer;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: Times New Roman, Times, serif;
  }
}
.lyg_app_rank1 {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  .lyg_app_rank_name {
    position: fixed;
    top: 41.5px;
    color: #fff;
    font-size: 14px;
    cursor: pointer;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: Times New Roman, Times, serif;
    width: 30vw;
  }
}
.bottom_btn {
  z-index: 30 !important;
  .v-btn__content {
    justify-content: end;
    padding: 0 0 17px 0;
  }
}
//汉中
.hz-app-header{
  z-index: 100 !important;
}
.icon-bar{
   @media screen and (min-width: 1264px){
        display: none !important;
        margin-left: 15px;
        cursor: pointer;
    }
}
.hz-content{
    background: #328CD1;
    width: 100%;
    height: 100%;
    padding-right: 10px;
    box-sizing: border-box;
}
.hz-secondarya{
    width: 100%;
    height: 100%;
    background: #F0F0F0 ;
    border-radius: 10px 10px 0 0;
    box-sizing: border-box;
}
//城市列表通讯录
.city-search-box-im{
  .v-text-field--rounded > .v-input__control > .v-input__slot{
    padding-left: 16px !important;
  }
}
.t-index-address__anchor{
  		padding: 8px 15px;
			width: 100%;
			font-size: 14px;
			font-weight: 500;
			color: #606266;
			background-color: rgb(245, 245, 245);
}
.t-index-address__list{
  padding: 0 35px 0 15px;
}
.t-index-address__cell{
  		height: 50px;
			line-height: 50px;
			border-bottom: 1px solid #f2f2f2;
}
.t-index-address__cell:last-child{
  border: none;
}
.t-index-address__sidebar{
    position: fixed;
    top: 50%;
    right: 12px;
    transform: translateY(-50%);
    z-index: 99;
    .t-index-address__index{
      padding: 5px 10px;
			font-size: 14px;
			font-weight: 500;
			line-height: 1;
    }
}
.t-index-address__alert{
    position: fixed;
    top: 50%;
    right: 45px;
    z-index: 99;
    margin-top: -30px;
    width: 60px;
    height: 60px;
    font-size: 25px;
    color: #fff;
    border-radius: 12px;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
}
.ALL-icon{
  position: fixed;
	bottom: 120px;
  right: 5px;
	z-index: 999;
	height: 231px;
  width: 40px;
  background-color: #1976d2;
  border-radius: 5px;
  box-shadow:0 4px 5px -2px rgba(0,0,0,.2),0 7px 10px 1px rgba(0,0,0,.14),0 2px 16px 1px rgba(0,0,0,.12)!important;
  border-color: #1976d2;
  padding: 5px;
  box-sizing: border-box;
  .button-box-icon{
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    color: #0d0f17;
    cursor: pointer;
    position: relative;
  }
  .button-box-text{
    width: 30px;
    height: 16px;
    line-height: 20px;
    font-size: 12px;
    color: #fff;
    font-weight: 200;
    text-align: center;
  }
  .button-box-line{
    border-bottom: 1px solid #eff0f1;
    margin-top: 5px;
    margin-bottom: 5px;
   
  }
}

</style>
