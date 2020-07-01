<template style="">
  <v-container style="padding:0px;">
    <v-container style="text-align: center;padding:0px;">
      
        <v-container>
          <v-card>
            <v-row  no-gutters class="pa-2" align="center" justify="center"  cols="12" style="">
              {{ZXH}}幢
            </v-row>
          <v-touch v-on:swipeleft="add" v-on:swiperight="reduce">
          <v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
              <v-col class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #fff;">楼层</v-col>
              <!-- 左右滑動事件 -->
                <v-col cols="2" style="padding: 0;margin:0;">
                  <!-- <small>1/3</small> -->
                  <!-- <v-icon @click="reduce" color="#111">mdi-format-horizontal-align-left</v-icon> -->
                  <v-btn fab @click="reduce" x-small color="#77b5e9">
                    <v-icon color="#fff">mdi-chevron-double-left</v-icon>
                  </v-btn>
                  <v-btn fab @click="reduce" x-small color="#77b5e9">
                    <v-icon color="#fff">mdi-chevron-left</v-icon>
                  </v-btn>
                </v-col> 
                <v-col class="pa-3" cols="5">
                  {{danYuanHao}}
                  <!-- <transition 
                    enter-active-class="animate__animated animate__bounceOut" 
                    leave-active-class=""
                  >
                    <span v-if="visible">{{danYuanHao}}</span>
                  </transition> -->
                  单元
                </v-col>

                <!-- <v-col class="pa-3" cols="2"> -->
                  <v-col cols="2">
                  <!-- <v-icon color="#111">mdi-fast-forward</v-icon> -->
                  <!-- <v-icon @click="add" color="#111">mdi-format-horizontal-align-right</v-icon> -->
                  <!-- <v-btn  @click="add" fab x-small color="#77b5e9" v-if="listData.length > 1">
                    <v-icon color="#fff">mdi-chevron-right</v-icon>
                  </v-btn> -->
                  <v-btn fab @click="reduce" x-small color="#77b5e9">
                    <v-icon color="#fff">mdi-chevron-right</v-icon>
                  </v-btn>
                  <v-btn fab @click="moveRight" x-small color="#77b5e9">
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
    
              <v-row id="waibu_row" v-fixed-scroll="test" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
                <v-col cols="3" style="border: solid 1px #d1d4d6;">
                  <v-col style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">{{items1.qsc}}层</v-col><!-- 层号 -->
                </v-col>
                <v-col ref="listScrolla" class="neibu_col" align="start" justify="center" @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)" @scroll="listScroll($event)" cols="9" style="height:100%;overflow-x: scroll;white-space: nowrap;">
                  <v-col id="bbb" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1" style="border: solid 1px #fff;">
                    <div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
                      <v-card justify="center"  align="center" @click="chooseFangHao2(items2.hdjdydm)" :class="items2.hdjdydm == chooseHdjdydm?'choosedFang':''" v-ripple="{ center: true,class: `${rippleColor}--text` }">{{items2.fh}}
                      </v-card>
                    </div>
                  </v-col>
                </v-col>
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
Vue.use(animate)
export default {
  components: {

  },
  data() {
    return {
      colors: [
        'primary',
        'secondary',
        'yellow darken-2',
        'red',
        'orange',
      ],
      carouselModel: 0,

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
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },
              {
                "qsc": 0,
                "h":[
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                    {"fh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              },



          ],
          dy: "0"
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
    };
  },
  created() {
    // console.log("query=====");
    // console.log(this.$route.query);
    this.ZXH = this.$route.query.zxh;
    this.ywxh = this.$route.query.ywxh;
    // this.ZXH = 78166;
    // this.ywxh = 2211;
    this.$http.post("/businesslpb/getlpb", {"zxh": this.ZXH}).then(res => {
      console.log("getlpb=====");
      console.log(res);
      this.listData = res.dy;
      console.log("listData=====");
      console.log(this.listData);
      // for(let i = 0;this.listData.length > i; i++){
      //       this.listData[i].c = this.listData[i].c.reverse();//倒序
      // }
      this.danYuanHao = this.listData[this.danyuanIndex].dy;
    });
  },
  async mounted() { 

  },
  methods: {
    test() {
      console.log(`scroll bar update`);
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


    moveRight(){
      console.log("moveRight");
      console.log(this.$refs.listScrolla);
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
    chooseFangHao(index0,index1,index2){//多選
      this.listData[index0].c[index1].h[index2].choose = !this.listData[index0].c[index1].h[index2].choose;
    },
    chooseFangHao2(Hdjdydm){//單選
      // this.chooseHdjdydm = Hdjdydm;//顏色改變
            this.$router.push({
              path: "/apply",
              query: {
                ywxh: this.ywxh,
                hdjdydm: Hdjdydm
              }
            });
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
  color:#007ae1;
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
  width: 80px;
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
}
</style>
 