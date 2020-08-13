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
					<span style="cursor: pointer;" @click="() => {$router.replace('/index');}">
						{{ appBar.title }}
					</span>
				</v-toolbar-title>
				<v-spacer></v-spacer>
				<v-toolbar-items style="display: flex;justify-content: center;align-items: center;">
					<template v-if="+appBar.logoType == 1">
						<v-btn v-if="dqCity!=''" icon style="letter-spacing: 0;width: auto;padding-right: 5px;margin: 0 1px;" @click="geolocationFn">
							<v-icon size="20">mdi-database-marker</v-icon>
							{{ dqCity }}
						</v-btn>
						<v-btn icon v-if="$bit.deviceType == 'Mobile'" style="margin: 0 1px;" @click="fnScan"><v-icon>mdi-credit-card-scan-outline</v-icon></v-btn>
						<v-btn icon v-if="$bit.deviceType == 'PC'" style="margin: 0 1px;position: relative;z-index: 1;">
							<input type="file" class="fileBtn" @change="handleFiles($event)" style="position: absolute; opacity:0;width:100%;height:110%;z-index:2;cursor: pointer;" capture="camera" accept=".png, .jpg, .jpeg" />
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
							<span style="font-size: 14px;">正在更新... {{ updateData.progress }}%</span>
						</div>
						<v-progress-linear class="bit-app-update-progress-linear" color="light-blue" height="16" striped rounded :value="updateData.progress"></v-progress-linear>
					</v-card-actions>
				</v-card>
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
			routerShow:true,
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
				progress: 0,
				await: true
			},
			dqCity:'',
			cityOpts:[],
		};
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
		this.load();
		// await this.getTempSelectList();
		//await this.$loading.hide();
	},
	async mounted() {
		await this.getConfigJson();
		if (window.cordova) {
			this.appShow = false;
			await this.updateAppFn();
		}
	},

	methods: {
		//获取config.json
		async getConfigJson(){
			console.log(window.baseConfig.baseUrl)
			await this.$http.get('http://yth.bit-service.com:30987/download/config.json',{bitload:false}).then(async res=>{
				if(window.baseConfig.versionType.indexOf('test')>0){
					res.forEach(val=>{
						this.cityOpts.push({
							name:val.name,
							baseUrl:val.testenv.h5apiurl,
							versionType:val.testenv.type
						})
					})
				}else if(window.baseConfig.versionType.indexOf('prod')>0){
					this.cityOpts.push({
						name:val.name,
						baseUrl:val.prodenv.h5apiurl,
						versionType:val.prodenv.type
					})
				}
				console.log('cityOpts',this.cityOpts);
				this.cityOpts.forEach(val=>{
					if(val.versionType==window.baseConfig.versionType){
						this.dqCity = val.name;
					}
				})
				await this.geolocationFn();
			})
		},
		//获取定位
		async geolocationFn() {
			await this.$bit.geolocation().then(res => {
				let hasDQ = false;
				let geolocationUrl = '';
				this.cityOpts.forEach(val=>{
					if(val.name==res||val.name==(res+'').replace('市','')){
						hasDQ = true;
						geolocationUrl = val.baseUrl;
					}
				});
				if(hasDQ&&geolocationUrl!=window.baseConfig.baseUrl){
					this.$confirm(`定位显示您在:${res}!`,[{text:'不切换'},{text:`切换到${res}`,onPress:()=>{
						this.dqCity = res;
						console.log('切换前:',window.baseConfig.baseUrl)
						window.baseConfig.baseUrl = geolocationUrl?geolocationUrl:window.baseConfig.baseUrl;
						this.routerShow = false;
						let timer =  setTimeout(()=>{
							clearTimeout(timer);
							this.routerShow = true;
							console.log('切换后:',window.baseConfig.baseUrl)
						},0)
					}}]);
				}
			});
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
						f.target.value='';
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
		load() {
			if (this.isCanvasSupported() && window.File && window.FileReader) {
				qrcode.callback = this.read;
			} else {
				alert('浏览器不支持');
			}
		},
		
		//字典获取
		async getTempSelectList(){
			//数据字典
			await this.$http.get('/dictionary/all',{bitload:false}).then(res => {
				let tempSelectList = {};
				for (let dicObj of res) {
					if (tempSelectList[dicObj.dictype]) {
						tempSelectList[dicObj.dictype].push(dicObj);
					} else {
						tempSelectList[dicObj.dictype] = [];
						tempSelectList[dicObj.dictype].push(dicObj);
					}
				}
				window.localStorage.setItem('tempSelectList', JSON.stringify(tempSelectList));
				//将数据字典挂载到vue上
				Vue.prototype.$selectList = tempSelectList;
			}).catch(err => {
				console.log('数据字典错误!');
				this.$confirm('数据字典错误!',[{text:'知道了'}])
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
				document.addEventListener('deviceready',() => {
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
										await this.$loading.hide();
										if (_version < this.updateData.version) {
											this.updateData.await = false;
											console.log('版本开始更新');
											await this.delFile(this.updateData.fileName);
										} else {
											let timer = setTimeout(async () => {
												clearTimeout(timer);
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
													},
													function(err) {
														console.log('获取APP URL失败:', JSON.stringify(err));
														_this.appShow = true;
													}
												);
												_this.appShow = true;
											}, 0);
										}
									}).catch(err => {
										console.log('获取配置文件失败：', JSON.stringify(err));
										alert('获取配置文件失败,请重新打开APP!');
									});
							}).catch(err => {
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
				fentry.getFile(fileName,{ create: false },function(fileEntry) {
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
				fs.getFile(fileName,{ create: true, exclusive: true },function(fileEntry) {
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
						let progress = +(e.loaded / e.total).toFixed(2);
						progress = progress < 0 ? 0 : progress;
						progress = progress >= 99.99 ? 99.99 : progress;
						_this.$set(_this.updateData, 'progress', progress);
					}
				};
				//下载APK
				fileTransfer.download(uri,fileEntry.toURL(),function(entry) {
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
				cordova.plugins.fileOpener2.showOpenWithDialog(filePath,'application/vnd.android.package-archive',function(data) {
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
