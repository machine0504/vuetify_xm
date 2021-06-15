<template>
  <div class="page-loupanbiao" ref="loupanbiaoDiv" v-if="!isLoad">
		
    <v-container style="text-align: center;padding:0px;">
        <v-container ref="topDiv">
          <v-card>
            <v-row  no-gutters class="pa-2" align="center" justify="center"  cols="12" style="">
              <!-- {{ZXH}}幢 -->{{zlName}}
            </v-row>
          <v-touch v-on:swipeleft="add" v-on:swiperight="reduce">
          <v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
              <v-col @click="chooseFangBt('all')" class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
                楼层
                <v-icon v-if="allChoose && hasChoose" color="#77b5df">mdi-check-circle-outline</v-icon>
				<v-icon v-if="!allChoose && hasChoose" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
              </v-col>
                <v-col>
                  <v-btn fab @click="moveLeft" x-small color="#77b5e9">
                    <v-icon color="#fff">mdi-chevron-left</v-icon>
                  </v-btn>
                  <v-btn fab @click="reduce" x-small color="#77b5e9" v-if="listData.length > 1">
                    <v-icon color="#fff">mdi-chevron-double-left</v-icon>
                  </v-btn>
                </v-col>
                <v-col @click="chooseFangBt('danyuan')" class="pa-3" cols="4">
                  {{danYuanHao}}单元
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

        <v-carousel v-model="carouselModel" hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false" :height="carouselHeight">
          <v-carousel-item v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">
            <v-container  v-fixed-scroll="test" no-gutters style="height:100%;overflow-y: hidden;">
    
              <v-row id="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
                <v-col cols="3" style="border: solid 1px #d1d4d6;">
                  <v-col @click="chooseFangBt('ceng',index1)" style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">{{items1.qsc}}层</v-col><!-- 层号 -->
                </v-col>
                <v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)" @scroll="listScroll($event)" cols="9" style="">
                  <v-col id="bbb" align="start" justify="center" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1" style="border: solid 1px #fff;">
                    <div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
                      <v-card class="classCardWu2" v-if="!items2.choose" justify="center"  align="center">
                      </v-card>
                      <v-card class="classCardWu" v-if="items2.choose && (items2.syq != 'true')" justify="center"  align="center" @click="chooseFangHao2(items2.hdjdydm,index1,index2)">
                        <span class="spanZi">{{items2.fh}}</span>
						<span v-if="items2.chooseFang == true" class="spanIcon"><v-icon dark color="#66CDAA">mdi-checkbox-marked-circle</v-icon></span>
                      </v-card>
                      <!-- <v-card :color="syqColor(items2)" class="classCard" v-if="items2.choose && ((items2.syq == 'true'))" justify="center"  align="center" @click="clickFWXX(items2,index1,index2)">
                        <span class="spanZi">{{items2.fh}}</span>
                      </v-card> -->
                    </div>
                  </v-col>
                </v-col>
              </v-row>
            </v-container>
          </v-carousel-item>
        </v-carousel>


    </v-container>
		<v-speed-dial
			bottom
			right
			fixed
			direction="left"
			style="margin-bottom:70px;"
			:open-on-hover="$vuetify.breakpoint.mdAndUp"
			transition="slide-x-reverse-transition"
		>
			<template v-slot:activator >
				<v-btn @click="submit" color="blue darken-2" dark fab style="bottom: 20%; right: -14px; width: 50px; height: 50px;">
					<span>下一步</span>
				</v-btn>
			</template>
		</v-speed-dial>
  </div>
 
  	
</template>
<script>

import Vue from 'vue';
import { nameExit } from '@/pages/apply/name';
//VueTouch鼠標滑動
import VueTouch from 'vue-touch'
Vue.use(VueTouch, {name: 'v-touch'})

//animate动画
import animate from 'animate.css'
import { inherits } from 'util';
Vue.use(animate)
export default {
  data() {
    return {
      itemsFWXX:{
        ywxl:"",
        syq:null,
        xzq:null,
      },
      dialogm1: '',
      dialogFWXX: false,
      fwqyxxData:{
        syqjd:[],
        ywxl:"",
        xzqqjd:[]
      },
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad:true,
      checkboxLouCeng:false,
      colors: [
        'primary',
        'secondary',
        'yellow darken-2',
        'red',
        'orange',
      ],
      carouselModel: 0,
      zlName:'',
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
	  jzmj:[],
	  zts:[],
	  choosedArr:[],
	  choosedArrIndex:null,
      allChoose:false,
	  hasChoose:true, 
      queryData:{},
      hddyData:{},
			paramId:'',
			paramData:{},
			toRouter:'',
			ywdy:{},
			carouselHeight:'',
			zjrData:{},
			isMiddleman:false
    };
  },
  created() {
    Vue.prototype.$loading.show();
    console.log("query=====");
    console.log(this.$route.query);
		if(this.$route.query.paramId){
			this.paramId = this.$route.query.paramId;
			this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
			
			this.zlName = this.paramData.zl;
			this.ZXH = this.paramData.zxh;
			this.ywxh = this.paramData.ywxh;
			this.toRouter = this.paramData.toRouter;
			this.queryData = this.paramData;
		}else{
			this.zlName = decodeURIComponent(this.$route.query.zl);
			this.ZXH = this.$route.query.zxh;
			this.ywxh = this.$route.query.ywxh;
			this.queryData = this.$route.query;
		}
    let dwInfo = (JSON.parse(this.$bit.storage.getItem("_userinfo"))).dwinfo;
    console.log("dwInfo=====");
    console.log(dwInfo);
    if(dwInfo){
      this.queryData.dwxh = dwInfo.dwxh;
    }else{
      this.queryData.dwxh = "000";
    }
    this.getYwdy();
		
		
  },
  async mounted() { 
	this.choosedArr = [];
  },
  methods: {
    chooseWu(){
      this.$message.error("无效房或无权利房。015HZJ");
    },
    getYwdy(){
      this.$http.get("/ywdy/getYwdy?ywmcxh=" + this.queryData.ywxh).then(res => {
        console.log("getYwdy=====");//hdbgdnr  hdczqllb
        console.log(res);
				this.ywdy = res;
        this.hddyData = res.hddy;
        this.getlpb();
      });
    },
    getlpb(){
		this.danyuanIndex=0;
		for(let i = 0; this.choosedArr.length > i; i++)
		{
			if(this.choosedArr[i].zhdjdydm == this.paramData.zhdjdydm){//判断该幢是否已选
				this.choosedArrIndex = i;
				break;
			}
			if(i == this.choosedArr.length -1){//循环完了还没有
				this.paramData.hlist = [];
				this.choosedArr.push(this.paramData);
				this.choosedArrIndex = this.choosedArr.length;
			}
		}
		if(this.choosedArr.length == 0){
			this.paramData.hlist = [];
			this.choosedArr.push(this.paramData);
			this.choosedArrIndex = 0;
		}
        this.$http.post("/businesslpb/getlpb", this.queryData).then(res => {
			if(res.length == 0){
				this.$message.error("该楼无房间,请重新选择。015HZJ");
				return;
			}
			let jjzmj = 0;
			let jzts = 0;
			for(let i = 0; res.lpb.length > i; i++){
				jjzmj += res.lpb[i].jzmj;
				jzts += 1;
				if(res.lpb[i].syq == "true"){
					res.lpb.splice(i,1)
					i = i-1; 
				}
			}
			this.jzmj.push(jjzmj);
			this.zts.push(jzts);
					
        console.log("getlpb=====");
        console.log(res);
        this.listData = this.$bit.housesGroupFn(res.lpb).dy;
		this.danYuanHao = this.listData[this.danyuanIndex].dy;
        console.log("listData=====");
        console.log(this.listData);
        for(let i = 0; this.listData.length > i; i++){
			for(let j = 0; this.listData[i].c.length > j; j++){
				for(let k = 0; this.listData[i].c[j].h.length > k; k++){
					for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
						if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.listData[i].c[j].h[k].hdjdydm){
							Vue.set(this.listData[i].c[j].h[k],"chooseFang",true);
							break;
						}
					}
				}
			}
		}
 
			this.isLoad = false;
			Vue.prototype.$loading.hide();
      });
    },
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

    chooseFangBt(type,louCengIndex,fangIndex){
      
      if(type == "all")
      {
        if(this.allChoose){
          for(let i = 0; this.listData.length > i; i++){
            for(let j = 0; this.listData[i].c.length > j; j++){
              for(let k = 0; this.listData[i].c[j].h.length > k; k++){
					if( this.listData[i].c[j].h[k].syq != 'true' ){//未做过预售许可的才能被点击
						if(this.listData[i].c[j].h[k].chooseFang){//是要取消，所以要从打勾的数组中去掉
							for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
								if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.listData[i].c[j].h[k].hdjdydm){
									this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
									break;
								}
							}
						}
						Vue.set(this.listData[i].c[j].h[k],"chooseFang",false);
					}
              }
              Vue.set(this.listData[i].c[j],"chooseLouCeng",false);
            }
          }
          this.allChoose = false;
        }else{
          for(let i = 0; this.listData.length > i; i++){
            for(let j = 0; this.listData[i].c.length > j; j++){
              for(let k = 0; this.listData[i].c[j].h.length > k; k++){
					if( this.listData[i].c[j].h[k].syq != 'true' ){//未做过预售许可的才能被点击
						if(!this.listData[i].c[j].h[k].chooseFang){
							this.choosedArr[this.choosedArrIndex].hlist.push(this.listData[i].c[j].h[k]);
						}
						Vue.set(this.listData[i].c[j].h[k],"chooseFang",true);
					}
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
				if( this.listData[this.danyuanIndex].c[i].h[j].syq != 'true' ){//未做过预售许可的才能被点击
					if(this.listData[this.danyuanIndex].c[i].h[j].chooseFang){
						for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
							if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.listData[this.danyuanIndex].c[i].h[j].hdjdydm){
								this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
								break;
							}
						}
					}
					Vue.set(this.listData[this.danyuanIndex].c[i].h[j],"chooseFang",false);
				}
            }
            Vue.set(this.listData[this.danyuanIndex].c[i],"chooseLouCeng",false);
          }
          Vue.set(this.listData[this.danyuanIndex],"chooseDanYuan",false);
        }else{
          for(let i = 0; this.listData[this.danyuanIndex].c.length > i; i++){
            for(let j = 0; this.listData[this.danyuanIndex].c[i].h.length > j; j++){
				if( this.listData[this.danyuanIndex].c[i].h[j].syq != 'true' ){//未做过预售许可的才能被点击
					if(!this.listData[this.danyuanIndex].c[i].h[j].chooseFang){
						this.choosedArr[this.choosedArrIndex].hlist.push(this.listData[this.danyuanIndex].c[i].h[j]);
					}
					Vue.set(this.listData[this.danyuanIndex].c[i].h[j],"chooseFang",true);
				}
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
				if( this.listData[this.danyuanIndex].c[louCengIndex].h[i].syq != 'true' ){//未做过预售许可的才能被点击
					if(this.listData[this.danyuanIndex].c[louCengIndex].h[i].chooseFang){
						for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
							if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.listData[this.danyuanIndex].c[louCengIndex].h[i].hdjdydm){
								this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
								break;
							}
						}
					}
					Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[i],"chooseFang",false);
				}
            }
            Vue.set(this.listData[this.danyuanIndex].c[louCengIndex],"chooseLouCeng",false);
        }else{
            for(let i = 0; this.listData[this.danyuanIndex].c[louCengIndex].h.length > i; i++){
				if( this.listData[this.danyuanIndex].c[louCengIndex].h[i].syq != 'true' ){//未做过预售许可的才能被点击
					if(!this.listData[this.danyuanIndex].c[louCengIndex].h[i].chooseFang){
						this.choosedArr[this.choosedArrIndex].hlist.push(this.listData[this.danyuanIndex].c[louCengIndex].h[i]);
					}
					Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[i],"chooseFang",true);
				}
            }
            Vue.set(this.listData[this.danyuanIndex].c[louCengIndex],"chooseLouCeng",true);
        }
      }
      if(type == "fang"){
			if( this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex].syq != 'true' ){//未做过预售许可的才能被点击
				if(this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex].chooseFang){
					for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
						if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex].hdjdydm){
							this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
							break;
						}
					}
					Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex],"chooseFang",false);
				}else{
					Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex],"chooseFang",true);
					this.choosedArr[this.choosedArrIndex].hlist.push(this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex]);
				}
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
		let choosedArr2 = [];
		for(let i = 0; this.choosedArr.length > i; i++){
			if(this.choosedArr[i].hlist.length > 0){
				choosedArr2.push(this.choosedArr[i]);
				// this.choosedArr.splice(i,1);
			}
		}
		if(choosedArr2.length == 0){
			this.$message.error('请勾选房屋。015HZJ');
			return;
		}

			let data = {};
			data.ywxh = this.ywxh;
			data.fwxx = [];

		for(let i = 0; choosedArr2.length > i; i++){
			choosedArr2[i].jzmj = this.jzmj[i].toFixed(2)
			if(!choosedArr2[i].zts){
				choosedArr2[i].zts = this.zts[i]
			}
			for(let j = 0; choosedArr2[i].hlist.length > j; j++){
				let aaa = {};
				aaa.hxh = choosedArr2[i].hlist[j].hxh;
				aaa.fbm = choosedArr2[i].hlist[j].fbm;
				aaa.bdcdyh = choosedArr2[i].hlist[j].hdjdydm;
					data.fwxx.push(aaa);
			}
		}	
		console.log("choosedArr2")
		console.log(choosedArr2)

		this.$http.post("/v2/business/validateCanDone", data).then(res => {//校验房屋是否有在办理
			this.$store.commit("userInfo/set", choosedArr2);//将勾选的房屋存到storage里面
			let tzPath;
			if(this.ywxh=='15781'){//预售许可
				tzPath='/applyYuShou';
			}else if(this.ywxh=='18511'){//建设进度查勘新建
				tzPath='/applyys_jsjd';
			}else if(this.ywxh=='18551'){//幢价格会商新建
				tzPath='/applyys_zjghs';
			}else{
				tzPath='/applyXianShou';
			}
			this.$router.push({
				path: tzPath,
				query:{ ywxh:this.ywxh,kfdwmc:this.kfdwmc}
			});
		});
	},
    /* submit(){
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
    } */

  }
};
</script>
<style lang="scss"  scoped>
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
  background-color: #EAE9E8!important;
  border: dashed 1px #ABF1CA;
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
  background-color: #FFE7CD!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanZuoXia{
  position: absolute;
  top:50%;
  bottom: 0;
  left: 0;
  right: 50%;
  background-color: #F67B74!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanZuoXia2{
  position: absolute;
  top:50%;
  bottom: 0;
  left: 0;
  right: 50%;
  background-color: #FE9680!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanYouShang{
  position: absolute;
  top:0;
  bottom: 50%;
  left: 50%;
  right: 0;
  background-color:#FFE67B!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanYouXia{
  position: absolute;
  top:50%;
  bottom: 0%;
  left: 50%;
  right: 0;
  background-color: #7BB3F7!important;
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

.page-loupanbiao{
	width: 100%;
	height: 100%;
	overflow-x: hidden;
}
.tip-div{
	padding:0 16px;
	padding-bottom: 12px;
	text-align: center;
	line-height: 20px;
	span{
		display: block;
	}
}
</style>
 