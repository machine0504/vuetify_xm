<template>
	<div class="external-devices">
		<v-dialog v-model="peripheralDialog" persistent max-width="800">
			<template v-slot:activator="{ on, attrs }">
				<span v-bind="attrs" v-on="on" class="logo" title="外设"><v-icon style="font-size: 35px">mdi-devices</v-icon></span>
			</template>
			<v-card style="position: relative">
				<div class="connect-loading" v-if="connectLoadingShow">
					<v-card color="primary" dark width="30%">
						<v-card-text>
							<span style="display: flex;justify-content: center;align-items: center;">
								连接中...
							</span>
							<v-progress-linear indeterminate color="white" class="mt-2"></v-progress-linear>
						</v-card-text>
					</v-card>
				</div>
				<v-card-actions class="pl-5">
					<span style="color: #00c853" v-if="connectOk">已连接</span>
					<span style="color: #888888" v-if="connectNo">未连接</span>
					<span style="color: #d50000" v-if="connectError">已断开</span>
					<v-spacer></v-spacer>
					<v-btn title="最小化" small depressed text color="grey" @click="closeFn"><v-icon style="font-size: 30px">mdi-window-minimize</v-icon></v-btn>
				</v-card-actions>
				<v-card-text>
					<v-radio-group v-model="deviceType" row>
						<v-radio label="平板" value="pingban"></v-radio>
						<v-radio label="一体机" value="yitiji"></v-radio>
					</v-radio-group>
					<div class="connect-div">
						<div style="width: 100%; margin-right: 30px"><bit-input :disabled="connectOk" auto-grow label="联机编号" v-model="deviceNo"></bit-input></div>
						<v-btn v-if="connectOk" class="connect-btn mb-1 ml-2 mt-1" large color="error" @click="stopFn">终止</v-btn>
						<v-btn v-else class="connect-btn mb-1 ml-2 mt-1" large color="primary" @click="connectFn0">连接</v-btn>
					</div>
					<div class="content-div" v-if="connectOk">
						<div class="res-div">
							
						</div>
						<div class="btn-div">
							<v-btn class="connect-btn mb-1 ml-2 mt-1" large color="primary" @click="signature">签名</v-btn>
							<v-btn v-if="pageInfo == 'sign'" class="connect-btn mb-1 ml-2 mt-1" large color="#FFC795" @click="readSignImg">获取签字图片</v-btn>
							<v-btn class="connect-btn mb-1 ml-2 mt-1" large color="primary" @click="cardOCR">身份证</v-btn>
							<v-btn class="connect-btn mb-1 ml-2 mt-1" large color="primary" @click="bitKycFn">实名认证</v-btn>
						</div>
					</div>
				</v-card-text>
			</v-card>
		</v-dialog>
	</div>
</template>
<script>
import axios from 'axios';
import MachineCodeUtil from '@/pages/ext-device/MachineCodeUtil'
export default {
	name: 'externalDevices',
	props: {},
	data() {
		return {
			deviceType: "pingban",

			peripheralDialog: false,
			connectLoadingShow: false,
			connectState: '',
			websocket: null,
			deviceNo: '',
			//已连接
			connectOk: false,
			//已断开
			connectError: false,
			//未连接
			connectNo: true,

			//一体机-------------
            machineCode: '',
            ip: '',
            http: null,
            //当前页面
            pageInfo: 'index',
            //高拍仪信息
            cameraImg: '',
            cameraDeviceList: [],
            cameraPreviewSizeList: [],
            //签字版信息
            signImg: '',
		};
	},
    watch: {
        machineCode(val) {
            if(val){
                this.ip = MachineCodeUtil(val)
                if (this.ip) {
                    window.localStorage.setItem('ext-device-code', val)
                }
            }
        }
    },
	mounted() {},
	destroyed() {},
	methods: {
		//一体机↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
        //发送请求进入人脸对比页面
        goFaceComparePage() {
			return new Promise((resolve, reject) => {
				if (this.ip && this.machineCode) {
					this.http.get(this.getServerUrl('/device2/FaceCompare')).then(respData => {
						this.pageInfo = 'faceCompare'
						resolve();
					}).catch(err => {
						this.$message.error(err)
						reject()
					})
				} else {
					this.$message.error('请输入正确的连接码！')
					reject()
				}
			})
        },
        //人脸对比，获取图片对比结果
        readCompareInfo() {
			return new Promise((resolve, reject) => {
				if (this.ip && this.machineCode) {
					this.http.get(this.getServerUrl('/faceCompare')).then(respData => {
						this.pageInfo = 'faceCompare'
						resolve(respData);
					}).catch(err => {
						this.$message.error(err)
						reject(err)
					})
				} else {
					this.$message.error('请输入正确的连接码！')
					reject('请输入正确的连接码！')
				}
			})
        },
        //发送请求进入高拍仪页面
        goCameraPage() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/UVCCamera')).then(data => {
                    this.$message.info(data)
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //读取高拍仪第一张图片，回显
        readCameraImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/camera/getImg')).then(respData => {
                    this.cameraImg = this.base64ToUrl(respData.img)
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //高拍仪旋转预览图像
        rotateCameraImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/rotateCamera')).then(respData => {
                    this.$message.success("已旋转")
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //高拍仪 获取摄像头列表
        getCameraDeviceList() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/cameraList')).then(respData => {
                    this.$message.success("列表获取成功")
                    this.cameraDeviceList = respData.list;
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //高拍仪 设置使用的摄像头
        useOneCameraDevice(deviceName) {
            if (this.ip && this.machineCode) {
                //将deviceName中的 去除特殊字符
                deviceName = deviceName.replace(/\//g,'')
                this.http.get(this.getServerUrl('/useCamera/' + deviceName)).then(respData => {
                    this.$message.success("摄像头已切换")
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //高拍仪 获取摄像分辨率列表
        getCameraPreviewSizeList() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/cameraPreviewSizeList')).then(respData => {
                    this.$message.success("列表获取成功")
                    this.cameraPreviewSizeList = respData.list;
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //高拍仪 设置使用的摄像头分辨率
        useOneCameraPreviewSize(previewSize) {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/useCameraPreviewSize/' + previewSize)).then(respData => {
                    this.$message.success("摄像头分辨率已切换")
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //发送请求进入签字版页面
        goSignPage() {
			return new Promise((resolve, reject) => {
				if (this.ip && this.machineCode) {
					this.http.get(this.getServerUrl('/device2/sign')).then(respData => {
						this.pageInfo = 'sign'
						resolve();
					}).catch(err => {
						this.$message.error(err)
						reject()
					})
				} else {
					this.$message.error('请输入正确的连接码！')
					reject()
				}
			})
        },
        //读取签名图片，回显
        readSignImg() {
			return new Promise((resolve, reject) => {
				if (this.ip && this.machineCode) {
					this.http.get(this.getServerUrl('/signImg')).then(respData => {
						this.pageInfo = 'sign'
						resolve(respData);
					}).catch(err => {
						this.$message.error(err)
						reject(err)
					})
				} else {
					this.$message.error('请输入正确的连接码！')
					reject('请输入正确的连接码！')
				}
			})
        },
        //发送请求进入身份证读取页面
        goIDCardPage() {
			return new Promise((resolve, reject) => {
				if (this.ip && this.machineCode) {
					this.http.get(this.getServerUrl('/device2/IDCard')).then(respData => {
						this.pageInfo = 'IDCard'
						resolve();
					}).catch(err => {
						this.$message.error(err)
						reject()
					})
				} else {
					this.$message.error('请输入正确的连接码！')
					reject()
				}
			})
        },
        //读取身份信息，回显
        readIDCardInfo() {
			return new Promise((resolve, reject) => {
				if (this.ip && this.machineCode) {
					this.http.get(this.getServerUrl('/IDCardInfo')).then(respData => {
						this.pageInfo = 'IDCard'
						resolve(respData);
					}).catch(err => {
						this.$message.error(err)
						reject(err)
					})
				} else {
					this.$message.error('请输入正确的连接码！')
					reject('请输入正确的连接码！')
				}
			})
        },
        //发送请求进主页
        goIndexPage() {
			return new Promise((resolve, reject) => {
				if (this.ip && this.machineCode) {
					this.http.get(this.getServerUrl('/device2/index')).then(respData => {
						this.pageInfo = 'index'
						resolve();
					}).catch(err => {
						this.$message.error(err)
						reject()
					})
				} else {
					this.$message.error('请输入正确的连接码！')
					reject()
				}
			})
        },
        //验证app的可访问性
        testServer() {
            if (this.ip && this.machineCode) {
				this.connectLoadingShow = true;
					this.connectNo = true;
					this.connectError = false;
					this.connectOk = false;
                this.http.get(this.getServerUrl('/deviceInfo')).then(respData => {
					this.connectLoadingShow = false;
					this.connectNo = false;
					this.connectError = false;
					this.connectOk = true;
                    this.$message.info(respData)
                }).catch(err => {
					this.$message.error(err)
					this.connectLoadingShow = false;
					this.connectNo = false;
					this.connectError = true;
					this.connectOk = false;
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //拼接URL
        getServerUrl(url) {
            return `http://${this.ip}:8795${url}`
        },
        //将base64字符串转换位url
        base64ToUrl(base64, type = 'image/jpeg') {
            let imgBytes = window.atob(base64)
            let ab = new ArrayBuffer(imgBytes.length);
            // 生成视图（直接针对内存）：8位无符号整数，长度1个字节
            let ia = new Uint8Array(ab);

            for (let i = 0; i < imgBytes.length; i++) {
                ia[i] = imgBytes.charCodeAt(i);
            }

            return URL.createObjectURL(new Blob([ab], {
                type,
            }))
		},
		
		//签字组合
		async signYitiji(){
			await this.goIndexPage().then(async () => {
				await this.goSignPage().then(async () => {

				});
			});
		},
		//读取身份证组合
		async cardOCRYitiji(){
			await this.goIndexPage().then(async () => {
				await this.goIDCardPage().then(async () => {
					await this.readIDCardInfo().then(async (info) => {
						let info2 = info;
					});
				});
			});
		},
		//人脸识别组合
		async bitKycYitiji(){
			await this.goIndexPage().then(async () => {
				await this.goFaceComparePage().then(async () => {
					await this.readCompareInfo().then(async (info) => {
						let info2 = info;
					});
				});
			});
		},
		//一体机↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑


		//断开连接
		stopFn(){
			if(this.websocket){
				this.websocket.close();
			}
		},
		connectFn0(){
			if(this.deviceType == "pingban"){
				this.connectFn();
			}else{
				this.machineCode = JSON.parse(JSON.stringify(this.deviceNo));
				this.testServer();
			}
		},
		//连接设备
		connectFn() {
			if (this.deviceNo) {
				this.machineCode = JSON.parse(JSON.stringify(this.deviceNo));
				if ('WebSocket' in window) {
					this.connectLoadingShow = true;
					var websocketAddress = `ws://${this.deviceNo}:1818/`;
					const that = this;
					that.websocket = new WebSocket(websocketAddress, ['pad']);
					//连接发生错误的回调方法
					that.websocket.onerror = function() {
						that.connectLoadingShow = false;
						that.connectNo = true;
						that.connectError = false;
						that.connectOk = false;
						that.$message.error('连接错误,请重试!');
					};
					//连接成功建立的回调方法
					that.websocket.onopen = function(event) {
						that.connectLoadingShow = false;
						that.connectOk = true;
						that.connectNo = false;
						that.connectError = false;
						//连接成功发送token信息
						that.websocket.send(
							JSON.stringify({
								name: 'token',
								value: localStorage.getItem('isToken')
							})
						);
						that.$message.success('连接成功!');
					};
					//接收到消息的回调方法
					that.websocket.onmessage = function(event) {
						that.wsAccept(event.data);
						//根据event.data.name信息 执行具体操作 列如JSON.parse(event.data).name='signature' 返回签名信息
					};
					// 连接关闭的回调方法
					that.websocket.onclose = function() {
						that.connectLoadingShow = false;
						that.connectError = true;
						that.connectNo = false;
						that.connectOk = false;
						that.websocket.close();
						that.$message.warning('连接已断开!');
					};
					//监听窗口关闭事件，当窗口关闭时，主动去关闭websocket连接，防止连接还没断开就关闭窗口，server端会抛异常。
					window.onbeforeunload = function() {
						that.websocket.close();
					};
				} else {
					this.$confirm('本机不支持websocket服务,请更换.014MDX', [
						{
							text: '知道啦'
						}
					]);
				}
			} else {
				this.$message.warning('请输入联机编号!');
			}
		},
		//发送回消息
		wsSend(data) {
			if (this.websocket) {
				this.websocket.send(data);
			} else {
				//。。。
			}
		},
		//接收消息
		wsAccept(data) {
			console.log('接受到的消息：',data)
		},
		//打开
		openFn() {
			this.peripheralDialog = true;
		},
		//关闭
		closeFn() {
			this.peripheralDialog = false;
		},
		///////////////
		/////////////
		//签名
		async signature(uuid='123') {
			if(this.deviceType == "pingban"){//平板
				if (!window.cordova) {
					this.websocket.send(
						JSON.stringify({
							name: 'signature',//websocketServer执行事件依据
							uuid:uuid//序号
						})
					);
				}
			}else{
				this.signYitiji();
			}
		},
		//人脸识别
		async bitKycFn(name='bitKycFn',uuid='123',hddy={sfsmrz: 1},grInfo={grqch: '缪代旭',zjhm: '510311199505042334'}) {
			if(this.deviceType == "pingban"){//平板
				if (!window.cordova) {
					this.websocket.send(
						JSON.stringify({
							name: name,//websocketServer执行事件依据
							uudi:uuid,//序号
							hddy: hddy,//环境是否支持人脸识别
							grInfo: grInfo,//需要进行人脸识别的个人信息
						})
					);
				}
			}else{
				this.bitKycYitiji();
			}

		},
		//读取身份证
		async cardOCR(name='cardOCR',uuid='123') {
			if(this.deviceType == "pingban"){//平板
				if (!window.cordova) {
					this.websocket.send(
						JSON.stringify({
							name: name,//websocketServer执行事件依据
							uudi:uuid,//序号
						})
					);
				}
			}else{
				this.cardOCRYitiji();
			}
		},
		//二维码
		async shareCode(name='shareCode',uuid='123') {
			if (!window.cordova) {
				this.websocket.send(
					JSON.stringify({
						name: name,//websocketServer执行事件依据
						uudi:uuid,//序号
					})
				);
			}
		}
	},
    created() {
        this.http = axios.create()
        this.http.interceptors.request.use( config => {
            config.headers['Content-Type'] = 'text/plain'
            if(config.method === 'post'){
                config.data = JSON.stringify(config.data)
            }
            return config
        },error => {
            return Promise.reject(error)
        })
        this.http.interceptors.response.use(async response => {
            console.log(response)
            let res = response.data
            if (res.type == 'success') {
                console.log(res)
                return Promise.resolve(res.data);
            } else {
                console.log(res.msg)
                return Promise.reject(res.msg)
            }
        }, error => Promise.reject(error))
        this.machineCode = window.localStorage.getItem('ext-device-code')
    }
};
</script>
<style lang="scss" scoped>
.external-devices {
	position: fixed;
	left: 0;
	bottom: 100px;
	z-index: 4;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
}
.external-devices .logo {
	display: flex;
	justify-content: center;
	align-items: center;
	background-color: #ffa85b;
	color: #fff;
	width: 50px;
	height: 50px;
	border-radius: 2px;
	overflow: hidden;
	opacity: 0.65;
	position: relative;
	cursor: pointer;
	margin-top: 1px;
}
.external-devices .logo:hover {
	background-color: #ff9957;
}
.external-devices .logo > i {
	color: #fff;
	font-size: 35px;
}
.connect-loading {
	display: flex;
	justify-content: center;
	align-items: center;
	position: absolute;
	width: 100%;
	height: 100%;
	z-index: 1;
	background: rgba(0, 0, 0, 0.2);
}
.connect-div {
	display: flex;
	flex-wrap: nowrap;
	justify-content: center;
	align-items: center;
	width: 100%;
}
</style>
