<template style="">
  <v-container style="padding:0px;">
    <v-row v-if="hasChoose" style="white-space: nowrap;color:#313131;margin-left:3px;margin-right:3px;margin-top:10px;" cols="12" align="center" justify="center">
      <v-row align="center" justify="center" cols="4">
          <div style="display:inline-block;padding:0;">用益权</div>
          <v-card style="display:inline-block;background-color: #4169E1;width:60px;height:26px;"></v-card>
      </v-row>
      <v-row align="center" justify="center" cols="4">
          <div style="display:inline-block;padding:0;">抵押权</div>
          <v-card style="display:inline-block;background-color: #FFD700;width:60px;height:26px;"></v-card>
      </v-row>
      <v-row align="center" justify="center" cols="4">
          <div style="display:inline-block;padding:0;">限制权</div>
          <v-card style="display:inline-block;background-color: #e17f50;width:60px;height:26px;"></v-card>
      </v-row>
    </v-row>
    <v-container style="text-align: center;padding:0px;">
        <v-container>
          <v-card>
            <v-row  no-gutters class="pa-2" align="center" justify="center"  cols="12" style="">
              <!-- {{ZXH}}幢 -->{{lhName}}
            </v-row>
          <v-touch v-on:swipeleft="add" v-on:swiperight="reduce">
          <v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
              <v-col @click="chooseFangBt('all')" class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #fff;">
              楼层
              <v-checkbox color="info" style="position:absolute;top:0px;right:0px;" v-model="checkboxLouCeng" label=""></v-checkbox>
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
                <v-col class="pa-3" cols="4">
                  {{danYuanHao}}
                  <!-- <transition 
                    enter-active-class="animate__animated animate__bounceOut" 
                    leave-active-class=""
                  >
                    <span v-if="visible">{{danYuanHao}}</span>
                  </transition> -->
                  单元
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
            <v-container no-gutters style="height:100%;overflow-y: hidden;">
    
              <v-row id="waibu_row" v-fixed-scroll="test" cols="12" style="max-height:calc(100% - 24px);overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
                <v-col cols="3" style="border: solid 1px #d1d4d6;">
                  <v-col @click="chooseFangBt('ceng',index1)" style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">{{items1.qsc}}层</v-col><!-- 层号 -->
                </v-col>
                <v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)" @scroll="listScroll($event)" cols="9" style="">
                  <v-col id="bbb" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1" style="border: solid 1px #fff;">
                    <div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
                      <!-- <v-card justify="center"  align="center" @click="chooseFangHao2(items2.hdjdydm)" :class="items2.hdjdydm == chooseHdjdydm?'choosedFang':''" v-ripple="{ center: true,class: `${rippleColor}--text` }">{{items2.fh}}
                      </v-card> -->
                      <div class="classCardWu" v-if="!items2.choose || (items2.syq != 'true')" justify="center"  align="center" @click="chooseWu()">
                      </div>
                      <v-card color="#66CDAA" class="classCard" v-if="items2.choose && (items2.syq == 'true')" justify="center"  align="center" @click="chooseFangHao2(items2.hdjdydm,index1,index2)">
                        <span class="spanZi">{{items2.fh}}</span>
                        <span v-if="items2.syq != 'true'" class="spanZuoShang"></span>
                        <span v-if="items2.xzq != 'true'" class="spanZuoXia"></span>
                        <span v-if="items2.dyq != 'true'" class="spanYouShang"></span>
                        <span v-if="items2.yyq != 'true'" class="spanYouXia"></span>
                        <span v-if="items2.chooseFang == true" class="spanIcon"><v-icon dark>mdi-checkbox-marked-circle</v-icon></span>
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
                "qsc": 1,
                "h":[
                    {"fh":"1001","choose":true,hdjdydm: "000000000000","yaoCeng": true,"syq":false,"dyq":false,"yyq":false,"xzq":false},
                    {"fh":"1002","choose":true,hdjdydm: "000000000000","syq":false,"dyq":true,"yyq":false,"xzq":false},
                  ],
              },
              {
                "qsc": 2,
                "h":[
                    {"fh":"2001","choose":true,hdjdydm: "000000000000","yaoCeng": true,"syq":false,"dyq":false,"yyq":true,"xzq":false},
                    {"fh":"2002","choose":true,hdjdydm: "000000000000","syq":false,"dyq":false,"yyq":false,"xzq":true},
                  ],
              },
              {
                "qsc": 3,
                "h":[
                    {"fh":"3001","choose":true,hdjdydm: "000000000000","syq":false,"dyq":true,"yyq":true,"xzq":false},
                    {"fh":"3002","choose":true,hdjdydm: "000000000000","syq":false,"dyq":true,"yyq":false,"xzq":true},
                  ],
              },
              {
                "qsc": 4,
                "h":[
                    {"fh":"4001","choose":true,hdjdydm: "000000000000","syq":false,"dyq":false,"yyq":true,"xzq":true},
                    {"fh":"4001","choose":false,hdjdydm: "000000000000","syq":false,"dyq":false,"yyq":false,"xzq":false},
                  ],
              },
          ],
          dy: "1"
        },
        {
          c:[
              {
                "qsc": 0,
                "h":[
                    {"fh":"0001","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0002","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0003","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0004","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0005","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0006","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0007","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0008","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0009","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0010","choose":false,hdjdydm: "000000000000"}
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0001","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0002","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0003","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0004","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0005","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0006","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0007","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0008","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0009","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0010","choose":false,hdjdydm: "000000000000"}
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0001","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0002","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0003","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0004","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0005","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0006","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0007","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0008","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0009","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0010","choose":false,hdjdydm: "000000000000"}
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0001","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0002","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0003","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0004","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0005","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0006","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0007","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0008","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0009","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0010","choose":false,hdjdydm: "000000000000"}
                  ],
              },
          ],
          dy: "2"
        }
      ],
      ifChangeDanyuan:true,
      rippleColor:'primary',
      value:'',
      aa: '1',
      bb: '2',
      items: ['1', '2', '3', '4'],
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
      hasChoose:true,
    };
  },
  created() {
    console.log("dwInfo=====");
    console.log(dwInfo);
    let data = this.$route.query;
    let dwInfo = (JSON.parse(this.$bit.storage.getItem("_userinfo"))).dwinfo;
    if(dwInfo){
      data.dwxh = dwInfo.dwxh;
    }else{
      data.dwxh = "000";
    }
    console.log("query=====");
    console.log(this.$route.query);
    this.lhName = decodeURIComponent(this.$route.query.lh);
    this.ZXH = this.$route.query.zxh;
    this.ywxh = this.$route.query.ywxh;
    // this.ZXH = 78166;
    // this.ywxh = 2211;
    // this.$http.post("/businesslpb/getlpb", data).then(res => {
    //   console.log("getlpb=====");
    //   console.log(res);
    //   this.listData = res.dy;
    //   console.log("listData=====");
    //   console.log(this.listData);
    //   // for(let i = 0;this.listData.length > i; i++){
    //   //       this.listData[i].c = this.listData[i].c.reverse();//倒序
    //   // }
    //   this.danYuanHao = this.listData[this.danyuanIndex].dy;
    // });
  },
  async mounted() { 

  },
  methods: {
    chooseFangHao(index0,index1,index2){//多選
      this.listData[index0].c[index1].h[index2].choose = !this.listData[index0].c[index1].h[index2].choose;
    },
    chooseFangHao2(Hdjdydm,index1,index2){//單選
        if(this.hasChoose){
          this.chooseFangBt("fang",index1,index2);
        }else{
          this.$router.push({
            path: "/apply",
            query:{ hdjdydm:Hdjdydm, ...this.$route.query}
          });
        }

    },
    chooseWu(){
      this.$message.error("无效房或无权房！");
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
     async add(){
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
              chooseArry.push(this.listData[i].c[j].h[k].chooseFang);
            }
          }
        }
      }
      console.log("chooseArry")
      console.log(chooseArry)
    },
  }
};
</script>
<style>
.ps__rail-x {
  display: block;
  z-index: 99; /*大于fixed table 的z-index*/
}
.aaa{
  color:#1976dc;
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
  z-index: 5;
}
#bbb{
  padding: 0;
  margin-top: 15.5px;
  margin-left: 10px;
}
</style>
 