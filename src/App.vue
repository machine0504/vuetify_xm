<template>
	<v-app>
		<template v-if="appShow">
			<!-- appbar -->
			<v-app-bar :ripple="false" class="bit-app-bar" dense app v-if="$store.state.tabload.tabload.show">
				<v-toolbar-title class="text-uppercase" style="display: flex;justify-content: flex-start;align-items: center;">
					<v-img width="32" height="25" style="margin-right: 5px;" src="@/assets/applogo2.png" v-if="+appBar.logoType == 1"></v-img>
					<v-icon ripple="false" size="40" style="width: 40px; height: 40px;margin-right: 10px;margin-left: -5px;" v-if="+appBar.logoType > 1" @click.prevent="backFn">
						mdi-chevron-left
					</v-icon>
					<span style="cursor: pointer;" @click=" () => {if(+appBar.logoType > 1){$router.replace('/index');}}" >
						{{ appBar.title }}
					</span>
				</v-toolbar-title>
				<v-spacer></v-spacer>
				<v-toolbar-items style="display: flex;justify-content: center;align-items: center;">
					<template v-if="+appBar.logoType == 1">
						<v-btn icon style="letter-spacing: 0;width: auto;padding-right: 5px;margin: 0 1px;" @click="showOverlayCity">
							<v-icon size="20">mdi-database-marker</v-icon>
							{{ dqCity }}
						</v-btn>
						<v-btn icon v-if="$bit.deviceType == 'Mobile'" style="margin: 0 1px;" @click="fnScan"><v-icon>mdi-credit-card-scan-outline</v-icon></v-btn>
						<v-btn icon v-if="$bit.deviceType == 'PC'" style="margin: 0 1px;position: relative;z-index: 1;">
							<input type="file" class="fileBtn" @change="handleFiles($event)" style="position: absolute; opacity:0;width:100%;height:110%;z-index:2;cursor: pointer;"
								capture="camera"
								accept=".png, .jpg, .jpeg"
							/>
							<v-icon>mdi-credit-card-scan-outline</v-icon>
						</v-btn>
						<v-btn icon color="pink" style="margin: 0 1px;" @click="goUser($event)"><v-icon>mdi-account</v-icon></v-btn>
					</template>
					<template v-if="+appBar.logoType > 1">
						<v-img width="47" height="25" style="margin: 0 1px;" src="@/assets/applogo3.jpg"></v-img>
					</template>
				</v-toolbar-items>
			</v-app-bar>
			<!-- 路由 -->
			<v-content v-if="routerShow">
				<keep-alive><router-view v-if="$route.meta.keepAlive"></router-view></keep-alive>
				<router-view v-if="!$route.meta.keepAlive"></router-view>
			</v-content>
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
		<template>
			<v-dialog v-model="overlay_city" width="280" >
				<div>
					<v-card light class="mx-auto pa-4 py-2" width="280">
						<div>
							<v-radio-group v-model="dqCity" @change="changeBaseUrl" :mandatory="false">
								<v-radio v-for="(city,index) in cityOpts" :key="index" :label="city.name" :value="city.name"></v-radio>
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
export default {
	name: 'App',
	data() {
		return {
			overlay_city:false,
			routerShow: true,
			dialog: true,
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
			cityOpts: []
		};
	},
	provide () {
	  return {
	    showOverlayCity: this.showOverlayCity,
	    hideOverlayCity:this.hideOverlayCity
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
		await this.load();
		await this.getTempSelectList();
	},
	async mounted() {
		await this.getConfigJson(async ()=>{
			if (window.cordova) {
				this.appShow = false;
				await this.updateAppFn();
			}
		});
	},
	methods: {
		//获取config.json
		async getConfigJson(callback) {
			this.dqCity = window.baseConfig.name;
			let res = [
				{
					"name": "北京市",
					"sship": "117.60.146.227",
					"sshport": "8443",
					"testenv": {
						"type": "bj-test",
						"h5apiurl": "",
						"androidversion": ""
					},
					"prodenv": {
						"type": "bj-prod",
						"h5apiurl": "",
						"androidversion": ""
					}
				}, {
					"name": "南京市",
					"sship": "117.60.146.227",
					"sshport": "8443",
					"testenv": {
						"type": "nj-test",
						"h5apiurl": "",
						"androidversion": ""
					},
					"prodenv": {
						"type": "nj-prod",
						"h5apiurl": "",
						"androidversion": ""
					}
				}, {
					"name": "宝鸡市",
					"sship": "117.60.146.227",
					"sshport": "8443",
					"testenv": {
						"type": "bj-test",
						"h5apiurl": "http://172.16.104.152:30780/ii-ui",
						"androidversion": ""
					},
					"prodenv": {
						"type": "bj-prod",
						"h5apiurl": "http://172.16.104.152:30780/ii-ui",
						"androidversion": ""
					}
				}, {
					"name": "盐城市",
					"sship": "117.60.146.227",
					"sshport": "8443",
					"testenv": {
						"type": "yc-test",
						"h5apiurl": "",
						"androidversion": ""
					},
					"prodenv": {
						"type": "yc-prod",
						"h5apiurl": "",
						"androidversion": ""
					}
				}, {
					"name": "连云港市",
					"sship": "117.60.146.227",
					"sshport": "8443",
					"testenv": {
						"type": "lyg-test",
						"h5apiurl": "http://bdc.mylyg.cn/ii-ui",
						"androidversion": ""
					},
					"prodenv": {
						"type": "lyg-prod",
						"h5apiurl": "http://bdc.mylyg.cn/ii-ui",
						"androidversion": ""
					}
				}, {
					"name": "北海市",
					"sship": "180.142.131.11",
					"sshport": "8443",
					"testenv": {
						"type": "bh-test",
						"h5apiurl": "http://180.142.131.11:8080/ii-ui",
						"androidversion": ""
					},
					"prodenv": {
						"type": "bh-prod",
						"h5apiurl": "http://180.142.131.11:30888/ii-ui",
						"androidversion": ""
					}
				},
				{
					"name": "铜陵市",
					"sship": "111.38.12.221",
					"sshport": "8084",
					"testenv": {
						"type": "tl-test",
						"h5apiurl": "http://ythtest.tlsbdc.cn:8080/ii-ui",
						"androidversion": ""
					},
					"prodenv": {
						"type": "tl-prod",
						"h5apiurl": "http://ythtest.tlsbdc.cn:8080/ii-ui",
						"androidversion": ""
					}
				}
				,  {
					"name": "aws",
					"sship": "172.31.3.230",
					"sshport": "22022",
					"devenv": {
						"type": "aws-test",
						"h5apiurl": "http://yth.bit-service.com:30999/ii-ui",
						"androidversion": "http://yth.bit-service.com:30987/download/apk/version.json"
					},
					"testenv": {
						"type": "aws-prod",
						"h5apiurl": "http://yth.bit-service.com:30997/ii-ui",
						"androidversion": "http://yth.bit-service.com:30988/download/apk/version.json"
					}
				}
			]
			res.forEach(val=>{
				for(let obj in val){
					if(val[obj]&&val[obj].type){
						if(val[obj].type.split('-')[1] == window.baseConfig.versionType.split('-')[1]){
							this.cityOpts.push({
								name:val.name,
								baseUrl:val[obj].h5apiurl,
								versionType:val[obj].type
							})
						}
					}
				}
				
			})
			console.log('cityOpts',this.cityOpts);
			this.cityOpts.forEach(val=>{
				if(val.versionType==window.baseConfig.versionType){
					this.dqCity = val.name;
				}
			})
			await this.$loading.hide();
			if(callback){callback()}
		},
		//获取定位
		async geolocationFn(callback) {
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
						console.log('定位成功====',res.city)
				    let hasDQ = false;
				    let geolocationUrl = '';
				    this.cityOpts.forEach(val => {
				    	if (val.name == res.city || val.name == (res.city + '').replace('市', '')) {
				    		hasDQ = true;
				    		geolocationUrl = val.baseUrl;
				    	}
				    });
				    if (geolocationUrl != window.baseConfig.baseUrl) {
				    	this.$confirm(`定位显示您在:${res.city}!`, [
				    		{ text: '不切换' ,onPress:()=>{
									if(callback){callback()}
								}},
				    		{
				    			text: `切换到${res.city}`,
				    			onPress: () => {
				    				this.dqCity = res.city;
				    				console.log('切换前:', window.baseConfig.baseUrl);
				    				window.baseConfig.baseUrl = geolocationUrl ? geolocationUrl : window.baseConfig.baseUrl;
				    				this.routerShow = false;
										this.$message.success(`切换到${this.dqCity}成功`);
				    				let timer = setTimeout(() => {
				    					clearTimeout(timer);
				    					this.routerShow = true;
				    					console.log('切换后:', window.baseConfig.baseUrl);
											this.$loading.hide();
											if(callback){callback()}
				    				}, 0);
				    			}
				    		}
				    	]);
				    }else{
							this.$loading.hide();
							if(callback){callback()}
						}
				  },
				  e => {
						console.log('定位失败====',JSON.stringify(e));
						this.$loading.hide();
						if(callback){callback()}
				});
			}else{
				this.$loading.hide();
				if(callback){callback()}
			}
		},
		//APP环境切换
		async changeBaseUrl(e){
			console.log(e)
			this.cityOpts.forEach(val=>{
				if(val.name==e){
					window.baseConfig.baseUrl = val.baseUrl?val.baseUrl:window.baseConfig.baseUrl;
					this.overlay_city = false;
					this.routerShow = false;
					this.$message.success(`切换到${this.dqCity}成功`);
					let timer = setTimeout(() => {
						clearTimeout(timer);
						this.routerShow = true;
					}, 0);
					return false;
				}
			})
		},
		//showOverlayCity
		showOverlayCity(){
			this.overlay_city = true;
		},
		//hideOverlayCity
		hideOverlayCity(){
			this.overlay_city = false;
		},
		
		//扫描二维码
		fnScan() {
			this.$bit.plugins.bitScan().then(url => {
					if (url.result.indexOf('bitscan') != -1) {
						if (this.$route.path == '/index') {
							this.$bit.router.replace(url.result.split('bitscan')[1]);
						} else {
							this.$bit.storage.setItem('_topath', url.result.split('bitscan')[1]);
							this.$bit.router.replace('/index');
						}
					} else {
						this.$confirm(url.result, [{ text: '好的' }]);
					}
				})
				.catch(err => {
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
		backFn() {
			document.activeElement.blur();
			if (this.$route.Path !== '/index') {
				if (window.history.length > 1) {
					this.$router.back();
				} else {
					window.close();
				}
			}
		},

		handleFiles(f) {
			f.stopPropagation();
			f.preventDefault();
			for (var i = 0; i < f.target.files.length; i++) {
				var reader = new FileReader();
				reader.onload = (function(theFile) {
					return function(e) {
						qrcode.decode(e.target.result);
						f.target.value = '';
					};
				})(f[i]);
				reader.readAsDataURL(f.target.files[i]);
			}
		},
		htmlEntities(str) {
			return String(str)
				.replace(/</g, '&lt;')
				.replace(/>/g, '&gt;')
				.replace(/"/g, '&quot;');
		},
		read(a) {
			var html = '';
			if (a.indexOf('http://') === 0 || a.indexOf('https://') === 0) {
				html += a;
			}
			html = this.htmlEntities(a);
			//识别结果
			if (html.indexOf('bitscan') == 0) {
				if (this.$route.path == '/index') {
					this.$bit.router.replace(html.split('bitscan')[1]);
				} else {
					this.$bit.storage.setItem('_topath', html.split('bitscan')[1]);
					this.$bit.router.replace('/index');
				}
			} else {
				this.$confirm(html, [{ text: '好的' }]);
			}
		},
		isCanvasSupported() {
			var elem = document.createElement('canvas');
			return !!(elem.getContext && elem.getContext('2d'));
		},
		async load() {
			if (this.isCanvasSupported() && window.File && window.FileReader) {
				qrcode.callback = this.read;
			}
		},

		//字典获取
		async getTempSelectList() {
			//数据字典
			await this.$http.get('/dictionary/all', { bitload: false }).then(async res => {
				let tempSelectList = {};
				for (let dicObj of res) {
					if (tempSelectList[dicObj.dictype]) {
						tempSelectList[dicObj.dictype].push(dicObj);
					} else {
						tempSelectList[dicObj.dictype] = [];
						tempSelectList[dicObj.dictype].push(dicObj);
					}
				}
				await this.$bit.storage.setItem('tempSelectList', JSON.stringify(tempSelectList));
				//将数据字典挂载到vue上
				Vue.prototype.$selectList = tempSelectList;
			}).catch(async err => {
				console.log('数据字典错误!');
				await this.$confirm('数据字典错误!', [{ text: '知道了' }]);
			});
		},

		//更新APP
		async updateAppFn() {
			let _this = this;
			if (window.cordova && !this.appShow) {
				//苹果不更新
				if (/(iPhone|iPad|iPod|iOS)/i.test(navigator.userAgent)) {
					this.appShow = true;
					return;
				}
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
		}
	}
};
</script>
<style>
@import url('./common/common.css');
@import url('./common/ctt_dwgr.css');
#file-upload-button {
	width: 24px !important;
}
</style>
