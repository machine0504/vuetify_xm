<template>
	<div>
		<!-- 查询 -->
		<template>
			<div class="search-div" v-if="zhuangList && (zhuangList.length > 0)">
				<!-- <bit-input auto-grow label="全称" v-model="keyword.grqch"></bit-input>
				<bit-input auto-grow label="证件号码" v-model="keyword.zjhm"></bit-input> -->
				<!-- <bit-input auto-grow label="产权证号" v-model="keyword.djywzmzsh"></bit-input> -->
				<bit-input auto-grow label="坐落" v-model="keyword.zl"></bit-input>
				<div style="text-align: right;">
					<v-btn class="mt-2 px-2 mb-2" large color="primary" @click="searchFn"><v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>搜索</v-btn>					
				</div>
			</div>
		</template>

		<template>
			<v-stepper class="stepper1" :value="stepNow" vertical light style="box-shadow: none">
				<template v-for="(item,n) in zhuangList">
					<v-stepper-step
							style="padding-left:5px;"
							:rules="[() => false]"
							error-icon="mdi-home-circle-outline"
							:key="`${n+1}-step`"
							:step="n+1"
							@click="stepClick(item,n+1)">
						{{item.zl}}  
						<!-- ({{item.lh}}) -->
					</v-stepper-step>


					<v-stepper-content  class="stepperA" :key="`${n+1}-content`" :step="n+1" style="margin-left:10px;padding-left:0;padding-right:40px;">
						<v-container style="text-align: center;padding:0px;" v-if="n+1 === stepNow">
							<v-container>
							<v-card>
							<v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
								<v-col @click="chooseFangBt('all')" class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
										楼层
										<v-icon v-if="allChoose && hasChoose" color="#77b5df">mdi-check-circle-outline</v-icon>
										<v-icon v-if="!allChoose && hasChoose" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
								</v-col>
									<v-col>
										<v-icon v-if="listLpbData.length > 1" @click="reduce" color="#77b5e9">mdi-chevron-double-left</v-icon>
										<v-icon @click="moveLeft" color="#77b5e9">mdi-chevron-left</v-icon>
									</v-col>
									<v-col @click="chooseFangBt('danyuan')" class="pa-3" cols="4">
										{{danYuanHao}}
										单元
										<v-icon v-if="listLpbData[danyuanIndex].chooseDanYuan && hasChoose" color="#77b5df">mdi-check-circle-outline</v-icon>
										<v-icon v-if="!listLpbData[danyuanIndex].chooseDanYuan && hasChoose" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
									</v-col>
									<v-col>
										<v-icon @click="moveRight" color="#77b5e9">mdi-chevron-right</v-icon>
										<v-icon v-if="listLpbData.length > 1" @click="add" color="#77b5e9">mdi-chevron-double-right</v-icon>
									</v-col>
							</v-row>
							</v-card>
							</v-container>

							<v-carousel style="height:auto!important;min-height:80px;max-height:100%;" v-model="carouselModel" hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false">
							<v-carousel-item v-for="(items1,index1) in listLpbData[danyuanIndex].c" :key="index1">
								<v-container v-fixed-scroll="test" no-gutters style="height:100%;overflow-y: hidden;">
						
								<v-row id="waibu_row" class="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
									<v-col cols="3" style="border: solid 1px #d1d4d6;">
									<v-col @click="chooseFangBt('ceng',index1)" style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in listLpbData[danyuanIndex].c" :key="index1">{{items1.qsc}}层</v-col><!-- 层号 -->
									</v-col>
									<v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" cols="9" style="">
									<v-col id="bbb" v-for="(items1,index1) in listLpbData[danyuanIndex].c" :key="index1" style="border: solid 1px #fff;">
										<div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
											<v-card class="classCardWu2" v-if="!items2.choose" justify="center"  align="center">
											</v-card>
											<!-- <v-card color="#66CDAA" class="classCard" v-if="items2.choose && (items2.syq == 'true')" justify="center"  align="center" @click="chooseWu()">
												<span class="spanZi">{{items2.fh}}</span>
											</v-card> -->
											<v-card class="classCardWu" v-if="items2.choose && (items2.syq != 'true')" justify="center"  align="center" @click="chooseFangHao2(items2.hdjdydm,index1,index2)">
												<span class="spanZi">{{items2.fh}}</span>
												<span v-if="items2.chooseFang == true" class="spanIcon"><v-icon dark color="#66CDAA">mdi-checkbox-marked-circle</v-icon></span>
											</v-card>
										</div>
									</v-col>
									</v-col>
								</v-row>
								</v-container>
							</v-carousel-item>
							</v-carousel>
						</v-container>
					</v-stepper-content>
				</template>
			</v-stepper>
		</template>

		<template v-if="zhuangList.length > 0">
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
					<v-btn @click="submit" color="blue darken-2" dark fab style="bottom: 75px; right: -14px; width: 50px; height: 50px;">
						<span>下一步</span>
					</v-btn>
				</template>
			</v-speed-dial>
		</template>


		<!-- 未获取到或匹配到数据 start -->
		<template v-if="!zhuangList || zhuangList.length==0">
			<bit-empty tip="">
				<!-- <template v-slot:btn>
					<v-btn depressed small @click="getZhDataFn" color="primary">
						<v-icon size="18">mdi-refresh</v-icon>
						<span style="line-height: 20px;">刷新</span>
					</v-btn>
				</template> -->
			</bit-empty>
		</template>
		<!-- 未获取到或匹配到数据 end -->
	</div>
</template>

<script>
import Vue from 'vue'
export default {
	name: 'my-houses',
	components: {},
	data() {
		return {
			jzmj:[],
			zts:[],
			keyword:{
				grqch:'',
				zjhm:'',
				djywzmzsh:'',
				zl:'',
				dqdwlb:''
			},
			stepNow: 0,
			//楼盘表用的--
			pageData:{
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			carouselModel: 0,
			danyuanIndex:0,
			danYuanHao:0,
			listLpbData:[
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
			allChoose:false,
			hasChoose:true, 
			queryData:{},
			choosedArr:[],
			choosedArrIndex:null,
			//楼盘表用的--

			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			zhuangList:[],
			kfdwmc:'',
		};
	},
	watch: {
	},
	filters:{

	},
	async mounted() {
		if(this.$bit.deviceType=='Mobile'){
			this.pageData.pageSize = Math.ceil(window.innerHeight/300)?Math.ceil(window.innerHeight/300+1):5;
		}else{
			this.pageData.pageSize = Math.ceil(window.innerHeight/50)?Math.ceil(window.innerHeight/50):20;
		}
		this.keyword.grqch = this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:this.grInfo.grqch;
		this.keyword.zjhm = this.grInfo.dwinfo?this.grInfo.dwinfo.zjhm:this.grInfo.zjhm;
		this.keyword.dqdwlb = this.grInfo.dwinfo?this.grInfo.dwinfo.dwlb:this.grInfo.dwlb;
		this.choosedArr = [];
		if (this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			this.getZhDataFn();
		}
	},
	methods: {
		//键盘
		keydownFn(e){
			if(e.keyCode==13){
				this.searchFn();
			}
		},
		//搜索
		async searchFn() {
			await document.activeElement.blur();
			console.log(this.keyword)
			this.getZhDataFn();
		},
		test() {
		// console.log(`scroll bar update`);
		},
		stepClick(item,val) {
			this.danyuanIndex=0;
			Vue.prototype.$loading.show();
			if (val === this.stepNow) {
				this.stepNow = 0
				Vue.prototype.$loading.hide();
			} else {

				for(let i = 0; this.choosedArr.length > i; i++)
				{
					if(this.choosedArr[i].zhdjdydm == item.zhdjdydm){//判断该幢是否已选
						this.choosedArrIndex = i;
						break;
					}
					if(i == this.choosedArr.length -1){//循环完了还没有
						item.hlist = [];
						this.choosedArr.push(item);
						this.choosedArrIndex = this.choosedArr.length;
					}
				}
				if(this.choosedArr.length == 0){
					item.hlist = [];
					this.choosedArr.push(item);
					this.choosedArrIndex = 0;
				}
				this.$http.post("/businesslpb/getlpb", {zhdjdydm:item.zhdjdydm,dqdwlb:this.keyword.dqdwlb,zjhm: this.keyword.zjhm,grqch: this.keyword.grqch,"lh":item.lh,"ywxh": this.ywxh}).then(res => {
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
					
					this.listLpbData = this.$bit.housesGroupFn(res.lpb).dy;
					this.danYuanHao = this.listLpbData[this.danyuanIndex].dy;
					console.log(this.listLpbData)
					for(let i = 0; this.listLpbData.length > i; i++){
						for(let j = 0; this.listLpbData[i].c.length > j; j++){
							for(let k = 0; this.listLpbData[i].c[j].h.length > k; k++){
								for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
									if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.listLpbData[i].c[j].h[k].hdjdydm){
										Vue.set(this.listLpbData[i].c[j].h[k],"chooseFang",true);
										break;
									}
								}
							}
						}
					}
					Vue.prototype.$loading.hide();
					this.stepNow = val
				});
			}
		},
		chooseWu(){
			this.$message.error("该房屋不能选择。015HZJ");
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
					for(let i = 0; this.listLpbData.length > i; i++){
						for(let j = 0; this.listLpbData[i].c.length > j; j++){
							for(let k = 0; this.listLpbData[i].c[j].h.length > k; k++){
								if( this.listLpbData[i].c[j].h[k].syq != 'true' ){//未做过预售许可的才能被点击
									if(this.listLpbData[i].c[j].h[k].chooseFang){//是要取消，所以要从打勾的数组中去掉
										for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
											if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.listLpbData[i].c[j].h[k].hdjdydm){
												this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
												break;
											}
										}
									}
									Vue.set(this.listLpbData[i].c[j].h[k],"chooseFang",false);
								}

							}
						Vue.set(this.listLpbData[i].c[j],"chooseLouCeng",false);
						}
					}
					this.allChoose = false;
				}else{
					for(let i = 0; this.listLpbData.length > i; i++){
						for(let j = 0; this.listLpbData[i].c.length > j; j++){
							for(let k = 0; this.listLpbData[i].c[j].h.length > k; k++){
								if( this.listLpbData[i].c[j].h[k].syq != 'true' ){//未做过预售许可的才能被点击
									if(!this.listLpbData[i].c[j].h[k].chooseFang){
										this.choosedArr[this.choosedArrIndex].hlist.push(this.listLpbData[i].c[j].h[k]);
									}
									Vue.set(this.listLpbData[i].c[j].h[k],"chooseFang",true);
								}
							}
							Vue.set(this.listLpbData[i].c[j],"chooseLouCeng",true);
						}
					}
					this.allChoose = true;
				}
			}
			if(type == "danyuan")
			{
				if(this.listLpbData[this.danyuanIndex].chooseDanYuan){
					for(let i = 0; this.listLpbData[this.danyuanIndex].c.length > i; i++){
						for(let j = 0; this.listLpbData[this.danyuanIndex].c[i].h.length > j; j++){
							if( this.listLpbData[this.danyuanIndex].c[i].h[j].syq != 'true' ){//未做过预售许可的才能被点击
								if(this.listLpbData[this.danyuanIndex].c[i].h[j].chooseFang){
									for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
										if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.listLpbData[this.danyuanIndex].c[i].h[j].hdjdydm){
											this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
											break;
										}
									}
								}
								Vue.set(this.listLpbData[this.danyuanIndex].c[i].h[j],"chooseFang",false);
							}
						}
						Vue.set(this.listLpbData[this.danyuanIndex].c[i],"chooseLouCeng",false);
					}
					Vue.set(this.listLpbData[this.danyuanIndex],"chooseDanYuan",false);
				}else{
					for(let i = 0; this.listLpbData[this.danyuanIndex].c.length > i; i++){
						for(let j = 0; this.listLpbData[this.danyuanIndex].c[i].h.length > j; j++){
							if( this.listLpbData[this.danyuanIndex].c[i].h[j].syq != 'true' ){//未做过预售许可的才能被点击
								if(!this.listLpbData[this.danyuanIndex].c[i].h[j].chooseFang){
									this.choosedArr[this.choosedArrIndex].hlist.push(this.listLpbData[this.danyuanIndex].c[i].h[j]);
								}
								Vue.set(this.listLpbData[this.danyuanIndex].c[i].h[j],"chooseFang",true);
							}
						}
						Vue.set(this.listLpbData[this.danyuanIndex].c[i],"chooseLouCeng",true);
					}
					Vue.set(this.listLpbData[this.danyuanIndex],"chooseDanYuan",true);
				}
			}
			if(type == "ceng")
			{
				if(this.listLpbData[this.danyuanIndex].c[louCengIndex].chooseLouCeng){
					for(let i = 0; this.listLpbData[this.danyuanIndex].c[louCengIndex].h.length > i; i++){
						if( this.listLpbData[this.danyuanIndex].c[louCengIndex].h[i].syq != 'true' ){//未做过预售许可的才能被点击
							if(this.listLpbData[this.danyuanIndex].c[louCengIndex].h[i].chooseFang){
								for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
									if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.listLpbData[this.danyuanIndex].c[louCengIndex].h[i].hdjdydm){
										this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
										break;
									}
								}
							}
							Vue.set(this.listLpbData[this.danyuanIndex].c[louCengIndex].h[i],"chooseFang",false);
						}
					}
					Vue.set(this.listLpbData[this.danyuanIndex].c[louCengIndex],"chooseLouCeng",false);
				}else{
					for(let i = 0; this.listLpbData[this.danyuanIndex].c[louCengIndex].h.length > i; i++){
						if( this.listLpbData[this.danyuanIndex].c[louCengIndex].h[i].syq != 'true' ){//未做过预售许可的才能被点击
							if(!this.listLpbData[this.danyuanIndex].c[louCengIndex].h[i].chooseFang){
								this.choosedArr[this.choosedArrIndex].hlist.push(this.listLpbData[this.danyuanIndex].c[louCengIndex].h[i]);
							}
							Vue.set(this.listLpbData[this.danyuanIndex].c[louCengIndex].h[i],"chooseFang",true);
						}
					}
					Vue.set(this.listLpbData[this.danyuanIndex].c[louCengIndex],"chooseLouCeng",true);
				}
			}
			if(type == "fang"){
				if( this.listLpbData[this.danyuanIndex].c[louCengIndex].h[fangIndex].syq != 'true' ){//未做过预售许可的才能被点击
					if(this.listLpbData[this.danyuanIndex].c[louCengIndex].h[fangIndex].chooseFang){
						for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
							if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.listLpbData[this.danyuanIndex].c[louCengIndex].h[fangIndex].hdjdydm){
								this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
								break;
							}
						}
						Vue.set(this.listLpbData[this.danyuanIndex].c[louCengIndex].h[fangIndex],"chooseFang",false);
					}else{
						Vue.set(this.listLpbData[this.danyuanIndex].c[louCengIndex].h[fangIndex],"chooseFang",true);
						this.choosedArr[this.choosedArrIndex].hlist.push(this.listLpbData[this.danyuanIndex].c[louCengIndex].h[fangIndex]);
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
		add(){
			if(this.listLpbData.length < 2){//单元数量少于2时，不切换
				return;
			}
			this.carouselModel++;

			if( (this.danyuanIndex + 1) == this.listLpbData.length){
				this.danyuanIndex = 0;
			}else{
				this.danyuanIndex++;
			}
			this.danYuanHao = this.listLpbData[this.danyuanIndex].dy;
		
		},
		reduce(){
			if(this.listLpbData.length < 2){//单元数量少于2时，不切换
				return;
			}
			
			if(this.carouselModel == 0){
				this.carouselModel = this.listLpbData.length - 1;
			}else{
				this.carouselModel --;
			}
			if( this.danyuanIndex == 0){
				this.danyuanIndex = this.listLpbData.length - 1;
			}else{
				this.danyuanIndex--;
			}
			this.danYuanHao = this.listLpbData[this.danyuanIndex].dy;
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
				if(this.ywxh=='15781'){
					this.$router.push({
						path: "/applyYuShou",
						query:{ ywxh:this.ywxh,kfdwmc:this.kfdwmc}
					});
				}else{
					this.$router.push({
						path: "/applyXianShou",
						query:{ ywxh:this.ywxh,kfdwmc:this.kfdwmc}
					});
				}
				
			});
		},
		//楼盘表部分-------


		//获取幢列表
		async getZhDataFn() {
			this.ywxh = this.$route.query.ywxh;
			this.zhuangList = [];
			this.kfdwmc = "";
			await this.$loading.show();
			await this.$api.getLpbZh1({ ...this.keyword,ywxh: this.ywxh,...this.pageData}).then(async res => {
					if (res.zh1.length > 0) {
						for(let i = 0; res.zh1.length > i; i++){
							if(res.zh1[i].sfxs == false){
								res.zh1.splice(i,1)
								i = i-1; 
							}
						}
						this.zhuangList = res.zh1;
						this.kfdwmc = this.zhuangList[0].kfdwmc;
						if(res.zh1.length == 1){//如果只有一幢默认展开
							await this.stepClick(this.zhuangList[0],1);
						}else{
							await this.$loading.hide();
						}
					} else {
						// await this.$message.error('未查询到幢列表!');
						await this.$loading.hide();
					}
				})
				.catch(err => {
					this.$loading.hide();
				});
		},
	}
};
</script>

<style lang="scss">
//楼盘表的-----
.stepper1{
	.error--text{
		color: rgb(85, 85, 85)!important;
	}
}
.stepperA{
	.v-carousel__item{
		height: auto!important;
		min-height:80px;
		// max-height:calc(100% - 100px); 
		max-height: calc(100vh - 100px); 
		// max-height: 400x;
	}
}

.ps__rail-x {
  display: block;
  z-index: 99; /*大于fixed table 的z-index*/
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


.spanIcon{
  position: absolute;
  left: 0%;
  z-index: 5
}
#bbb{
  padding: 0;
//   margin-top: 15.9px;
  margin-left: 10px;
  /*  */
  height: 50px;
}
.checkBox{
  display: inline;
}
//楼盘表的-----
</style>
