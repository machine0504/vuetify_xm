
<template>
  <div class="content_bg" style="position: relative" ref="searchWrap">
    <div :style="$bit.deviceType == 'Mobile'?'height:240px':'height:300px'">
      <v-img width="100%" height="100%" :src="topBannerImg"></v-img>
    </div>
    <template v-if="versionType.indexOf('盐城')!=-1&&$bit.deviceType == 'Mobile'&&grInfo&&grInfo.dqdwlb == '有房家庭'">
      <div class="notice item_box" >
          <img src="@/assets/notice.png" alt="">
          <div class="tit">通知:</div>
          <div class="notice_con">
            <Notice :sliderData="sliderData" @getTitle="getSliderTitle"></Notice>
          </div>
      </div>
    </template>
    <template v-if="versionType.indexOf('铜陵')!=-1&&$bit.deviceType == 'Mobile'">
      <div class="notice item_box" >
          <img src="@/assets/notice.png" alt="">
          <div class="tit">通知:</div>
          <div class="notice_con">
            <Notice :sliderData="sliderDataTl" @getTitle="getSliderTitle"></Notice>
          </div>
      </div>
    </template>
    <div
      class="content_name_dwlb"
      style="position: absolute; top: 40px; left: 10%"
      :style="versionType.indexOf('宝鸡')!=-1?{'background':'#CFD8DC'}:''"
      v-if="grInfo"
    >
      <span class="grqch_span">{{grInfo.grqch}}</span>
      <span class="line_span">|</span>
      <template v-if="grInfo.dqdwlb == '有房家庭'">
        <span class="dwqch_span">个人</span>
      </template>
      <template v-else>
        <span class="dwqch_span">{{grInfo.dwinfo.dwqch}}</span>
      </template>
    </div>
    <div style="position: absolute; top: 40px; right: 15%;z-index:99;cursor: pointer" @click="selectAppScanFn" v-if="versionType.indexOf('宝鸡')!=-1&&$bit.deviceType == 'PC'&&grInfo&&grInfo.zjhm=='610302196611131019'">
      <v-icon color="#fff" v-if="versionType.indexOf('宝鸡')!=-1&&$bit.deviceType == 'PC'" size="36" class="home_scan">mdi-credit-card-scan-outline</v-icon>
    </div>
    <div style="position: absolute; top: 40px; right: 5%;z-index:99;cursor: pointer" @click="clickMoreFn" v-if="versionType.indexOf('宝鸡')!=-1">
      <v-icon color="#fff" v-if="versionType.indexOf('宝鸡')!=-1&&$bit.deviceType == 'PC'" size="36">mdi-account</v-icon>
      <img src="../../assets/cq/more_icon.svg" alt="" v-else>
    </div>
    <v-container fluid :style="$bit.deviceType == 'Mobile'?'padding: 0 2.5%':'padding:0'" ref="searchText">
      <v-row no-gutters>
        <v-col cols="12">
          <v-form>
            <template v-if="menusGroup.length > 0">
              <div :style="$bit.deviceType == 'Mobile'?'margin-top:-20px;width:100%;height:auto':''" class="cont_card">
              <v-card
                v-for="(item, i) in menusGroup"
                :key="i"
                style="border-radius: 10px;box-shadow: 0px 1px 6px 1px rgba(0, 0, 0, 0.16);"
              >
                <div class="cont_clf" :style="$bit.deviceType == 'Mobile'?'':'width:80%;margin-left:10%'">
                  <div class="group">
                    <div class="tag" :style="versionType.indexOf('宝鸡')!=-1?{'background':'#66A077'}:''"></div>
                    <span class="text">{{ item.fzmc }}</span>
                    <v-icon style="color: #ccc;" @click="setShowGroup(item)">{{item.group_no_show?'mdi-eye-off':'mdi-eye'}}</v-icon>
                  </div>
                   <v-row style="padding:0 0 8px 0">
                    <template v-if="item.children.length > 0 && !item.group_no_show">
                      <v-col
                        :cols="cols"
                        v-for="(item1, k) in item.children"
                        :key="k"
                        md="3"
                        style="display: flex;justify-content: center;"
                        >
                        <v-card
                          @click="list_click(item1)"
                          width="160px"
                          height="60px"
                          class="cont_col"
                          :class="item1.spanShow?'animate_cont':''"
                          :title="item1.title?item1.title:''"
                          style="
                            display: flex;
                            align-items: center;
                            border-radius: 10px;
                            position:relative
                          "
                        >
                          <v-img v-if="tlShowRag(item1).show" @click="ragFlowFn($event,tlShowRag(item1))" width="24" height="24" src="../../assets/阅读.png" style="position:absolute;z-index:5;right:0;bottom:0"></v-img>
                          <div style="position:relative">
                            <div class='countbox' v-if="count[item1.ywdyxh]!=''&&count[item1.ywdyxh]!=undefined&&count[item1.ywdyxh]!=null">
                              {{count[item1.ywdyxh]}}
                            </div>
                            <div class='countbox' v-if="item1.hdzsmc&&item1.hdzsmc == '个人办件进度'">
                              {{ywcount}}
                            </div>
                            <v-img v-if="item1.hdtb"
                              width="40"
                              height="40"
                              :src="require('@/assets/cq/' + item1.hdtb)"
                              lazy-src="../../assets/loading.gif"
                              style="margin-left:15px"
                            ></v-img>
                          </div>
                          <span class="icon-text" style="display: block" v-if="item1.sjywmc&&versionType.indexOf('盐城')!=-1" ref="textheight" :class="item1.spanShow?'animate_text':''">
                            {{item.fzmc=='综合事项查询'?item1.hdzsmc?item1.hdzsmc:item1.sjywmc:(item1.hdzsmc?item1.hdzsmc:item1.sjywmc+'*')+(item1.hdmc=='申请'?'':'-'+item1.hdmc)}}
                          </span>
                          <span class="icon-text" style="display: block" v-if="item1.sjywmc&&versionType.indexOf('盐城')==-1" ref="textheight" :class="item1.spanShow?'animate_text':''">
                            {{(item1.hdzsmc?item1.hdzsmc:item1.sjywmc+'*')+(item1.hdmc=='申请'?'':'-'+item1.hdmc)}}
                          </span>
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
    <div :class="!offsetclass?'bottom_content_fixed':'bottom_content'" v-if="jszw_show">
        <div class="bottom_content_text">苏服办</div>
        <div class="bottom_content_text">本服务由盐城市数据局提供</div>
    </div>
    <div :class="'bh-bottom_content'" v-if="versionType.indexOf('合浦')==-1&&versionType.indexOf('北海')!=-1&&$bit.deviceType == 'Mobile'&&bh_bot_show">
      <div class="bh-left">
        <img src="../../assets/bh-sydw.png" alt="">
      </div>
      <div class="bh-right">
        <div class="bh-bottom_content_text">主办单位:北海市房地产交易中心</div>
        <div class="bh-bottom_content_text">通信地址:北海市北海大道建设大厦西一楼  邮编:536000</div>
      </div>
    </div>
    <div :class="'bh-bottom_content'" v-if="versionType.indexOf('合浦')==-1&&versionType.indexOf('北海')!=-1&&$bit.deviceType == 'PC'&&bh_bot_show">
      <div class="bh-left-pc">
        <img src="../../assets/bh-sydw.png" alt="">
      </div>
      <div class="bh-right-pc">
        <div class="bh-bottom_content_text">主办单位:北海市房地产交易中心</div>
        <div class="bh-bottom_content_text">通信地址:北海市北海大道建设大厦西一楼  邮编:536000</div>
      </div>
    </div>
    <div :class="'bh-bottom_content'" v-if="versionType.indexOf('合浦')!=-1&&$bit.deviceType == 'Mobile'&&bh_bot_show">
      <div class="bh-left-pc">

      </div>
      <div class="bh-right">
        <div class="bh-bottom_content_text">主办单位:合浦县住房和城乡建设局</div>
        <div class="bh-bottom_content_text">通信地址:合浦县廉州镇爱卫东街8号 邮编:536100</div>
      </div>
    </div>
    <div :class="'bh-bottom_content'" v-if="versionType.indexOf('合浦')!=-1&&$bit.deviceType == 'PC'&&bh_bot_show">
      <div class="bh-left-pc">

      </div>
      <div class="bh-right-pc">
        <div class="bh-bottom_content_text">主办单位:合浦县住房和城乡建设局</div>
        <div class="bh-bottom_content_text">通信地址:合浦县廉州镇爱卫东街8号 邮编:536100</div>
      </div>
    </div>
    <div style="width:100%;height:85px"></div>
    <v-dialog v-model="drawer" fullscreen hide-overlay transition="dialog-bottom-transition">
					<v-card>
						<v-toolbar dark color="primary">
						<v-btn icon dark @click="drawer = false">
							<v-icon style="color: #fff;">mdi-close</v-icon>
						</v-btn>
						</v-toolbar>
						<v-expansion-panels accordion focusable v-model="panel">
							<v-expansion-panel
								v-for="(item,i) in menusNoGroup" :key="i">
								<v-expansion-panel-header>{{item.name}}
									<template v-slot:actions>
										<v-icon color="primary">$expand</v-icon>
									</template>
								</v-expansion-panel-header>
								<v-expansion-panel-content>
									<v-list rounded dense>
									<v-list-item-group  color="primary">
										<v-list-item v-for="(item1, i) in item.data" :key="i" @click="()=>{drawer=false;item1.fn()}">
										<v-list-item-icon>
											<v-icon color="primary">mdi-home</v-icon>
										</v-list-item-icon>
										<v-list-item-content>
											<v-list-item-title v-text="item1.sjywmc+'-'+item1.hdmc"></v-list-item-title>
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
/* eslint-disable */
import {menuAddClickFn,menuAddToMore,customMenuAddGroup} from './new_func';
import {http_no_response} from '@/common/http';
import Notice from './components/slider.vue';
import Vue from 'vue';
export default {
  name:'home',
  components: {Notice},
  data() {
    return {
      //用户ID
      versionType: window.baseConfig.versionType,
      lb:window.baseConfig.lb,
      gr_dwlb:(JSON.parse(localStorage.getItem('_userinfo'))&&JSON.parse(localStorage.getItem('_userinfo')).dqdwlb=='有房家庭')?1:0,
      cols: 3,
      typeArray: [],
      //当前单位审核状态
      shzt: '',
      ywmcxh:0,
      //根据roleid 判断用户角色
      roles: null,
      grInfo: null,
      drawer:false,
      panel:0,
      allData:[],
      topBannerImg:require('../../assets/cq/ty_home_pc.svg'),
      toCardImg:require('../../assets/cq/sfb_ty.png'),
      //获取有分组的菜单
      menusGroup:[],
      //获取未被分组的菜单
      menusNoGroup:[],
      //审核端红点数字
      count:[],
      jszw_show:false,
      offsetclass:false,
      consoleNum:0,
      sliderData:[
        {
          title:'友情提醒,您可点击个人办件进度查询随时查看申请业务进度和退件原因,如遇退件,可根据退件原因补充完善材料,并重新提交即可继续办理'
        }
      ],
      sliderDataTl:[
        {
          title:'友情提醒,您可点击菜单下侧的紫色小书标查看业务流程指引或点击界面右下侧聊天图标进行群聊天'
        }
      ],
      textArray:[],
      requestInfo:true,
      isFirstEnter:false,
      scrollTop:'',
      ywcount:0,
      bh_bot_show:false
    }
  },
  destroyed(){
    this.requestInfo = false
  },
  async created() {
    await this.init()
    // await this.$http.post('/v2/business/validate/testLimit',{sleepTime:1800000})
 
  },
  beforeRouteEnter (to, from, next) {
    next(vm => {
    document.body.scrollTop = vm.scrollTop
    })
  },
  //在页面离开时记录滚动位置
  beforeRouteLeave (to, from, next) {
    this.requestInfo = false
    this.scrollTop = document.documentElement.scrollTop || document.body.scrollTop
    next()
 },
  async activated() {
    console.log(123)
    this.requestInfo = true
    await this.init()
  },
  methods: {
    list_click(item){
      if(this.versionType.indexOf('铜陵')>=0){
        item.fn()
      }else{
        this.$loading.show()
        item.fn()
      }
    },
    ragFlowFn(e,obj){
      e.stopPropagation();
      if(obj.quearr){
        this.$router.push({path:`/ragflow`,query:obj})
      }else{
        this.$router.push(`/ragflow?quesition=${obj.quesition}&quearr=false`)
      }
    },
    async setShowGroup(item){
      console.log(item)
      if(item.group_no_show){
        item.group_no_show=!item.group_no_show
      }else{
        item.group_no_show=true
      }
      await this.$http.post(`/v2/business/setMenuStatus`,{
        grxh:this.grInfo.grxh,
        menuId:item.xh,
        status:item.group_no_show?'hide':'show'
      }).then(async res=>{
          this.$forceUpdate()
          // await this.$http.post(`/v2/business/getMenuStatus`,{
          //   grxh:JSON.parse(localStorage.getItem('_userinfo')).grxh
          // }).then(res1=>{
          //     console.log(7777,res1.data)
          //     console.log(8888,this.menusGroup)
          //     if(res1.data && JSON.stringify(res1.data) != "{}"){
          //       let keys=Object.keys(res1.data)
          //       console.log(9999,keys)
          //       this.menusGroup.forEach(v=>{
          //         if(keys.indexOf(String(v.xh))!=-1){
          //           v.group_no_show=true
          //         }
          //       })
          //     }
          //     this.$forceUpdate()
          // })
      })
    },
    async init(){
      // this.$http.post('/qx/getGrantMenusGrouped',{}).then(res=>{
        //   console.log(512,res)
        // })
        //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
        //!!!created 不要添加任何代码!!!
        //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
        //判断屏幕大小 向下兼容5s等小屏设备
        // var str = "今天是星期" + "日一二三四五六".charAt(new Date().getDay());
        // console.log(str)
        this.requestInfo = true
        //重新加载以后清除掉  vuex中不需要加载的参数
        await this.$store.commit("appBar/clearNokeepdata", 'home')
        if (document.body.clientWidth <= 320) {
          this.cols = 6
        } else {
          this.cols = 6
        }
        if(this.versionType.indexOf('铜陵')!=-1){
          if(!sessionStorage.getItem('firstLogin')){
            sessionStorage.setItem('firstLogin','1')
            let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
            this.$confirm('是否查看业务进度?',[{
              text:'否'
            },{
              text:'是',
              onPress:()=>{
                if(grInfo.dqdwlb=='有房家庭'){
                    this.$router.push('/list_history')
                }else{
                    this.$router.push('list_history?cxqxlb=dw')
                }
              }
            }])
          }
        }
        //苏服办
        let ua = navigator.userAgent
        if(ua.indexOf('hanweb')!=-1){
          this.jszw_show=true
          //进入应用以后 需要刷新一次才能正常调用api功能 原因暂未知
          if(!sessionStorage.getItem('jszw_refresh')){
            window.location.reload()
            sessionStorage.setItem('jszw_refresh','first_refresh')
          }
        }
        if(this.versionType.indexOf('重庆')!=-1){
          if(this.$bit.deviceType == 'Mobile'){
            this.topBannerImg=require('../../assets/cq/home_mobile.svg')
          }else{
            this.topBannerImg=require('../../assets/cq/home_pc.svg')
          }
        }
        else if(this.versionType.indexOf('盐城')!=-1){
          if(this.$bit.deviceType == 'Mobile'){
            this.topBannerImg=require('../../assets/cq/yc_home_mobile_old.svg')
          }else{
            this.topBannerImg=require('../../assets/cq/yc_home_pc_old.svg')
          }
        }else if(this.versionType.indexOf('宝鸡')!=-1){
          if(this.$bit.deviceType == 'Mobile'){
            this.topBannerImg=require('../../assets/cq/bj_home_mobile.svg')
          }else{
            this.topBannerImg=require('../../assets/cq/bj_home_pc.svg')
          }
        }else{
          if(this.$bit.deviceType == 'Mobile'){
            this.topBannerImg=require('../../assets/cq/ty_home_mobile.svg')
          }else{
            this.topBannerImg=require('../../assets/cq/ty_home_pc.svg')
          }
        }
        this.$emit('dqbotval',0)
        //给app.vue传递值表示是新版界面 
        this.$emit('newpage',true)
        //判断是否登录没有登录跳往登录页
        if (
          this.$bit.storage.getItem('isToken') &&
          this.$bit.storage.getItem('isLogin')
        ) {
          await this.$loading.show()
          await this.$api.getGrInfo().then(async (res) => {
              this.roles = res.roles
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              if(this.versionType.indexOf('铜陵')!=-1){
               // await this.$http.get('/chat/getTxUserSig',{bitload: false }).then(async re=>{
  
                  //存到vuex
                  await this.$store.commit('userInfo/set', res);
                  let _topath_ = this.topathFn()
                  if (_topath_) {
                    await this.$bit.router.push(decodeURIComponent(_topath_))
                  } else {
                    console.log(456)
                    await this.useInitFn()
                  }
                //})
              }else{
                //存到vuex
                await this.$store.commit('userInfo/set', res);
                let _topath_ = this.topathFn()
                if (_topath_) {
                  await this.$bit.router.push(decodeURIComponent(_topath_))
                } else {
                  await this.useInitFn()
                }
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
          this.grInfo=JSON.parse(localStorage.getItem('_userinfo'))
          if(this.jszw_show){
            this.grInfo.grqch=this.$bit.desensitizeName(this.grInfo.grqch)
          }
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
          let dqgr = this.grInfo.grqch?this.grInfo.grqch:JSON.parse(localStorage.getItem('_userinfo')).grqch
          let dq_dw_data={
            dqjs:dqjs,
            dqgr:dqgr
          }
          sessionStorage.setItem('dq_dw_data',JSON.stringify(dq_dw_data))
          this.$emit('dqdata', dqjs, dqgr)
        }
        //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
        //!!!created 不要添加任何代码!!!
        //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    },
    // 方法
    getSliderTitle (title) { // 获取点击的标题
      this.$confirm(title,[{
        text:'知道了'
      }])
    },
    //更多选项
    clickMoreFn(){
      if(this.versionType.indexOf('宝鸡')!=-1&&this.$bit.deviceType == 'PC'){
        this.$router.push('/user')
      }else{
        this.drawer=!this.drawer
      }
    },
    selectAppScanFn(){
      this.$root.$children[0].selectInput()
    },
    async useInitFn() {
      await this.getMenus()
    },
    async getMenus(){
        await this.$http.get('/v1/user/getDqdwlbByGrxh').then((res) => {
          this.shzt = res[0].zt
          this.ywmcxh = res[0].ywmcxh
          this.$emit('scanType',{
            shzt:this.shzt,
            ywmcxh:this.ywmcxh
          })
        })
      	await this.$http.post('/qx/getGrantMenusGrouped',{}).then(async res=>{
          this.bh_bot_show=true
          console.log(5555,res)
          // try{
          let objmenu=menuAddClickFn(res,this.shzt,JSON.parse(localStorage.getItem('_userinfo')).dqdwlb,this.ywmcxh)
          this.menusGroup=customMenuAddGroup(objmenu.menusGroup)
          await this.$http.post(`/v2/business/getMenuStatus`,{
            grxh:JSON.parse(localStorage.getItem('_userinfo')).grxh
          }).then(res1=>{
              console.log(7777,res1.data)
              console.log(8888,this.menusGroup)
              if(res1.data && JSON.stringify(res1.data) != "{}"){
                let keys=[]
                for(var key in res1.data){
                  if(res1.data[key]=='hide'){
                    keys.push(key)
                  }
                }
                console.log(9999,keys)
                if(keys.length>0){
                  this.menusGroup.forEach(v=>{
                    if(keys.indexOf(String(v.xh))!=-1){
                      v.group_no_show=true
                    }
                  })
                }
                // let keys=Object.keys(res1.data)
                // console.log(9999,keys)
                // this.menusGroup.forEach(v=>{
                //   if(keys.indexOf(String(v.xh))!=-1){
                //     v.group_no_show=true
                //   }
                // })
              }
              this.menusGroup.forEach(item=>{
                try {
                  item.children.forEach(cd=>{
                    if(cd.sjywmc == '存量房转移（买卖）'){
                      cd.title = '转出方发起申请'
                    }
                    if(cd.sjywmc == '存量房抵押'||cd.sjywmc == '存量房最高额抵押'||cd.sjywmc == '存量房抵押变更'){
                      cd.title = '抵押人发起申请'
                    }
                    if(cd.sjywmc == '补证换证'){
                      cd.title = '产权人发起申请'
                    }
                  })
                } catch (error) {
                  
                }
              })
              // this.menusGroup = this.deleteMenu()
          })
          //跑马灯效果
          this.$nextTick(()=>{
            let textArray=[]
            this.$refs.textheight.forEach(v=>{
              if(v.clientHeight>60){
                textArray.push(true)
              }else{
                textArray.push(false)
              }
            })
            let spanArray=[]
            this.menusGroup.forEach((v,m)=>{
              spanArray.push({
                spanxh:m,
                spanArr:[]
              })
              spanArray[m].spanArr=textArray.splice(0,v.children.length)
              v.children.forEach((t,k)=>{
                t.spanShow=spanArray[m].spanArr[k]
              })
            })
            this.$forceUpdate()
          })
         
          this.menusNoGroup=menuAddToMore(objmenu.menusNoGroup)
          //添加住房建筑审核菜单 红点数字
          this.getInfoNum()
          this.$forceUpdate()
          // }catch(err){
          //   this.$confirm(err,[{
          //     text:'知道了'
          //   }])
          // }
      })
      await this.getoffset()
    },
    //去除不需要的菜单
    deleteMenu(){
      let fil = 0 
      let menu = JSON.parse(JSON.stringify(this.menusGroup))
      menu.forEach((item,index)=>{
        item.children.forEach(menua=>{
          if(menua.hdzsmc == '商品房资金监管主账户退款'){
            fil = index
          }
        })
      })
      menu[fil].children = menu[fil].children.filter(item=>{
        return item.hdzsmc!='商品房资金监管主账户退款'
      })
      return menu
    },
    getoffset(){
      if(this.$refs.searchText.offsetHeight>this.$refs.searchWrap.offsetHeight-310){
        this.offsetclass=true
      }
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
    getInfoNum(){
      if(JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('住建/房管') !== -1){
        if(this.versionType.indexOf('济源')!=-1||this.versionType.indexOf('盐城')!=-1||this.versionType.indexOf('邢台')!=-1||this.versionType.indexOf('北海')!=-1||this.versionType.indexOf('重庆')!=-1||this.versionType.indexOf('体验区')!=-1){
          let ywxharr = []
          let request = []
          let hdxh = []
          this.menusGroup.forEach(fz=>{
            fz.children.forEach(caidan=>{
              if(caidan.hdmc!='申请'){
                  ywxharr.push(caidan.ywdyxh+"")
              }
            })
          })
          for(let i =0;i<ywxharr.length;i=i+5){
            let arr = []
            arr.push(ywxharr[i])
            arr.push(ywxharr[i+1])
            arr.push(ywxharr[i+2])
            arr.push(ywxharr[i+3])
            arr.push(ywxharr[i+4])
            arr = arr.filter(item=> item!=undefined)
           // request.push(http_no_response.post('/bms/search/queryYwCount',{hddyxh:arr}))
            hdxh.push(arr)
          }
       
          this.getInfoFn(hdxh,0)
          // Promise.all([...request]).then(res=>{
          //   res.forEach(item=>{
          //     this.count = {...this.count,...item.data.data}
          //   })
          // })
      }}
      http_no_response.post('/bms/bigData/queryGrYwCount',{grxh:this.grInfo.grxh}).then(res=>{
        try {
          console.log(res)
          this.ywcount = res.data.data[0].count
        } catch (error) {
          this.ywcount = 0
        }
       
      })
    },
    getInfoFn(hdxh,index){
      if(!this.requestInfo){
        return false
      }
      let hdxginfo = hdxh
      let indexinfo = index + 5
      let request = [
        http_no_response.post('/bms/search/queryYwCount',{hddyxh:hdxh[index]}),
        http_no_response.post('/bms/search/queryYwCount',{hddyxh:hdxh[index+1]}),
        http_no_response.post('/bms/search/queryYwCount',{hddyxh:hdxh[index+2]}),
        http_no_response.post('/bms/search/queryYwCount',{hddyxh:hdxh[index+3]}),
        http_no_response.post('/bms/search/queryYwCount',{hddyxh:hdxh[index+4]}),
      ]
      Promise.all([...request]).then(res=>{
        res.forEach(item=>{
          this.count = {...this.count,...item.data.data}
        })
        if(indexinfo<hdxginfo.length){
          this.getInfoFn(hdxginfo,indexinfo)
        }
      })
    },
    //铜陵哪些业务需要展示rag
    tlShowRag(item){
      if(this.versionType.indexOf('铜陵') != -1){
        return false
        let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
        let ragObj={}
        // if(grInfo.dqdwlb.indexOf('有房家庭')!=-1){
          switch(item.sjywmc){
            case '期房买卖':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj
            case '期房买卖抵(买卖)':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj      
            case '在建工程抵押':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj            
            case '期房买卖抵(抵押)':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj            
            case '期房按揭':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj              
            case '期房预抵押注销':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj   
            case '交房即发证(全款)':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj
            case '交房即发证(贷款)':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj 
            case '拆迁安置房办证':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj  
            case '现房按揭':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj  
            case '现房抵押':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj  
            case '存量房买卖抵(买卖)':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj  
            case '存量房转移（买卖）':
              ragObj={
                show:true,
                quesition: item.ywdyxh,
                
              }
              return ragObj  
            case '存量房抵押':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj  
            case '存量房最高额抵押':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj  
            case '存量房抵押注销':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj  
            case '存量房最高额抵押注销':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj  
            case '存量房抵押变更':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj   
            case '补证换证':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj  
            case '存量房最高额抵押变更':
              ragObj={
                show:true,
                quesition: item.ywdyxh
              }
              return ragObj 
            default: 
              ragObj={show:false}
              return ragObj
          }
        // }
      }else{
        return false
      }
    },
    //铜陵菜单名字设置
    tlMenuNameSet(sjywmc,hdzsmc){
      if(this.versionType.indexOf('铜陵') != -1){
        let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
          if(grInfo.dqdwlb.indexOf('有房家庭')!=-1){
              switch(sjywmc){
                  case '存量房转移（买卖）':
                      hdzsmc=`${hdzsmc}(卖方先发起申请)`
                      return hdzsmc
                  case '存量房抵押':
                      hdzsmc=`${hdzsmc}(抵押人先发起申请)`
                      return hdzsmc
                  case '存量房最高额抵押':
                      hdzsmc=`${hdzsmc}(抵押人先发起申请)`
                      return hdzsmc
                  case '期房按揭':
                      hdzsmc=`${hdzsmc}(抵押人先发起申请)`
                      return hdzsmc
                  case '现房按揭':
                      hdzsmc=`${hdzsmc}(抵押人先发起申请)`
                      return hdzsmc
                  default:
                    if(sjywmc.indexOf('抵押注销')!=-1){
                      hdzsmc=`${hdzsmc}(抵押权人发起此业务)`
                      return hdzsmc
                    }else{
                      return hdzsmc   
                    } 
              }
          }else{
            return hdzsmc
          }
      }else{
          return hdzsmc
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
.content_name_dwlb {
  width: 185px;
  height: auto;
  background: #c3dcfc;
  border-radius: 8px 8px 8px 8px;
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
  .grqch_span{
    font-size: 16px;
    width: 35%;
    overflow: hidden; /*自动隐藏文字*/
    text-overflow: ellipsis; /*文字隐藏后添加省略号*/
    white-space: nowrap; /*强制不换行*/
  }
  .line_span{
    font-size: 18px;
    margin: 0 6px;
  }
  .dwqch_span{
    font-size: 14px;
    width: 65%;
  }
}
@keyframes marquee {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(0, -80%);
  }
}
.animate_text{
  animation: marquee 8s linear infinite;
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
    margin-right: 10px;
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
.animate_cont{
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.countbox{
  width: 20px;
  height: 20px;
  position: absolute;
  right: -5px;
  top:-5px;
  z-index:20;
  background: #FF0000;
  color:#FFFFFF;
  border-radius: 10px;
  text-align: center;
  font-size: 12px;
  line-height: 20px;
}
.bottom_content{
  width:100%;
  height:50px;
  padding: 8px;
}
.bh-bottom_content{
  width:100%;
  height:50px;
  padding: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.bh-left{
  width: 30%;
  display: flex;
  justify-content: center;
  align-items: center;
  img{
    width: 40px;height:40px
  }
}
.bh-right{
  width: 70%;
}
.bh-left-pc{
  width: 40%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  img{
    width: 40px;height:40px
  }
}
.bh-right-pc{
  width: 60%;
}
.bh-bottom_content_text{
  color: #808080;
  font-size: 13px;
  font-family: SimSun,"宋体",sans-serif;
}
.bottom_content_fixed{
  position: fixed;
  bottom: 70px;
  width:100%;
  height:50px;
  padding: 8px;
}
.bottom_content_text{
  text-align: center;
  color: #808080;
  font-size: 13px;
  font-family: SimSun,"宋体",sans-serif;
}
.notice{
       display: inline-flex;
       align-items: center;
       padding: 0 20px;
       height: 40px;
       overflow: hidden;
       position: absolute; top: 0px;
       img{
           margin-right: 10px;
       }
       .tit{
           width: 50px;
           color:#fff
       }
       .notice_con{
           width: 93%;
           padding-right: 20px;
           white-space: nowrap;
           overflow: hidden;
           color:#fff
       }
   }
</style>
