<template>
    <div class='page-detail'  ref="pageDetail">
        <v-tabs
        v-model="tab"
        center-active left
        @change='tabchange'
        >
        <v-tabs-slider color="#F6844A"></v-tabs-slider>
        <v-tab   :value='0'>
					<span>业务</span>
				</v-tab>
         <v-tab  :value='1'>
					<span>开发企业</span>
				</v-tab>
         <v-tab  :value='2'>
					<span>楼盘表</span>
				</v-tab>
         <v-tab  :value='3'>
					<span>附件资料</span>
				</v-tab>
        </v-tabs>
        <div class='tab-iten-box'>
          <div class='tab-content' v-if="tab==0">
						<v-card outlined>
					        <v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="业务编号" 
										v-model="ywbht"
									></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="业务大类名称" 
										value="测绘成果备案新建"
									></bit-input>
								    </v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="业务细类名称" 
										value="申请"
									></bit-input>
									</v-col>
							    </v-row>
							</v-card-text>
						</v-card>
					</div>

          <div class='tab-content' v-if="tab==1">
						<v-card outlined>
					        <v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="开发企业名称" 
										v-model="kaifaqiye.grqch"
									></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="开发企业证件号码" 
										v-model="kaifaqiye.zjhm"
									></bit-input>
								    </v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="申请人" 
										v-model="kaifaqiye.zjlb"
									></bit-input>
									</v-col>
							    </v-row>
							</v-card-text>
						</v-card>
					</div>
           
           <div class='tab-contenttwo' v-if="tab==2">
            <div  style='height:100%;width:100%' ref="loupanbiaoDiv">
						<v-container style="text-align:center;padding:0px;">
							<v-container ref="topDiv">
								<v-card>
									<v-row  no-gutters class="pa-2" align="center" justify="center"  cols="12" style="">
						<!-- {{ZXH}}幢 -->测绘新建楼盘
									</v-row>
									<v-touch v-on:swipeleft="add" v-on:swiperight="reduce">
									<v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
										<v-col  class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
												楼层
										</v-col>
										<v-col>
											<v-btn fab @click="moveLeft" x-small color="#77b5e9">
												<v-icon color="#fff">mdi-chevron-left</v-icon>
											</v-btn>
											<v-btn fab @click="reduce" x-small color="#77b5e9" v-if="listData.length > 1">
												<v-icon color="#fff">mdi-chevron-double-left</v-icon>
											</v-btn>
										</v-col>
										<v-col  class="pa-3" cols="4">
											一单元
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
							<v-carousel v-model="carouselModel" style='margin-top:15px' hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false" :height="carouselHeight" >
								<v-carousel-item v-for="(items1,index1) in listData" :key="index1">
									<v-container  v-fixed-scroll="test" no-gutters style="height:100%;overflow-y: hidden;">
									<v-row id="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;" no-gutters>
										<v-col cols="3" style="border: solid 1px #d1d4d6;">
										<v-col style="border:solid 1px #d1d4d6;" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">{{items1[0].qsc}}层</v-col><!-- 层号 -->
										</v-col>
										<v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" @mousedown='mouseEvent' @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)" @scroll="listScroll($event)" cols="9" style="">
										<v-col id="bbb" align="start" justify="center" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1" style="border: solid 1px #fff;">
											<div @click='showInfo(items2)'  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1" :key="index2">
												<v-card class="classCardWu2"  justify="center"  align="center">
													<span class="spanZi">{{items2.fh}}</span>
												</v-card>
											</div>
										</v-col>
										</v-col>
									</v-row>
									</v-container>
								</v-carousel-item>
						</v-carousel>
						</v-container>
					</div>
				  </div>

          <div class='content' v-if="tab==3">
						 <div class='info-box-item'>
							<div class='info-title'><span></span>测绘数据上传</div>
							<div class='info-file'>
								<div class='upload-file' >
									<img src="../../assets/excel.jpg" alt />
									<div class='file-title'>吾悦华府B区25号楼(楼盘图）_20210604</div>
								</div>
							</div>
              </div>
					</div>	
        </div>
        <div class='bottom-button'>
		  	  <div >
          <v-btn v-if='showIdeaBtn'  class="bit-button px-2 mx-2" x-large min-width="90" depressed @click='showIdea=true'>
                    回退
          </v-btn>
          <v-btn  v-if='!showIdeaBtn' class="bit-button px-2 mx-2" x-large min-width="90" dark color="#FF9652" @click='showIdea=true'>
                    提交管理部门审核
          </v-btn>
          <v-btn  v-if='showIdeaBtn' class="bit-button px-2 mx-2" x-large min-width="90" dark color="#FF9652" @click='showIdea=true'>
                    审核通过
          </v-btn>
		      </div>  
		    </div>

        <v-dialog v-model="dialogFWXX" scrollable max-width="90%">
                <v-card>
                  <v-card-title>房屋信息</v-card-title>
                  <v-divider></v-divider>
                  <v-card-text style="height: 300px;">
                    <v-radio-group  column>
                    
                      <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                          <v-col cols="5" class="text-left">
                          登记单元代码：
                          </v-col>
                          <v-col cols="7" class="text-right">
                            {{infoObJ.fbm}}
                          </v-col>
                      </v-row>
                        <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                          <v-col cols="5" class="text-left">
                          坐落：
                          </v-col>
                          <v-col cols="7" class="text-right">
                        {{infoObJ.zl}}
                          </v-col>
                      </v-row>
                      <v-row v style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                          <v-col cols="5" class="text-left">
                          建筑结构：
                          </v-col>
                          <v-col cols="7" class="text-right">
                        {{infoObJ.jzjg}}
                          </v-col>
                      </v-row>
                      <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                          <v-col cols="5" class="text-left">
                          规划用途：
                          </v-col>
                          <v-col cols="7" class="text-right">
                        {{infoObJ.ghyt}}
                          </v-col>
                      </v-row>
                      <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                          <v-col cols="5" class="text-left">
                          房屋类型：
                          </v-col>
                          <v-col cols="7" class="text-right">
                        {{infoObJ.fwlx}}
                          </v-col>
                      </v-row>
                      <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                          <v-col cols="5" class="text-left">
                          房屋性质：
                          </v-col>
                          <v-col cols="7" class="text-right">
                          {{infoObJ.fwxz}}
                          </v-col>
                      </v-row>
                      <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                          <v-col cols="5" class="text-left">
                          建筑面积：
                          </v-col>
                          <v-col cols="7" class="text-right">
                          {{infoObJ.jzmj}}
                          </v-col>
                      </v-row>
                      <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                          <v-col cols="5" class="text-left">
                          套内建筑面积：
                          </v-col>
                          <v-col cols="7" class="text-right">
                          {{infoObJ.tnjzmj}}
                          </v-col>
                      </v-row>
                    
                    </v-radio-group>
                  </v-card-text>
                  <v-divider></v-divider>
                  <v-card-actions>
                  
                    <v-btn color="blue darken-1" text @click="dialogFWXX = false">确定</v-btn>
                  </v-card-actions>
                </v-card>
        </v-dialog> 

          <v-dialog v-model="showIdea" max-width="90%">
            <v-card >
              <v-card-title class="headline">
                填写意见
             </v-card-title>
             <v-card-text>
						<v-form ref="form">
							<text-area-auto-complete  label="请选择或输入意见内容" v-model="yjnr"  />
						</v-form>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="red lighten-4" @click="showIdea = false" rounded>取消</v-btn>
              <v-btn color="blue lighten-4" rounded @click='submitNem'>
                确认
              </v-btn>
            </v-card-actions> 
            </v-card>
          </v-dialog>
    </div>
</template>

<script>

import Vue from 'vue';
import VueTouch from 'vue-touch'
Vue.use(VueTouch, {name: 'v-touch'})
import animate from 'animate.css'
Vue.use(animate)
import TextAreaAutoComplete from '@/components/history/TextAreaAutoComplete'
export default {
    name:"detail_chxjsl",
    components: {
				TextAreaAutoComplete
			},
    data(){
        return{
            tab:'开发企业',
			ywbh:'测试',
       showIdea:false,
       yjnr:"",
			listData:[],
            carouselModel: 0,
            zlName:'',
            animateIn:'',
            animateOut:'',
            danyuanIndex:0,
            danYuanHao:0,
            carouselHeight:'',

            endPos:{
                x:null,
                y:null,
                timeStemp:null
          },
          startPos:{
          x:null,
          y:null,
          time:null
      },
           ifChangeDanyuan:true,
           obj:{
               dqdwlb: "业务",
                dscs: "",
                dwxh: 3831,
                dxcs: "",
                ghyt1: "",
                ghyt2: "",
                grqch: "铜陵市小开发公司",
                hdjdydm: "",
                jgrq: "",
                jyywzmzsh: "",
                jzhwzht: 2,
                jzjg1: "",
                jzjg2: "",
                jzjg3: "",
                jzwjbjg: "",
                jzwjbyt: "",
                lh: "1",
                ljx: "淮河大道",
                lxh: "",
                sfxs: true,
                uuid: "pq94kddda79480a",
                xmmc: "淮河小区测试03",
                xq: "淮河小区测试03",
                ywxh: "15791",
                zcs: "",
                zhbm: "",
                zhdjdydm: "淮河大道淮河小区测试031",
                zjhm: "1111111",
                zl: "淮河大道淮河小区测试031",
                zts: "",
            },

			ywbht:"",
 
			dialogFWXX:false,
			infoObJ:{
				zl:"",
				fwlx:"",
				fwxz:'',
				ghyt:''
			},

			kaifaqiye:{
                grqch:"",
                zjhm:'',
                zjlb:'',
            },
      aaaaaa:'测试文本',
      hdxh:'',
      showIdeaBtn:false,
        }
        
        
    },
	
	 mounted(){
    this.$loading.show()
	  this.ywbht = this.$route.query.ywbh
    this.hdxh = this.$route.query.ywxh
    if(this.hdxh=='15762'){
        this.showIdeaBtn = true
    }
	  this.getDetailDataFn()
    let diva = document.querySelector('.v-window')
   
	},
    methods:{
    submitNem(){
      if(this.yjnr==''){
        this.$message.warning('请先输入意见内容')
      }else{
       this.$http.post('/workflow/submit',{
         yijian:this.yjnr,
         hdxh:this.hdxh,
         ywbh:this.ywbht
       }).then(res=>{
         this.$message.success("提交成功")
         this.$router.push('/index')
       })
      }
    },
		tabchange(e){
      console.log(e)
			if(e==2){
				this.btnTypeFn()
			}
		},
    mouseEvent(event){
      event.preventDefault()
    },

    showInfo(item){
      this.infoObJ = item
			this.dialogFWXX =true
		},
		 getDetailDataFn() {
            this.listData= []
            this.$api.queryDetailData({ ywbh: this.ywbht }).then(res=>{
				    this.kaifaqiye = res.jd_gr[0]
            let arr = res.jd_f.zhlist[0].hlist
            
            console.log( this.hdxh)
            let arrIndex = []
                arr.forEach(item=>{
                    if(arrIndex.indexOf(item.qsc)==-1){
                         arrIndex.push(item.qsc)
                    }
               })
               let objT  = {}
               
               arrIndex = arrIndex.sort()
               arrIndex.forEach(item=>{
                   objT[item] = []
               })
               arr.forEach(item=>{
                  objT[item.qsc].push(item)
               })

               let showObj= {
                   c:[]
               }
               

              arrIndex.forEach(item=>{
                 showObj.c.push(objT[item])
               })
                
                
               this.listData.push(showObj)
               this.ishow = true
               this.$loading.hide()

               //循环遍历出所有楼层号
              
              
            })
			
        },
        
		btnTypeFn(){
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
        console.log(this.$refs.loupanbiaoDiv.offsetHeight)
					this.carouselHeight = this.$refs.loupanbiaoDiv.offsetHeight  -  this.$refs.topDiv.offsetHeight  ;
           },0)
		},
    //  createHandlers(value) {
    //   const wrapper = {
    //     touchstartX: 0,
    //     touchstartY: 0,
    //     touchendX: 0,
    //     touchendY: 0,
    //     touchmoveX: 0,
    //     touchmoveY: 0,
    //     offsetX: 0,
    //     offsetY: 0,
    //     left: value.left,
    //     right: value.right,
    //     up: value.up,
    //     down: value.down,
    //     start: value.start,
    //     move: value.move,
    //     end: value.end
    //   };
    //   return {
    //     touchstart: e => touchstart(e, wrapper),
    //     touchend: e => touchend(e, wrapper),
    //     touchmove: e => touchmove(e, wrapper)
    //   };
    // },
		//楼盘表方法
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
        },

        moveLeft(){
            this.$refs.listScrollRef[this.danyuanIndex].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex].scrollLeft - 88;
        },
        moveRight(){
            this.$refs.listScrollRef[this.danyuanIndex].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex].scrollLeft + 88;
        },
        test() {
     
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
        listScroll($event) {               
            var _this = this   
             
            this.ifChangeDanyuan = false;
            if ((parseInt($event.target.clientWidth) + parseInt($event.target.scrollLeft)) === parseInt($event.target.scrollWidth)) 
            {                  
                this.ifChangeDanyuan = true;
            }   
            if (parseInt($event.target.scrollLeft) === 0) 
            { 
                this.ifChangeDanyuan = true;
            }           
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
    }
}
</script>

<style lang="scss" scoped>
.page-detail{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    height:calc(100% - 60px);
	
}
.bottom-button{
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 4;
    background: rgba(255, 255, 255, 0.9);
    box-sizing: border-box;
    border-top: 1px solid rgba(0, 0, 0, 0.02);
	height: 60px;
	
	div{
		width: 100%;
		height: 100%;
		text-align: center;
		line-height: 60px;
	}
}



.tab-content{
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
  padding: 0 10px;
}
.tab-contenttwo{
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
	height: 100% ;
	width: 100%;
  padding: 0 10px;
}

//楼盘表样式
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
  cursor: pointer;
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


::v-deep .no-gutters{
	height: calc(100% -140px);
	padding: 0px;
}
::v-deep .v-window-item{
	height: 100%;
	padding: 0px !important;
}
::v-deep .v-window__container{
	overflow-y: hidden !important;
	padding: 0px !important;
}
::v-deep .container{
	padding: 0px !important;
}
//楼盘表样式结束

//文件列表样式

        
        .info-box-item{
            height: 172px;
            width: 100%;
            padding-left: 20px;
            box-sizing: border-box;
            .info-title{
                width: 100%;
                height: 24px;
                span{
                      display: inline-block;
                      width: 6px;
                      
                      height: 13px;
                      background-color: #FFB25A;
                      margin-right: 8px;
                }
            }
            .info-file{
                padding: 12px;
                height: 126px;
                box-sizing: border-box;
                position: relative;
                .input{
                    position: absolute;
                    z-index: 10;
                    left: 12px;
                    top: 12px;
                    width: 102px;
                    height: 102px;
                    background: none;
                    cursor: pointer;
                    input{
                        display: none;
                    }
                    label{
                        display: inline-block;
                        width: 100%;
                        height: 100%;
                       cursor: pointer;
                    }
                }
                .upload-file {
                    width: 102px ;
                    height: 102px ;
                    border: 1px dashed #8a8a8a;
                    padding-top: 0px ;
                    box-sizing: border-box;
                    margin-top: 0px ;
                    border-radius: 10px;
                    position: relative;
                   img{
                        width: 100px ;
                        height: 100px ;
                   }
                   .file-title{
                       position: absolute;
                       bottom: -30px;
                       left: -10px;
                       height: 30px;
                       text-align: center;
                       font-size: 16px;
                       line-height: 30px;
                       width: 200px;
                       overflow:hidden;
                       text-overflow:ellipsis;
                        white-space:nowrap;
                       
                   }
                   .delete-img{
                        position: absolute;
                        top:-15px;
                        right: -15px;
                        width: 30px;
                        height: 30px;
                        cursor: pointer;
                   }
                  
                  }
            }
        }
        
    
.v-tab--active{
			background-color: #FFF2E8!important;
			color:#F6844A!important;
		}
.tab-iten-box{
  height: calc(100% - 140px);
  margin-top: 5px;
  border-top:2px solid  rgba(0, 0, 0, 0.12); ;
  padding-top: 5px;
}
</style>