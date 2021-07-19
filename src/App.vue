<template>
	<v-app :class="isYancheng?'yanCheng':'otherCity'" style="width: 100%;height: 100%;">
		<template v-if="appShow">

			<!-- <suxiaodengtab v-if="$store.state.tabload.tabload.show&&isShowSuxiaodeng"></suxiaodengtab> -->
			<!-- appbar -->
            <!-- 暂时添加苏小登导航按钮 -->
            
			<v-app-bar :ripple="false" class="bit-app-bar" dense app v-if="$store.state.tabload.tabload.show" height="60px">
				<v-app-bar-nav-icon style="color: #fff;" v-if="$route.path==='/index'" @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
				<v-toolbar-title class="text-uppercase" style="display: flex;justify-content: flex-start;align-items:center ">
					<!-- <v-img width="32" height="25" style="margin-right: 5px;" src="@/assets/applogo2.png" v-if="+appBar.logoType == 1"></v-img>
					<v-icon ripple="false" size="40" style="color:#fff;width: 40px; height: 40px;margin-right: 10px;margin-left: -5px;" v-if="+appBar.logoType > 1" @click.prevent="backFn">
						mdi-chevron-left
					</v-icon> -->
					<!-- <div style="font-size:14px;cursor: pointer;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;font-family: Times New Roman, Times, serif;" @click=" () => {if(+appBar.logoType > 1){$router.replace('/index');}}">{{dqjs}}</div> -->
					<!-- <span style="cursor: pointer;" @click=" () => {if(+appBar.logoType > 1){$router.replace('/index');}}" >
						{{ appBar.title }}
					</span> -->
					<v-btn icon color="pink" style="margin: 0 1px;" @click="goUser($event)"><v-icon style="color: #fff;">mdi-account</v-icon></v-btn>
				</v-toolbar-title>
				<div style="color: #fff;position:absolute;top:40px;left:44px;font-size:14px;cursor: pointer;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;font-family: Times New Roman, Times, serif;" @click=" () => {if(+appBar.logoType > 1){$router.replace('/index');}}">{{grqch}}-{{dqjs}}</div>
				<!-- <div style="color: #fff;position:absolute;top:40px;right:22px;font-size:14px;cursor: pointer;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;font-family: Times New Roman, Times, serif;" @click=" () => {if(+appBar.logoType > 1){$router.replace('/index');}}">{{grqch}}</div> -->
				<v-spacer></v-spacer>
				<v-toolbar-items style="display: flex;justify-content: center;align-items: center;">
					<template v-if="+appBar.logoType == 1">
						<v-btn icon color="pink" style="margin: 0 1px;" @click="()=>{$router.replace('/rank')}"><v-icon style="color: #fff;">mdi-chart-line</v-icon></v-btn>
						<v-btn icon style="color: #fff;letter-spacing: 0;width: auto;padding-right: 5px;margin: 0 1px;" @click="showOverlayCity">
							<v-icon style="color: #fff;" size="20">mdi-database-marker</v-icon>
							{{ dqCity }}
						</v-btn>
						<v-btn icon v-if="$bit.deviceType == 'Mobile'" style="margin: 0 1px;" @click="fnScan"><v-icon style="color: #fff;">mdi-credit-card-scan-outline</v-icon></v-btn>
						<v-btn icon v-if="$bit.deviceType == 'PC'" style="margin: 0 1px;position: relative;z-index: 1;">
							<input type="file" class="fileBtn" @change="handleFiles($event)" style="position: absolute; opacity:0;width:100%;height:110%;z-index:2;cursor: pointer;"
								capture="camera"
								accept=".png, .jpg, .jpeg"
							/>
							<v-icon style="color: #fff;">mdi-credit-card-scan-outline</v-icon>
						</v-btn>
						<v-btn icon v-if="helpDoc" style="margin: 0 1px;" @click="()=>$router.push('/help/list')"><v-icon style="color: #fff;">mdi-help</v-icon></v-btn>
						<!-- <v-btn icon color="pink" style="margin: 0 1px;"><v-icon style="color: #fff;"></v-icon></v-btn> -->
					</template>
					<template v-if="+appBar.logoType > 1">
						<!-- <v-img v-if="!isBaoJi" width="47" height="25" style="margin: 0 1px;margin-right:42px;margin-bottom:4px;" src="@/assets/applogo3.jpg"></v-img> -->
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
							<v-expansion-panel
								v-for="(item,i) in homedata" :key="i">
								<v-expansion-panel-header>{{item.name}}
									<template v-slot:actions>
										<v-icon color="primary">$expand</v-icon>
									</template>
								</v-expansion-panel-header>
								<v-expansion-panel-content>
									<v-expansion-panels focusable accordion v-if="item.data[0].data">
									<v-expansion-panel
										v-for="(item1,i) in item.data" :key="i">
										<v-expansion-panel-header>{{item1.name}}
											<template v-slot:actions>
												<v-icon color="primary">$expand</v-icon>
											</template>
										</v-expansion-panel-header>
										<v-expansion-panel-content>
											<v-list rounded dense>
											<v-list-item-group  color="primary">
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
									<v-list-item-group  color="primary">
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
			<v-content v-if="routerShow" style="width: 100%;height: 100%;" :style="{'opacity':hiddenLoad?'0 !important':'1'}">
				<keep-alive><router-view v-if="$route.meta.keepAlive" :key="$route.fullPath"></router-view></keep-alive>
				<router-view v-if="!$route.meta.keepAlive" @homedata="homeselect" @dqdata="dqselect" :key="$route.fullPath"></router-view>
			</v-content>
			<!-- 返回 -->
			<div class="silde-tools" v-if="$route.path!='/govlogin'&&$route.path!='/govlogintuser'&&$route.path.indexOf('/govlogintext')==-1">
				<span class="tool" title="回到顶部"  @click.prevent="scrollToTopFn" v-if="isShowBackTop"><v-icon>mdi-arrow-collapse-up</v-icon></span>
				<span class="tool" title="返回上一页" @click.prevent="backFn" v-if="(+appBar.logoType > 1)&&($route.path!='/login')&&($route.path.indexOf('/third-login')==-1&&($route.path!='/websocket'))"><v-icon>mdi-arrow-left</v-icon></span>
			</div>
			<!-- 外设 -->
			<externalDevices ref="externalDevices" v-if="$bit.deviceType=='PC'&&$route.path!='/websocket'&&$route.path!='/govlogin'&&$route.path!='/govlogintuser'&&$route.path.indexOf('/govlogintext')==-1"></externalDevices>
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
			<v-dialog v-model="overlay_city" width="280" >
				<div>
					<v-card light class="mx-auto pa-4 py-2" width="280">
						<div >
							<v-radio-group v-model="dqCity">
								<span class="my-1" v-for="(city,index) in cityOpts" :key="index" @click="changeBaseUrl($event,city.versionType)">
									<v-radio :label="city.versionType" :value="city.versionType"></v-radio>
								</span>
							</v-radio-group>
						</div>
					</v-card>
				</div>
			</v-dialog>
		</template>
	</v-app>
</template>
<script>
/*eslint-disable*/
import Vue from 'vue';
import externalDevices from '@/components/externalDevices/externalDevices.vue';
//import suxiaodengtab from '@/components/suxiaodengtab/suxiaodengtab.vue';

export default {
	name: 'App',
	components:{externalDevices,
	//suxiaodengtab
	},
	data() {
		return {
		isBaoJi: window.baseConfig.versionType.indexOf('宝鸡')!=-1,
		isYancheng: window.baseConfig.versionType.indexOf('盐城')!=-1,
		hiddenLoad:false,
			//导航抽屉
	  drawer:false,
	  dqjs:'',
	  grqch:'',
	  panel:0,
	  homedata:[],
		overlay_city:false,
		routerShow: true,
		dialog: true,
		//盐城帮助文档
		helpDoc:false,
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
		isShowBackTop:false,
		
		changeCityToPath:null,

		isShowSuxiaodeng:false,
		};
	},
	provide () {
	  return {
	    showOverlayCity: this.showOverlayCity,
	    hideOverlayCity:this.hideOverlayCity,
			fnScan:this.fnScan,
			handleFiles:this.handleFiles,
			refreshCurrentPageFn:this.refreshCurrentPageFn,
			hiddenLoadFn:this.hiddenLoadFn
	  }
	},
	computed: {
		
		appBar() {
			return this.$store.getters['appBar/get'];
		},
		isLogin() {
			return Boolean(localStorage.getItem('isLogin'));
		}
	},
	async created() {
		// await this.load();
	},
	watch:{
		dqCity(nval){
			if(nval.indexOf('盐城')!=-1||nval.indexOf('铜陵')!=-1){
				this.helpDoc=true
			}
			else{
				this.helpDoc=false
			}
		},
		$route:function(){
			if(localStorage.getItem('_fromLogin')=='/govlogin?suxiaodeng=1'){
			this.isShowSuxiaodeng = true
		     }else{
				 this.isShowSuxiaodeng = false
			 }
		}
		
	},
	async mounted() {
		//获取定位
		if(window.AmapLocation&&window.AmapLocation.getCurrentPosition){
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
			window.AmapLocation.getCurrentPosition(config,async res=>{
				await localStorage.setItem('amapLocation',res.adCode);
			})
		}
		if(localStorage.getItem('_fromLogin')=='/govlogin?suxiaodeng=1'){
			this.isShowSuxiaodeng = true
		}
		
		await this.getConfigFn(async ()=>{
			if (window.cordova) {
				this.appShow = false;
				// if(/(Android)/i.test(navigator.userAgent)){
				// 	await window.bitPlugins.bitCacheClear();
				// }
				await this.updateAppFn();
			}
		});
		 window.addEventListener("scroll", this.scrollFn,false);
		if(this.dqCity.indexOf('盐城')!=-1||this.dqCity.indexOf('铜陵')!=-1){
			this.helpDoc=true
		}
		else{
			this.helpDoc=false
		}
	},
	methods: {
       

		homeselect(data){
			this.homedata=data
			console.log(this.homedata)
		},
		dqselect(data,data1){
			this.dqjs=data
			console.log(this.dqjs)
			this.grqch=data1
		},
		appshowdata(){replace
			this.$router.replace('/user')
		},
		//获取config.json
		async getConfigFn(callback) {
			this.dqCity = window.baseConfig.versionType;
			if(window.baseConfig.versionType.indexOf('宁晋')!=-1){
				window.dlqx = window.baseConfig.versionType?window.baseConfig.versionType:'';
			}else{
				window.dlshi = window.baseConfig.versionType?window.baseConfig.versionType:'';
			}
			await this.$loading.show();
			let tyzyData = {}
			if(window.baseConfig.versionType=='体验区开发'){
				tyzyData.tyzybslb = '';
			}
			if(window.baseConfig.lb&&window.baseConfig.lb=='II测试服务器'){
				tyzyData.tyzybslb = 'II测试服务器';
			}
			if(window.baseConfig.lb&&window.baseConfig.lb=='II服务器'){
				tyzyData.tyzybslb = 'II服务器';
			}
			await this.$http.post('/bms/tyzygx/listMainTyzybs',tyzyData,{bitload:false}).then(async res=>{
				this.cityOpts = [];
				let lastCity = this.$bit.storage.getItem('lastCity');
				let isLastCityExist = false;
				res.forEach(val=>{
					let configObj = {
						versionType:'',
						baseUrl:'',
						versionUrl:''
					}
					if(val.tyzybs&&val.tyzybs.yfwq){
						configObj.versionType = val.tyzybs.mc;
						if(configObj.versionType==lastCity){
							isLastCityExist = true;
						}
						val.tyzybs.yfwq.forEach(val1=>{
							if(val1.bm=='APIURL'){
								configObj.baseUrl = val1.ip;
							}
							if(val1.bm=='androidversion'){
								configObj.versionUrl = val1.ip;
							}
						})
						this.cityOpts.push(configObj);
					}
				})
				await this.$loading.hide();
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
				if(callback){callback()}
			})
		},
		//获取定位
		async geolocationFn() {
			await this.$loading.hide();
			if(window.AmapLocation){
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
				window.AmapLocation.getCurrentPosition(config,res=>{
						console.log('定位成功====',res,res.city)
				    let hasDQ = false;
				    let geolocationVersionType = '';
						let hasLast = false;
						let lastCity = this.$bit.storage.getItem('lastCity');
						window.dlshi = res.city?res.city:'';
						window.dlqx = res.district?res.district:'';
				    this.cityOpts.forEach(val => {
				    	if (val.versionType == res.city || val.versionType == (res.city + '').replace('市', '')) {
				    		hasDQ = true;
				    		geolocationVersionType = val.versionType;
				    	}
							if (val.versionType == lastCity || val.versionType == (lastCity + '').replace('市', '')) {
								hasLast = true;
							}
				    });
						if(hasLast&&lastCity==geolocationVersionType){
							this.changeBaseUrl(lastCity)
						}else if (geolocationVersionType != window.baseConfig.versionType) {
							this.$bit.storage.setItem('amapLocation',JSON.stringify(res));
				    	this.$confirm(`定位显示您在:${res.city}!`, [
				    		{ text: '不切换' ,onPress:()=>{
									this.$bit.storage.setItem('lastCity',window.baseConfig.versionType);
									this.$loading.hide();
								}},
				    		{
				    			text: `切换到${res.city}`,
				    			onPress: () => {
				    				this.changeBaseUrl(null,res.city)
				    			}
				    		}
				    	]);
				    }else{
							this.$loading.hide();
						}
				  },
				  e => {
						console.log('定位失败====',JSON.stringify(e));
						this.$loading.hide();
				});
			}else{
				this.$loading.hide();
				if(callback){callback()}
			}
		},
		//APP环境切换
		async changeBaseUrl(ev,e){
			this.cityOpts.forEach(val=>{
				if(val.versionType == e || val.versionType == (e + '').replace('市', '')){
					window.baseConfig = val;
					this.$bit.storage.setItem('lastCity',window.baseConfig.versionType);
					this.dqCity = window.baseConfig.versionType;
					this.overlay_city = false;
					this.routerShow = false;
					this.$message.success(`切换到${this.dqCity}成功`);
					this.isYancheng = window.baseConfig.versionType.indexOf('盐城')!=-1;
					this.isBaoJi = window.baseConfig.versionType.indexOf('宝鸡')!=-1;
					this.$bit.pluginsInit();
					let timer = setTimeout(() => {
						clearTimeout(timer);
						this.routerShow = true;
						if(this.changeCityToPath){
							let changeCityToPath = this.changeCityToPath;
							this.changeCityToPath = null;
							this.$bit.router.push(changeCityToPath)
						}else{
							this.$bit.storage.clear();
							this.$bit.session.clear();
							this.$router.push('/login');
						}
					}, 0);
					return false;
				}
			})
		},
		//showOverlayCity
		showOverlayCity(topath){
			if(this.cityOpts.length>0){
				this.overlay_city = true;
				if(topath&&(topath+'').indexOf('/')==0){
					this.changeCityToPath = topath;
				}
			}else{
				if(topath&&(topath+'').indexOf('/')==0){
					this.$bit.router.push(topath)
				}	
			}
		},
		//hideOverlayCity
		hideOverlayCity(){
			this.overlay_city = false;
		},
		//滚动
		scrollFn(){
			if(document&&document.documentElement.scrollTop>200){
				this.isShowBackTop = true;
			}else{
				this.isShowBackTop = false;
			}
		},
		//回到顶部
		scrollToTopFn(){
			let timer = setInterval(() => {
			  let top = document.documentElement.scrollTop;
			  console.log('top='+top)
			  let speed = Math.ceil(top / 5);
			  document.documentElement.scrollTop = top - speed;
			  if (top == 0) {
			    clearInterval(timer);
			  }
			}, 15);
		},
		//扫描二维码
		fnScan() {
			let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
			window.bitPlugins.bitScan().then(url => {
				let urlObj = this.$bit.transformUrlToObj(url.result);
					if(urlObj.SXBM){
						//连云港 事项编码：SXBM 目前取值 LYGSXD 
						//调用方法  人脸识别 plugins.bitKyc
						if(urlObj.SXBM=='LYGSXD'){
							window.bitPlugins.bitKyc({grqch:urlObj.XM,zjhm:urlObj.ZJHM}).then(async res=>{
								await this.$loading.show();
								await this.$api.postAdi('yth-sdx-rlsb-post',{
									...urlObj,
									RXZP:res.cameraImage,
									SBJG:1
								}).then(async res1=>{
									await this.$loading.hide();
									await this.$confirm('识别成功!',[{text:'知道了'}]);
								})
							}).catch(async err=>{
								await this.$loading.show();
								await this.$api.postAdi('yth-sdx-rlsb-post',{
									...urlObj,
									RXZP:err.cameraImage?err.cameraImage:'0',
									SBJG:0
								}).then(async res1=>{
									await this.$loading.hide();
									await this.$confirm(err.msg,[{text:'知道了'}]);
								})
							})
						}else{
							this.$confirm(`二维码无效!${url.result}`, [{ text: '知道了' }]);
						}	
					}else if (url.result.indexOf('bitscan') != -1) {
						if (this.$route.path == '/index') {
							this.$bit.router.push(url.result.split('bitscan')[1]);
						} else {
							this.$bit.storage.setItem('_topath', url.result.split('bitscan')[1]);
							this.$bit.router.replace('/index');
						}
					} else {
						this.$confirm(url.result, [{ text: '好的' }]);
					}
				}).catch(err => {
					this.$message.error(err);
				});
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
			if(this.$route.matched[0]){
				current = this.$route.matched[0].instances.default;
			}
			console.log(current.$refs)
			if(current&&current.ywdy&&current.ywdy.hddy&&current.ywdy.hddy.hdwzh=='首活动'){
				if(current.btnType&&current.btnType.btns&&current.btnType.btns.length>0&&current.btnType.backFn!='否'&&JSON.stringify(current.btnType)!='{}'){
					await this.$confirm('您还有信息未保存,是否继续返回?',[
						{
							text:'取消'
						},
						{
							text:'保存并返回',
							onPress:async ()=>{
								await this.$loading.show();
								try{
									if(current.$refs.tab_htwh_0&&current.$refs.tab_htwh_0[0]&&current.$refs.tab_htwh_0[0].saveHtNolog){
										current.$refs.tab_htwh_0[0].saveHtNolog();
									}
								}catch(e){
									//TODO handle the exception
								}
								await this.$bit.saveFn(current.modulesData,current.ywdy.hddy,current.ywxh,current.ywbh).then(async()=>{
									if (this.$route.Path !== '/index') {
										if (window.history.length > 1) {
											this.$router.back();
										} else {
											window.close();
										}
									}
								})
							}
						}
					])
				}else{
					if (this.$route.Path !== '/index') {
						if (window.history.length > 1) {
							this.$router.back();
						} else {
							window.close();
						}
					}
				}
			}else{
				if (this.$route.Path !== '/index') {
					if (window.history.length > 1) {
						this.$router.back();
					} else {
						window.close();
					}
				}
			}
		},
		//隐藏加载
		hiddenLoadFn(type){
			this.hiddenLoad = type;
		},
		handleFiles(e) {
			let file = e.target.files[0];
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
							that.$router.replace((decodeURIComponent(res.decodeStr)).split('bitscan')[1])
						});
					}
			} else {
				this.$message.error("上传了非图片.014MDX");
			}
		},

		//更新APP
		async updateAppFn() {
			let _this = this;
			if (window.cordova && !this.appShow) {
				
				//android更新
				if (/(Android)/i.test(navigator.userAgent)) {
					console.log('进入cordova');
					document.addEventListener( 'deviceready', () => {
						 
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
											this.$store.commit('appBar/setVersion',{dqversion:this.dqversion,fwversion:this.fwversion});
											await this.$loading.hide();
											if (_version < this.updateData.version) {
												this.updateData.await = false;
												console.log('版本开始更新');
												await this.delFile(this.updateData.fileName);
											} else {
												let timer = setTimeout(async () => {
													clearTimeout(timer);
													if(window.plugins&&window.plugins.launchmyapp){
														window.plugins.launchmyapp.getLastIntent(
															function(success) {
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
															function(err) {
																console.log('获取APP URL失败:', JSON.stringify(err));
																_this.appShow = true;
																_this.geolocationFn();
															}
														);
													}else{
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
				}else{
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
			window.resolveLocalFileSystemURL(cordova.file.externalDataDirectory, function(fentry) {
				fentry.getFile(
					fileName,
					{ create: false },
					function(fileEntry) {
						fileEntry.remove(
							function() {
								console.log('删除文件成功：');
								_this.createFile(fileName);
							},
							function() {
								console.log('删除文件失败：');
								//_this.delFile(fileName)
							}
						);
					},
					function() {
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
			window.resolveLocalFileSystemURL(cordova.file.externalDataDirectory, function(fs) {
				fs.getFile(
					fileName,
					{ create: true, exclusive: true },
					function(fileEntry) {
						console.log('创建文件成功：', JSON.stringify(fileEntry));
						_this.downLoadApp(fileEntry);
					},
					function(err) {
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
				fileTransfer.onprogress = function(e) {
					if (e.lengthComputable) {
						let progress = (+(e.loaded / e.total)*100).toFixed(2);
						progress = progress < 0 ? 0 : progress;
						progress = progress >= 99.99 ? 99.99 : progress;
						_this.$set(_this.updateData, 'loaded', (+e.loaded/1024/1024).toFixed(2));
						_this.$set(_this.updateData, 'total', (+e.total/1024/1024).toFixed(2));
						_this.$set(_this.updateData, 'progress', progress);
					}
				};
				//下载APK
				fileTransfer.download(
					uri,
					fileEntry.toURL(),
					function(entry) {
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
					function(err) {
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
					function(data) {
						console.log('打开APK成功');
						if (navigator.app.exitApp) {
							navigator.app.exitApp();
						}
					},
					function(err) {
						console.log('打开APK失败：', JSON.stringify(err));
						if (navigator.app.exitApp) {
							navigator.app.exitApp();
						}
					}
				);
			}
		},
		//刷新当前页
		refreshCurrentPageFn(){
			this.routerShow = false;
			let timer = setTimeout(async()=>{
				this.routerShow = true;
			},0)
		}
		
	}
};
</script>
<style lang="scss">
@import url('./common/common.css');
@import url('./common/ctt_dwgr.css');
.yanCheng{
	.theme--light.v-app-bar.v-toolbar.v-sheet {
		background-image: linear-gradient(to left, #40DBD5, #40DBD5, #27CBD6)!important;
		box-shadow: none!important;
		color: #ffffff!important;
	}
}
.otherCity{
	.theme--light.v-app-bar.v-toolbar.v-sheet {
		background-image: linear-gradient(to left, #FFB85B, #FF9B5B, #FF9652)!important;
		box-shadow: none!important;
		color: #ffffff!important;
	}
}
#YSF-BTN-HOLDER {
	right: 20px!important;
	top: 12px;
}
#YSF-CUSTOM-ENTRY-4 {
	background-color: #f87e33!important;
}
#YSF-CUSTOM-ENTRY-4 img {
    width: 30px!important;
}

#file-upload-button {
	width: 24px !important;
}
* {
	font-family: 'PingFangSC';
}
.silde-tools{
	position: fixed;
	right:0;
	bottom: 140px;
	z-index: 4;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
}
.silde-tools .tool{
	display: flex;
	justify-content: center;
	align-items: center;
	background-color: #4c9ed9;
	color: #fff;
	width: 35px;
	height: 40px;
	border-radius: 2px;
	overflow: hidden;
	opacity: .5;
	position: relative;
	cursor: pointer;
	margin-top: 1px;
}
.silde-tools .tool:hover{
	background-color: #1976d2;
}
.silde-tools .tool>i{
	color: #fff;
	font-size: 22px;
}
</style>
