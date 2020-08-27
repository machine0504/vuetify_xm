<template style="">
  <v-container style="padding:0px;">
    <!-- <v-row style="white-space: nowrap;color:#313131;margin-left:3px;margin-right:3px;margin-top:10px;" cols="12" align="center" justify="center">
      <v-row align="center" justify="center" cols="4">
          <div class="pa-1" style="display:inline-block;padding:0;">有租赁</div>
          <v-card style="display:inline-block;background-color: #4169E1;width:54px;height:26px;"></v-card>
      </v-row>
      <v-row align="center" justify="center" cols="4">
          <div class="pa-1" style="display:inline-block;padding:0;">有抵押</div>
          <v-card style="display:inline-block;background-color: #FFD700;width:54px;height:26px;"></v-card>
      </v-row>
      <v-row align="center" justify="center" cols="4">
          <div class="pa-1" style="display:inline-block;padding:0;">有限制</div>
          <v-card style="display:inline-block;background-color: #e17f50;width:54px;height:26px;"></v-card>
      </v-row>
    </v-row>
    <v-row style="white-space: nowrap;color:#313131;margin-left:3px;margin-right:3px;margin-top:10px;" cols="12" align="center" justify="center">
      <v-row align="center" justify="center" cols="4">
          <div class="pa-1" style="display:inline-block;padding:0;">所有权</div>
          <v-card style="display:inline-block;background-color: #66CDAA;width:54px;height:26px;"></v-card>
      </v-row>
      <v-row align="center" justify="center" cols="4">
          <div class="pa-1" style="display:inline-block;padding:0;">无权利</div>
          <v-card style="display:inline-block;border: dashed 1px #66CDAA;width:54px;height:26px;"></v-card>
      </v-row>
      <v-row align="center" justify="center" cols="4">
          <div class="pa-1" style="display:inline-block;padding:0;width:50px;"></div>
          <div style="display:inline-block;width:60px;height:26px;"></div>
      </v-row>
    </v-row> -->
    <button @click="changeType=!changeType">切换</button>
    <transition 
      enter-active-class="animate__animated animate__flipOutY" 
      leave-active-class=""
    >
    <v-container v-if="changeType" style="text-align: center;padding:0px;">
        <v-container>
          <v-card>
            <v-row  no-gutters class="pa-2" align="center" justify="center"  cols="12" style="">
              <!-- {{ZXH}}幢 -->{{lhName}}1111
            </v-row>
          <v-touch v-on:swipeleft="add" v-on:swiperight="reduce">
          <v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
              <v-col @click="chooseFangBt('all')" class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
                楼层
                <v-icon v-if="allChoose && hasChoose" color="#77b5df">mdi-check-circle-outline</v-icon>
                <v-icon v-if="!allChoose && hasChoose" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
              </v-col>
              <!-- 左右滑動事件 -->
                <!-- <v-col class="pa-3" cols="2">
                  <v-btn fab @click="reduce" x-small color="#77b5e9" v-if="listData.length > 1">
                    <v-icon color="#fff">mdi-chevron-left</v-icon>
                  </v-btn>
                </v-col>  -->
                <v-col>
                  <v-btn fab @click="moveLeft" x-small color="#77b5e9">
                    <v-icon color="#fff">mdi-chevron-left</v-icon>
                  </v-btn>
                  <v-btn fab @click="reduce" x-small color="#77b5e9" v-if="listData.length > 1">
                    <v-icon color="#fff">mdi-chevron-double-left</v-icon>
                  </v-btn>
                </v-col>
                <v-col @click="chooseFangBt('danyuan')" class="pa-3" cols="4">
                  {{danYuanHao}}
                  <!-- <transition 
                    enter-active-class="animate__animated animate__bounceOut" 
                    leave-active-class=""
                  >
                    <span v-if="visible">{{danYuanHao}}</span>
                  </transition> -->
                  单元
                  <v-icon v-if="listData[danyuanIndex].chooseDanYuan && hasChoose" color="#77b5df">mdi-check-circle-outline</v-icon>
                  <v-icon v-if="!listData[danyuanIndex].chooseDanYuan && hasChoose" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
                </v-col>
                <v-col>
                  <v-btn fab @click="moveRight" x-small color="#77b5e9">
                    <v-icon color="#fff">mdi-chevron-right</v-icon>
                  </v-btn>
                  <v-btn fab @click="add" x-small color="#77b5e9" v-if="listData.length > 1">
                    <v-icon color="#fff">mdi-chevron-double-right</v-icon>
                  </v-btn>
                </v-col>
          </v-row>
          </v-touch>
          </v-card>
        </v-container>

        <v-carousel v-model="carouselModel" hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false">
          <v-carousel-item v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">
            <v-container  v-fixed-scroll="test" no-gutters style="height:100%;overflow-y: hidden;">
    
              <v-row id="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
                <v-col cols="3" style="border: solid 1px #d1d4d6;">
                  <v-col @click="chooseFangBt('ceng',index1)" style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">{{items1.qsc}}层</v-col><!-- 层号 -->
                </v-col>
                <v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)" @scroll="listScroll($event)" cols="9" style="">
                  <v-col id="bbb" align="start" justify="center" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1" style="border: solid 1px #fff;">
                    <div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
                      <!-- <v-card justify="center"  align="center" @click="chooseFangHao2(items2.hdjdydm)" :class="items2.hdjdydm == chooseHdjdydm?'choosedFang':''" v-ripple="{ center: true,class: `${rippleColor}--text` }">{{items2.fh}}
                      </v-card> -->
                      <v-card class="classCardWu2" v-if="!items2.choose" justify="center"  align="center">
                      </v-card>
                      <v-card class="classCardWu" v-if="items2.choose && (items2.syq != 'true') && !hasChoose" justify="center"  align="center" @click="chooseWu()">
                        <span class="spanZi">{{items2.fh}}</span>
                      </v-card>
                      <v-card color="#66CDAA" class="classCard" v-if="items2.choose && ((items2.syq == 'true')||hasChoose)" justify="center"  align="center" @click="chooseFangHao2(items2,index1,index2)">
                        <span class="spanZi">{{items2.fh}}</span>
                        <span v-if="items2.syq != 'true'" class="spanZuoShang"></span>
                        <span v-if="items2.xzq != 'true'" class="spanZuoXia"></span>
                        <span v-if="items2.dyq != 'true'" class="spanYouShang"></span>
                        <span v-if="items2.yyq != 'true'" class="spanYouXia"></span>
                        <span v-if="items2.chooseFang == true" class="spanIcon"><v-icon dark >mdi-checkbox-marked-circle</v-icon></span>
                      </v-card>
                    </div>
                  </v-col>
                </v-col>
              </v-row>
              <v-row v-if="hasChoose" justify="center" style="margin-top:0px;">
                  <v-btn @click="submit" class="ma-2" dark ripple min-width="250" color="#64B5F6">
                    提交
                    <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
                  </v-btn>
              </v-row>
            </v-container>
          </v-carousel-item>
        </v-carousel>
    </v-container>
    </transition>

    <transition 
      enter-active-class="animate__animated animate__flipOutY" 
      leave-active-class=""
    >
    <v-container v-if="!changeType" style="text-align: center;padding:0px;">
        <v-container>
          <v-card>
            <v-row  no-gutters class="pa-2" align="center" justify="center"  cols="12" style="">
              <!-- {{ZXH}}幢 -->{{lhName}}222
            </v-row>
          <v-touch v-on:swipeleft="add" v-on:swiperight="reduce">
          <v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
              <v-col @click="chooseFangBt('all')" class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
                楼层
                <v-icon v-if="allChoose && hasChoose" color="#77b5df">mdi-check-circle-outline</v-icon>
                <v-icon v-if="!allChoose && hasChoose" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
              </v-col>
              <!-- 左右滑動事件 -->
                <!-- <v-col class="pa-3" cols="2">
                  <v-btn fab @click="reduce" x-small color="#77b5e9" v-if="listData.length > 1">
                    <v-icon color="#fff">mdi-chevron-left</v-icon>
                  </v-btn>
                </v-col>  -->
                <v-col>
                  <v-btn fab @click="moveLeft" x-small color="#77b5e9">
                    <v-icon color="#fff">mdi-chevron-left</v-icon>
                  </v-btn>
                  <v-btn fab @click="reduce" x-small color="#77b5e9" v-if="listData.length > 1">
                    <v-icon color="#fff">mdi-chevron-double-left</v-icon>
                  </v-btn>
                </v-col>
                <v-col @click="chooseFangBt('danyuan')" class="pa-3" cols="4">
                  {{danYuanHao}}
                  <!-- <transition 
                    enter-active-class="animate__animated animate__bounceOut" 
                    leave-active-class=""
                  >
                    <span v-if="visible">{{danYuanHao}}</span>
                  </transition> -->
                  单元
                  <v-icon v-if="listData[danyuanIndex].chooseDanYuan && hasChoose" color="#77b5df">mdi-check-circle-outline</v-icon>
                  <v-icon v-if="!listData[danyuanIndex].chooseDanYuan && hasChoose" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
                </v-col>
                <v-col>
                  <v-btn fab @click="moveRight" x-small color="#77b5e9">
                    <v-icon color="#fff">mdi-chevron-right</v-icon>
                  </v-btn>
                  <v-btn fab @click="add" x-small color="#77b5e9" v-if="listData.length > 1">
                    <v-icon color="#fff">mdi-chevron-double-right</v-icon>
                  </v-btn>
                </v-col>
          </v-row>
          </v-touch>
          </v-card>
        </v-container>

        <v-carousel v-model="carouselModel" hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false">
          <v-carousel-item v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">
            <v-container  v-fixed-scroll="test" no-gutters style="height:100%;overflow-y: hidden;">
    
              <v-row id="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
                <v-col cols="3" style="border: solid 1px #d1d4d6;">
                  <v-col @click="chooseFangBt('ceng',index1)" style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">{{items1.qsc}}层</v-col><!-- 层号 -->
                </v-col>
                <v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)" @scroll="listScroll($event)" cols="9" style="">
                  <v-col id="bbb" align="start" justify="center" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1" style="border: solid 1px #fff;">
                    <div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
                      <!-- <v-card justify="center"  align="center" @click="chooseFangHao2(items2.hdjdydm)" :class="items2.hdjdydm == chooseHdjdydm?'choosedFang':''" v-ripple="{ center: true,class: `${rippleColor}--text` }">{{items2.fh}}
                      </v-card> -->
                      <v-card class="classCardWu2" v-if="!items2.choose" justify="center"  align="center">
                      </v-card>
                      <v-card class="classCardWu" v-if="items2.choose && (items2.syq != 'true') && !hasChoose" justify="center"  align="center" @click="chooseWu()">
                        <span class="spanZi">{{items2.fh}}</span>
                      </v-card>
                      <v-card color="#66CDAA" class="classCard" v-if="items2.choose && ((items2.syq == 'true')||hasChoose)" justify="center"  align="center" @click="chooseFangHao2(items2,index1,index2)">
                        <span class="spanZi">{{items2.fh}}</span>
                        <span v-if="items2.syq != 'true'" class="spanZuoShang"></span>
                        <span v-if="items2.xzq != 'true'" class="spanZuoXia"></span>
                        <span v-if="items2.dyq != 'true'" class="spanYouShang"></span>
                        <span v-if="items2.yyq != 'true'" class="spanYouXia"></span>
                        <span v-if="items2.chooseFang == true" class="spanIcon"><v-icon dark >mdi-checkbox-marked-circle</v-icon></span>
                      </v-card>
                    </div>
                  </v-col>
                </v-col>
              </v-row>
              <v-row v-if="hasChoose" justify="center" style="margin-top:0px;">
                  <v-btn @click="submit" class="ma-2" dark ripple min-width="250" color="#64B5F6">
                    提交
                    <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
                  </v-btn>
              </v-row>
            </v-container>
          </v-carousel-item>
        </v-carousel>
    </v-container>
    </transition>


  </v-container>

</template>
<script>

import Vue from 'vue'

//VueTouch鼠標滑動
import VueTouch from 'vue-touch'
Vue.use(VueTouch, {name: 'v-touch'})

//animate动画
import animate from 'animate.css'
import { inherits } from 'util';
Vue.use(animate)
export default {
  components: {

  },
  data() {
    return {
      changeType:true,
      checkboxLouCeng:false,
      colors: [
        'primary',
        'secondary',
        'yellow darken-2',
        'red',
        'orange',
      ],
      carouselModel: 0,
      lhName:'',
      animateIn:'',
      animateOut:'',
      visible:true,
      danyuanIndex:0,
      danYuanHao:0,
      chooseHdjdydm:'',
      listData:[
        {
          c:[
              {
                "qsc": 0,
                "h":[
                  ],
              },
          ],
          dy: "0"
        }
      ],
      ifChangeDanyuan:true,
      rippleColor:'primary',
      value:'',
      ZXH:null,
      ywxh:null,
      startPos:{
          x:null,
          y:null,
          time:null
      },
      endPos:{
          x:null,
          y:null,
          timeStemp:null
      },
      allChoose:false,
      hasChoose:false, 
      queryData:{},
      hddyData:{},
    };
  },
  created() {
    Vue.prototype.$loading.show();
    console.log("query=====");
    console.log(this.$route.query);
    this.lhName = decodeURIComponent(this.$route.query.lh);
    this.ZXH = this.$route.query.zxh;
    this.ywxh = this.$route.query.ywxh;
    this.queryData = this.$route.query;
    let dwInfo = JSON.parse(this.$bit.storage.getItem('_dwinfo'));
    console.log("dwInfo=====");
    console.log(dwInfo);
    if(dwInfo){
      this.queryData.dwxh = dwInfo.dwxh;
    }else{
      this.queryData.dwxh = "000";
    }
    // this.ZXH = 78166;
    // this.ywxh = 2211;
    this.getYwdy();
  },
  async mounted() { 

  },
  methods: {
    chooseWu(){
      this.$message.error("无效房或无权利房！");
    },
    getYwdy(){
      this.$http.get("/ywdy/getYwdy?ywmcxh=" + this.queryData.ywxh).then(res => {
        console.log("getYwdy=====");//hdbgdnr  hdczqllb
        console.log(res);
        this.hddyData = res.hddy;
        if(res.ywdy.llywmc){
          console.log(res.ywdy.llywmc.indexOf("预售许可"));
          if((res.ywdy.llywmc.indexOf("预售许可") != -1) || (res.ywdy.llywmc.indexOf("现售许可") != -1)){
            this.hasChoose = true;
            console.log("true");
          }
        }
        this.getlpb();
      });
    },
    getlpb(){
      this.$http.post("/businesslpb/getlpb", this.queryData).then(res => {
        console.log("getlpb=====");
        console.log(res);
        this.listData = res.dy;
        console.log("listData=====");
        console.log(this.listData);
        // for(let i = 0;this.listData.length > i; i++){
        //       this.listData[i].c = this.listData[i].c.reverse();//倒序
        // }
        this.danYuanHao = this.listData[this.danyuanIndex].dy;
        Vue.prototype.$loading.hide();
      });
    },
    chooseFangHao(index0,index1,index2){//多選
      this.listData[index0].c[index1].h[index2].choose = !this.listData[index0].c[index1].h[index2].choose;
    },
    // chooseFangHao2(Hdjdydm,index1,index2){//單選
    //     if(this.hasChoose){
    //       this.chooseFangBt("fang",index1,index2);
    //     }else{
    //       this.$router.push({
    //         path: "/apply",
    //         query:{ hdjdydm:Hdjdydm, ...this.$route.query}
    //       });
    //     }

    // },
    chooseFangHao2(item,index1,index2){//單選
        let Hdjdydm = item.hdjdydm;
        let data = {};
        data.ywxh = this.ywxh;
        data.bdcdyh = [];
        data.bdcdyh.push(Hdjdydm);
        let url = "";
        // if((this.hddyData.hdczqllb == "所有权抵押权") && (this.hddyData.hdbgdnr.indexOf("转移") != -1)){
        //     url = "/applyzydy";//并案
        // }
        if((this.hddyData.hdczqllb.indexOf("所有权") != -1) && (this.hddyData.hdbgdnr.indexOf("转移") != -1)){
            url = "/applyzy_self";//转移 自行成交
        }
        if(this.hddyData.hdbgdnr.indexOf("更名") != -1){
            url = "/applygrm";//更名
        }
        if(this.hddyData.hdbgdnr.indexOf("更物") != -1){
            url = "/applygw";//更物
        }
        if(this.hddyData.hdbgdnr.indexOf("更内容") != -1){
            url = "/applygnr";//更内容
        }

        let dwInfo = JSON.parse(this.$bit.storage.getItem('_dwinfo'));
        if(dwInfo){
          if(dwInfo.dwlb == "体验师"){
            url = "/applytys";//更内容
          }
        }
        this.$http.post("/v2/business/validateCanDone", data).then(res => {//先校验是否可点
            this.$router.push({
              path: url,
              query:{ hdjdydm:Hdjdydm,hxh:item.hxh,...this.queryData}
            });
        });
    },
    chooseFangBt(type,louCengIndex,fangIndex){
      if(!this.hasChoose){
        return;
      }
      
      if(type == "all")
      {
        if(this.allChoose){
          for(let i = 0; this.listData.length > i; i++){
            for(let j = 0; this.listData[i].c.length > j; j++){
              for(let k = 0; this.listData[i].c[j].h.length > k; k++){
                Vue.set(this.listData[i].c[j].h[k],"chooseFang",false);
              }
              Vue.set(this.listData[i].c[j],"chooseLouCeng",false);
            }
          }
          this.allChoose = false;
        }else{
          for(let i = 0; this.listData.length > i; i++){
            for(let j = 0; this.listData[i].c.length > j; j++){
              for(let k = 0; this.listData[i].c[j].h.length > k; k++){
                Vue.set(this.listData[i].c[j].h[k],"chooseFang",true);
              }
              Vue.set(this.listData[i].c[j],"chooseLouCeng",true);
            }
          }
          this.allChoose = true;
        }
      }
      if(type == "danyuan")
      {
        if(this.listData[this.danyuanIndex].chooseDanYuan){
          for(let i = 0; this.listData[this.danyuanIndex].c.length > i; i++){
            for(let j = 0; this.listData[this.danyuanIndex].c[i].h.length > j; j++){
              Vue.set(this.listData[this.danyuanIndex].c[i].h[j],"chooseFang",false);
            }
            Vue.set(this.listData[this.danyuanIndex].c[i],"chooseLouCeng",false);
          }
          Vue.set(this.listData[this.danyuanIndex],"chooseDanYuan",false);
        }else{
          for(let i = 0; this.listData[this.danyuanIndex].c.length > i; i++){
            for(let j = 0; this.listData[this.danyuanIndex].c[i].h.length > j; j++){
              Vue.set(this.listData[this.danyuanIndex].c[i].h[j],"chooseFang",true);
            }
            Vue.set(this.listData[this.danyuanIndex].c[i],"chooseLouCeng",true);
          }
          Vue.set(this.listData[this.danyuanIndex],"chooseDanYuan",true);
        }
      }
      if(type == "ceng")
      {
        if(this.listData[this.danyuanIndex].c[louCengIndex].chooseLouCeng){
            for(let i = 0; this.listData[this.danyuanIndex].c[louCengIndex].h.length > i; i++){
              Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[i],"chooseFang",false);
            }
            Vue.set(this.listData[this.danyuanIndex].c[louCengIndex],"chooseLouCeng",false);
        }else{
            for(let i = 0; this.listData[this.danyuanIndex].c[louCengIndex].h.length > i; i++){
              Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[i],"chooseFang",true);
            }
            Vue.set(this.listData[this.danyuanIndex].c[louCengIndex],"chooseLouCeng",true);
        }
      }
      if(type == "fang"){
        if(this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex].chooseFang){
          Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex],"chooseFang",false);
        }else{
          Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex],"chooseFang",true);
        }
      }
    },
    moveLeft(){
        this.$refs.listScrollRef[this.danyuanIndex].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex].scrollLeft - 88;
    },
    moveRight(){
        this.$refs.listScrollRef[this.danyuanIndex].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex].scrollLeft + 88;
    },
    test() {
      // console.log(`scroll bar update`);
    },
    getAngle(angx, angy) {
        return Math.atan2(angy, angx) * 180 / Math.PI;
    },
    getDirection(startx, starty, endx, endy) {
        var angx = endx - startx;
        var angy = endy - starty;
        var result = 0; //默认标记没有滑动
        //如果滑动距离太短
        if (Math.abs(angx) < 2 && Math.abs(angy) < 2) {
            return result;
        }
        var angle = this.getAngle(angx, angy);
        if (angle >= -135 && angle <= -45) {
            console.log("向上");
            result = 1; //向上
        } else if (angle > 45 && angle < 135) {
            console.log("向下");
            result = 2; //向下
        } else if ((angle >= 135 && angle <= 180) || (angle >= -180 && angle < -135)) {
            console.log("向左");
            // if(this.ifChangeDanyuan == true){//向左滑到底切换单元
            //   this.add();
            // }
        } else if (angle >= -45 && angle <= 45) {
            console.log("向右");
            // if(this.ifChangeDanyuan == true){//向右滑到底切换单元
            //   this.reduce();
            // }
        }
        return result;
    },
    start (event) {
        let tabbarRef = this.$refs.tabbarRef;
        let touchS = event.targetTouches[0]; //touches数组对象获得屏幕上所有的touch，取第一个touch
        this.startPos.x = touchS.pageX;//取第一个touch的坐标值  
        this.startPos.y = touchS.pageY;//取第一个touch的坐标值  
        this.startPos.time = new Date();//取第一个touch的坐标值  
    },
    move (event) {
        //当屏幕有多个touch或者页面被缩放过，就不执行move操作
        if(event.targetTouches.length > 1 || event.scale && event.scale !== 1) return;
    },
    end (event) {
        let touchE = event.changedTouches[0];
        this.endPos.x = touchE.pageX; 
        this.endPos.y = touchE.pageY;
        this.endPos.timeStemp = new Date();
        let direction = this.getDirection(this.startPos.x, this.startPos.y, this.endPos.x, this.endPos.y);
    },



    listScroll($event) {               
      var _this = this                 
      this.ifChangeDanyuan = false;
      if ((parseInt($event.target.clientWidth) + parseInt($event.target.scrollLeft)) === parseInt($event.target.scrollWidth)) 
      {                  
        this.ifChangeDanyuan = true;
        console.log("dao1111");
        // this.add();              
      }   
      if (parseInt($event.target.scrollLeft) === 0) 
      { 
        console.log("dao1111");                 
        this.ifChangeDanyuan = true; 
        // this.reduce();              
      }           
    },
    changeDanyuan($event){//按住滑动
        // console.log($event.changedTouches[0].screenX - $event.changedTouches[0].screenY)
        let num = $event.changedTouches[0].screenX - $event.changedTouches[0].screenY;
        if(num > 0 && this.ifChangeDanyuan == true){
          this.reduce();
        }
        if(num < 0 && this.ifChangeDanyuan == true){
          this.add();
        }
        this.ifChangeDanyuan = true;
    },
    add2($event){

    },
    reduce2(){
        console.log("reduce2")
    },
    add(){
      if(this.listData.length < 2){//单元数量少于2时，不切换
        return;
      }
      this.carouselModel++;

      this.animateIn = '';
      this.animateOut = '';
      if( (this.danyuanIndex + 1) == this.listData.length){
        this.danyuanIndex = 0;
      }else{
        this.danyuanIndex++;
      }
      this.danYuanHao = this.listData[this.danyuanIndex].dy;

      this.animateIn = 'animate__animated animate__rotateInDownRight';
      this.animateOut = 'animate__animated animate__rotateOutDownRight';
      this.visible = !this.visible;
      // this.visible = false;
      // await setTimeout(function(){
      //   this.visible = true;
      //   console.log("setTimeout")
      // },100);
      
    },
    reduce(){
      if(this.listData.length < 2){//单元数量少于2时，不切换
        return;
      }
      
      if(this.carouselModel == 0){
        this.carouselModel = this.listData.length - 1;
      }else{
        this.carouselModel --;
      }
  
      
      this.animateIn = '';
      this.animateOut = '';
      if( this.danyuanIndex == 0){
        this.danyuanIndex = this.listData.length - 1;
      }else{
        this.danyuanIndex--;
      }
      this.danYuanHao = this.listData[this.danyuanIndex].dy;

      this.animateIn = 'animate__animated animate__rotateInDownLeft';
      this.animateOut = 'animate__animated animate__rotateOutDownLeft';
      this.visible = !this.visible;
    },
    submit(){
      let chooseArry = [];
      for(let i = 0; this.listData.length > i; i++){
        for(let j = 0; this.listData[i].c.length > j; j++){
          for(let k = 0; this.listData[i].c[j].h.length > k; k++){
            if(this.listData[i].c[j].h[k].chooseFang){
              chooseArry.push(this.listData[i].c[j].h[k].hdjdydm);
            }
          }
        }
      }
      console.log("chooseArry")
      console.log(chooseArry)
      this.$message.success("提交成功!");
      this.$bit.router.push('/index');
    },
  }
};
</script>
<style scoped>
.ps__rail-x {
  display: block;
  z-index: 99!important; /*大于fixed table 的z-index*/
}
.aaa{
  color:#3b8347;
  border: solid 1px #d1d4d6;
  text-align: center;
  background-color: #f56839;
  overflow-x: hidden;
}
.chaoChu{
  white-space: nowrap;
  overflow-x: scroll;
}
.chaoChu_col{
  display:inline-block;
  width: 100px;
  margin-right: 10px;
  margin-top: 12px;
}
.topClass{
  margin-top:-15px;
}
.choosedFang{
  background-color: #f1f2f3;
}
.neibu_col{
  position: relative;
  top: 0;
  height:100%;
  overflow-x: scroll;
  white-space: nowrap;
  padding: 0;
}


.classCard{
  /* background-color: #007ae1!important;
  color: #000; */
  width: 100px;
  height: 26px;
}
.classCardWu{
  width: 100px;
  height: 26px;
  border: dashed 1px #66CDAA;
}
.classCardWu2{
  width: 100px;
  height: 26px;
}
.spanZi{
  position: absolute;
  top:0;
  bottom: 0%;
  left: 0;
  right: 0%;
  z-index: 4;
  font-weight: bold;
  color: #313131;
}
.spanZuoShang{
  position: absolute;
  top:0;
  bottom: 50%;
  left: 0;
  right: 50%;
  background-color: #66CDAA!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanZuoXia{
  position: absolute;
  top:50%;
  bottom: 0;
  left: 0;
  right: 50%;
  background-color: #e17f50!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanYouShang{
  position: absolute;
  top:0;
  bottom: 50%;
  left: 50%;
  right: 0;
  background-color: #FFD700!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanYouXia{
  position: absolute;
  top:50%;
  bottom: 0%;
  left: 50%;
  right: 0;
  background-color: #4169E1!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanIcon{
  position: absolute;
  left: 0%;
  z-index: 5
}
#bbb{
  padding: 0;
  /* margin-top: 15.9px; */
  margin-left: 10px;
  /*  */
  height: 50px;
}
.v-input__control{
  display: inline;
}
.v-input__slot{
  display: inline;
}
.checkBox{
  display: inline;
}
</style>
 