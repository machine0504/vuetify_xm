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
		<v-container style="text-align: center;padding:0px;">
			<v-container>
				<v-card>
					<!-- {{ZXH}}幢 -->
					<v-row  no-gutters class="pa-2" align="center" justify="center"  cols="12" style="">
						{{lhName}}
					</v-row>
					<v-touch v-on:swipeleft="add" v-on:swiperight="reduce">
						<v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
							<v-col class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
								楼层
								<v-icon v-if="allChoose && hasChoose" color="#77b5df">mdi-check-circle-outline</v-icon>
								<v-icon v-if="!allChoose && hasChoose" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
							</v-col>
						<!-- 左右滑動事件 -->
							<v-col>
								<v-btn fab @click="reduce" x-small color="#77b5e9" v-if="listData.length > 1">
									<v-icon color="#fff">mdi-chevron-double-left</v-icon>
								</v-btn>
								<v-btn fab @click="moveLeft" x-small color="#77b5e9">
									<v-icon color="#fff">mdi-chevron-left</v-icon>
								</v-btn>
							</v-col>
							<v-col class="pa-3" cols="4">
								{{danYuanHao}}单元
							</v-col>
							<v-col>
								<v-btn fab @click="moveRight" x-small color="#77b5e9">
									<v-icon color="#fff">mdi-chevron-right</v-icon>
								</v-btn>
								<v-btn fab @click="add" x-small color="#77b5e9" v-if="listData.length > 1">
									<v-icon color="#fff">mdi-chevron-double-right</v-icon>
								</v-btn>
							</v-col>
						<!-- 左右滑動事件 -->
						</v-row>
					</v-touch>
				</v-card>
			</v-container>
			
			<v-carousel v-model="carouselModel" hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false">
				<v-carousel-item v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">
					<v-container  v-fixed-scroll="test" no-gutters style="height:100%;overflow-y: hidden;">
						<v-row id="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
							<!-- 层号 -->
							<v-col cols="3" style="border: solid 1px #d1d4d6;">
								<v-col style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">{{items1.qsc}}层</v-col>
							</v-col>
							<!-- 房屋 -->
							<v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)" @scroll="listScroll($event)" cols="9" style="">
								<v-col id="bbb" align="start" justify="center" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1" style="border: solid 1px #fff;">
									<div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
										<v-card class="classCardWu" justify="center"  align="center" @click="chooseWu(items2)">
											<span class="spanZi">{{items2.fh}}</span>
										</v-card>
										<!-- <v-card class="classCardWu2" v-if="!items2.choose" justify="center"  align="center"></v-card> -->
										<!-- <v-card class="classCardWu" v-if="items2.choose && (items2.syq != 'true') && !hasChoose" justify="center"  align="center" @click="chooseWu()">
											<span class="spanZi">{{items2.fh}}</span>
										</v-card>
										<v-card color="#66CDAA" class="classCard" v-if="items2.choose && ((items2.syq == 'true')||hasChoose)" justify="center"  align="center" @click="chooseFangHao2(items2,index1,index2)">
											<span class="spanZi">{{items2.fh}}</span>
											<span v-if="items2.syq != 'true'" class="spanZuoShang"></span>
											<span v-if="items2.xzq != 'true'" class="spanZuoXia"></span>
											<span v-if="items2.dyq != 'true'" class="spanYouShang"></span>
											<span v-if="items2.yyq != 'true'" class="spanYouXia"></span>
											<span v-if="items2.chooseFang == true" class="spanIcon"><v-icon dark >mdi-checkbox-marked-circle</v-icon></span>
										</v-card> -->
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
	import { inherits } from 'util';
	Vue.use(animate)
	export default {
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
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至楼盘表的参数',this.paramObj)
			// Vue.prototype.$loading.show();
			this.lhName = decodeURIComponent(this.paramObj.item.lh);
			this.queryData = {
//调用别人的参数,先注释,放开时要改的
				"grqch":"亿科房地产",
				"zjhm":"91340700MA2N56X13M",
				"djywzmzsh":"",
				"zl":"",
				"zhdjdydm":"110117106001GB00059F00100000",
				"lh":"10%E5%8F%B7%E6%A5%BC",
				"zxh":182,
				"kfdwmc":"undefined",
				"ywxh":"15791",
				"dwxh":123457679
				
//现在应该是		
				// zxh: this.paramObj.item.zxh,
			};
			this.getlpb();
		},
		methods: {
			chooseWu(_item){
				console.log('打印房屋信息',_item)
				this.$bit.router.push('/ctt/res/h/detail',{
					type: 'lpb',
					// ywxh:this.ywxh,
					hxh:_item.hxh
				},true)
				// this.$message.error("无效房或无权利房！");
			},
			getlpb(){
//先用老接口,后续要改下
				this.$http.post("/businesslpb/getlpb", this.queryData).then(res => {
				// console.log("getlpb=====");
				// console.log(res);
				this.listData = res.dy;
				// console.log("listData=====");
				// console.log(this.listData);
				this.danYuanHao = this.listData[this.danyuanIndex].dy;
				// Vue.prototype.$loading.hide();
				});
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
 