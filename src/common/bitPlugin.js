/* eslint-disable */
import axios from 'axios';
import Vue from 'vue';
const storage = window.localStorage || localStorage;
const pluginsFn = (versionType) => {
	let plugins = {};
	//是否是小程序环境
	if (window.__wxjs_environment == 'miniprogram') {
		//人脸识别-小程序webview 
		plugins.bitKyc = async (kycObj) => {
			return new Promise((resolve, reject) => {
				// reject('小程序人脸识别暂未对接!')
				let isToken = ''
				let dqurl = window.location.href.split('#')[1]
				let versionType = window.baseConfig.versionType
				let ywbh = kycObj.ywbh ? kycObj.ywbh : ''
				Vue.prototype.$message.success(versionType)
				if (localStorage.getItem('isToken')) {
					isToken = localStorage.getItem('isToken')
				}
				Vue.prototype.$bit.wxface(kycObj, { isToken: isToken, dqurl: dqurl, versionType: versionType, ywbh: ywbh })
			})
		}
		//扫一扫-小程序webview 
		plugins.bitScan = async () => {
			return new Promise((resolve, reject) => {
				//通过接口 获取后台基本参数
				let dqurl = window.location.href.split('#')[0]
				Vue.prototype.$http.get(`/v2/business/sign?url=${dqurl}`).then(res => {
					Vue.prototype.$wx.config({
						debug: false,
						appId: res.appid,
						timestamp: res.timestamp, // 由后端生成
						nonceStr: res.noncestr, // 由后端生成
						signature: res.signature, // 由后端生成
						jsApiList: ['scanQRCode']
					})
					setTimeout(() => {
						Vue.prototype.$wx.ready(() => {
							Vue.prototype.$wx.scanQRCode({
								needResult: 1,
								scanType: ['qrCode', 'barCode'],
								success: res => {
									var result = res.resultStr; // 扫码成功后的结果
									console.log('scanQRCode', result);
									resolve({ result: result })
								},
								fail: err => {
									reject(err)
								}
							})
						})
					}, 300)
				})
			})
		}
		//分享-小程序webview 
		plugins.bitShare = async (shareObj) => {
			return new Promise(async (resolve, reject) => {
				let dqurl = window.location.href.split('#')[0]
				Vue.prototype.$http.get(`/v2/business/sign?url=${dqurl}`).then(res => {
					Vue.prototype.$wx.config({
						debug: false,
						appId: res.appid,
						timestamp: res.timestamp, // 由后端生成
						nonceStr: res.noncestr, // 由后端生成
						signature: res.signature, // 由后端生成
						jsApiList: ['updateAppMessageShareData']
					})
					setTimeout(() => {
						Vue.prototype.$wx.ready(() => {
							Vue.prototype.$wx.updateAppMessageShareData({
								title: '幸福智能-二维码', // 分享标题
								desc: '请进入幸福智能小程序,扫描此二维码', // 分享描述
								link: 'https://www.fangwinwin.com.cn/ii/#/', // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
								imgUrl: shareObj.imageUrl, // 分享图标
								success: res => {
									resolve('分享成功!')
								},
								fail: err => {
									reject('分享失败!')
								}
							})
						})
					}, 300)
				})
			});
		};
		//保存图片到本地相册-小程序webview(无直接分享好友功能提供)
		plugins.getPhoto = async (base64) => {
			console.log('getPhoto', base64)
			return new Promise((resolve, reject) => {
				Vue.prototype.$wx.miniProgram.postMessage({
					data: {
						imgData: base64, // 刚才拿到的base64 数据
					},
				});
				Vue.prototype.$wx.miniProgram.navigateBack({
					delta: 1
				}) //注意这里
				resolve('保存成功')
			})
		}
		//上传照片-小程序webview 
		plugins.wxChooseImage = async () => {
			return new Promise((resolve, reject) => {
				//通过接口 获取后台基本参数
				let dqurl = window.location.href.split('#')[0]
				Vue.prototype.$http.get(`/v2/business/sign?url=${dqurl}`).then(res => {
					Vue.prototype.$wx.config({
						debug: false,
						appId: res.appid,
						timestamp: res.timestamp, // 由后端生成
						nonceStr: res.noncestr, // 由后端生成
						signature: res.signature, // 由后端生成
						jsApiList: ['chooseImage', 'uploadImage', 'downloadImage', 'getLocalImgData']
					})
					setTimeout(() => {
						Vue.prototype.$wx.ready(() => {
							Vue.prototype.$wx.chooseImage({
								count: 1, // 默认9
								sizeType: ['original', 'compressed'], // 可以指定是原图还是压缩图，默认二者都有
								sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机，默认二者都有
								success: res1 => {
									var localIds = res1.localIds; // 返回选定照片的本地ID列表，localId可以作为img标签的src属性显示图片
									Vue.prototype.$wx.uploadImage({
										localId: localIds[0], // 需要上传的图片的本地ID，由chooseImage接口获得
										isShowProgressTips: 1, // 默认为1，显示进度提示
										success: res2 => {
											console.log('uploadImage', res2.serverId)

											var serverId = res2.serverId; // 返回图片的服务器端ID
											Vue.prototype.$wx.downloadImage({
												serverId: serverId, // 需要下载的图片的服务器端ID，由uploadImage接口获得
												isShowProgressTips: 1, // 默认为1，显示进度提示
												success: res3 => {
													var localId = res3.localId; // 返回图片下载后的本地ID
													Vue.prototype.$wx.getLocalImgData({
														localId: localId, // 图片的localID
														success: res4 => {
															var localData = res4.localData; // localData是图片的base64数据，可以用img标签显示
															if (localData.indexOf('data:image') == -1) {
																//判断是否有这样的头部
																localData = 'data:image/jpeg;base64,' + localData
															}
															localData = localData.replace(/\r|\n/g, '').replace('data:image/jgp', 'data:image/jpeg')
															resolve(localData)
														},
														fail: err4 => {
															reject(err4)
														}
													})
												},
												fail: err3 => {
													reject(err3)
												}
											})
										},
										fail: err2 => {
											reject(err2)
										}
									})
								},
								fail: err1 => {
									reject(err1)
								}
							})
						})
					}, 300)
				})
			})
		}
		function onBridgeReady(res) {
			WeixinJSBridge.invoke('getBrandWCPayRequest', {
				appId: 'wx826500d4df851e31', //公众号ID，由商户传入 需要后台接口返回 目前没有
				timeStamp: `${res.extendInfo.tiemStamp}`,
				nonceStr: res.extendInfo.randomStr,
				package: `prepay_id=${res.extendInfo.prepay_id}`,
				signType: 'RSA',
				paySign: res.extendInfo.paySign
			},
				function (response) {
					console.log('wxpay', response)
					return response
				})
		}
		//微信支付
		plugins.wxPay = async () => {
			return new Promise((resolve, reject) => {
				//创建订单-测试数据
				Vue.prototype.$http.post('/sfzj/member/topup', {
					openid: "onqKY5R1qcEqMG-bLQKlWK2whQv8",//由小程序传入openid到webview 需存储起来
					payType: "gr",
					vipLevel: {
						id: "1",
						je: 0.01,
						qx: "1年",
						yj: 99
					},
					yx: "544088599@qq.com"
				}).then(res => {
					if (typeof WeixinJSBridge == "undefined") {
						if (document.addEventListener) {
							document.addEventListener('WeixinJSBridgeReady', onBridgeReady, false);
						} else if (document.attachEvent) {
							document.attachEvent('WeixinJSBridgeReady', onBridgeReady);
							document.attachEvent('onWeixinJSBridgeReady', onBridgeReady);
						}
					} else {
						let response = onBridgeReady(res);
						if (response.err_msg == "get_brand_wcpay_request:ok") {
							// 使用以上方式判断前端返回,微信团队郑重提示：
							//res.err_msg将在用户支付成功后返回ok，但并不保证它绝对可靠。
							resolve('支付成功!')
						} else {
							reject('支付失败!')
						}
					}
				})
			})
		}
	} else {
		//亚马逊 cordova
		if (versionType.indexOf('体验区') != -1) {
			//人脸识别 
			//重庆市 移动端
			if (window.baseConfig.versionType.indexOf('重庆') != -1) {
				plugins.bitKyc = async (kycObj) => {
					return new Promise((resolve, reject) => {
						Vue.prototype.$http.get('/v2/business/paas/getToken').then(res => {
							if (window.axLib.AosFace) {
								new window.axLib.AosFace({
									token: res.access_token, // 获取paas token
									realName: kycObj.grqch, // 用户真实姓名
									idCardNo: kycObj.zjhm, // 身份证号码
									extra: {}, // [V1.1.0+]额外参数，可选参数，参与后端回调，
									callback: ({
										description,
										rncResult,
										rncCategory,
										rncType,
										rncTime,
										serialNo,
										extra,
									}) => {
										if (rncResult == 2) {
											let resobj = {
												msg: '活体核验成功'
											}
											resolve(resobj)

										} else {
											let resobj = {
												msg: description
											}
											reject(resobj)
										}
									},
								})
							} else {
								Vue.prototype.$confirm('AosFace不存在!', [{
									text: '知道了'
								}])
							}
						}).catch(err => {
							alert(err)
						})
					})
				}
			} else {
				plugins.bitKyc = async (kycObj) => {
					let kycObjData = { url: window.baseConfig.baseUrl + '/', ...kycObj }
					return new Promise((resolve, reject) => {
						if (window.cordova) {
							window.cordova.plugins.KYCPlugin.kyc(kycObjData, function (res) {
								console.log('kyc', res)
								let resobj = JSON.parse(res)
								if (resobj.type && resobj.type == 'success') {
									resobj.cameraImage = ''
									resobj.cameraImage = resobj.data.image.image_best
									//9.18 人脸识别通过不通过调接口存取状态 张永胜
									Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
										ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
										grqch: kycObj.grqch,
										zjhm: kycObj.zjhm,
										rzbd: 1,//1是通过 0是不通过
										cwyy: resobj
									}).then(res => {
										resolve(resobj)
									})
								} else {
									//9.18 人脸识别通过不通过调接口存取状态 张永胜
									Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
										ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
										grqch: kycObj.grqch,
										zjhm: kycObj.zjhm,
										rzbd: 0,//1是通过 0是不通过
										cwyy: resobj
									}).then(res => {
										//不直接提示json 提示msg
										// reject(resobj.msg);
										//后续改回来 提示msg
										reject(resobj)
									})
								}
							}, function (err) {
								//9.18 人脸识别通过不通过调接口存取状态 张永胜
								Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
									ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
									grqch: kycObj.grqch,
									zjhm: kycObj.zjhm,
									rzbd: 0,//1是通过 0是不通过
									cwyy: err
								}).then(res => {
									reject(err);
								})
							})
						} else {
							reject('cordova 不存在');
						}
					})
				};
			}
			//扫描
			plugins.bitScan = async () => {
				return new Promise((resolve, reject) => {
					if (window.cordova) {
						window.cordova.plugins.gizscanqrcode.scan({
							//全部参数
							baseColor: "#4e8dec", //(边框、按钮、导航栏等背景颜色，优先级最低，单独设置可覆盖)
							//bar
							// "title": "我是标题",              //(标题文字)
							barColor: "4e8dec", //(导航栏颜色)
							statusBarColor: "white", //(状态栏字体颜色 white为白，不填为默认)
							//describe string
							// "describe": "我是提示语",            //(提示用户文字，支持 \n 换行，多行文字需注意小屏幕设备适配问题)
							describeFontSize: "15", //(字体大小)
							describeLineSpacing: "8", //(行间距)
							describeColor: "ffffff", //(文字颜色)
							//scan border
							borderColor: "4e8dec", //(扫描框颜色)
							borderScale: "0.6", //(边框大小，0.1 ~ 1)
							//oose photo button
							choosePhotoEnable: "true", //(支持相册选取, 默认false)
							choosePhotoBtnTitle: "相册", //(选取按钮文字)
							choosePhotoBtnColor: "4e8dec", //(选取按钮颜色)
							//flashlight
							flashlightEnable: "true" //(支持手电筒, 默认false)
						}, res => {
							let url = JSON.parse(res);
							resolve(url)
						}, error => {
							let url = JSON.parse(error);
							if (url.result === "cancel") {
								return;
							} else {
								// alert('sm:' + error)
								// reject('扫描调取失败,请重试!')
								reject(`二维码不清晰,识别失败,请重试或从相册选取二维码识别!`)
							}
						}
						);
					} else {
						reject('此设备暂不支持')
					}
				})
			};
			//分享
			plugins.bitShare = async (shareObj) => {
				if (window.cordova) {
					window.plugins.socialsharing.share(null, null, shareObj.imageUrl, null)
				} else {
					Vue.prototype.$message.error('请在app中分享')
				}
			},
			//清除缓存
			plugins.bitCacheClear = async () => {
				return new Promise((resolve, reject) => {
					if (window.CacheClear) {
						window.CacheClear(res => {
							resolve(res);
						}, err => {
							reject(err);
						})
					} else {
						reject('window.CacheClear 不存在');
					}
				})
			}

		}
		//铜陵市 皖事通
		if (versionType.indexOf('铜陵') != -1 || versionType.indexOf('马鞍山') != -1) {
			//人脸识别-最新对接 202205015
			plugins.bitKyc = async (kycObj) => {
				// ios端引用方式
				// window.hydra=window.croods = require('../../public/jsSDK/wst_hydra_1.0.1').croods
				return new Promise((resolve, reject) => {
					if (localStorage.getItem('_wstToken')) {
						let objdata = {}
						objdata.token = localStorage.getItem('_wstToken')
						//如何是PC端需要使用人脸识别 需生成二维码 皖事通扫描二维码 暂不开放 不知道PC与皖事通的通信是如何进行的
						// if(Vue.prototype.$bit.deviceType=='PC'){
						// 	objdata.isApp=false
						// }
						Vue.prototype.$http.post('/wstRlsb/getFaceToken', objdata).then(res => {
							console.log(res)
							if (window.hydra) {
								window.hydra.customPlugin({
									action: 'WstFacePlugin.faceConfirmParams',
									params: { fvtoken: res.data.fvtoken, key: res.data.key },
									success: function (res1) {
										Vue.prototype.$http.post('/wstRlsb/accessCheck', {
											accessToken: res1.accessToken
										}, { errorHandle: false }).then(res2 => {
											if (res1.facePhoto) {
												res1.cameraImage = res1.facePhoto;//res1.facePhoto需要再申请备案
											}
											res1.msg = '活体核验成功';
											resolve(res1)
										}).catch(err2 => {
											Vue.prototype.$confirm(`人脸识别调用失败!accessToken:${res1.accessToken}`, [{
												text: '知道了'
											}])
										})
									},
									fail: function () {
										reject('活体核验失败!')
									}
								});
							} else {
								reject('hydra 不存在')
							}
						})
					} else {
						reject('_wstToken不存在!')
					}
					// if (window.croods) {
					// 	window.croods.customPlugin({
					// 		action: 'ALIFacePlugin.faceConfirmParam',
					// 		params: { name: kycObj.grqch, code: kycObj.zjhm },
					// 		success: function (res) {
					// 			if (res.flag + '' == 'true') {
					// 				res.msg = '活体核验成功';
					// 				resolve(res)
					// 			} else {
					// 				res.msg = '活体核验失败';
					// 				reject(res)
					// 			}
					// 		},
					// 		fail: function (msg) {
					// 			reject(msg)
					// 		}
					// 	});
					// } else {
					// 	reject('croods 不存在')
					// }
				})
			};
			//人脸识别-改为发送验证码 2021.08.06 缪代旭 皖事通人脸识别调用不起 改为发送验证码
			// plugins.bitKyc = async (kycObj) => {
			// 	return new Promise((resolve, reject) => {
			// 		Vue.prototype.$sendCode().then(res => {
			// 			if (res) {
			// 				let resobj = {
			// 					msg: '活体核验成功'
			// 				}
			// 				resolve(resobj)
			// 			}
			// 		})
			// 	})
			// };
			//获取电子证照-龙长红-20220523
			plugins.dzzz = async (CertificateType) => {
				return new Promise((resolve, reject) => {
					let grInfo = JSON.parse(localStorage.getItem('_userinfo'))
					Vue.prototype.$http.post('/adiAllPost/dsj-dzzz-wstUnAuthToken', {
						userNumber: grInfo.zjhm,
						userName: grInfo.grqch,
						CertificateType: CertificateType,
						wstLoginToken: localStorage.getItem('_wstToken') ? localStorage.getItem('_wstToken') : ''
					}).then(res => {
						if (window.hydra) {
							window.hydra.customPlugin({
								action: 'WstFacePlugin.faceConfirmParams',
								params: { fvtoken: res.fvtoken, key: res.key },
								success: function (res1) {
									Vue.prototype.$http.post('/wstRlsb/accessCheck', {
										accessToken: res1.accessToken
									}).then(res2 => {
										res1.fvtoken = res.fvtoken;
										res1.token = res.token;
										res1.msg = '活体核验成功'
										resolve(res1)
									})
								},
								fail: function () {
									reject('活体核验失败!')
								}
							});
						} else {
							reject('hydra 不存在')
						}
					})
				})
			}
			//铜陵-我的不动产查看不动产电子证照-龙长红-20221018
			plugins.myhouse = async (hdjdydm, bdcqzh) => {
				return new Promise((resolve, reject) => {
					let grInfo = JSON.parse(localStorage.getItem('_userinfo'))
					Vue.prototype.$http.post('/adiAllPost/dsj-dzzz-wstUnAuthToken-bdcqz', {
						name: grInfo.grqch,
						zjhm: grInfo.zjhm,
						bdcdyh: hdjdydm,
						bdcqzh: bdcqzh,
						wstLoginToken: localStorage.getItem('_wstToken') ? localStorage.getItem('_wstToken') : ''
					}).then(res => {
						if (window.hydra) {
							window.hydra.customPlugin({
								action: 'WstFacePlugin.faceConfirmParams',
								params: { fvtoken: res.fvtoken, key: res.key },
								success: function (res1) {
									Vue.prototype.$http.post('/wstRlsb/accessCheck', {
										accessToken: res1.accessToken
									}, { errorHandle: false }).then(res2 => {
										res1.fvtoken = res.fvtoken;
										res1.token = res.token;
										res1.msg = '活体核验成功'
										resolve(res1)
									}).catch(err2 => {
										Vue.prototype.$confirm(`人脸识别调用失败!accessToken:${res1.accessToken}`, [{
											text: '知道了'
										}])
									})
								},
								fail: function () {
									reject('活体核验失败!')
								}
							});
						} else {
							reject('hydra 不存在')
						}
					})
				})
			}
			//扫描
			plugins.bitScan = async () => {
				return new Promise((resolve, reject) => {
					if (window.croods) {
						// window.croods.scanQRCode({
						// 	success: function (res) {
						// 		res.text = res.result;
						// 		resolve(res);
						// 	},
						// 	fail: function (msg) {
						// 		reject(msg)
						// 	}
						// });
						croods.customPlugin({
							action: "ServicePermissionPlugin.scan",
							params: { reason: "获取扫一扫的信息" },
							success: function (res) {
								resolve({ text: res.scanContent, result: res.scanContent });
							},
							fail: function (msg) {
								reject(msg)
							}
						});
					} else {
						reject('croods 不存在')
					}
				})
			};
			//退出
			plugins.bitExit = async () => {
				if (window.croods) {
					window.croods.exit();
				}
			};
			//分享
			plugins.bitShare = async (shareObj) => {
				if (window.croods) {
					window.croods.customPlugin({
						action: 'AppSharePlugin.singlePictureShare',
						params: { imageUrl: shareObj.imageUrl, platformType: '1' },
						success: function (res) { },
						fail: function (err) { }
					});
				} else {
					Vue.prototype.$message.error('分享失败!')
				}
			}

		}
		//连云港市 我的连云港
		if (versionType.indexOf('连云港') != -1) {
			//苏服办
			let ua = navigator.userAgent
			if (ua.indexOf('hanweb') != -1) {
				//人脸识别
				plugins.bitKyc = async (kycObj) => {
					console.log('jszw_face')
					return new Promise((resolve, reject) => {
						let grInfo = JSON.parse(localStorage.getItem('_userinfo'));
						lightAppJssdk.face.authFaceCode({
							arg0: kycObj.grqch,
							arg1: kycObj.zjhm,
							arg2: grInfo.lxdh,
							success: data => {
								let facetoken = JSON.parse(JSON.parse(data).data).certify_token
								console.log(facetoken)
								if (facetoken) {
									lightAppJssdk.face.livenessFaceAuth({
										arg0: 'ythjydjns',
										arg1: facetoken,
										arg2: '1',
										success: function (data1) {
											console.log(data1)
											let returnObj = {}
											let returnCode = JSON.parse(data1).msg
											console.log(returnCode)
											if (returnCode == '000000') {
												returnObj.msg = '活体核验成功'
												resolve(data1)
											} else {
												reject('活体检测失败!')
											}
										},
										fail: function (err1) {
											reject('活体核验失败!')
										}
									})
								} else {
									reject('获取身份码失败!')
								}
							},
							fail: function (err) {
								reject('调取身份码失败!')
							}
						})
					})
				}
				//扫描
				plugins.bitScan = async () => {
					console.log('jszw_scan')
					return new Promise((resolve, reject) => {
						lightAppJssdk.device.scan({
							success: function (data) {
								console.log('scan', data)
								//成功回调
								resolve({ result: data })
							},
							fail: function (data) {
								//错误返回
								reject('扫码失败!')
							}
						});
					})
				}
				//分享
				plugins.bitShare = async (shareObj) => {
					var titleStr = "二维码分享";//标题，如果没有赋空值
					var contentStr = "请登录 盐城不动产服务系统 扫描此二维码!";//内容，如果没有赋空值
					var shareUrlStr = "";//分享的链接，如果没有赋空值
					var imageStr = shareObj.imageUrl;//图片的url地址,如果没有赋空值
					var dic = { "titleStr": titleStr, "contentStr": contentStr, "shareUrlStr": shareUrlStr, "imageStr": imageStr };
					return new Promise((resolve, reject) => {
						lightAppJssdk.util.share({
							arg: dic,
							success: function (data) {
								resolve('分享成功!')
							},
							fail: function (data) {
								reject('分享失败!')
							}
						});
					})
				}
				//上传图片
				plugins.uploadFile = async () => {
					return new Promise((resolve, reject) => {
						lightAppJssdk.media.chooseVideoAndPic({
							arg: '200kb',
							success: function (data) {
								//成功回调
								if (data.result) {
									//picPath 图片的路径，,数组类型 ***此处需要对图片数组进行转换base64 方便后续使用
									// resolve(data.picPath)
									let imgBase64Arr = []//base64文件 去掉头部
									var reader = new FileReader();
									if (data.picPath.length > 0) {
										data.picPath.forEach(v => {
											reader.onloadend = function (evt) {
												imgBase64Arr.push(evt.target.result.split(',')[1])// this is your Base64 string
											};
											reader.readAsDataURL(v);
										})
										resolve(imgBase64Arr)
									} else {
										reject('未选中/拍摄图片!')
									}
								} else {
									reject('文件选择失败!')
								}
							},
							fail: function (data) {
								//错误返回
								reject('相机/相册唤起失败!')
							}
						});
					})
				}
			} else {
				let js_sdk_lyg_config = { app_key: 'WDLYG_BDCDJJYSSYTHPT', version: 'V2.0.1' };
				//获取登录信息
				plugins.getUserInfo = async () => {
					return new Promise(async (resolve, reject) => {
						if (window.bridge) {
							window.bridge.call('BusinessApi.getUserInfo', js_sdk_lyg_config, (response) => {
								let res = JSON.parse(response);
								if (res.code == '0000') {
									resolve(res.data);
								} else {
									reject('获取个人信息失败!')
								}
							});
						} else {
							reject('dsbridge 不存在')
						}
					});
				};
				// 打开外部浏览器
				plugins.openInBrowseLyg = async (URL) => {
					return new Promise(async (resolve, reject) => {
						if (window.bridge) {
							let data = Object.assign(js_sdk_lyg_config, {
								data: {
									url: URL
								}
							});
							window.bridge.call('UIApi.openInBrowser', data, (response) => {
								let res = JSON.parse(response);
								if (res.code == '0000') {
									reject("跳转成功")
								} else {
									reject(`${res.msg}`);
								}
							});
						} else {
							reject('dsbridge 不存在')
						}
					});
				};
				// 返回上一级地 (页面层级返回，若是没有上层 URL 则关闭 webvie)
				plugins.goBackLyg = async () => {
					return new Promise(async (resolve, reject) => {
						if (window.bridge) {
							window.bridge.call('UIApi.goBack', js_sdk_lyg_config, (response) => {
								let res = JSON.parse(response);
								if (res.code == '0000') {
									resolve("返回成功");
								} else {
									reject(`${res.msg}`);
								}
							});
						} else {
							reject('dsbridge 不存在')
						}
					});
				};
				//人脸识别
				plugins.bitKyc = async (kycObj) => {
					return new Promise(async (resolve, reject) => {
						if (window.bridge) {
							let data = Object.assign(js_sdk_lyg_config, {
								data: {
									actualName: kycObj.grqch,
									cardId: kycObj.zjhm
								}
							});
							window.bridge.call('BusinessApi.doSuFaceLiving', js_sdk_lyg_config, (response) => {
								let res = JSON.parse(response);
								if (res.code == '0000') {
									if (res.data.authStatus === true || res.data.authStatus === 'true') {
										if (res.data.card_name == kycObj.grqch && res.data.card_id == kycObj.zjhm) {
											res.cameraImage = res.data.card_photo;
											res.msg = '活体核验成功';
											//9.18 人脸识别通过不通过调接口存取状态 张永胜
											Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
												ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
												grqch: kycObj.grqch,
												zjhm: kycObj.zjhm,
												rzbd: 1,//1是通过 0是不通过
												cwyy: res
											}).then(res1 => {
												resolve(res)
											})
										} else {
											res.msg = `活体核验失败,人员信息不一致!需要认证人员信息:${kycObj.grqch} ${kycObj.zjhm},已认证人员信息:${res.data.card_name} ${res.data.card_id}`;
											//9.18 人脸识别通过不通过调接口存取状态 张永胜
											Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
												ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
												grqch: kycObj.grqch,
												zjhm: kycObj.zjhm,
												rzbd: 0,//1是通过 0是不通过
												cwyy: res
											}).then(res1 => {
												reject(res)
											})
										}
									} else {
										res.msg = '活体核验失败';
										//9.18 人脸识别通过不通过调接口存取状态 张永胜
										Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
											ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
											grqch: kycObj.grqch,
											zjhm: kycObj.zjhm,
											rzbd: 0,//1是通过 0是不通过
											cwyy: res
										}).then(res1 => {
											reject(res)
										})
									}
								} else {
									//9.18 人脸识别通过不通过调接口存取状态 张永胜
									Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
										ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
										grqch: kycObj.grqch,
										zjhm: kycObj.zjhm,
										rzbd: 0,//1是通过 0是不通过
										cwyy: res
									}).then(res1 => {
										reject(`${res.msg}`);
									})
								}
							});
						} else {
							reject('dsbridge 不存在')
						}
					});
				};
				//扫描
				plugins.bitScan = async () => {
					return new Promise(async (resolve, reject) => {
						if (window.bridge) {
							window.bridge.call('FunctionApi.scan', js_sdk_lyg_config, (response) => {
								let res = JSON.parse(response);
								if (res.code == '0000') {
									resolve({ text: res.data.qrContent, result: res.data.qrContent });
								} else {
									reject(`${res.msg}`);
								}
							});
						} else {
							reject('dsbridge 不存在')
						}
					});
				};
				//分享
				plugins.bitShare = async (shareObj) => {
					return new Promise(async (resolve, reject) => {
						if (window.bridge) {
							let shareData = Object.assign(js_sdk_lyg_config, {
								data: {
									title: shareObj.title ? shareObj.title : '',
									text: shareObj.text ? shareObj.text : '',
									imgUrl: shareObj.imageUrl,
									siteUrl: shareObj.siteUrl ? shareObj.siteUrl : ''
								}
							});
							window.bridge.call('FunctionApi.startShare', shareData, (response) => { });
						} else {
							reject('dsbridge 不存在')
						}
					});
				};
				//打开web view
				plugins.bitWebView = async (toUrl) => {
					return new Promise(async (resolve, reject) => {
						if (window.bridge) {
							let webViewData = Object.assign(js_sdk_lyg_config, {
								data: {
									url: toUrl
								}
							});
							window.bridge.call('UIApi.newWebview', webViewData, (response) => {
								let res = JSON.parse(response);
								if (res.code == '0000') {
									resolve(res.msg);
								} else {
									alerts.alert(`${res.msg}`);
								}
							});
						} else {
							reject('dsbridge 不存在')
						}
					});
				}
			}
		}
		//盐城市 我的盐城
		if (versionType.indexOf('盐城') != -1) {
			//苏服办
			let ua = navigator.userAgent
			if (ua.indexOf('hanweb') != -1) {
				//人脸识别
				plugins.bitKyc = async (kycObj) => {
					console.log('jszw_face')
					return new Promise((resolve, reject) => {
						let grInfo = JSON.parse(localStorage.getItem('_userinfo'));
						lightAppJssdk.face.authFaceCode({
							arg0: kycObj.grqch,
							arg1: kycObj.zjhm,
							arg2: grInfo.lxdh,
							success: data => {
								let facetoken = JSON.parse(JSON.parse(data).data).certify_token
								console.log(facetoken)
								if (facetoken) {
									lightAppJssdk.face.livenessFaceAuth({
										arg0: 'ythjydjns',
										arg1: facetoken,
										arg2: '1',
										success: function (data1) {
											console.log(data1)
											let returnObj = {}
											let returnCode = JSON.parse(data1).retcode
											console.log(returnCode)
											if (returnCode == '000000') {
												returnObj.msg = '活体核验成功'
												resolve(returnObj)
											} else {
												reject('活体检测失败!')
											}
										},
										fail: function (err1) {
											reject('活体核验失败!')
										}
									})
								} else {
									reject('获取身份码失败!')
								}
							},
							fail: function (err) {
								reject('调取身份码失败!')
							}
						})
					})
				}
				//扫描
				plugins.bitScan = async () => {
					console.log('jszw_scan')
					return new Promise((resolve, reject) => {
						lightAppJssdk.device.scan({
							success: function (data) {
								console.log('scan', data)
								//成功回调
								resolve({ result: data })
							},
							fail: function (data) {
								//错误返回
								reject('扫码失败!')
							}
						});
					})
				}
				//分享
				plugins.bitShare = async (shareObj) => {
					var titleStr = "二维码分享";//标题，如果没有赋空值
					var contentStr = "请登录 盐城不动产服务系统 扫描此二维码!";//内容，如果没有赋空值
					var shareUrlStr = "";//分享的链接，如果没有赋空值
					var imageStr = shareObj.imageUrl;//图片的url地址,如果没有赋空值
					var dic = { "titleStr": titleStr, "contentStr": contentStr, "shareUrlStr": shareUrlStr, "imageStr": imageStr };
					return new Promise((resolve, reject) => {
						lightAppJssdk.util.share({
							arg: dic,
							success: function (data) {
								resolve('分享成功!')
							},
							fail: function (data) {
								reject('分享失败!')
							}
						});
					})
				}
				//上传图片
				plugins.uploadFile = async () => {
					return new Promise((resolve, reject) => {
						lightAppJssdk.media.chooseImage({
							arg: 'arg0',
							type: '1',
							success: function (data) {
								console.log('chooseImage', data)
								//成功回调
								if (data.result == 'true') {
									//picPath 图片的路径，,数组类型 ***此处需要对图片数组进行转换base64 方便后续使用
									// resolve(data.picPath)
									// let imgBase64Arr=[]//base64文件 去掉头部
									// var reader = new FileReader();
									if (data.picPath.length > 0) {
										try {
											// data.picPath.forEach(v=>{
											// 	reader.onloadend = function (evt) {
											// 		imgBase64Arr.push(evt.target.result.split(',')[1])// this is your Base64 string
											// 	};
											// 	reader.readAsDataURL(v);
											// })
											resolve(data.picPath)
										} catch (err) {
											console.log(123, err)
										}
									} else {
										reject('未选中/拍摄图片!')
									}
								} else {
									reject('文件选择失败!')
								}
							},
							fail: function (data) {
								//错误返回
								reject('相机/相册唤起失败!')
							}
						});
					})
				}
				//打开新的window并隐藏导航栏
				plugins.newWindowHide = async (url) => {
					return new Promise((resolve, reject) => {
						lightAppJssdk.navigation.hide({
							url: url,
							success: (data) => {
								resolve(data)
							},
							fail: (err) => {
								reject(err)
							}
						})
					})
				}
				//打开新的window并显示导航栏
				plugins.newWindowShow = async (url, title) => {
					return new Promise((resolve, reject) => {
						lightAppJssdk.navigation.show({
							url: url,
							title: title,
							isgoback: '0',
							success: (data) => {
								resolve(data)
							},
							fail: (err) => {
								reject(err)
							}
						})
					})
				}
			} else {
				//我的盐城	
				let APPID = '9defdb75a1504f7390ff07c5ac180915';//政企号appid
				let form = new FormData();
				form.append('appId', APPID);
				form.append('DLSHI', window.dlshi ? window.dlshi : '');
				form.append('DLQX', window.dlqx ? window.dlqx : '');
				fetch(window.baseConfig.baseUrl + '/yancheng/getInitCode', {
					method: 'POST',
					body: form
				})
					.then(res => {
						return res.json();
					})
					.then(data => {
						// alert("0000");
						// alert(JSON.stringify(data));
						let initCode = data.data.initCode;
						sc.config({
							debug: false, // 是否开启调试模式,调用的所有 api 的返回值会在客户端 alert 出来
							appId: '9defdb75a1504f7390ff07c5ac180915', // 在统一 APP 开放平台服务器申请的 appId
							initCode
						});
						sc.ready(() => {
							//人脸识别
							plugins.bitKyc = async (kycObj) => {
								let Base64 = require('js-base64').Base64
								let data = {};
								data.appId = APPID;
								//手机号码
								data.mobileNo = Base64.encode(JSON.parse(storage.getItem('_userinfo')).lxdh)
								return new Promise(async (resolve, reject) => {
									// 人脸识别
									if (sc.isYCSMT()) {//我的盐城平台
										sc.faceCheck(
											{
												appId: APPID // 政企号appid
											}, (res) => {
												const CODE = {
													// 有效期内，⽆需拉起
													VALID_TIME: 1,
													// 成功调起⼈脸核验
													SUCCESS: 0,
													// 调起⼈脸核验失败
													FAILED: -1,
													// API不⽀持
													NOT_SUPPORT: -2
												}
												if (res.code === CODE.SUCCESS) {// ⼈脸核验成功
													//获取人脸认证图片
													//9.18 人脸识别通过不通过调接口存取状态 张永胜
													Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
														ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
														grqch: kycObj.grqch,
														zjhm: kycObj.zjhm,
														rzbd: 1,//1是通过 0是不通过
														cwyy: res
													}).then(res1 => {
														if (data.mobileNo) {
															axios.post('https://app.myyancheng.com.cn/api/platform/faceSecondCheck/getFacePic', data)
																.then((res2) => {
																	res.cameraImage = "";
																	res.msg = '活体核验成功';
																	if (res2.data) {
																		//响应成功
																		if (res2.data.code == '200') {
																			if (res2.data.data) {
																				if (res2.data.data.base64Image) {
																					res.cameraImage = res2.data.data.base64Image;
																					resolve(res)
																				} else {
																					reject('4.4.base64Image不存在!请重试')
																				}
																			} else {
																				reject('3.3.data不能为null!请重试')
																			}
																		}
																		else {
																			reject('2.2.' + res2.data.msg + '/' + data.mobileNo)
																		}
																	} else {
																		reject('1.1.实名认证截图调用失败!请重试')
																	}
																})
																.catch((error) => {
																	reject(error)
																});
														} else {
															reject('1.0.手机号获取失败' + '/' + data.mobileNo)
														}
													})
												} else if (res.code === CODE.VALID_TIME) {// 已⼈脸核验，且在有效期内
													//9.18 人脸识别通过不通过调接口存取状态 张永胜
													Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
														ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
														grqch: kycObj.grqch,
														zjhm: kycObj.zjhm,
														rzbd: 1,//1是通过 0是不通过
														cwyy: res
													}).then(res1 => {
														if (data.mobileNo) {
															//获取人脸认证图片
															axios.post('https://app.myyancheng.com.cn/api/platform/faceSecondCheck/getFacePic', data)
																.then((res2) => {
																	res.cameraImage = "";
																	res.msg = '活体核验成功';
																	if (res2.data) {
																		//响应成功
																		if (res2.data.code == '200') {
																			if (res2.data.data) {
																				if (res2.data.data.base64Image) {
																					res.cameraImage = res2.data.data.base64Image;
																					resolve(res)
																				} else {
																					reject('4-4.base64Image不存在!请重试')
																				}
																			} else {
																				reject('3-3.data不能为null!请重试')
																			}
																		}
																		else {
																			reject('2-2.' + res2.data.msg + '/' + data.mobileNo)
																		}
																	} else {
																		reject('1-1.实名认证截图调用失败!请重试')
																	}
																})
																.catch((error) => {
																	reject(error)
																});
														} else {
															reject('1-0.手机号获取失败' + '/' + data.mobileNo)
														}
													})
												} else {
													// 其他情况
													let msg = '活体核验失败';
													//9.18 人脸识别通过不通过调接口存取状态 张永胜
													Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
														ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
														grqch: kycObj.grqch,
														zjhm: kycObj.zjhm,
														rzbd: 0,//1是通过 0是不通过
														cwyy: res
													}).then(res1 => {
														reject(msg)
													})
												}
											}
										)
									} else {
										//其他平台
										reject("请从'我的盐城APP'进入")
									}

								});
							};
							//扫描
							plugins.bitScan = async () => {
								return new Promise(async (resolve, reject) => {
									if (sc.isYCSMT()) {//我的盐城平台
										sc.qrCode(function (res) {
											if (res.code === 0) {
												// 成功
												resolve({ text: res.data.scanString, result: res.data.scanString });
											} else {
												// 失败
												reject(`二维码解析失败,请扫码重试:${JSON.stringify(res)}`);
											}
										});
									} else {
										//其他平台
										reject("请从'我的盐城APP'进入")
									}
								});
							};
							//分享
							plugins.bitShare = async (shareObj) => {
								return new Promise(async (resolve, reject) => {
									if (sc.isYCSMT()) {//我的盐城平台
										sc.share(
											{
												image: shareObj.imageUrl,
												title: '二维码分享',
												content: "请登录 不动产服务系统 扫描此二维码!",
												shareUrl: shareObj.imageUrl
											},
											function (res) {
												if (res.code === 0) {
													// 成功
												} else {
													reject(res.data);
												}
											}
										);
									} else {
										//其他平台
										reject("请从'我的盐城APP'进入")
									}

								});
							};
							//上传图片
							plugins.uploadFile = async () => {
								return new Promise(async (resolve, reject) => {
									if (sc.isYCSMT()) {//我的盐城平台
										//判断苹果还是安卓 
										let u = navigator.userAgent;
										let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
										let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
										if (isIOS) {
											sc.iOSChooseImage({
												count: 9,
												sizeType: ['original'],
												sourceType: ['album', 'camera']
											},
												function (res) {
													if (res.data) {
														resolve(res.data)
													} else {
														reject('调用失败')
													}
												}
											)
										} else {
											sc.chooseImage({
												count: 9,
												sizeType: ['original'],
												sourceType: ['album', 'camera']
											},
												function (res) {
													if (res.data) {
														resolve(res.data)
													} else {
														reject('调用失败')
													}
												}
											)
										}
									} else {
										//其他平台
										reject("请从'我的盐城APP'进入")
									}
								})
							}
						})
						sc.error(response => {
							Vue.prototype.$message.error(response)
						});
					})
					.catch(err => {
						Vue.prototype.$confirm('config获取出错,请稍后在试', [
							{
								text: '知道了',
								onPress: () => {
									sc.close(); //退出当前 WebView
								}
							}
						]);
					});
			}
		}
		//北海市 珠海E登
		// if (versionType.indexOf('北海') != -1) {
		// 	//扫描
		// 	plugins.bitScan = async () => {
		// 		return new Promise(async (resolve, reject) => {
		// 			window.qrCodeScanCallBack = function (result) {
		// 				let url = {
		// 					result: result
		// 				}
		// 				resolve(url)
		// 			}
		// 			if (typeof openQRScan !== "undefined") {
		// 				return openQRScan()
		// 			}
		// 			else if (typeof androidjs !== "undefined") {
		// 				return androidjs.openQRScan()
		// 			}
		// 		});
		// 	};
		// 	//相机功能
		// 	plugins.camera = async () => {
		// 		return new Promise(async (resolve, reject) => {
		// 			window.albumCallback = function (base64) {//单张上传 
		// 				let base = "data:image/jpeg;base64," + base64;
		// 				resolve(base)
		// 			};
		// 			if (typeof opencamera !== "undefined") {
		// 				opencamera('albumCallback');
		// 			} else if (typeof androidjs !== "undefined") {
		// 				androidjs.opencamera('albumCallback');
		// 			}
		// 		})
		// 	};
		// 	//相册功能
		// 	plugins.album = async () => {
		// 		return new Promise(async (resolve, reject) => {
		// 			window.parent.albumArrayCallback = function (base64Array) {//多张上传 
		// 				$scope.base64Array = JSON.parse(base64Array);
		// 				if ($scope.base64Array.length === 0) {
		// 					funcService.goToast("未选择照片");
		// 					return;
		// 				}
		// 				resolve($scope.base64Array)
		// 			};
		// 			if (typeof openalbum !== "undefined") {
		// 				openalbum('albumArrayCallback');
		// 			} else if (typeof androidjs !== "undefined") {
		// 				androidjs.openalbum('albumArrayCallback');
		// 			}
		// 		})
		// 	}
		// 	//人脸识别
		// 	plugins.bitKyc = async (kycObj) => {
		// 		let certName = kycObj.grqch
		// 		let certNo = kycObj.zjhm
		// 		let AuthStyleTips = '网签备案'
		// 		return new Promise((resolve, reject) => {
		// 			window.openZFBCreditCallback = function (result) {
		// 				//1识别成功 0识别失败
		// 				let resobj = JSON.parse(result)
		// 				if (resobj.StateCode == 1) {
		// 					resobj.msg = '活体核验成功'
		// 					//9.18 人脸识别通过不通过调接口存取状态 张永胜
		// 					Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
		// 						ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
		// 						grqch: kycObj.grqch,
		// 						zjhm: kycObj.zjhm,
		// 						rzbd: 1,//1是通过 0是不通过
		// 						cwyy: resobj
		// 					}).then(res1 => {
		// 						resolve(resobj)
		// 					})
		// 				}
		// 				else if (resobj.StateCode == 0) {
		// 					// Vue.prototype.$message.error(resobj.Message)
		// 					resobj.msg = '活体核验失败'
		// 					//9.18 人脸识别通过不通过调接口存取状态 张永胜
		// 					Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
		// 						ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
		// 						grqch: kycObj.grqch,
		// 						zjhm: kycObj.zjhm,
		// 						rzbd: 0,//1是通过 0是不通过
		// 						cwyy: resobj
		// 					}).then(res1 => {
		// 						reject(resobj.msg)
		// 					})
		// 				}
		// 			}
		// 			if (typeof openZFBCredit !== 'undefined') {
		// 				return openZFBCredit(certName, certNo, AuthStyleTips)
		// 			}
		// 			else if (typeof androidjs !== "undefined") {
		// 				return androidjs.openZFBCredit(certName, certNo, AuthStyleTips)
		// 			}
		// 		})
		// 	}

		// }
		//北海市 智桂通
		if (versionType.indexOf('北海') != -1) {
			//扫描
			plugins.bitScan = async () => {
				return new Promise(async (resolve, reject) => {
					croods.customPlugin({
						action: 'QRCodePlugin.scanCode',
						params: {
							scanType: "1"
						},
						success: function (res) {
							console.log(res.result)
							resolve({ text: res.result, result: res.result });
						},
						fail: function (msg) {
							reject(msg)
						},
					})
				});
			};
			//相机功能
			plugins.camera = async () => {
				return new Promise(async (resolve, reject) => {
					croods.customPlugin({
						action: "ServicePermissionPlugin.uploadMaterial",
						params: {
							reason: "获取相机/相册权限",
							imgCount: "",
							uploadTitle: "",
							uploadType: "4",
							quality: ""
						},
						success: function (res) {
							if (res.flag) {
								resolve(res.files)
							}
						},
						fail: function (msg) {
							reject(msg)
						}
					});
				})
			};
			//人脸识别
			plugins.bitKyc = async (kycObj) => {
				let certName = kycObj.grqch
				let certNo = kycObj.zjhm
				return new Promise((resolve, reject) => {
					Vue.prototype.$http.post('/beihai/zgt/faceCertify', {
						userName: certName,
						cardNo: certNo
					}).then(res => {
						if (res.certifyUrl) {
							croods.customPlugin({
								action: 'ALIFacePlugin.aliFaceVerify',
								params: {
									certifyUrl: res.certifyUrl,
									certifyId: res.certifyId
								},
								success: function (res) {
									if (JSON.parse(res.flag)) {
										console.log('认证成功');//返回则人脸认证成功
										let resobj = {}
										resobj.msg = '活体核验成功'
										//9.18 人脸识别通过不通过调接口存取状态 张永胜
										Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
											ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
											grqch: kycObj.grqch,
											zjhm: kycObj.zjhm,
											rzbd: 1,//1是通过 0是不通过
											cwyy: res.flag
										}).then(res1 => {
											resolve(resobj)
										})
									}
								},
								fail: function (msg) {
									//9.18 人脸识别通过不通过调接口存取状态 张永胜
									Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
										ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
										grqch: kycObj.grqch,
										zjhm: kycObj.zjhm,
										rzbd: 0,//1是通过 0是不通过
										cwyy: msg
									}).then(res1 => {
										reject(msg)
									})
								}
							})
						}
					})
				})
			}
			//分享
			plugins.bitShare = async (shareObj) => {
				let contentUrl=shareObj.imageUrl.split('?content=')[1]
				return new Promise((resolve, reject) => {
					croods.customPlugin({
						action: 'AppSharePlugin.share',
						params: {
							platform: 'Wechat',
							title: '二维码分享',
							url: contentUrl,
							text: '请登录智桂通APP扫描此二维码',
							imageUrl: shareObj.imageUrl
						},
						success: function (res) {
							resolve('分享成功')
						},
						fail: function (msg) {
							reject(msg)
						}
					})
				})
			};

		}
		//重庆市 PC端
		if (versionType.indexOf('重庆') != -1) {
			//PC还是移动端
			let userAgentInfo = navigator.userAgent;
			let Agents = ["Android", "webOS", "iPhone", "iPod", "iPad", "BlackBerry", "SymbianOS", "Windows Phone"];
			let flag = true;
			Agents.forEach(val => {
				if (userAgentInfo.indexOf(val) != -1) {
					flag = false;
				}
			})
			const deviceType = flag ? "PC" : "Mobile";
			if (deviceType == 'PC') {
				plugins.bitKyc = async (kycObj) => {
					return new Promise((resolve, reject) => {
						//重庆人脸识别组件
						Vue.prototype.$cqface(kycObj).then(res => {
							//人脸识别通过
							if (res.rncResult == 2) {
								let resobj = {
									msg: '活体核验成功'
								}
								//9.18 人脸识别通过不通过调接口存取状态 张永胜
								Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
									ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
									grqch: kycObj.grqch,
									zjhm: kycObj.zjhm,
									rzbd: 1,//1是通过 0是不通过
									cwyy: res.description
								}).then(res => {
									resolve(resobj)
								})
							} else {
								let resobj = {
									msg: res.description
								}
								//9.18 人脸识别通过不通过调接口存取状态 张永胜
								Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
									ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
									grqch: kycObj.grqch,
									zjhm: kycObj.zjhm,
									rzbd: 0,//1是通过 0是不通过
									cwyy: res.description
								}).then(res => {
									reject(resobj)
								})
							}
						}).catch(err => {
							alert(err)
						})
					})
				};
			} else {
				if (localStorage.getItem('isYKB')) {
					plugins.bitKyc = async (kycObj) => {
						window.kycObj = kycObj
						Vue.prototype.$loading.show()
						return new Promise((resolve, reject) => {
							let obj = {
								Info: kycObj.grqch + '^' + kycObj.zjhm,
								brush_number: 2
							}
							let timer = setTimeout(() => {
								let resobj1 = {
									msg: '活体核验失败'
								}
								Vue.prototype.$loading.hide()
								reject(resobj1)
							}, 20000);
							var u = navigator.userAgent, app = navigator.appVersion;
							var isAndroid = u.indexOf("Android") > -1 || u.indexOf("Linux") > -1;
							//android终端或者uc浏览器器
							var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);
							//ios终端
							if (isiOS) {
								window.webkit.messageHandlers.LiveFace.postMessage(obj.Info)
							} else {
								javascript: android.LiveFaceNumber(obj)
							}
							window.LiveFaceResult = (str) => {
								Vue.prototype.$loading.hide()
								clearInterval(timer)
								let resobj = {
									msg: '活体核验成功'
								}
								let resobj1 = {
									msg: '活体核验失败'
								}
								if (str == (kycObj.grqch + '^' + kycObj.zjhm)) {
									resolve(resobj)
								} else {
									reject(resobj1)
								}
							}
						})
					}
					//分享
					plugins.bitShare = async (shareObj) => {
						return new Promise(async (resolve, reject) => {
							let obj = {
								picUrl: shareObj.imageUrl,
								desc: "请登录 不动产服务系统 扫描此二维码!"
							}
							var u = navigator.userAgent, app = navigator.appVersion;
							var isAndroid = u.indexOf("Android") > -1 || u.indexOf("Linux") > -1;
							//android终端或者uc浏览器器
							var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);
							//ios终端 
							if (isiOS) {
								window.webkit.messageHandlers.ShareImageToThirdAppWithUrl.postMessage(JSON.stringify(obj))
							} else {
								javascript: android.ShareImageToThirdAppWithUrl(JSON.stringify(obj))
							}
						});
					};
				} else {
					plugins.bitKyc = async (kycObj) => {
						return new Promise((resolve, reject) => {
							Vue.prototype.$http.get('/v2/business/paas/getToken').then(res => {
								if (window.axLib.AosFace) {
									new window.axLib.AosFace({
										token: res.access_token, // 获取paas token
										realName: kycObj.grqch, // 用户真实姓名
										idCardNo: kycObj.zjhm, // 身份证号码
										extra: {}, // [V1.1.0+]额外参数，可选参数，参与后端回调，
										callback: ({
											description,
											rncResult,
											rncCategory,
											rncType,
											rncTime,
											serialNo,
											extra,
										}) => {
											if (rncResult == 2) {
												let resobj = {
													msg: '活体核验成功'
												}
												resolve(resobj)

											} else {
												let resobj = {
													msg: description
												}
												reject(resobj)
											}
										},
									})
								} else {
									Vue.prototype.$confirm('AosFace不存在!', [{
										text: '知道了'
									}])
								}
							}).catch(err => {
								alert(err)
							})
						})
					}
				}
			}
		}
		//邢台市 便利邢
		if (versionType.indexOf('邢台') != -1) {
			//人脸识别
			plugins.bitKyc = async (kycObj) => {
				return new Promise((resolve, reject) => {
					Vue.prototype.$bridge.callhandler("getFace", { name: kycObj.grqch, idCard: kycObj.zjhm }, (data) => {
						//识别成功
						let resobj = JSON.parse(data)
						if (resobj.code == 1) {
							resobj.msg = '活体核验成功'
							//9.18 人脸识别通过不通过调接口存取状态 张永胜
							Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
								ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
								grqch: kycObj.grqch,
								zjhm: kycObj.zjhm,
								rzbd: 1,//1是通过 0是不通过
								cwyy: resobj
							}).then(res1 => {
								resolve(resobj)
							})
						} else if (resobj.code == 0) {
							resobj.msg = '活体核验失败'
							//9.18 人脸识别通过不通过调接口存取状态 张永胜
							Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {
								ywbh: kycObj.ywbh ? kycObj.ywbh : '1001',
								grqch: kycObj.grqch,
								zjhm: kycObj.zjhm,
								rzbd: 0,//1是通过 0是不通过
								cwyy: resobj
							}).then(res1 => {
								reject(resobj.msg)
							})
						}
					})
				})
			};
			//扫码
			plugins.bitScan = async () => {
				return new Promise((resolve, reject) => {
					Vue.prototype.$bridge.callhandler("getScan", {}, (data) => {
						let url = {
							result: data
						}
						resolve(url)
					})
				})
			};
			//上传图片(由于不支持相册多选 暂用H5上传)
			// plugins.uploadFile = async () => {
			// 	return new Promise((resolve,reject)=>{
			// 		Vue.prototype.$bridge.callhandler("getCameraRoll",{},(data) => {
			// 			let base = "data:image/jpeg;base64," + data;
			// 			resolve(base)
			// 		})
			// 	})
			// }
			// 保存图片到本地相册(邢台app没有分享功能,所以用保存到本地相册代替)
			plugins.getPhoto = async (base64) => {
				return new Promise((resolve, reject) => {
					Vue.prototype.$bridge.callhandler("getSaveToAlbum", { imageurl: base64 }, (data) => {
						resolve('保存成功')
					})
				})
			}
		}
		//清除缓存
		plugins.bitCacheClear = () => {
			return new Promise((resolve, reject) => {
				if (window.CacheClear) {
					window.CacheClear(res => {
						resolve(res);
					}, err => {
						reject(err);
					})
				} else {
					reject('window.CacheClear 不存在');
				}
			})
		}
	}
	window.bitPlugins = plugins
};

export default pluginsFn;
