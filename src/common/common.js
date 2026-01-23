//公共的方法 挂载VUE $bit
import Router from '@/router/router.js';
import Vue from 'vue';
import pluginsFn from '@/common/bitPlugin.js';
import $ from 'jquery'

import modulesConfig from '@/common/modulesConfig.js';
import { queryContractValidate } from '@/apis/ctt-ht';
import { updateExportYb, updateContractContentTb, updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
const sessionVar = window.sessionStorage || sessionStorage;
const storageVar = window.localStorage || localStorage;

Vue.prototype.$bitEventBus = new Vue()

const session = {
	clear: ( ) => {
		let notClearNames = [ 'lastCity', 'tempSelectList', 'amapLocation' ,'_wstToken'];
		let notClearKeyValues = [ ];
		for ( let i = 0; notClearNames.length > i; i++ ) { //取出不清空的对象名和值
			let keyValue = {};
			keyValue.key = notClearNames[ i ];
			keyValue.value = sessionVar.getItem( notClearNames[ i ] );
			notClearKeyValues.push( keyValue );
		}
		sessionVar.clear( );
		for ( let i = 0; notClearKeyValues.length > i; i++ ) { //存入不清空的对象名和值
			sessionVar.setItem( notClearKeyValues[ i ].key, notClearKeyValues[ i ].value );
		}
	},
	clearAll: ( ) => {
		sessionVar.clear( );
	},
	setItem: ( key, val ) => {
		sessionVar.setItem( key, val );
	},
	getItem: ( key ) => {
		return sessionVar.getItem( key );
	},
	removeItem: ( key ) => {
		sessionVar.removeItem( key );
	}
}

const storage = {
	clear:  ( ) => {
		let notClearNames = [ 'lastCity', 'tempSelectList', 'amapLocation', 'noSaveInfo', 'panduandfq' ,'_wstToken'];
		let notClearKeyValues = [ ];
		for ( let i = 0; notClearNames.length > i; i++ ) { //取出不清空的对象名和值
			let keyValue = {};
			keyValue.key = notClearNames[ i ];
			keyValue.value = storageVar.getItem( notClearNames[ i ] );
			notClearKeyValues.push( keyValue );
		}
		storageVar.clear( );
		for ( let i = 0; notClearKeyValues.length > i; i++ ) { //存入不清空的对象名和值
			storageVar.setItem( notClearKeyValues[ i ].key, notClearKeyValues[ i ].value );
		}
	},
	clearAll: ( ) => {
		storageVar.clear( );
	},
	setItem: ( key, val ) => {
		storageVar.setItem( key, val );
	},
	getItem: ( key ) => {
		return storageVar.getItem( key );
	},
	removeItem: ( key ) => {
		storageVar.removeItem( key );
	}
}


const sm2EncryptionFn = ( str ) => {
    var startDate = new Date();
   
	/*eslint-disable*/
	try {
		//let sm2Pubkey = session.getItem('sm2Pubkey');
		let sm2Pubkey = '04d91a24a5239d6bd78068f8876f94153f64751d79c5135bca90da451bd425e23520a6e2ed9392b55c2fd0597820fae8e577c8f9cad79230cc92088c899342bc9f';
		if ( sm2Encrypt ) {
			var endDate = new Date();
			var time = (endDate-startDate)/1000 
			console.log('接口加密时间:'+time)
			return sm2Encrypt( str, sm2Pubkey, 1 );
			//return str;
		} else {
			return str;
		}
	} catch ( e ) {
		return str
	}

}
window.sm2EncryptionFn = sm2EncryptionFn;

//PC还是移动端
let userAgentInfo = navigator.userAgent;
let Agents = [ "Android", "webOS", "iPhone", "iPod", "iPad", "BlackBerry", "SymbianOS", "Windows Phone" ];
let flag = true;
Agents.forEach( val => {
	if ( userAgentInfo.indexOf( val ) != -1 ) {
		flag = false;
	}
} )
const deviceType = flag ? "PC" : "Mobile";

//定位
const geolocation = async ( ) => {
	return new Promise( ( resolve, reject ) => {
		let baiduMapGeolocation = new window.BMap.Geolocation( );
		let baiduMapLocalCity = new window.BMap.LocalCity( );
		if ( baiduMapGeolocation ) {
			baiduMapGeolocation.getCurrentPosition( ( r ) => {
				if ( r && r.address && r.address.province && r.address.city ) {
					window.bitGeolocation = '' + r.address.city;
					resolve( window.bitGeolocation );
				} else {
					baiduMapLocalCity.get( r => {
						window.bitGeolocation = r.name;
						resolve( window.bitGeolocation );
					} )
				}

			} )
		} else {
			reject( '位置获取失败2!' )
		}
	} )
}

//返回证件图片url
const returnImgUrl = ( img ) => {
	let url = img.zjlj;
	if (!window.baseConfig.isapp) {
		//根据文件夹名 images截取
		let a = window.baseConfig.baseUrl.split('ii-ui')[0] + 'images' + url.split('/images')[1];
		return a
	}
	else if ( url ) {
		if ( url.indexOf( 'http' ) == 0 ) {
			return url;
		} else {
			console.log( window.baseConfig.baseUrl + '/file/download?id=' + img.wjxh )
			return window.baseConfig.baseUrl + '/file/download?id=' + img.wjxh;
		}
	} else {
		return url;
	}
}
//身份证读卡器
const sfzduka = (versionType,dkms='居民身份证') =>{
	return new Promise((resolve,reject)=>{
		if(versionType.indexOf('延安')!=-1){
			if(dkms=='居民身份证'){
				$.ajax({
					"url": "http://localhost:8099/?cmd=readcardnomal&charset=utf8",
					"type": "get",
					"cache": false,
					"dataType": "jsonp",
					"jsonp": "callback",
					success: function (data) {
						if(data.resultFlag==0){
							let peopleInfo={
								value:{
									dz:data.resultContent.certAddress,
									grqch:data.resultContent.partyName,
									zjhm:data.resultContent.certNumber,
									zjlb:'居民身份证'
								}
							}
							resolve(peopleInfo)
						}else{
							reject('读卡失败,请检查设备或手动录入!')
						}
					},
					complete: function () {
		
					},
					error: function (err) {
						reject('读卡失败,请检查设备或手动录入!')
					}
				});
			}else{
				var params = "";
				var httpurl = "http://127.0.0.1:33088/";
				var readnew=0
				var url = httpurl + "function=get_idcard&readnew="+readnew;
				$.ajax({
					type: "post",
					url: url,
					dataType: "json",
					data: params,
					success: function(data){
						if(data.code != 0){
							reject(JSON.stringify(data))
						}
						else{
							//判断是不是外国人永久居留证-通过cardID判断
							//新版本永居证 首位数字位'9'
							//旧版本永居证 由三位国籍代码+12位数字组成 如PAK+XXXXXXX
							console.log('打印0:',data)
							console.log('打印1:',data.IDCardInfo.cardID.substring(0,1))
							console.log('打印2:',isNaN(Number(data.IDCardInfo.cardID.substring(0,1))))
							if((data.IDCardInfo.cardID.substring(0,1)=='9')||(isNaN(Number(data.IDCardInfo.cardID.substring(0,1))))){
								let peopleInfo={
									value:{
										dz:data.IDCardInfo.nation,
										grqch:data.IDCardInfo.address,
										zjhm:data.IDCardInfo.cardID,
										zjlb:'外国人永久居留身份证'
									}
								}
								resolve(peopleInfo)
							}else{
								let peopleInfo={
									value:{
										dz:data.IDCardInfo.address,
										grqch:data.IDCardInfo.name,
										zjhm:data.IDCardInfo.cardID,
										zjlb:'居民身份证'
									}
								}
								resolve(peopleInfo)
							}
						}
					}
				});
			}
		}else if(versionType.indexOf('铜陵')!=-1){
			var params = "";
			var httpurl = "http://127.0.0.1:33088/";
			var readnew=0
			var url = httpurl + "function=get_idcard&readnew="+readnew;
			$.ajax({
				type: "post",
				url: url,
				dataType: "json",
				data: params,
				success: function(data){
					if(data.code != 0){
						reject(JSON.stringify(data))
					}
					else{
						//判断是不是外国人永久居留证-通过cardID判断
						//新版本永居证 首位数字位'9'
						//旧版本永居证 由三位国籍代码+12位数字组成 如PAK+XXXXXXX
						console.log('打印0:',data)
						console.log('打印1:',data.IDCardInfo.cardID.substring(0,1))
						console.log('打印2:',isNaN(Number(data.IDCardInfo.cardID.substring(0,1))))
						if((data.IDCardInfo.cardID.substring(0,1)=='9')||(isNaN(Number(data.IDCardInfo.cardID.substring(0,1))))){
							let peopleInfo={
								value:{
									dz:data.IDCardInfo.nation,
									grqch:data.IDCardInfo.address,
									zjhm:data.IDCardInfo.cardID,
									zjlb:'外国人永久居留身份证'
								}
							}
							resolve(peopleInfo)
						}else{
							let peopleInfo={
								value:{
									dz:data.IDCardInfo.address,
									grqch:data.IDCardInfo.name,
									zjhm:data.IDCardInfo.cardID,
									zjlb:'居民身份证'
								}
							}
							resolve(peopleInfo)
						}
					}
				}
			});
		}
	})
}
//cordova拍照上传
const cordovaImg = () =>{
	return new Promise((resolve,reject)=>{
		let cordova = window.cordova;
		const that = Vue.prototype;
		  if (cordova) {
			navigator.camera.getPicture(takeSuccess, onFail, {
			quality: 50, //像素质量[0,100]
			destinationType: Camera.DestinationType.DATA_URL,
		});
		//成功回调
		function takeSuccess(imageData) {
			//身份证识别
			that.$http.post("/idcardorc/idcardOrc", {
				idcardstr: imageData,
			}).then((res) => {
				let sfzobj={
					value: {
						grqch: res.name.result,
						zjhm: res.idcard_number.result,
						zjlb: "居民身份证",
						dz:res.address.result
					  },
				}
				resolve(sfzobj)
			});

		}
		//失败回调
		function onFail(message) {
			reject('拍照失败!')
		}
		} else {
			reject('请在app中进行操作!')
		}
	})
}
//cordova人脸识别+签名
const cordovaFaceSign = (grInfo,name,ywbh) =>{
	return new Promise((resolve,reject)=>{
		window.bitPlugins.bitKyc({
			grqch: grInfo.grqch,
			zjhm: grInfo.zjhm,
			options: "{'sycj':'mdm'}",
			ywbh:ywbh
		  }).then(res1 => {
			if (res1.msg == "活体核验成功") {
			  Vue.prototype.$signature({ name: name }).then(res2 => {
					let FaceSignObj={
						value: {
							img: res2.split(",")[1],
							gr: grInfo,
							IDCardInfo: grInfo,
							cameraImage: res1.data.image.image_best,
						},
					}
					resolve(FaceSignObj)
				}).catch(err2 => {
					reject('签字失败!')
				});
			} else {
				reject('活体检测失败!')
			}
		  }).catch((err1) => {
			// Vue.prototype.$message.error(err1)
			reject('活体核验失败!')
		  });
	})
}
//北海正式 签字前添加提示
const bhqzts = (hddy={},ywbh='') =>{
	return new Promise((resolve,rejct)=>{
		if(window.baseConfig.versionType.indexOf('北海')!=-1&&window.baseConfig.lb.indexOf('测试')==-1){
			if(hddy.sjywmc&&hddy.sjywmc=='房屋租赁备案'){
				Vue.prototype.$confirm('请签正楷字,该电子签名将一并用于房屋租赁合同、申请书,并同意向交易管理部门提交备案申请!',[{
					text:'知道了',
					onPress:()=>{
						resolve(true)
					}
				}])
			}else if(hddy.sjywmc&&hddy.sjywmc=='房屋租赁备案注销'){
				Vue.prototype.$confirm('请签正楷字,该电子签名将用于解除房屋租赁合同协议书、房屋租赁合同备案注销申请书，并同意向交易管理部门提交房屋租赁合同备案注销申请!',[{
					text:'知道了',
					onPress:()=>{
						resolve(true)
					}
				}])
			}else{
				Vue.prototype.$confirm('请签正楷字,该电子签名将一并用于存量房买卖合同、监管协议(若已选择资金监管),并同意向交易管理部门提交备案申请!',[{
					text:'知道了',
					onPress:()=>{
						resolve(true)
					}
				}])
			}
		}else{
			resolve(false)
		}
	})
}
//随机uuid
const uuid = ( ) => {
	function ran( ) {
		return ( ( ( 1 + Math.random( ) ) * 0x10000 ) | 0 ).toString( 16 ).substring( 1 );
	}
	return ( ( ( new Date( ).getTime( ) ).toString( 36 ).substring( 1 ) ) + ran( ) + ran( ) );
}


//路由封装 针对传参比较大需要使用session 路由为path 非name push replace
const retrunRouterParamId = ( param ) => {
	let paramUuid = uuid( );
	let paramIdStr = `paramId_${paramUuid}`;
	session.setItem( paramIdStr, JSON.stringify( param ) );
	return {
		paramId: encodeURIComponent( paramIdStr )
	}
}

const router = {
	push: ( path, data, session ) => {
		if ( data == void 0 ) {
			Router.push( {
				path: path
			} )
		} else {
			if ( session === true ) {
				Router.push( {
					path: path,
					query: retrunRouterParamId( data )
				} )

			} else {
				Router.push( {
					path: path,
					query: data
				} )
			}
		}
	},
	//获取路由传参的实际对象
	get: ( _this ) => {
		let strTemp = session.getItem( _this.$route.query.paramId )
		let paramObj = JSON.parse( strTemp );
		return paramObj;
	},
	replace: ( path, data, session ) => {
		if ( data == void 0 ) {
			Router.replace( {
				path: path
			} )

		} else {
			if ( session === true ) {
				Router.replace( {
					path: path,
					query: retrunRouterParamId( data )
				} )
			} else {
				Router.replace( {
					path: path,
					query: data
				} )
			}
		}
	},
	back: ( num ) => {
		if ( num == void 0 ) {
			num = -1
		}
		if ( window.history.length > 1 ) {
			Router.back( num );
		} else {
			window.close( )
		}
	}
}

//字符截取
const subStr = ( str ) => {
	let returnStr;
	if ( typeof str == 'string' ) {
		returnStr = ( str + '' ).split( ' ' )[ 0 ];
	} else {
		returnStr = '';
	}
	return returnStr;
}

//页面 定位 报错输入框
const scrollToErr = ( selector ) => {
	if ( selector == void 0 ) {
		selector = '.bit-input-com.error--text'
	}
	document.activeElement.blur( );
	let timer = setTimeout( ( ) => {
		clearTimeout( timer );
		let el = document.querySelector( selector );
		if ( el ) {
			let h = window.screen.availHeight;
			let scrollTop1 = el.parentElement.parentElement.parentElement.parentElement.parentElement.offsetTop;
			let scrollTop2 = el.parentElement.parentElement.offsetTop;
			window.scrollTo( 0, scrollTop1 + scrollTop2 - Math.ceil( h / 5 ) );
		}
	}, 0 );
}

//object 返回url拼接
const transformObjToUrl = ( parmObj ) => {
	let obj = JSON.parse( JSON.stringify( parmObj ) );
	let returnUrlStr = '';
	let objKeys = Object.keys( obj );
	if ( objKeys.length > 0 ) {
		objKeys.forEach( ( val, index ) => {
			returnUrlStr += ( index == 0 ? '?' : '&' ) + val + '=' + obj[ val ];
		} )
	}
	return returnUrlStr;
}

//url 返回object
const transformUrlToObj = ( urlStr ) => {
	let returnObj = {};
	let objStr, objArr = [ ];
	objStr = urlStr ? urlStr : '';
	if ( urlStr.indexOf( '?' ) != -1 ) {
		objStr = urlStr.split( '?' )[ 1 ];
		if ( objStr.indexOf( '&' ) != -1 ) {
			objArr = objStr.split( '&' );
		} else {
			objArr = [ objStr ];
		}
		if ( objArr.length > 0 ) {
			objArr.forEach( val => {
				returnObj[ val.split( '=' )[ 0 ] ] = val.split( '=' )[ 1 ] ? val.split( '=' )[ 1 ] : '';
			} )
		}
		return returnObj;
	}else{
		return {}
	}	
}

//金额转大写
const digitUppercase = ( num ) => {
	console.log(num)
	if ( !num || num == null || num == undefined ) {
		return ''
	}
	let n = ( num + '' ).split( ',' ).join( '' );
	let fraction = [ '角', '分' ];
	let digit = [
		'零', '壹', '贰', '叁', '肆',
		'伍', '陆', '柒', '捌', '玖'
	];
	let unit = [
		[ '元', '万', '亿' ],
		[ '', '拾', '佰', '仟' ]
	];
	let head = n < 0 ? '欠' : '';
	n = Math.abs( n );
	let s = '';
	let i = 0;
	for ( ; i < fraction.length; i++ ) {
		s += ( digit[ Math.floor( n * 10 * Math.pow( 10, i ) ) % 10 ] + fraction[ i ] ).replace( /零./, '' );
	}
	s = s || '整';
	n = Math.floor( n );
	for ( i = 0; i < unit[ 0 ].length && n > 0; i++ ) {
		var p = '';
		for ( var j = 0; j < unit[ 1 ].length && n > 0; j++ ) {
			p = digit[ n % 10 ] + unit[ 1 ][ j ] + p;
			n = Math.floor( n / 10 );
		}
		s = p.replace( /(零.)*零$/, '' ).replace( /^$/, '零' ) + unit[ 0 ][ i ] + s;
	}
	if ( s.indexOf( 'undefined' ) == -1 ) {
		return head + s.replace( /(零.)*零元/, '元' )
		.replace( /(零.)+/g, '零' )
		.replace( /^整$/, '零元整' );
	}
	console.log(head + s.replace( /(零.)*零元/, '元' )
	.replace( /(零.)+/g, '零' )
	.replace( /^整$/, '零元整' ))
}

//数字转大写（非金额的。还在开发中）
const numUppercase = ( num ) => {
	if ( !num || num == null || num == undefined ) {
		return ''
	}
	let n = ( num + '' ).split( ',' ).join( '' );
	let fraction = [ '角', '分' ];
	let digit = [
		'零', '壹', '贰', '叁', '肆',
		'伍', '陆', '柒', '捌', '玖'
	];
	let unit = [
		[ '元', '万', '亿' ],
		[ '', '拾', '佰', '仟' ]
	];
	let head = n < 0 ? '欠' : '';
	n = Math.abs( n );
	let s = '';
	let i = 0;
	for ( ; i < fraction.length; i++ ) {
		s += ( digit[ Math.floor( n * 10 * Math.pow( 10, i ) ) % 10 ] + fraction[ i ] ).replace( /零./, '' );
	}
	s = s || '整';
	n = Math.floor( n );
	for ( i = 0; i < unit[ 0 ].length && n > 0; i++ ) {
		var p = '';
		for ( var j = 0; j < unit[ 1 ].length && n > 0; j++ ) {
			p = digit[ n % 10 ] + unit[ 1 ][ j ] + p;
			n = Math.floor( n / 10 );
		}
		s = p.replace( /(零.)*零$/, '' ).replace( /^$/, '零' ) + unit[ 0 ][ i ] + s;
	}
	return head + s.replace( /(零.)*零元/, '元' )
	.replace( /(零.)+/g, '零' )
	.replace( /^整$/, '零元整' );
}

//房屋分组
const housesGroupFn = (data, hddy, addObj) => {
    let dqCity = window.baseConfig ? window.baseConfig.versionType : '';
    // console.log('原始数据:', JSON.stringify(data));

    if (!data) {
        data = [];
    }
    if (hddy == void 0) {
        hddy = {};
    };
    if (addObj == void 0) {
        addObj = {};
    };
    let reg = /\d/;

    // 数组去重
    let unique = function(arr) {
        for (let j = 0, len = arr.length; j < len; j++) {
            for (let v = j + 1; v < len; v++) {
                if (arr[j] === arr[v]) {
                    arr.splice(v, 1);
                    len--;
                    v--;
                }
            }
        }
        return arr
    }

    let zhData = {
        dy: []
    };
    let dyMask = [],
        cMask = [],
        hasYC = false, // 是否有跃层
        allCount = 0,
        syqCount = 0,
        dyqCount = 0,
        yyqCount = 0,
        xzqCount = 0,
        wqlCount = 0;

    // --- 第一步：基础数据清洗与统计 ---
    for (let i = 0; i < data.length; i++) {
        data[i] = { ...data[i],
            ...addObj
        };
        dyMask.push(data[i].dy);

        // 修正起始层和终止层
        if (!data[i].zhzhc) {
            data[i].zhzhc = data[i].qsc;
        }

        // 收集楼层信息用于补全
        if (data[i].qsc) {
            cMask.push(data[i].qsc);
        } else {
            cMask.unshift(data[i].qsc);
        }

        if (data[i].zhzhc) {
            cMask.push(data[i].zhzhc);
        } else {
            cMask.unshift(data[i].zhzhc);
        }

        // 标记是否存在跃层
        if (data[i].qsc != data[i].zhzhc) {
            hasYC = true;
        }

        data[i].uuid = uuid(); // 确保 uuid 函数存在
        data[i].canSelect = returnCanSelectFn(data[i], hddy); // 确保此函数存在
        allCount++;

        if (data[i].syq == 'true') syqCount++;
        else wqlCount++;
        if (data[i].dyq == 'false') dyqCount++;
        if (data[i].yyq == 'false') yyqCount++;
        if (data[i].xzq == 'false') xzqCount++;
    }

    dyMask = unique(dyMask);
    cMask = unique(cMask);

    // --- 第二步：构建三维数组 (单元 -> 层 -> 户) ---
    for (let k = 0; k < data.length; k++) {
        let index_dy = dyMask.indexOf(data[k].dy);
        let index_c = cMask.indexOf(data[k].qsc);

        if (!zhData.dy[index_dy]) {
            zhData.dy[index_dy] = {
                c: [],
                dy: data[k].dy,
                sfyx: '0'
            }
        }
        if (!zhData.dy[index_dy].c[index_c]) {
            zhData.dy[index_dy].c[index_c] = {
                h: [],
                qsc: data[k].qsc,
                zhzhc: data[k].qsc,
                dy: data[k].dy,
                sfyx: '0'
            }
        }

        if (reg.test(+((data[k].fh + '').replace(/[^0-9]/ig, '')))) {
            zhData.dy[index_dy].c[index_c].h.push({ ...data[k]
            })
        } else {
            zhData.dy[index_dy].c[index_c].h.unshift({ ...data[k]
            })
        }
    }

    // 清除空单元和空层
    zhData.dy = zhData.dy.filter(item => item);
    zhData.dy.forEach(dy => {
        dy.c = dy.c.filter(item => item);
    });

    // --- 第三步：计算层范围并补全缺失楼层 ---
    zhData.dy.forEach(valDy => {
        let minC = null;
        let maxC = null;

        valDy.c.forEach(c => {
            if (minC === null || Number(c.qsc) < minC) minC = Number(c.qsc);
            if (maxC === null || Number(c.zhzhc) > maxC) maxC = Number(c.zhzhc);
            c.h.forEach(h => {
                if (Number(h.zhzhc) > maxC) maxC = Number(h.zhzhc);
            })
        });

        if (minC !== null && maxC !== null) {
            for (let i = minC; i <= maxC; i++) {
                let cNum = +((i + '').replace(/[^0-9|-]/ig, ''));
                if (cNum != 0) {
                    let exists = valDy.c.find(item => item.qsc == i);
                    if (!exists) {
                        valDy.c.push({
                            dy: valDy.dy,
                            h: [],
                            qsc: i,
                            sfyx: "0",
                            zhzhc: i
                        });
                    }
                }
            }
        }
    });

    // --- 第四步：排序 (单元、层、户) ---
    zhData.dy.sort((a, b) => {
        let szA = +((a.dy + '').replace(/[^0-9]/ig, ''));
        let szB = +((b.dy + '').replace(/[^0-9]/ig, ''));
        return (reg.test(szA) && reg.test(szB)) ? szA - szB : -1;
    });

    zhData.dy.forEach(val => {
        val.c.sort((a, b) => {
            let szA = +((b.qsc + '').replace(/[^0-9|-]/ig, ''));
            let szB = +((a.qsc + '').replace(/[^0-9|-]/ig, ''));
            return (reg.test(szA) && reg.test(szB)) ? szA - szB : -1;
        })
    });

    zhData.dy.forEach(val => {
        val.c.forEach(va => {
            va.h.sort((a, b) => {
                let szA = +((a.fh + '').replace(/[^0-9]/ig, ''));
                let szB = +((b.fh + '').replace(/[^0-9]/ig, ''));
                return (reg.test(szA) && reg.test(szB)) ? szA - szB : -1;
            })
        })
    });


    // --- 第五步：跃层处理 (修复逻辑) ---
    // 核心修复：先进行矩阵对齐，确保每一列代表相同的房号后缀，避免移动数据时覆盖错误
    if (hasYC) {
        try {
            zhData.dy.forEach(dy => {
                let fhDone = [];

                // ============================================
                // 5.1 矩阵对齐 (新增逻辑)
                // ============================================
                
                // 1. 收集当前单元所有出现过的“房号后缀” (列标识)
                let colKeys = new Set();
                dy.c.forEach(layer => {
                    layer.h.forEach(room => {
                        if (room && room.fh) {
                            // 尝试去除楼层号获取后缀 (例如 101->01, 1001->01)
                            // 如果无法匹配，默认使用完整房号，保证数据不丢
                            let strFh = room.fh + '';
                            let strQsc = room.qsc + '';
                            let suffix = strFh;
                            if (strFh.startsWith(strQsc)) {
                                suffix = strFh.substring(strQsc.length);
                            }
                            colKeys.add(suffix);
                            // 将计算出的后缀暂存，方便后续匹配
                            room._suffix = suffix; 
                        }
                    });
                });

                // 2. 对列标识进行排序 (保持视觉上的左->右顺序)
                let sortedCols = Array.from(colKeys).sort((a, b) => {
                    let szA = +((a + '').replace(/[^0-9]/ig, ''));
                    let szB = +((b + '').replace(/[^0-9]/ig, ''));
                    return (reg.test(szA) && reg.test(szB)) ? szA - szB : (a > b ? 1 : -1);
                });

                // 3. 重构每一层的 rooms 数组，使其严格对齐
                dy.c.forEach(layer => {
                    let newH = sortedCols.map(key => {
                        // 在当前层查找匹配该后缀的房间
                        let found = layer.h.find(r => r._suffix === key);
                        return found || ''; // 如果该位置没有房间，填空字符串
                    });
                    layer.h = newH;
                });
                
                // ============================================
                // 5.2 移动跃层数据 (原有逻辑优化)
                // ============================================

                // 反转数组，从低层到高层处理
                let c = dy.c.reverse(); 

                for (let i = 0; i < c.length; i++) {
                    // 使用重构后的固定长度进行遍历
                    for (let j = 0; j < sortedCols.length; j++) { 
                        let house = c[i].h[j];

                        // 判断是否是有效的跃层数据
                        if (house && typeof house === 'object' && house.qsc && house.zhzhc) {
                            if (house.qsc != house.zhzhc && fhDone.indexOf(house.fh) < 0) {
                                fhDone.push(house.fh);

                                let spliceH = { ...house };
                                
                                // 查找目标层 (终止层) 的索引
                                let targetLayerIndex = c.findIndex(layer => layer.qsc == house.zhzhc);
                                
                                // 只有当目标层存在且比当前层高时才移动
                                if (targetLayerIndex > -1 && targetLayerIndex > i) {
                                    
                                    // 1. 将数据移动到目标层 (因为矩阵已对齐，索引 j 是安全的)
                                    // 即使目标位置有占位符 ''，也可以覆盖
                                    // 如果目标位置已有数据（非空），说明数据有冲突，按跃层逻辑覆盖
                                    c[targetLayerIndex].h[j] = spliceH;

                                    // 2. 清空当前层（起始层）的位置
                                    c[i].h[j] = '';

                                    // 3. 清空中间层的位置
                                    for (let k = i + 1; k < targetLayerIndex; k++) {
                                        if(c[k] && c[k].h.length > j) {
                                            c[k].h[j] = '';
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                
                // 恢复顺序 (高 -> 低)
                dy.c.reverse();
            });
        } catch (error) {
            console.error("跃层处理出错:", error);
        }
    }

    // --- 第六步：最终数据统计与清理 ---
    zhData.dy.forEach(valDy => {
        valDy.cHMaxNo = 0;
        valDy.minCNo = '';
        valDy.maxCNo = '';

        valDy.c.forEach(valC => {
            // 统计最大列数
            valDy.cHMaxNo = valDy.cHMaxNo > valC.h.length ? valDy.cHMaxNo : valC.h.length;

            valC.h.forEach((valH) => {
                if (valH && typeof valH === 'object') {
                    if (!valH.sfyx) valH.sfyx = '0';
                    
                    // 清理临时字段
                    delete valH._suffix;

                    if (valDy.minCNo === '') {
                        valDy.minCNo = valH.qsc;
                    } else {
                        valDy.minCNo = valDy.minCNo > valH.qsc ? valH.qsc : valDy.minCNo;
                    }
                    
                    if (valDy.maxCNo === '') {
                        valDy.maxCNo = valH.zhzhc;
                    } else {
                        valDy.maxCNo = valDy.maxCNo > valH.zhzhc ? valDy.maxCNo : valH.zhzhc;
                    }
                }
            })
        })
    });

    if (!zhData.sfyx) {
        zhData.sfyx = '0';
    }
    zhData.allCount = allCount;
    zhData.syqCount = syqCount;
    zhData.dyqCount = dyqCount;
    zhData.yyqCount = yyqCount;
    zhData.xzqCount = xzqCount;
    zhData.wqlCount = wqlCount;

    // console.log('处理后数据:', zhData);
    return zhData;
}


//能否被选择
const returnCanSelectFn = (h,hddy)=>{
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	let dqCity = window.baseConfig.versionType;
	if ( h == void 0 ) {
		h = {}
	};
	if(hddy&&hddy.hdbgdnr&&hddy.hdbgdnr.indexOf('转移')!=-1){
		
		if (hddy.hdczqllb == '所有权' || hddy.hdczqllb == '抵押权' || hddy.hdczqllb == '用益权') {
			//20231207 邢台闫老师要求添加不限制在建工程抵押发起
			if(dqCity.indexOf('邢台')>=0&&hddy.sjywmc.indexOf('在建工程抵押')>=0&&h.xzq === 'true'){
				return true;
			}
			if (hddy.hdczqllb == '抵押权'&&h.syq === 'true') {
				return true;
			}
			if (h.ywxl.indexOf('限制') != -1) {
			  return false;
			}
			if (h.ywxl.indexOf('抵押') != -1) {
			  return false;
			}
			if (hddy.sjywmc.indexOf('更内容') != -1) {
			  if ((h.ywxl.indexOf('已备案') != -1) || (h.ywxl.indexOf('已认购') != -1)) {
			    return true;
			  } else {
			    return false;
			  }
			}
			if ((hddy.sjywmc.indexOf('期房买卖') != -1) && (hddy.sjywmc.indexOf('注销') != -1)) {
			  if (h.ywxl.indexOf('已备案') != -1) {
			    return true;
			  } else {
			    return false;
			  }
			}
			if ((h.ywxl.indexOf('可售') != -1) && (h.syq != "true")) {
			  return false;
			}
			if ((h.ywxl.indexOf('可售') != -1) && (h.xzq != "true")) {
			  return false;
			}
			if (dqCity.indexOf('邢台') != -1||dqCity.indexOf('铜陵') != -1 || dqCity.indexOf('连云港') != -1 || dqCity.indexOf('宝鸡') != -1 || dqCity.indexOf('盐城') != -1) {
			  if (h.ywxl.indexOf('已备案') != -1 || h.ywxl.indexOf('已网签') != -1) {
			    return true;
			  }
			}
			if (h.ywxl.indexOf('已认购') != -1 || h.ywxl.indexOf('可售') != -1) {
			  return true;
			}
			return false;
		}else if(hddy.hdczqllb == '限制权'){
			if (grInfo.dwinfo.dwlb.indexOf('资规') != -1 || dwinfo.dwlb.indexOf('住建') != -1 || dwinfo.dwlb.indexOf('法院') != -1) {
			  if(h.syq=='true'){
					return true;
				}else{
					return false;
				}
			} else {
			  return false;
			}
		}
	}else{
		return true;
	}	
}


//7 大块
const modulesDataFn = async ( data, hddy ) => {
	console.log(88888,data)
	let returnModulesData = Object.assign( {}, data );
	if ( hddy == void 0 ) {
		hddy = {}
	}
	returnModulesData.tdcrj = data.tdcrj ? data.tdcrj : [ ];
	returnModulesData.kdxx = data.kdxx ? data.kdxx : [ ];
	returnModulesData.zjjg = data.zjjg ? data.zjjg : {};
	returnModulesData.zjjg.jgxx = returnModulesData.zjjg.jgxx ? returnModulesData.zjjg.jgxx : {};
	returnModulesData.zjjg.ydzhxx = returnModulesData.zjjg.ydzhxx ? returnModulesData.zjjg.ydzhxx : {};
	returnModulesData.zjjg.jdzhxx = returnModulesData.zjjg.jdzhxx ? returnModulesData.zjjg.jdzhxx : {};
	returnModulesData.zjr = data.zjr ? data.zjr : [ ];
	returnModulesData.businessinfo = data.businessinfo ? data.businessinfo : {};
	returnModulesData.xgr = data.xgr ? data.xgr : {};
	returnModulesData.ldgh = data.ldgh ? data.ldgh : [ ]
	returnModulesData.hd = data.hd ? data.hd : {};
	returnModulesData.jd_gr = data.jd_gr ? data.jd_gr : [ ];
	returnModulesData.yd_gr = data.yd_gr ? data.yd_gr : [ ];
	returnModulesData.jd_f = data.jd_f ? data.jd_f : {};
	returnModulesData.yd_f = data.yd_f ? data.yd_f : {};
	returnModulesData.jd_ql = {};
	returnModulesData.jd_ql.syq = ( data.jd_ql && data.jd_ql.syq ) ? data.jd_ql.syq : [ ];
	returnModulesData.jd_ql.dyq = ( data.jd_ql && data.jd_ql.dyq ) ? data.jd_ql.dyq : [ ];
	returnModulesData.jd_ql.yyq = ( data.jd_ql && data.jd_ql.yyq ) ? data.jd_ql.yyq : [ ];
	returnModulesData.jd_ql.xzq = ( data.jd_ql && data.jd_ql.xzq ) ? data.jd_ql.xzq : [ ];
	returnModulesData.yd_ql = {};
	returnModulesData.yd_ql.syq = ( data.yd_ql && data.yd_ql.syq ) ? data.yd_ql.syq : [ ];
	returnModulesData.yd_ql.dyq = ( data.yd_ql && data.yd_ql.dyq ) ? data.yd_ql.dyq : [ ];
	returnModulesData.yd_ql.yyq = ( data.yd_ql && data.yd_ql.yyq ) ? data.yd_ql.yyq : [ ];
	returnModulesData.yd_ql.xzq = ( data.yd_ql && data.yd_ql.xzq ) ? data.yd_ql.xzq : [ ];
	returnModulesData.hd = {
		...returnModulesData.hd,
		...{
			sm: returnModulesData.hd.sm ? returnModulesData.hd.sm : ''
		}
	};
	if ( returnModulesData.yd_ql.syq && returnModulesData.yd_ql.syq.length > 0 && returnModulesData.jd_ql.syq && returnModulesData.jd_ql.syq.length > 0 ) {
		let ydqlcjjg = returnModulesData.yd_ql.syq[ 0 ].cjjg;
		let jdqlcjjg = returnModulesData.jd_ql.syq[ 0 ].cjjg;
		let ydqlsfkje = returnModulesData.yd_ql.syq[ 0 ].sfkje
		let jdqlsfkje = returnModulesData.jd_ql.syq[ 0 ].sfkje

		returnModulesData.yd_ql.syq[ 0 ].cjjg = ( ydqlcjjg + '' && ydqlcjjg + '' != 'null' && ydqlcjjg + '' != 'undefined' ) ? ( ydqlcjjg + '' ) : ( ( jdqlcjjg + '' && jdqlcjjg + '' != 'null' && jdqlcjjg + '' != 'undefined' ) ? ( jdqlcjjg + '' ) : '' );
		returnModulesData.yd_ql.syq[ 0 ].fkfs = returnModulesData.yd_ql.syq[ 0 ].fkfs ? returnModulesData.yd_ql.syq[ 0 ].fkfs : ( returnModulesData.jd_ql.syq[ 0 ].fkfs ? returnModulesData.jd_ql.syq[ 0 ].fkfs : '' );
		returnModulesData.yd_ql.syq[ 0 ].sfkje = ( ydqlsfkje + '' && ydqlsfkje + '' != 'null' && ydqlsfkje + '' != 'undefined' ) ? ( ydqlsfkje + '' ) : ( ( jdqlsfkje + '' && jdqlsfkje + '' != 'null' && jdqlsfkje + '' != 'undefined' ) ? ( jdqlsfkje + '' ) : '' );
	}
	returnModulesData.yd_gr.forEach( val => {
		if ( val.qllb == '所有权' && val.grlb.indexOf( '代理' ) == -1 ) {
			val.grlb = '出让方';
			val.js = '出让方';
		}
		if ( val.qllb == '抵押权' && val.grlb.indexOf( '代理' ) == -1 ) {
			val.grlb = '抵押人';
			val.js = '抵押人';
		}
		if ( val.qllb == '用益权' && val.grlb.indexOf( '代理' ) == -1 ) {
			val.grlb = '出租方';
			val.js = '出租方';
		}
		if ( val.qllb == '限制权' && val.grlb.indexOf( '代理' ) == -1 ) {
			val.grlb = '被限制方';
			val.js = '被限制方';
		}
	} )
	returnModulesData.jd_gr.forEach( val => {
		if ( val.qllb == '所有权' && val.grlb.indexOf( '代理' ) == -1 ) {
			val.grlb = '受让方';
			val.js = '受让方';
		}
		if ( val.qllb == '抵押权' && val.grlb.indexOf( '代理' ) == -1 ) {
			val.grlb = '抵押权人';
			val.js = '抵押权人';
		}
		if ( val.qllb == '用益权' && val.grlb.indexOf( '代理' ) == -1 ) {
			val.grlb = '承租方';
			val.js = '承租方';
		}
		if ( val.qllb == '限制权' && val.grlb.indexOf( '代理' ) == -1&&val.grlb.indexOf('解除限制方')==-1&&(!val.js||(val.js&&val.js.indexOf('解除限制方')==-1)) ) {
			val.grlb = '限制方';
			val.js = '限制方';
		}
		if ( val.qllb == '限制权' && (val.grlb=='解除限制方'||(val.js&&val.js=='解除限制方')) ) {
			val.grlb = '解除限制方';
			val.js = '解除限制方';
		}
	} )
	if(returnModulesData.yd_f&&returnModulesData.yd_f.zhlist){
		let hCount = 0;
		returnModulesData.yd_f.zhlist.forEach(zh=>{
			if(zh.hlist&&zh.hlist.length>0){
				hCount +=zh.hlist.length;
			}
		})
		returnModulesData.hCount = hCount;
	}
	console.log( 9999, returnModulesData )
	return returnModulesData;
}

//注销 目前抵押 限制
const cancellationmodulesDataFn = async ( data, hddy ) => {
	let returnModulesData = Object.assign( {}, data );
	if ( hddy.sjywmc.indexOf( '注销' ) != -1 ) {
		if ( hddy.hdczqllb === '抵押权' ) {
			//将登个人
			if ( returnModulesData.jd_gr.length == 0 ) {
				returnModulesData.yd_gr.forEach( val1 => {
					if ( val1.qllb == '所有权' && val1.grlb == '出让方' ) {
						returnModulesData.jd_gr.push( {
							djywzmzsh: val1.djywzmzsh,
							dwxh: val1.dwxh,
							dz: val1.dz,
							fzjg: val1.fzjg,
							gj: val1.gj,
							grlb: "抵押权人",
							grqch: val1.grqch,
							grxh: val1.grxh,
							hj: val1.hj,
							llywmc: val1.llywmc,
							lxdh: val1.lxdh,
							mz: val1.mz,
							qllb: "抵押权",
							sjywmc: val1.sjywmc,
							sshy: val1.sshy,
							wxno: val1.wxno,
							zjhm: val1.zjhm,
							zjlb: val1.zjlb
						} )
					}
				} )
			}
			//将登抵押权
			if ( returnModulesData.jd_ql.dyq.length == 0 ) {
				returnModulesData.yd_ql.syq.forEach( val1 => {
					returnModulesData.yd_ql.dyq.forEach( val2 => {
						returnModulesData.jd_ql.dyq.push( {
							grqch: val1.grqch,
							yb: val1.yb,
							zjhm: val1.zjhm,
							zjlb: val1.zjlb,
							cjjg: val2.cjjg,
							dz: val1.dz,
							sshy: val1.sshy,
							qljsrq: val1.qljsrq,
							qlqsrq: val1.qlqsrq,
							djywzmzsh: val2.djywzmzsh,
							djywzmzshm: val2.djywzmzshm,
							dyfs: val2.dyfs,
							hdjdydm: val2.hdjdydm,
							pgjg: val2.pgjg,
							qlblsm: val2.qlblsm,
							qllx: val2.qllx,
							qlxz: val2.qlxz,
							wqqk: val2.wqqk,
							sm: ''
						} )
					} )
				} )
			}
		} else if ( hddy.hdczqllb === '限制权' ) {
			if ( returnModulesData.yd_gr.length > 0 ) {
				returnModulesData.yd_gr.forEach( val => {
					if ( val.qllb === '限制权' ) {
						val.grlb = '被限制方';
						val.js = '被限制方';
					}
				} )
			}
			if ( returnModulesData.yd_ql.xzq.length > 0 ) {
				returnModulesData.yd_ql.xzq.forEach( val => {
					if ( val.qllb === '限制权' ) {
						val.grlb = '被限制方';
						val.js = '被限制方';
					}
				} )
			}
			if ( returnModulesData.jd_gr.length > 0 ) {
				returnModulesData.jd_gr.forEach( val => {
					if ( val.qllb === '限制权' ) {
						val.grlb = '限制方';
						val.js = '限制方';
					}
				} )
			}
			if ( returnModulesData.jd_ql.xzq.length > 0 ) {
				returnModulesData.jd_ql.xzq.forEach( val => {
					if ( val.qllb === '限制权' ) {
						val.grlb = '限制方';
						val.js = '限制方';
					}
				} )
			}
			returnModulesData = addDLRFn( returnModulesData, hddy, 'yd' )
		}
	}
	return returnModulesData
}

//返回modulesConfig 
const returnModulesConfigFn = async ( ywdy, ywxh, ywxl ) => {
	console.log(99955566,ywdy,ywxl)
	console.log(ywdy.hddy.xtmc == '一体化')
	return new Promise( ( resolve, reject ) => {
		if ( ywdy.hddy.xtmc == '一体化' ) {
			let returnConfig;
		
			for ( var i = 0; i < modulesConfig.modulesConfig.length; i++ ) {
				if ( ( ywxl == '17789' || ywxl == '18208' ) && window.baseConfig.versionType.indexOf( '连云港' ) != -1 ) {
					if ( modulesConfig.modulesConfig[ i ].llywmc == ywdy.hddy.llywmc && modulesConfig.modulesConfig[ i ].sjywmc == ywdy.hddy.sjywmc ) {
						returnConfig = modulesConfig.modulesConfig[ i ][ `ywxl_${ywxl}` ];
						break;
					}
				} else {
					if(modulesConfig.modulesConfig[ i ].llywmc=='存量房租赁：网签资管备案|收款|登记新建'){
						console.log(128976,modulesConfig.modulesConfig[ i ].sjywmc)
					}
					
					if ( modulesConfig.modulesConfig[ i ].llywmc == ywdy.hddy.llywmc && modulesConfig.modulesConfig[ i ].sjywmc == ywdy.hddy.sjywmc ) {
						returnConfig = modulesConfig.modulesConfig[ i ];
						break;
					}
				}

			}
			console.log(88457512,returnConfig)
			if ( returnConfig ) {
				resolve( returnConfig )
			} else {
				Vue.prototype.$loading.hide( );
				Vue.prototype.$confirm( '配置信息不存在!004WXT', [ {
					text: '知道了'
				} ] );
			}
		} else if ( ywdy.hddy.xtmc == '交易' ) {
			let returnConfig;
			for ( var j = 0; j < modulesConfig.modulesConfig_jy.length; j++ ) {
				if ( modulesConfig.modulesConfig_jy[ j ].llywmc == ywdy.hddy.llywmc && modulesConfig.modulesConfig_jy[ j ].sjywmc == ywdy.hddy.sjywmc ) {
					returnConfig = modulesConfig.modulesConfig_jy[ j ];
					break;
				}
			}
			if ( returnConfig ) {
				resolve( returnConfig )
			} else {
				Vue.prototype.$loading.hide( );
				Vue.prototype.$confirm( '配置信息不存在!004WXT', [ {
					text: '知道了'
				} ] );
			}
		} else {
			Vue.prototype.$loading.hide( );
			Vue.prototype.$confirm( '无相关配置信息!004WXT', [ {
				text: '知道了'
			} ] );
		}

	} )
}

//去除无效的数据 删除将登人 权利的无效（grqch zjhm)
const delInvalidDataFn = async ( data ) => {
	let returnModulesData = Object.assign( {}, data );


	return returnModulesData;
}

//根据hddy返回grlb 转移
const retrunGRLBFn = ( hddy ) => {
	let obj = {
		jd: '',
		yd: ''
	}
	if ( hddy.hdczqllb == '所有权' ) {
		obj.jd = '受让方';
		obj.yd = '出让方';
	} else if ( hddy.hdczqllb == '抵押权' ) {
		obj.jd = '抵押权人';
		obj.yd = '抵押人';
	} else if ( hddy.hdczqllb == '用益权' ) {
		obj.jd = '承租方';
		obj.yd = '出租人';
	} else if ( hddy.hdczqllb == '限制权' ) {
		obj.jd = '限制方';
		obj.yd = '被限制方';
	}
	return obj;
}

//调用原生方法
const pluginsInit = ( ) => {
	//江苏政务办-标识
	let ua = navigator.userAgent
	if(ua.indexOf('hanweb')!=-1){
		pluginsFn( window.baseConfig.versionType )
	}else{
		if ( window.cordova ) {
			pluginsFn( '体验区' )
		} else if ( !window.cordova ) {
			pluginsFn( window.baseConfig.versionType );
		}
	}
};
pluginsInit( );

//返回今天
const returnTodayFn = ( ) => {
	let nowDate = new Date( );
	let nowYear = nowDate.getFullYear( );
	let nowMonth = nowDate.getMonth( ) + 1;
	let nowDay = nowDate.getDate( );
	return {
		year: nowYear,
		month: nowMonth,
		day: nowDay,
		dateStr: `${nowYear}-${nowMonth > 9 ? nowMonth : ('0' + nowMonth)}-${nowDay > 9 ? nowDay : ('0' + nowDay)}`
	}
}


//根据证件类别 判断是否是个人
const GR_ZJLB_LIST = [ '居民身份证', '港澳台身份证', '护照', '户口簿', '军官证（士兵证）', '军官证', '来往大陆通行证', '香港居民身份证', '澳门居民身份证', '军(警)身份证', '台胞证' ]
const isGRFn = ( zjlb ) => {
	if ( zjlb && GR_ZJLB_LIST.indexOf( zjlb ) != -1 ) {
		return true;
	} else {
		return false;
	}
}
//根据传入的信息判断是否是本人
const isBRFn = ( gr ) => {
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	if ( grInfo.grqch == gr.grqch && grInfo.zjhm == gr.zjhm && grInfo.zjlb == gr.zjlb ) {
		return true;
	} else {
		return false;
	}
}
//业务发起人是否是中介或工作人员
const isMiddlemanOrStaffFn = ( modulesData ) => {
	if ( modulesData.xgr.yd_xgr && ( modulesData.xgr.yd_xgr.dwlb.indexOf( '资规' ) != -1 || modulesData.xgr.yd_xgr.dwlb.indexOf( '住建' ) != -1 || modulesData.xgr.yd_xgr.dwlb.indexOf( '法院' ) != -1 ) ) {
		return true;
	} else {
		return false;
	}
}

//是否是首次抵押
//所有权人与抵押完全匹配 为首次 否则为二次抵押
const isSCDYFn = ( modulesData ) => {
	let returnBoolean = '是';
	let indexModulesData = modulesData;
	let qlDataArr = [ ];
	indexModulesData.yd_ql.dyq.forEach( val => {
		let isExist = false;
		if ( qlDataArr.length > 0 ) {
			qlDataArr.forEach( val1 => {
				if ( val1.grqch == val.grqch && val1.zjhm == val.zjhm ) {
					isExist = true;
				}
			} );
			if ( !isExist ) {
				qlDataArr.push( val );
			}
		} else {
			qlDataArr.push( val )
		}
	} );
	let grDataArr = [ ];
	indexModulesData.yd_gr.forEach( val => {
		if ( val.qllb == '抵押权' && val.grlb == '抵押人' ) {
			let isExist1 = false;
			if ( grDataArr.length > 0 ) {
				grDataArr.forEach( val1 => {
					if ( val1.grqch == val.grqch && val1.zjhm == val.zjhm ) {
						isExist1 = true;
					}
				} );
				if ( !isExist1 ) {
					grDataArr.push( val );
				}
			} else {
				grDataArr.push( val )
			}
		}

	} );
	if ( qlDataArr.length != grDataArr.length ) {
		returnBoolean = '否';
	} else {
		qlDataArr.forEach( val => {
			let isExist2 = false;
			grDataArr.forEach( val1 => {
				if ( val1.grqch == val.grqch && val1.zjhm == val.zjhm ) {
					isExist2 = true;
				}
			} );
			if ( !isExist2 ) {
				returnBoolean = '否';
			}
		} );
	}
	return returnBoolean;
}

//当前登录人是否将登
const isJDFn = ( modulesData, hddy ) => {
	
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	let isJDStr = '否';
	if ( modulesData.jd_gr && modulesData.jd_gr.length > 0 ) {
		modulesData.jd_gr.forEach( val => {
			if ( hddy.hdczqllb == val.qllb && ( val.grlb == '受让方' || val.grlb == '承租方' || val.grlb == '抵押权人' || val.grlb == '限制方' ) ) {
				if ( grInfo.dwinfo.dwlb.indexOf( '有房家庭' ) != -1 ) {
					if ( grInfo.grqch == val.grqch && grInfo.zjhm == val.zjhm ) {
						isJDStr = '是'
					}
				} else {
					if ( dwqchIndexOfFn( grInfo.dwinfo.dwqch, val.grqch ) ) {
						isJDStr = '是'
					}
				}
			}
		} )
	} else {
		isJDStr = '否'
	}
	return isJDStr;
}

//当前登录人是否已登
//邢台要求 抵押之后还是能继续办抵押
const isYDFn = ( modulesData, hddy ) => {
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	let isYDStr = '';
	if ( modulesData.yd_gr && modulesData.yd_gr.length > 0 ) {
		modulesData.yd_gr.forEach( val => {
			if ( hddy.hdczqllb == val.qllb && ( val.grlb == '出让方' || val.grlb == '出租方' || val.grlb == '抵押人' || val.grlb == '被限制方' ) ) {
				if ( grInfo.dwinfo.dwlb.indexOf( '有房家庭' ) != -1 ) {
					if ( grInfo.grqch == val.grqch && grInfo.zjhm == val.zjhm ) {
						isYDStr = '是'
					}
				}  else {
					if ( dwqchIndexOfFn( grInfo.dwinfo.dwqch, val.grqch ) ) {
						isYDStr = '是'
					}
				}
			}
		} )
		if(hddy.sjywmc == '期房买卖抵(抵押)'){
			modulesData.zjr.forEach(item=>{
				if(item.zjrlb == '已登代理人'){
					if ( grInfo.grqch == item.grqch && grInfo.zjhm == item.zjhm ) {
						isYDStr = '是'
					}
				}
			})
		}
	} else {
		isYDStr = '否'
	}
	
	console.log( 7788855222, isYDStr )
	return isYDStr;
}

//20210830 现在抵押注销是发现有 银行和公积金中心用"、"隔开的

const dwqchIndexOfFn = ( qchStr1, qchStr2 ) => {
	let returnBoolean = false;
	if(qchStr1&&qchStr2){
		let qchArr1 = qchStr1.split( '、' );
		let qchArr2 = qchStr2.split( '、' );
		if ( qchArr1.indexOf( qchStr2 ) != -1 || qchArr2.indexOf( qchStr1 ) != -1 ) {
			returnBoolean = true;
		}
	}
	return returnBoolean
}

//当前登录人是否工作人员
//铜陵 银行也走面对面模式 期房买卖抵押、现房买卖抵、存量房买卖抵。期房抵押注销、现房抵押注销、存量房抵押注销
//期房买卖 15791；期房买卖抵：17554 ；  现房买卖：15951；  现房买卖抵：17709  ；存量房买卖：15991；存量房买卖抵 17869
//期房按揭注销 15856    现房抵押注销 16036  存量房抵押注销 16076

const isStaffFn = ( modulesData, hddy ) => {
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	let isStaffStr = '';
	if ( !grInfo || !grInfo.dwinfo ) {
		return '否'
	}
	try {
		if(hddy.sjywmc == '存量房银行更名' &&  grInfo.dwinfo.dwlb.indexOf( '担保企业' ) != -1){
		return '是'
	}
	} catch (error) {
		
	}
	
	if ( grInfo.dwinfo.dwlb.indexOf( '资规' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '住建' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '法院' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '审批' ) != -1  ) {
		isStaffStr = '是'
	}else if(window.baseConfig.versionType.indexOf( '铜陵' ) != -1&&grInfo.dwinfo.dwlb.indexOf( '公证' ) != -1){
		isStaffStr = '是'
	}else if (window.baseConfig.versionType.indexOf( '盐城' ) != -1 || window.baseConfig.versionType.indexOf( '铜陵' ) != -1 || window.baseConfig.versionType.indexOf( '延安' ) != -1|| window.baseConfig.versionType.indexOf( '马鞍山' ) != -1|| window.baseConfig.versionType.indexOf( '宝鸡' ) != -1) {
		if(grInfo.dwinfo.dwlb.indexOf( '银行' ) != -1||(window.baseConfig.versionType.indexOf( '延安' ) != -1&&grInfo.dwinfo.dwlb.indexOf( '公积金' ) != -1)||(window.baseConfig.versionType.indexOf( '铜陵' ) != -1&&grInfo.dwinfo.dwlb.indexOf( '担保' ) != -1)){
			let sjywmcArr = [ '期房买卖抵','存量房抵押注销', '存量房最高额抵押', '存量房抵押', '在建工程抵押','不动产在建工程抵押注销', '在建工程最高额抵押' ,'期房买卖抵(抵押)','期房按揭注销','期房预抵押注销'];
			if(window.baseConfig.versionType.indexOf( '延安' ) != -1){
				sjywmcArr.push(...['现房最高额抵押','现房抵押','存量房买卖抵']);
			}
			if(window.baseConfig.versionType.indexOf( '马鞍山' ) != -1){
				sjywmcArr = ['存量房抵押','存量房最高额抵押']
			}
			if(window.baseConfig.versionType.indexOf( '宝鸡' ) != -1){  
				sjywmcArr = ['存量房抵押','存量房最高额抵押']
			}
			if(window.baseConfig.versionType.indexOf( '盐城' ) != -1){
				sjywmcArr = ['存量房买卖抵']
			}
			if(window.baseConfig.versionType.indexOf( '铜陵' ) != -1&&grInfo.dwinfo.dwlb.indexOf( '银行' ) != -1){
				sjywmcArr.push(...['现房买卖','现房按揭']);
			}
			if(window.baseConfig.versionType.indexOf( '铜陵' ) != -1&&grInfo.dwinfo.dwlb.indexOf( '担保' ) != -1){
				sjywmcArr = ['存量房抵押注销', '存量房最高额抵押', '存量房抵押', '期房买卖抵','期房买卖抵(抵押)','期房按揭注销','期房预抵押注销','现房按揭']
			}
			let sjywmc = ( hddy && hddy.sjywmc ) ? hddy.sjywmc : '';
			if ( sjywmc && sjywmcArr.findIndex( ( val ) => {
					return ( val.indexOf( sjywmc + '' ) != -1 || ( sjywmc + '' ).indexOf( val ) != -1 )
				} ) != -1 ) {
				if ( modulesData && modulesData.xgr ) {
					if ( modulesData.xgr.yd_xgr && modulesData.xgr.yd_xgr && (modulesData.xgr.yd_xgr.dwlb == '银行'||modulesData.xgr.yd_xgr.dwlb == '公积金中心'||modulesData.xgr.yd_xgr.dwlb == '担保企业') ) {
						isStaffStr = '是'
					}
					if ( modulesData.xgr.jd_xgr && modulesData.xgr.jd_xgr && (modulesData.xgr.jd_xgr.dwlb == '银行'||modulesData.xgr.jd_xgr.dwlb == '公积金中心'||modulesData.xgr.jd_xgr.dwlb == '担保企业') ) {
						isStaffStr = '是'
					}
				} else {
					isStaffStr = '是'
				}
			} else {
				isStaffStr = '否'
				console.log(9111111113)
			}
		}else {
			isStaffStr = '否'
			console.log(9111111112)
		}
	} else {
		isStaffStr = '否'
		console.log(9111111111)
	}
	return isStaffStr;
}

//当前登录人是代理人
const isAgentFn = ( modulesData, hddy ) => {
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	let isAgentStr = '';
	if ( modulesData.zjr && modulesData.zjr.length > 0 ) {
		modulesData.zjr.forEach( val => {
			if ( val.zjrlb == '代理人' && grInfo.dwinfo.dwqch == val.dwqch && grInfo.grqch == val.grqch && grInfo.zjhm == val.zjhm ) {
				isAgentStr = '是';
			}
		} )
	} else {
		isAgentStr = '否';
	}
	return isAgentStr;
}
//当前登录人是否业务中的经纪人
const isMiddlemanFn = ( modulesData, hddy ) => {
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	let isMiddlemanStr = '';
	if ( grInfo.dwinfo.dwlb.indexOf( '经纪企业' ) != -1 ) {
		if ( modulesData.zjr && modulesData.zjr.length > 0 ) {
			modulesData.zjr.forEach( val => {
				if ( val.zjrlb == '经纪企业' && grInfo.dwinfo.dwqch == val.dwqch && grInfo.grqch == val.grqch && grInfo.zjhm == val.zjhm ) {
					isMiddlemanStr = '是';
				}
			} )
		} else {
			if ( modulesData.xgr && modulesData.xgr.yd_xgr && modulesData.xgr.yd_xgr.dwqch == grInfo.dwinfo.dwqch && modulesData.xgr.yd_xgr.grqch == grInfo.grqch && modulesData.xgr.yd_xgr.zjhm == grInfo.zjhm ) {
				isMiddlemanStr = '是';
			} else {
				isMiddlemanStr = '否';
			}

		}
	} else {
		isMiddlemanStr = '否';
	}
	return isMiddlemanStr;
}

//是否是开发企业
const isKFQYFn = ( ) => {
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	let isKFQYStr = '';
	if ( grInfo.dwinfo.dwlb == '开发企业' ) {
		isKFQYStr = '是';
	} else {
		isKFQYStr = '否';
	}
	return isKFQYStr;
}

//返回对应权利人的长度
const returnQLRLenFn = ( modulesData, hddy ) => {
	let returnQLRLenObj = {
		jdLen: 0,
		ydLen: 0,
		jdSqzxrLen: 0,
		jdSdrLen: 0,
		jdjcxzfLen:0,
		jdJcxzfSqzxrLen:0
	}
	let indexQL = '';
	modulesData.yd_gr.forEach( val => {
		if ( val.qllb == hddy.hdczqllb && ( val.grlb == '出让方' || val.grlb == '抵押人' || val.grlb == '出租方' || val.grlb == '被限制方' ) ) {
			returnQLRLenObj.ydLen++;
		}
	} )
	modulesData.jd_gr.forEach( val => {
		if ( val.qllb == hddy.hdczqllb && ( val.grlb == '受让方' || val.grlb == '抵押权人' || val.grlb == '承租方' || val.grlb == '限制方' ) ) {
			returnQLRLenObj.jdLen++;
		}
		if ( val.grlb == '解除限制方' ) {
			returnQLRLenObj.jdjcxzfLen++;
		}
		if ( val.grlb == '申请执行人' ) {
			returnQLRLenObj.jdSqzxrLen++;
		}
		if ( val.grlb == '解除限制方申请执行人' ) {
			returnQLRLenObj.jdJcxzfSqzxrLen++;
		}
		if ( val.grlb == '送达人员' ) {
			returnQLRLenObj.jdSdrLen++;
		}
	} )
	return returnQLRLenObj;
}

//自动添加登录人为将登人 非家庭单位为代理人
const addJDGRFn = ( modulesData, hddy, grData ) => {
	if ( hddy.llywmc.indexOf( '注销' ) != -1 ) {
		return modulesData;
	} else {
		let grInfo;
		if ( grData == void 0 ) {
			grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
		} else {
			grInfo = grData;
		}
		//判断登录人是否是将登
		let isJD = isJDFn( modulesData, hddy );
		console.log( isJD )
		if ( isJD == '否' && JSON.stringify( grInfo ) != '{}' ) {
			if ( grInfo.dwinfo.dwlb.indexOf( '有房家庭' ) != -1 ) {
				//个人
				console.log( '添加将登个人' )
				modulesData.jd_gr.push( {
					dwlb: grInfo.dwinfo.dwlb,
					qllb: hddy.hdczqllb,
					grlb: retrunGRLBFn( hddy ).jd,
					grqch: grInfo.grqch ? grInfo.grqch : '',
					zjlb: grInfo.zjlb ? grInfo.zjlb : '',
					zjhm: grInfo.zjhm ? grInfo.zjhm : '',
					lxdh: grInfo.lxdh ? grInfo.lxdh : '',
					hj: grInfo.hj ? grInfo.hj : '',
					wxno: grInfo.wxno ? grInfo.wxno : '',
					dz: grInfo.dz ? grInfo.dz : '',
					mz: grInfo.mz ? grInfo.mz : '',
					gj: grInfo.gj ? grInfo.gj : '',
					sshy: grInfo.sshy ? grInfo.sshy : '',
					fzjg: grInfo.fzjg ? grInfo.fzjg : '',
					sfyx: '1'
				} );
			} else {
				//单位
				console.log( '添加将登单位' )
				modulesData.jd_gr.push( {
					dwlb: grInfo.dwinfo.dwlb,
					qllb: hddy.hdczqllb,
					grlb: retrunGRLBFn( hddy ).jd,
					grqch: grInfo.dwinfo.dwqch ? grInfo.dwinfo.dwqch : '',
					zjlb: grInfo.dwinfo.zjlb ? grInfo.dwinfo.zjlb : '',
					zjhm: grInfo.dwinfo.zjhm ? grInfo.dwinfo.zjhm : '',
					lxdh: grInfo.dwinfo.lxdh ? grInfo.dwinfo.lxdh : '',
					wxno: grInfo.dwinfo.wxno ? grInfo.dwinfo.wxno : '',
					dz: grInfo.dwinfo.dz ? grInfo.dwinfo.dz : '',
					sshy: grInfo.dwinfo.sshy ? grInfo.dwinfo.sshy : '',
					fzjg: grInfo.fzjg ? grInfo.fzjg : '',
					sfyx: '1'
				} );
				//单位 代理人
				if (
					grInfo.grqch != '' && grInfo.grqch != undefined && grInfo.grqch != null &&
					grInfo.zjhm != '' && grInfo.zjhm != undefined && grInfo.zjhm != null
				) {
					if(window.baseConfig.versionType.indexOf( '延安' ) != -1&&(grInfo.dwinfo.dwlb=='银行'||grInfo.dwinfo.dwlb=='公积金中心')&&hddy.hdczqllb=='抵押权'&&hddy.llywmc.indexOf('注销')==-1){
						Vue.prototype.$api.getDwInfo({ dwqch: grInfo.dwinfo.dwqch, zjhm: grInfo.dwinfo.zjhm ? grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
							if(!res.fddbr){res.fddbr = {}}
							modulesData.zjr.push({
								dwlb: res.dwlb,
								dwqch: res.dwqch,
								dwxh: res.dwxh,
								grqch: res.fddbr.grqch,
								grxh: res.fddbr.grxh,
								zjhm: res.fddbr.zjhm,
								zjlb: res.fddbr.zjlb,
								zjrlb: '将登代理人',
								qllb: '抵押权',
								grlb: '抵押权人法定代理',
								lxdh:res.fddbr.lxdh,
								wxno:'',
								sfyx: '1'
							},{
								dwlb: grInfo.dwinfo.dwlb,
								dwqch: grInfo.dwinfo.dwqch,
								dwxh: grInfo.dwinfo.dwxh,
								grqch: grInfo.grqch,
								grxh: grInfo.grxh,
								zjhm: grInfo.zjhm,
								zjlb: grInfo.zjlb,
								zjrlb: '将登代理人',
								qllb: '抵押权',
								grlb: '抵押权人受托代理',
								lxdh:grInfo.lxdh,
								wxno:'',
								sfyx: '1'
							})
						});
					}else{
						modulesData.jd_gr.push( {
							qllb: hddy.hdczqllb,
							grlb: (window.baseConfig.versionType.indexOf( '延安' ) != -1)?(retrunGRLBFn( hddy ).jd + '受托代理'):(retrunGRLBFn( hddy ).jd + '法定代理'),
							grqch: grInfo.grqch ? grInfo.grqch : '',
							zjlb: grInfo.zjlb ? grInfo.zjlb : '',
							zjhm: grInfo.zjhm ? grInfo.zjhm : '',
							lxdh: grInfo.lxdh ? grInfo.lxdh : '',
							hj: grInfo.hj ? grInfo.hj : '',
							wxno: grInfo.wxno ? grInfo.wxno : '',
							dz: grInfo.dz ? grInfo.dz : '',
							mz: grInfo.mz ? grInfo.mz : '',
							gj: grInfo.gj ? grInfo.gj : '',
							sshy: grInfo.sshy ? grInfo.sshy : '',
							fzjg: grInfo.fzjg ? grInfo.fzjg : '',
							sfyx: '1'
						} )
					}
				}

			}
		} else if ( JSON.stringify( grInfo ) == '{}' ) {
			console.log( '添加{}' )
			modulesData.jd_gr.push( {
				qllb: hddy.hdczqllb,
				grlb: retrunGRLBFn( hddy ).jd,
				grqch: '',
				zjlb: '居民身份证',
				zjhm: '',
				lxdh: '',
				hj: '',
				wxno: '',
				dz: '',
				mz: '',
				gj: '',
				sshy: '',
				fzjg: '',
				sfyx: '1'
			} );
		}
		return modulesData;
	}
}

//添加权利 将登 
const addJDQLFn = ( modulesData, hddy, grData, data ) => {
	console.log( '添加权利 将登', grData )
	if ( hddy.llywmc.indexOf( '注销' ) != -1&&hddy.hdczqllb!='限制权') {
		return modulesData;
	} else {
		if ( grData == void 0 ) {
			grData = JSON.parse( storage.getItem( '_userinfo' ) );
		}
		if ( data == void 0 ) {
			data = {}
		}
		let defaultQLObj;
		let defaultGRObj;
		if ( grData && grData.dwinfo ) {
			if ( grData.dwinfo.dwlb.indexOf( '有房家庭' ) != -1 ) {
				defaultGRObj = {
					grqch: grData.grqch,
					zjlb: grData.zjlb ? grData.zjlb : '',
					zjhm: grData.zjhm,
					lxdh: grData.lxdh ? grData.lxdh : '',
					wxno: grData.wxno ? grData.wxno : '',
					dz: grData.dz ? grData.dz : '',
				}
			} else {
				defaultGRObj = {
					grqch: grData.dwinfo.dwqch,
					zjlb: grData.dwinfo.zjlb ? grData.dwinfo.zjlb : '',
					zjhm: grData.dwinfo.zjhm ? grData.dwinfo.zjhm : '',
					lxdh: grData.dwinfo.lxdh ? grData.dwinfo.lxdh : '',
					wxno: grData.dwinfo.wxno ? grData.dwinfo.wxno : '',
					dz: grData.dwinfo.dz ? grData.dwinfo.dz : '',
				}
			}
		} else {
			defaultGRObj = {
				grqch: grData.grqch ? grData.grqch : '',
				zjlb: grData.zjlb ? grData.zjlb : '',
				zjhm: grData.zjhm ? grData.zjhm : '',
				lxdh: grData.lxdh ? grData.lxdh : '',
				wxno: grData.wxno ? grData.wxno : '',
				dz: grData.dz ? grData.dz : '',
			}
		}
		let hList = [];
		modulesData.yd_f.zhlist.forEach(zh=>{
			if(zh.hlist){
				zh.hlist.forEach(h=>{
					hList.push(h)
				})
			}
		})
		if ( hddy.hdczqllb == '所有权' ) {
			if ( modulesData.jd_ql.syq && modulesData.jd_ql.syq.length > 0 && modulesData.jd_ql.syq[ 0 ].hdjdydm ) {
				defaultQLObj = {
					fwdm: modulesData.jd_ql.syq[ 0 ].fwdm ? modulesData.jd_ql.syq[ 0 ].fwdm : '',
					djdydm: modulesData.jd_ql.syq[ 0 ].djdydm ? modulesData.jd_ql.syq[ 0 ].djdydm : '',
					hdjdydm: modulesData.jd_ql.syq[ 0 ].hdjdydm ? modulesData.jd_ql.syq[ 0 ].hdjdydm : '',
					cjjg: modulesData.jd_ql.syq[ 0 ].cjjg ? modulesData.jd_ql.syq[ 0 ].cjjg : '',
					sfkje: modulesData.jd_ql.syq[ 0 ].sfkje ? modulesData.jd_ql.syq[ 0 ].sfkje : '',
					fkfs: modulesData.jd_ql.syq[ 0 ].fkfs ? modulesData.jd_ql.syq[ 0 ].fkfs : '',
					qlqsrq: modulesData.jd_ql.syq[ 0 ].qlqsrq ? modulesData.jd_ql.syq[ 0 ].qlqsrq : '',
					qljsrq: modulesData.jd_ql.syq[ 0 ].qljsrq ? modulesData.jd_ql.syq[ 0 ].qljsrq : '',
					qllx: modulesData.jd_ql.syq[ 0 ].qllx ? modulesData.jd_ql.syq[ 0 ].qllx : '',
					pgjg: modulesData.jd_ql.syq[ 0 ].pgjg ? modulesData.jd_ql.syq[ 0 ].pgjg : '',
					qlxz: modulesData.jd_ql.syq[ 0 ].qlxz ? modulesData.jd_ql.syq[ 0 ].qlxz : '',
					sm: modulesData.jd_ql.syq[ 0 ].sm ? modulesData.jd_ql.syq[ 0 ].sm : '',
					sfyx: '1'
				}
			} else {
				defaultQLObj = {
					fwdm: modulesData.yd_ql.syq[ 0 ].fwdm ? modulesData.yd_ql.syq[ 0 ].fwdm : '',
					djdydm: modulesData.yd_ql.syq[ 0 ].djdydm ? modulesData.yd_ql.syq[ 0 ].djdydm : '',
					hdjdydm: modulesData.yd_ql.syq[ 0 ].hdjdydm ? modulesData.yd_ql.syq[ 0 ].hdjdydm : '',
					cjjg: modulesData.yd_ql.syq[ 0 ].cjjg ? modulesData.yd_ql.syq[ 0 ].cjjg : '',
					sfkje: modulesData.yd_ql.syq[ 0 ].sfkje ? modulesData.yd_ql.syq[ 0 ].sfkje : '',
					fkfs: modulesData.yd_ql.syq[ 0 ].fkfs ? modulesData.yd_ql.syq[ 0 ].fkfs : '',
					qlqsrq: modulesData.yd_ql.syq[ 0 ].qlqsrq ? modulesData.yd_ql.syq[ 0 ].qlqsrq : '',
					qljsrq: modulesData.yd_ql.syq[ 0 ].qljsrq ? modulesData.yd_ql.syq[ 0 ].qljsrq : '',
					qllx: modulesData.yd_ql.syq[ 0 ].qllx ? modulesData.yd_ql.syq[ 0 ].qllx : '',
					pgjg: modulesData.yd_ql.syq[ 0 ].pgjg ? modulesData.yd_ql.syq[ 0 ].pgjg : '',
					qlxz: modulesData.yd_ql.syq[ 0 ].qlxz ? modulesData.yd_ql.syq[ 0 ].qlxz : '',
					sm: modulesData.yd_ql.syq[ 0 ].sm ? modulesData.yd_ql.syq[ 0 ].sm : '',
					sfyx: '1'
				}
			}
			hList.forEach(h=>{
				modulesData.jd_ql.syq.push( {
					...defaultQLObj,
					...defaultGRObj,
					...data,
					...{
						fwdm:h.fwdm,
						djdydm:h.djdydm,
						hdjdydm:h.hdjdydm,
						zl:h.zl,
					}
				} );
			})
		} else if ( hddy.hdczqllb == '抵押权' ) {
			if ( modulesData.jd_ql.dyq && modulesData.jd_ql.dyq.length > 0 ) {
				defaultQLObj = {
					fwdm: modulesData.jd_ql.dyq[ 0 ].fwdm ? modulesData.jd_ql.dyq[ 0 ].fwdm : '',
					djdydm: modulesData.jd_ql.dyq[ 0 ].djdydm ? modulesData.jd_ql.dyq[ 0 ].djdydm : '',
					hdjdydm: modulesData.jd_ql.dyq[ 0 ].hdjdydm ? modulesData.jd_ql.dyq[ 0 ].hdjdydm : '',
					cjjg: '',
					qllx: modulesData.jd_ql.dyq[ 0 ].qllx ? modulesData.jd_ql.dyq[ 0 ].qllx : '',
					pgjg: modulesData.jd_ql.dyq[ 0 ].pgjg ? modulesData.jd_ql.dyq[ 0 ].pgjg : '',
					qlxz: modulesData.jd_ql.dyq[ 0 ].qlxz ? modulesData.jd_ql.dyq[ 0 ].qlxz : '',
					qlqsrq: modulesData.jd_ql.dyq[ 0 ].qlqsrq ? modulesData.jd_ql.dyq[ 0 ].qlqsrq : '',
					qljsrq: modulesData.jd_ql.dyq[ 0 ].qljsrq ? modulesData.jd_ql.dyq[ 0 ].qljsrq : '',
					sm: modulesData.jd_ql.dyq[ 0 ].sm ? modulesData.jd_ql.dyq[ 0 ].sm : '',
					sfyx: '1'
				}
			} else {
				defaultQLObj = {
					fwdm: modulesData.yd_ql.dyq[ 0 ].fwdm ? modulesData.yd_ql.dyq[ 0 ].fwdm : '',
					djdydm: modulesData.yd_ql.dyq[ 0 ].djdydm ? modulesData.yd_ql.dyq[ 0 ].djdydm : '',
					hdjdydm: modulesData.yd_ql.dyq[ 0 ].hdjdydm ? modulesData.yd_ql.dyq[ 0 ].hdjdydm : '',
					cjjg: '',
					qllx: modulesData.yd_ql.dyq[ 0 ].qllx ? modulesData.yd_ql.dyq[ 0 ].qllx : '',
					pgjg: modulesData.yd_ql.dyq[ 0 ].cjjg ? modulesData.yd_ql.dyq[ 0 ].cjjg : '',
					qlxz: modulesData.yd_ql.dyq[ 0 ].qlxz ? modulesData.yd_ql.dyq[ 0 ].qlxz : '',
					sm: modulesData.yd_ql.dyq[ 0 ].sm ? modulesData.yd_ql.dyq[ 0 ].sm : '',
					sfyx: '1'
				}
			}
			if ( grData && ( ( grData.grqch && grData.grqch.indexOf( '公积金管理中心' ) != -1 ) || ( grData.dwinfo && grData.dwinfo.dwlb.indexOf( '公积金' ) != -1 ) ) ) {
				defaultQLObj.dklb = '公积金贷款';
			}
			hList.forEach(h=>{
				modulesData.jd_ql.dyq.push( {
					...defaultQLObj,
					...defaultGRObj,
					...data,
					...{
						fwdm:h.fwdm,
						djdydm:h.djdydm,
						hdjdydm:h.hdjdydm,
						zl:h.zl,
					}
				} );
			})
			if(hddy.sjywmc=='国有建设用地抵押权转移登记'){
					modulesData.jd_ql.dyq.push( {
					...defaultQLObj,
					...defaultGRObj,
					...data,
				} );
			}
		} else if ( hddy.hdczqllb == '用益权' ) {
			if ( modulesData.jd_ql.yyq && modulesData.jd_ql.yyq.length > 0 ) {
				defaultQLObj = {
					fwdm: modulesData.jd_ql.yyq[ 0 ].fwdm ? modulesData.jd_ql.yyq[ 0 ].fwdm : '',
					djdydm: modulesData.jd_ql.yyq[ 0 ].djdydm ? modulesData.jd_ql.yyq[ 0 ].djdydm : '',
					hdjdydm: modulesData.jd_ql.yyq[ 0 ].hdjdydm ? modulesData.jd_ql.yyq[ 0 ].hdjdydm : '',
					cjjg: modulesData.jd_ql.yyq[ 0 ].cjjg ? modulesData.jd_ql.yyq[ 0 ].cjjg : '',
					qllx: modulesData.jd_ql.yyq[ 0 ].qllx ? modulesData.jd_ql.yyq[ 0 ].qllx : '',
					qlxz: modulesData.jd_ql.yyq[ 0 ].qlxz ? modulesData.jd_ql.yyq[ 0 ].qlxz : '',
					sm: modulesData.jd_ql.yyq[ 0 ].sm ? modulesData.jd_ql.yyq[ 0 ].sm : '',
					sfyx: '1'
				}
			} else {
				defaultQLObj = {
					fwdm: modulesData.yd_ql.yyq[ 0 ].fwdm ? modulesData.yd_ql.yyq[ 0 ].fwdm : '',
					djdydm: modulesData.yd_ql.yyq[ 0 ].djdydm ? modulesData.yd_ql.yyq[ 0 ].djdydm : '',
					hdjdydm: modulesData.yd_ql.yyq[ 0 ].hdjdydm ? modulesData.yd_ql.yyq[ 0 ].hdjdydm : '',
					cjjg: modulesData.yd_ql.yyq[ 0 ].cjjg ? modulesData.yd_ql.yyq[ 0 ].cjjg : '',
					qllx: modulesData.yd_ql.yyq[ 0 ].qllx ? modulesData.yd_ql.yyq[ 0 ].qllx : '',
					qlxz: modulesData.yd_ql.yyq[ 0 ].qlxz ? modulesData.yd_ql.yyq[ 0 ].qlxz : '',
					sm: modulesData.yd_ql.yyq[ 0 ].sm ? modulesData.yd_ql.yyq[ 0 ].sm : '',
					sfyx: '1'
				}
			}

			hList.forEach(h=>{
				modulesData.jd_ql.yyq.push( {
					...defaultQLObj,
					...defaultGRObj,
					...data,
					...{
						fwdm:h.fwdm,
						djdydm:h.djdydm,
						hdjdydm:h.hdjdydm,
						zl:h.zl,
					}
				} );
			})
		} else if ( hddy.hdczqllb == '限制权' ) {
			if ( modulesData.jd_ql.xzq && modulesData.jd_ql.xzq.length > 0 ) {
				defaultQLObj = {
					fwdm: modulesData.jd_ql.xzq[ 0 ].fwdm ? modulesData.jd_ql.xzq[ 0 ].fwdm : '',
					djdydm: modulesData.jd_ql.xzq[ 0 ].djdydm ? modulesData.jd_ql.xzq[ 0 ].djdydm : '',
					hdjdydm: modulesData.jd_ql.xzq[ 0 ].hdjdydm ? modulesData.jd_ql.xzq[ 0 ].hdjdydm : '',
					cjjg: modulesData.jd_ql.xzq[ 0 ].cjjg ? modulesData.jd_ql.xzq[ 0 ].cjjg : '',
					qllx: modulesData.jd_ql.xzq[ 0 ].qllx ? modulesData.jd_ql.xzq[ 0 ].qllx : '',
					pgjg: modulesData.jd_ql.xzq[ 0 ].pgjg ? modulesData.jd_ql.xzq[ 0 ].pgjg : '',
					qlxz: modulesData.jd_ql.xzq[ 0 ].qlxz ? modulesData.jd_ql.xzq[ 0 ].qlxz : '',
					sm: modulesData.jd_ql.xzq[ 0 ].sm ? modulesData.jd_ql.xzq[ 0 ].sm : '',
					sfyx: '1'
				}
			} else {
				defaultQLObj = {
					fwdm: modulesData.yd_ql.xzq[ 0 ].fwdm ? modulesData.yd_ql.xzq[ 0 ].fwdm : '',
					djdydm: modulesData.yd_ql.xzq[ 0 ].djdydm ? modulesData.yd_ql.xzq[ 0 ].djdydm : '',
					hdjdydm: modulesData.yd_ql.xzq[ 0 ].hdjdydm ? modulesData.yd_ql.xzq[ 0 ].hdjdydm : '',
					cjjg: modulesData.yd_ql.xzq[ 0 ].cjjg ? modulesData.yd_ql.xzq[ 0 ].cjjg : '',
					qllx: modulesData.yd_ql.xzq[ 0 ].qllx ? modulesData.yd_ql.xzq[ 0 ].qllx : '',
					pgjg: modulesData.yd_ql.xzq[ 0 ].pgjg ? modulesData.yd_ql.xzq[ 0 ].pgjg : '',
					qlxz: modulesData.yd_ql.xzq[ 0 ].qlxz ? modulesData.yd_ql.xzq[ 0 ].qlxz : '',
					sm: modulesData.yd_ql.xzq[ 0 ].sm ? modulesData.yd_ql.xzq[ 0 ].sm : '',
					sfyx: '1'
				}
			}

			hList.forEach(h=>{
				modulesData.jd_ql.xzq.push( {
					...defaultQLObj,
					...defaultGRObj,
					...data,
					...{
						fwdm:h.fwdm,
						djdydm:h.djdydm,
						hdjdydm:h.hdjdydm,
						zl:h.zl,
					}
				} );
			})
		}
		console.log( 1111,modulesData )
		return modulesData;
	}
}

//自动添加登录人为代理人
const addDLRFn = ( modulesData, hddy, type ) => {
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	if ( type == 'yd' || type == 'YD' || type == 'yD' || type == 'Yd' || type == '已登' ) {
		console.log( isYDFn( modulesData, hddy ) )
		if ( isYDFn( modulesData, hddy ) == '是' ) {
			//判断当前登录人是否已经是已登代理人
			let isYdDlr = false;
			modulesData.yd_gr.forEach( val => {
				if ( val.grlb.indexOf( '代理' ) != -1 && val.grqch == grInfo.grqch && val.zjhm == grInfo.zjhm ) {
					isYdDlr = true;
				}
			} );
			if ( !isYdDlr ) {
				modulesData.yd_gr.push( {
					dwlb: grInfo.dwinfo.dwlb,
					dwqch: grInfo.dwinfo.dwqch,
					dwxh: grInfo.dwinfo.dwxh,
					qllb: hddy.hdczqllb,
					grlb: retrunGRLBFn( hddy ).yd + '受托代理',
					js: retrunGRLBFn( hddy ).yd + '受托代理',
					grqch: grInfo.grqch,
					zjlb: grInfo.zjlb,
					zjhm: grInfo.zjhm,
					lxdh: grInfo.lxdh ? grInfo.lxdh : '',
					hj: grInfo.hj ? grInfo.hj : '',
					wxno: grInfo.wxno ? grInfo.wxno : '',
					dz: grInfo.dz ? grInfo.dz : '',
					mz: grInfo.mz ? grInfo.mz : '',
					gj: grInfo.gj ? grInfo.gj : '',
					sshy: grInfo.sshy ? grInfo.sshy : '',
					fzjg: grInfo.fzjg ? grInfo.fzjg : '',
					sfyx: '1'
				} );
			}
		}
	}
	if ( type == 'jd' || type == 'JD' || type == 'jD' || type == 'Jd' || type == '将登' ) {
		if ( isJDFn( modulesData, hddy ) == '是' ) {
			//判断当前登录人是否已经是将登代理人
			let isJdDlr = false;
			modulesData.jd_gr.forEach( val => {
				if ( val.grlb.indexOf( '代理' ) != -1 && val.grqch == grInfo.grqch && val.zjhm == grInfo.zjhm ) {
					isJdDlr = true;
				}
			} );
			if ( !isJdDlr ) {
				modulesData.jd_gr.push( {
					dwlb: grInfo.dwinfo.dwlb,
					dwqch: grInfo.dwinfo.dwqch,
					dwxh: grInfo.dwinfo.dwxh,
					qllb: hddy.hdczqllb,
					grlb: retrunGRLBFn( hddy ).jd + '受托代理',
					grqch: grInfo.grqch,
					zjlb: grInfo.zjlb,
					zjhm: grInfo.zjhm,
					lxdh: grInfo.lxdh ? grInfo.lxdh : '',
					hj: grInfo.hj ? grInfo.hj : '',
					wxno: grInfo.wxno ? grInfo.wxno : '',
					dz: grInfo.dz ? grInfo.dz : '',
					mz: grInfo.mz ? grInfo.mz : '',
					gj: grInfo.gj ? grInfo.gj : '',
					sshy: grInfo.sshy ? grInfo.sshy : '',
					fzjg: grInfo.fzjg ? grInfo.fzjg : '',
					sfyx: '1'
				} );
			}
		}
	}
	return modulesData;
}

//添加中间人
const addZJRFn = ( modulesData, zjrlb, grData ) => {
	let grInfo;
	if ( grData == void 0 ) {
		grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	} else {
		grInfo = grData;
	}
	//判断是否已经是代理人
	let is = false;
	modulesData.zjr.forEach( val => {
		if ( val.zjrlb == zjrlb ) {
			if ( val.dwlb.indexOf( '有房家庭' ) != -1 ) {
				if ( val.grqch == grInfo.grqch && val.zjhm == grInfo.dwinfo.zjhm && val.zjlb == grInfo.dwinfo.zjlb ) {
					is = true;
				}
			} else {
				if ( val.dwqch == grInfo.dwinfo.dwqch && val.grqch == grInfo.dwinfo.grqch && val.zjhm == grInfo.dwinfo.zjhm && val.zjlb == grInfo.dwinfo.zjlb ) {
					is = true;
				}
			}
		}
	} )
	if ( !is ) {
		let zjrObj = {
			dwlb: grInfo.dwinfo.dwlb,
			dwqch: grInfo.dwinfo.dwqch,
			dwxh: grInfo.dwinfo.dwxh,
			grqch: grInfo.grqch,
			grxh: grInfo.grxh,
			zjhm: grInfo.zjhm,
			zjlb: grInfo.zjlb,
			zjrlb: zjrlb,
			grlb: '',
			js: '',
			lxdh: grInfo.lxdh,
			wxno: grInfo.wxno
		}
		modulesData.zjr.push( zjrObj );
	}
	return modulesData;
}

//删除中间人
const delZJRFn = ( modulesData, zjrlb, grData ) => {
	let grInfo;
	if ( grData == void 0 ) {
		grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	} else {
		grInfo = grData;
	}
	//判断是否已经是代理人
	let is = false;
	let isIndex = -1;
	if ( modulesData.zjr && modulesData.zjr.length > 0 ) {
		modulesData.zjr.forEach( ( val, index ) => {
			if ( val.zjrlb == zjrlb ) {
				if ( val.dwlb.indexOf( '有房家庭' ) != -1 ) {
					if ( val.grqch == grInfo.grqch && val.zjhm == grInfo.dwinfo.zjhm && val.zjlb == grInfo.dwinfo.zjlb ) {
						is = true;
						isIndex = index;
					}
				} else {
					if ( val.dwqch == grInfo.dwinfo.dwqch && val.grqch == grInfo.dwinfo.grqch && val.zjhm == grInfo.dwinfo.zjhm && val.zjlb == grInfo.dwinfo.zjlb ) {
						is = true;
						isIndex = index;
					}
				}
			}
		} )
	}

	if ( is && isIndex > -1 ) {
		modulesData.zjr.splice( isIndex, 1 );
	}
	return modulesData;
}

//查询 将登 已登的联系电话 微信
const getLxxxFn = async ( modulesData, hddy ) => {
	return new Promise( ( resolve, reject ) => {
		let yd_gr_length = 0;
		let yd_gr_count = 0;
		let jd_gr_length = 0;
		let jd_gr_count = 0;
		if ( modulesData.yd_gr.length > 0 ) {
			modulesData.yd_gr.forEach( val => {
				if ( val.qllb == hddy.hdczqllb ) {
					yd_gr_length++;
					Vue.prototype.$api.getLxxx( {
						grqch: val.grqch,
						zjlb: val.zjlb ? val.zjlb : '',
						zjhm: val.zjhm ? val.zjhm : ''
					} ).then( res => {
						val.lxdh = val.lxdh?val.lxdh:(res.lxdh?res.lxdh:'');
						val.wxno = val.wxno?val.wxno:(res.wxno?res.wxno:'');
						val.dz = val.dz?val.dz:(res.dz?res.dz:'');
						yd_gr_count++;
						if ( jd_gr_length == jd_gr_count && yd_gr_length == yd_gr_count ) {
							resolve( modulesData );
						}
					} ).catch( err => {
						yd_gr_count++;
						if ( jd_gr_length == jd_gr_count && yd_gr_length == yd_gr_count ) {
							resolve( modulesData );
						}
					} );
				}else{
					resolve( modulesData );
				}
			} );
		}

		if ( modulesData.jd_gr.length > 0 ) {
			modulesData.jd_gr.forEach( val => {
				if ( val.qllb == hddy.hdczqllb ) {
					jd_gr_length++;
					Vue.prototype.$api.getLxxx( {
						grqch: val.grqch,
						zjlb: val.zjlb ? val.zjlb : '',
						zjhm: val.zjhm ? val.zjhm : ''
					} ).then( res => {
						val.lxdh = val.lxdh?val.lxdh:(res.lxdh?res.lxdh:'');
						val.wxno = val.wxno?val.wxno:(res.wxno?res.wxno:'');
						val.dz = val.dz?val.dz:(res.dz?res.dz:'');
						jd_gr_count++;
						if ( jd_gr_length == jd_gr_count && yd_gr_length == yd_gr_count ) {
							resolve( modulesData );
						}
					} ).catch( err => {
						jd_gr_count++;
						if ( jd_gr_length == jd_gr_count && yd_gr_length == yd_gr_count ) {
							resolve( modulesData );
						}
					} );
				}
			} );
		}

		if ( modulesData.yd_gr.length == 0 && modulesData.jd_gr.length == 0 ) {
			resolve( modulesData );
		}
	} );
}

//发起人判断 非限制权 已登修改人，限制权法院、住建/房管、资规
//====20201211 发起人====
//期房 所有权：开发企业  抵押权：开发企业  用益权：租主 限制权： 法院
//现房 所有权：开发企业  抵押权：开发企业  用益权：租主 限制权： 法院
//存量房 所有权：存量房主  抵押权：新存量房主  用益权：租主 限制权： 法院
//====20201211 发起人====
const isFQRFn = ( modulesData, hddy ) => {
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	let isFQR = '';
	if ( hddy.hdczqllb == '限制权' ) {
		//限制权发起业务的权限是法院、住建/房管、资规
		if ( grInfo.dwinfo && ( grInfo.dwinfo.dwlb.indexOf( '法院' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '住建' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '资规' ) != -1 ) ) {
			isFQR = '是';
		}
	} else {
		if ( hddy.hdczqllb == '抵押权' && modulesData.xgr && modulesData.xgr.jd_xgr && (modulesData.xgr.jd_xgr.dwlb == '银行'||modulesData.xgr.jd_xgr.dwlb == '公积金中心'||modulesData.xgr.jd_xgr.dwlb == '担保企业') ) {
			if ( modulesData.xgr.jd_xgr.dwlb == grInfo.dwinfo.dwlb && modulesData.xgr.jd_xgr.dwqch == grInfo.dwinfo.dwqch && modulesData.xgr.jd_xgr.grqch == grInfo.grqch && modulesData.xgr.jd_xgr.zjhm == grInfo.zjhm ) {
				isFQR = '是';
			}
		} else if (modulesData.xgr && modulesData.xgr.jd_xgr &&modulesData.xgr.jd_xgr.dwlb == '开发企业'&&hddy.sjywmc == '现房买卖抵(抵押)'){
			isFQR = '是';
		}else if ( modulesData.xgr && modulesData.xgr.yd_xgr ) {
			if ( grInfo.dwinfo.dwlb.indexOf( '有房家庭' ) != -1 ) {
				if ( modulesData.xgr.yd_xgr.dwlb == grInfo.dwinfo.dwlb && modulesData.xgr.yd_xgr.grqch == grInfo.grqch && modulesData.xgr.yd_xgr.zjhm == grInfo.zjhm ) {
					isFQR = '是';
				}
			} else {
				if ( modulesData.xgr.yd_xgr.dwlb == grInfo.dwinfo.dwlb && modulesData.xgr.yd_xgr.dwqch == grInfo.dwinfo.dwqch && modulesData.xgr.yd_xgr.grqch == grInfo.grqch && modulesData.xgr.yd_xgr.zjhm == grInfo.zjhm ) {
					isFQR = '是';
				}
			}
		}else if(modulesData.xgr && modulesData.xgr.jd_xgr){
			if ( modulesData.xgr.jd_xgr.dwlb == grInfo.dwinfo.dwlb && modulesData.xgr.jd_xgr.dwqch == grInfo.dwinfo.dwqch && modulesData.xgr.jd_xgr.grqch == grInfo.grqch && modulesData.xgr.jd_xgr.zjhm == grInfo.zjhm ) {
				isFQR = '是';
			}
		}
	}
	return isFQR;
}

//分享二维码
const shareCodeFn = ( config, path, param, isReplace ) => {
	console.log( config )
	console.log( 'aaaaa' )
	isReplace = false;
	if(window.baseConfig.versionType.indexOf( '重庆' ) != -1){
		isReplace = false
	}
	if ( path ) {
		let shareConfig = config ? config : {};
		let sessionId = 'shareConfig_' + uuid( );
		session.setItem( sessionId, JSON.stringify( shareConfig ) );
		Vue.prototype.$loading.hide( );
		if ( isReplace ) {
			router.replace( '/share', {
				share: encodeURIComponent( `bitscan${path}?${param}` ),
				shareType: sessionId
			} );
		} else {
			router.push( '/share', {
				share: encodeURIComponent( `bitscan${path}?${param}` ),
				shareType: sessionId
			} );
		}
	} else {
		Vue.prototype.$loading.hide( );
		Vue.prototype.$confirm( '二维码参数错误!004WXT', [ {
			text: '知道了'
		} ] )
	}
}

//根据pageconfig,ywdy返回配置的将登已登别名
const returnConfigNameFn = ( pageConfig, hddy ) => {
	console.log(8845554,pageConfig,hddy)
	let returnObj = {
		jdStr: '',
		ydStr: '',
		jdQl: '',
		ydQl: '',
		group_hd_name: '',
		group_jd_gr_name: '',
		group_jd_ql_name: '',
		group_jd_f_name: '',
		group_yd_f_name: '',
		group_yd_gr_name: '',
		group_yd_ql_name: ''
	}
	pageConfig.sort.forEach( val => {
		if ( val.module == 'hd' ) {
			returnObj.group_hd_name = val.showName;
		}
		if ( val.module == 'jd_gr' ) {
			returnObj.group_jd_gr_name = val.showName;
		}
		if ( val.module == 'jd_ql' ) {
			returnObj.group_jd_ql_name = val.showName;
		}
		if ( val.module == 'jd_f' ) {
			returnObj.group_jd_f_name = val.showName;
		}
		if ( val.module == 'yd_f' ) {
			returnObj.group_yd_f_name = val.showName;
		}
		if ( val.module == 'yd_gr' ) {
			returnObj.group_yd_gr_name = val.showName;
		}
		if ( val.module == 'yd_ql' ) {
			returnObj.group_yd_ql_name = val.showName;
		}
		if ( hddy.hdczqllb == '所有权' && val.qllb == '所有权' && val.module == 'jd_gr' ) {
			returnObj.jdStr = val.showName;
			returnObj.jdQl = 'jd_syq';
		} else if ( hddy.hdczqllb == '抵押权' && val.qllb == '抵押权' && val.module == 'jd_gr' ) {
			returnObj.jdStr = val.showName;
			returnObj.jdQl = 'jd_dyq';
		} else if ( hddy.hdczqllb == '用益权' && val.qllb == '用益权' && val.module == 'jd_gr' ) {
			returnObj.jdStr = val.showName;
			returnObj.jdQl = 'jd_yyq';
		} else if ( hddy.hdczqllb == '限制权' && val.qllb == '限制权' && val.module == 'jd_gr' ) {
			returnObj.jdStr = val.showName;
			returnObj.jdQl = 'jd_xzq';
		}
		if ( hddy.hdczqllb == '所有权' && val.qllb == '所有权' && val.module == 'yd_gr' ) {
			returnObj.ydStr = val.showName;
			returnObj.ydQl = 'yd_syq';
		} else if ( hddy.hdczqllb == '抵押权' && val.qllb == '抵押权' && val.module == 'yd_gr' ) {
			returnObj.ydStr = val.showName;
			returnObj.ydQl = 'yd_dyq';
		} else if ( hddy.hdczqllb == '用益权' && val.qllb == '用益权' && val.module == 'yd_gr' ) {
			returnObj.ydStr = val.showName;
			returnObj.ydQl = 'yd_yyq';
		} else if ( hddy.hdczqllb == '限制权' && val.qllb == '限制权' && val.module == 'yd_gr' ) {
			returnObj.ydStr = val.showName;
			returnObj.ydQl = 'yd_xzq';
		}
	} )
	return returnObj;
}
//初始化 申请执行人信息
const initSQZXRFn = ( modulesData, hddy ) => {
	//邢台 限制  申请执行人
	if ( hddy.hdczqllb == '限制权' && hddy.llywmc.indexOf( '注销' ) == -1 && hddy.hdwzh == '首活动' && modulesData.hd.hdwzh == '首活动' && modulesData.hd.ywxlxh == '18345' ) {
		let hasSqzxr = false;
		for ( let item of modulesData.jd_gr ) {
			if ( ( item.grlb && item.grlb == '申请执行人' ) || ( item.js && item.js == '申请执行人' ) ) {
				hasSqzxr = true;
				break;
			}
		}
		if ( !hasSqzxr ) {
			modulesData.jd_gr.push( {
				qllb: hddy.hdczqllb,
				grlb: '申请执行人',
				grqch: '',
				zjlb: '居民身份证',
				zjhm: '',
				lxdh: '',
				hj: '',
				wxno: '',
				dz: '',
				mz: '',
				gj: '',
				sshy: '',
				fzjg: '',
				sfyx: '1'
			} )
		}
	}
	return modulesData;
}
//初始化快递信息
const initKDXXFn = ( modulesData ) => {
	let yd_kdxx_exist = false;
	let jd_kdxx_exist = false;
	if ( modulesData.kdxx && modulesData.kdxx.length > 0 ) {
		modulesData.kdxx.forEach( val => {
			if ( val.lb == '已登快递信息' ) {
				yd_kdxx_exist = true;
			}
			if ( val.lb == '将登快递信息' ) {
				jd_kdxx_exist = true;
			}
		} );
	}
	if ( !yd_kdxx_exist ) {
		modulesData.kdxx.push( {
			grqch: '',
			yzbm: '',
			yddhhm: '',
			lxs: '',
			lxshi: '',
			lxqx: '',
			lxxxdz: '',
			lb: '已登快递信息'
		} );
	}
	if ( !jd_kdxx_exist ) {
		modulesData.kdxx.push( {
			grqch: '',
			yzbm: '',
			yddhhm: '',
			lxs: '',
			lxshi: '',
			lxqx: '',
			lxxxdz: '',
			lb: '将登快递信息'
		} );
	}
	return modulesData;
}

//根据业务定义的sfsmrz 1需要
const bitKycFn = async ( hddy, grData, options ) => {
	await document.activeElement.blur( );
	return new Promise( ( resolve, reject ) => {
		if ( hddy.sfsmrz == 1 ) {
			if ( deviceType == 'Mobile' ) {
				let grInfo, opts;
				if ( grData == void 0 ) {
					grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
				} else {
					grInfo = grData;
				}
				if ( options == void 0 ) {
					opts = {};
				} else {
					opts = options;
				}
				window.bitPlugins.bitKyc( {
					grqch: grInfo.grqch,
					zjhm: grInfo.zjhm,
					...opts
				} ).then( async res1 => {
					if ( res1.msg == '活体核验成功' ) {
						Vue.prototype.$message.success( '人体核验通过!' );
						resolve( res1 )
					} else {
						Vue.prototype.$loading.hide( );
						Vue.prototype.$message.error( res1.msg );
						reject( res1 );
					}
				} ).catch( err => {
					Vue.prototype.$loading.hide( );
					// Vue.prototype.$message.error(err);
					Vue.prototype.$confirm( err, [ {
						text: '知道',
						onPress: ( ) => {
							reject( err );
						}
					} ] );
				} );
			} else {
				Vue.prototype.$loading.hide( );
				Vue.prototype.$confirm( '请在移动设备上完成人脸识别!004WXT', [ {
					text: '知道了',
					onPress: ( ) => {
						reject( );
					}
				} ] )
			}
		} else {
			console.log( '不人脸识别' )
			resolve( )
		}
	} )
}

//签名确认
const signature = async ( ywbh,hddy, grData ) => {
	await document.activeElement.blur( );
	return new Promise( ( resolve, reject ) => {
		Vue.prototype.$signature( {
			ywbh: ywbh,
			hddy:hddy
		} ).then( base64 => {
			Vue.prototype.$loading.show( );
			let grInfo;
			if ( grData == void 0 ) {
				grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
			} else {
				grInfo = grData
			}
			autoUpLoadFn( [ {
				zjmc: '电子签名',
				czzt: grInfo.grqch,
				czztdm: grInfo.zjhm,
				imgdata: base64.split( ',' )[ 1 ],
				suffix: 'png'
			} ], ywbh ).then( res => {
				resolve( res );
			} )
		} ).catch( err => {
			Vue.prototype.$loading.hide( );
			reject( err );
		} );
	} )
}
/*324-新增人脸签名上传*/
//20210922 人脸识别后无论成功还是失败也可继续

const bitFaceFn = async ( grInfo, opts, signType, grType, callBack ) => {
	//是否是小程序环境
	if(window.__wxjs_environment == 'miniprogram'){
		//获取人脸识别存储结果
		Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/getRlsbResult',{
			grqch:grInfo.grqch,
			zjhm:grInfo.zjhm
		}).then(response=>{
			if(response.zt_cn=='通过'){
				if ( callBack ) {
					callBack( {msg:'活体核验成功'} );
				}
			}else{
				window.bitPlugins.bitKyc( {
					grqch: grInfo.grqch,
					zjhm: grInfo.zjhm,
					...opts,
					signType,
					grType
				} ).then( res => {
					if ( res.msg == '活体核验成功' ) {
						Vue.prototype.$message.success( '人体核验通过!' );
						if ( callBack ) {
							callBack( res );
						}
					}
				} ).catch( async err => {
					if ( deviceType == 'Mobile' && window.baseConfig.versionType.indexOf( '盐城' ) == -1 && window.baseConfig.versionType.indexOf( '北海' ) == -1) {
						await Vue.prototype.$popPanel( '人脸识别未通过,您可以重新识别或补录现场照后可继续！', ( res ) => {
							if ( callBack ) {
								callBack( {
									msg: '',
									cameraImage: res[ 0 ]
								} );
							}
						},async()=>{
							await bitFaceFn(grInfo, opts, signType, grType, callBack);
						} )
					} else {
						//PC上无法补录 弹出报错提示
						Vue.prototype.$message.error( '人体核验未通过!' );
					}
				} )
			}
		})
	}else{
		window.bitPlugins.bitKyc( {
			grqch: grInfo.grqch,
			zjhm: grInfo.zjhm,
			...opts,
			signType,
			grType
		} ).then( res => {
			if ( res.msg == '活体核验成功' ) {
				Vue.prototype.$message.success( '人体核验通过!' );
				if ( callBack ) {
					callBack( res );
				}
			}
		} ).catch( async err => {
			if ( deviceType == 'Mobile' && window.baseConfig.versionType.indexOf( '盐城' ) == -1) {
				await Vue.prototype.$popPanel( '人脸识别未通过,您可以重新识别或补录现场照后可继续！', ( res ) => {
					if ( callBack ) {
						callBack( {
							msg: '',
							cameraImage: res[ 0 ]
						} );
					}
				},async()=>{
					await bitFaceFn(grInfo, opts, signType, grType, callBack);
				} )
			} else {
				//PC上无法补录 弹出报错提示
				Vue.prototype.$message.error( '人体核验未通过!' );
			}
		} )
	}
}
const bitFaceSignUpload = async ( ywbh, hddy, signType = null, grType = null, grData, options ) => {
	await document.activeElement.blur( );
	return new Promise( ( resolve, reject ) => {
		//由于北海 业务不同 取消掉身份证固化
		if ( window.baseConfig.versionType.indexOf( '北海' ) != -1 ) {
			let grInfo;
			if ( grData == void 0 ) {
				grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
			} else {
				grInfo = grData
			}
			if ( hddy.sfsmrz == 1 ) {
				if ( deviceType == 'Mobile' ) {
					let opts;
					if ( options == void 0 ) {
						opts = {};
					} else {
						opts = options;
					}
					bitFaceFn( grInfo, opts, signType, grType, async ( res1 ) => {
						bhqzts(hddy,ywbh).then(zt=>{
							Vue.prototype.$signature( {
								ywbh: ywbh,
								hddy: hddy
							} ).then( async base64 => {
								await Vue.prototype.$loading.show( );
								let arr = [ {
									zjmc: '电子签名',
									czzt: grInfo.grqch,
									czztdm: grInfo.zjhm,
									suffix: 'png',
									imgdata: base64.split( ',' )[ 1 ]
								} ]
								if ( res1.cameraImage ) {
									arr.unshift( {
										zjmc: '现场照',
										czzt: grInfo.grqch,
										czztdm: grInfo.zjhm,
										imgdata: res1.cameraImage
									} )
								}
								await autoUpLoadFn( arr, ywbh ).then( res2 => {
									resolve( res2 );
								} )
							} ).catch( err => {
								Vue.prototype.$loading.hide( );
								reject( err );
							} );
						})
					} )
				} else {
					Vue.prototype.$loading.hide( );
					Vue.prototype.$confirm( '请在移动设备上完成人脸识别!004WXT', [ {
						text: '知道了',
						onPress: ( ) => {
							reject( );
						}
					} ] )
				}
			} else {
				/*不人脸识别但是要签名*/
				Vue.prototype.$signature( {
					ywbh: ywbh,
					hddy: hddy
				} ).then( async base64 => {
					await Vue.prototype.$loading.show( );
					let arr = [ {
						zjmc: '电子签名',
						czzt: grInfo.grqch,
						czztdm: grInfo.zjhm,
						suffix: 'png',
						imgdata: base64.split( ',' )[ 1 ]
					} ]
					await autoUpLoadFn( arr, ywbh ).then( res2 => {
						resolve( res2 );
					} )
				} ).catch( err => {
					Vue.prototype.$loading.hide( );
					reject( err );
				} );
			}
		}else if(window.baseConfig.versionType.indexOf( '铜陵' ) != -1){
			sfzable( ywbh ).then(async res => {
				let grInfo;
				//视频询问
				let bjspxwupload=false
				let grjs=false
				let spxwwjxh;
				let spxwwjmc;				
				if ( grData == void 0 ) {
					grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
				} else {
					grInfo = grData
				}
				let opts;
				if ( options == void 0 ) {
					opts = {};
				} else {
					opts = options;
				}
				if(hddy.sfsmrz == 1){
					Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {
						ywbh:ywbh
					}).then(response=>{
							if(response.ywsfxyqz == '是'){
								//铜陵 开启电子签章则不需要系统签字/人脸识别了
								resolve('1')
							}else{
								res.total.forEach( v => {
									if(v.wjmc.indexOf('视频询问')!=-1){
										bjspxwupload=true
										spxwwjxh = v.wjxh;
										spxwwjmc = v.wjmc;
										if ( v.uploadList.length > 0 ) {
											v.uploadList.forEach( m => {
												if ( m.czztdm == grInfo.zjhm ) {
													bjspxwupload = false
												}
											} )
										}
									}
								})	
								 getYwDetail(ywbh).then(response=>{
									if(response.yd_gr.length>0){
										response.yd_gr.map(v=>{
											if(v.grlb=='出让方'||v.grlb=='抵押人'){
												if(v.zjhm==grInfo.zjhm){
													grjs=true
													return
												}
											}
										})
									}
									if(deviceType == 'Mobile'){
										if(bjspxwupload&&grjs){
											Vue.prototype.$videoUpload(ywbh,grInfo,spxwwjxh,spxwwjmc).then(response=>{
												bitFaceFn( grInfo, opts, signType, grType, async ( res1 ) => {
													Vue.prototype.$signature( {
														ywbh: ywbh,
														hddy: hddy
													} ).then( async base64 => {
														await Vue.prototype.$loading.show( );
														let arr = [ {
															zjmc: '电子签名',
															czzt: grInfo.grqch,
															czztdm: grInfo.zjhm,
															suffix: 'png',
															imgdata: base64.split( ',' )[ 1 ]
														} ]
														if ( res1.cameraImage ) {
															arr.unshift( {
																zjmc: '现场照',
																czzt: grInfo.grqch,
																czztdm: grInfo.zjhm,
																imgdata: res1.cameraImage
															} )
														}
														await autoUpLoadFn( arr, ywbh ).then( res2 => {
															resolve( res2 );
														} )
													} ).catch( err => {
														Vue.prototype.$loading.hide( );
														reject( err );
													} );
												} )
											})
										}else{
											bitFaceFn( grInfo, opts, signType, grType, async ( res1 ) => {
												Vue.prototype.$signature( {
													ywbh: ywbh,
													hddy: hddy
												} ).then( async base64 => {
													await Vue.prototype.$loading.show( );
													let arr = [ {
														zjmc: '电子签名',
														czzt: grInfo.grqch,
														czztdm: grInfo.zjhm,
														suffix: 'png',
														imgdata: base64.split( ',' )[ 1 ]
													} ]
													if ( res1.cameraImage ) {
														arr.unshift( {
															zjmc: '现场照',
															czzt: grInfo.grqch,
															czztdm: grInfo.zjhm,
															imgdata: res1.cameraImage
														} )
													}
													await autoUpLoadFn( arr, ywbh ).then( res2 => {
														resolve( res2 );
													} )
												} ).catch( err => {
													Vue.prototype.$loading.hide( );
													reject( err );
												} );
											} )
										}
									}else{
										Vue.prototype.$loading.hide( );
										Vue.prototype.$confirm( '请在移动设备上完成人脸识别!004WXT', [ {
											text: '知道了',
											onPress: ( ) => {
												reject( );
											}
										} ] )
									}
								})
							}
					})
				}else {
					Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {
						ywbh:ywbh
					}).then(response=>{
						if(response.ywsfxyqz == '是'){
							//铜陵 开启电子签章则不需要系统签字了
							resolve('1')
						}else{
							Vue.prototype.$signature( {
								ywbh: ywbh,
								hddy: hddy
							} ).then( async base64 => {
								console.log( 3 )
								await Vue.prototype.$loading.show( );
								let arr = [ {
									zjmc: '电子签名',
									czzt: grInfo.grqch,
									czztdm: grInfo.zjhm,
									suffix: 'png',
									imgdata: base64.split( ',' )[ 1 ]
								} ]
								await autoUpLoadFn( arr, ywbh ).then( res2 => {
									resolve( res2 );
								} )
							} ).catch( err => {
								Vue.prototype.$loading.hide( );
								reject( err );
							} );
						}
					})
					
				}
			})
		}
		 else {
			sfzable( ywbh ).then( res => {
				let wjxh;
				let wjmc;
				let uploadState = false
				let sfzlist=['身份证','居民身份证','转入方身份证','转出方身份证']
				//宝鸡视频询问
				let bjspxwupload=false
				let spxwwjxh;
				let spxwwjmc;
				let grInfo;
				if ( grData == void 0 ) {
					grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
				} else {
					grInfo = grData
				}
				res.total.forEach( v => {
					if ( sfzlist.indexOf(v.wjmc) != -1 ) {
						uploadState=true
						wjxh = v.wjxh;
						wjmc = v.wjmc;
						if ( v.uploadList.length > 0 ) {
							v.uploadList.forEach( m => {
								if ( m.czztdm == grInfo.zjhm ) {
									uploadState = false
								}
							} )
						}
					}else if(window.baseConfig.versionType.indexOf( '宝鸡' ) != -1){//暂时取消没有地方用 用xxx代替
						if(v.wjmc.indexOf('视频询问')!=-1){
							bjspxwupload=true
							spxwwjxh = v.wjxh;
							spxwwjmc = v.wjmc;
							if ( v.uploadList.length > 0 ) {
								v.uploadList.forEach( m => {
									if ( m.czztdm == grInfo.zjhm ) {
										bjspxwupload = false
									}
								} )
							}
						}
					}
				} )
				//为false则需要上传身份证
				if ( uploadState) {
					//铜陵不在这里上传身份证
					Vue.prototype.$idcardUpload( ywbh, res.total, grInfo, wjxh, wjmc ).then( res0 => {
						if ( res0 ) {
							if ( hddy.sfsmrz == 1) {
								if ( deviceType == 'Mobile' || window.baseConfig.versionType.indexOf( '重庆' ) != -1 ) { //重庆 PC端 人脸识别
									let opts;
									if ( options == void 0 ) {
										opts = {};
									} else {
										opts = options;
									}
									//宝鸡视频询问
									if(bjspxwupload){
										Vue.prototype.$videoUpload(ywbh,grInfo,spxwwjxh,spxwwjmc).then(response=>{
											bitFaceFn( grInfo, opts, signType, grType, async ( res1 ) => {
												Vue.prototype.$signature( {
													ywbh: ywbh,
													hddy: hddy
												} ).then( async base64 => {
													await Vue.prototype.$loading.show( );
													let arr = [ {
														zjmc: '电子签名',
														czzt: grInfo.grqch,
														czztdm: grInfo.zjhm,
														suffix: 'png',
														imgdata: base64.split( ',' )[ 1 ]
													} ]
													if ( res1.cameraImage ) {
														arr.unshift( {
															zjmc: '现场照',
															czzt: grInfo.grqch,
															czztdm: grInfo.zjhm,
															imgdata: res1.cameraImage
														} )
													}
													await autoUpLoadFn( arr, ywbh ).then( res2 => {
														resolve( res2 );
													} )
												} ).catch( err => {
													Vue.prototype.$loading.hide( );
													reject( err );
												} );
											} )
										})
									}
									else{
										bitFaceFn( grInfo, opts, signType, grType, async ( res1 ) => {
											if ( window.baseConfig.versionType.indexOf( '邢台' ) != -1  &&( hddy.sjywmc.indexOf( '现房买卖' ) >= 0 ||hddy.sjywmc.indexOf( '存量房' ) >= 0 || hddy.sjywmc.indexOf( '期房买卖' ) >= 0 || hddy.sjywmc.indexOf( '期房开发企业更内容' ) >= 0 )) {
												resolve( '1' )
												return false
											}
											Vue.prototype.$signature( {
												ywbh: ywbh,
												hddy: hddy
											} ).then( async base64 => {
												await Vue.prototype.$loading.show( );
												let arr = [ {
													zjmc: '电子签名',
													czzt: grInfo.grqch,
													czztdm: grInfo.zjhm,
													suffix: 'png',
													imgdata: base64.split( ',' )[ 1 ]
												} ]
												if ( res1.cameraImage ) {
													arr.unshift( {
														zjmc: '现场照',
														czzt: grInfo.grqch,
														czztdm: grInfo.zjhm,
														imgdata: res1.cameraImage
													} )
												}
												await autoUpLoadFn( arr, ywbh ).then( res2 => {
													resolve( res2 );
												} )
											} ).catch( err => {
												Vue.prototype.$loading.hide( );
												reject( err );
											} );
										} )
									}
								} else {
									Vue.prototype.$loading.hide( );
									Vue.prototype.$confirm( '请在移动设备上完成人脸识别!004WXT', [ {
										text: '知道了',
										onPress: ( ) => {
											reject( );
										}
									} ] )
								}
							} else {
								/*不人脸识别但是要签名*/
								if ( window.baseConfig.versionType.indexOf( '重庆' ) != -1 ) {
									resolve( '1' )
								}
								else if ( window.baseConfig.versionType.indexOf( '邢台' ) != -1  &&( hddy.sjywmc.indexOf( '现房买卖' ) >= 0 || hddy.sjywmc.indexOf( '存量房' ) >= 0 || hddy.sjywmc.indexOf( '期房买卖' ) >= 0 || hddy.sjywmc.indexOf( '期房开发企业更内容' ) >= 0 )) {
									resolve( '1' )
									return false
								}
								else {
									if(bjspxwupload){
										//宝鸡视频询问
										Vue.prototype.$videoUpload(ywbh,grInfo,spxwwjxh,spxwwjmc).then(res2=>{
											Vue.prototype.$signature( {
												ywbh: ywbh,
												hddy: hddy
											} ).then( async base64 => {
												console.log( 3 )
												await Vue.prototype.$loading.show( );
												let arr = [ {
													zjmc: '电子签名',
													czzt: grInfo.grqch,
													czztdm: grInfo.zjhm,
													suffix: 'png',
													imgdata: base64.split( ',' )[ 1 ]
												} ]
												await autoUpLoadFn( arr, ywbh ).then( res2 => {
													resolve( res2 );
												} )
											} ).catch( err => {
												Vue.prototype.$loading.hide( );
												reject( err );
											} );
										})
									}else{
										Vue.prototype.$signature( {
											ywbh: ywbh,
											hddy: hddy
										} ).then( async base64 => {
											console.log( 3 )
											await Vue.prototype.$loading.show( );
											let arr = [ {
												zjmc: '电子签名',
												czzt: grInfo.grqch,
												czztdm: grInfo.zjhm,
												suffix: 'png',
												imgdata: base64.split( ',' )[ 1 ]
											} ]
											await autoUpLoadFn( arr, ywbh ).then( res2 => {
												resolve( res2 );
											} )
										} ).catch( err => {
											Vue.prototype.$loading.hide( );
											reject( err );
										} );
									}
								}
							}
						}
					} ).catch(err=>{
						reject(err)
					})
				} else {
					//添加一个重庆人脸识别判断
					if ( hddy.sfsmrz == 1 ) {
						if ( deviceType == 'Mobile' || window.baseConfig.versionType.indexOf( '重庆' ) != -1 ) { //重庆 PC端 人脸识别
							let opts;
							if ( options == void 0 ) {
								opts = {};
							} else {
								opts = options;
							}
							//宝鸡视频询问
							if(bjspxwupload){
								Vue.prototype.$videoUpload(ywbh,grInfo,spxwwjxh,spxwwjmc).then(response=>{
									bitFaceFn( grInfo, opts, signType, grType, async ( res1 ) => {
										if(window.baseConfig.versionType.indexOf( 'xxx' ) != -1){//没有城市需要取消签名 暂时用xxx代替
											Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {
												ywbh:ywbh
											}).then(response=>{
												if(response.ywsfxyqz == '是'){
													//铜陵 开启电子签章则不需要系统签字了
													resolve('1')
												}else{
													Vue.prototype.$signature( {
														ywbh: ywbh,
														hddy: hddy
													} ).then( async base64 => {
														await Vue.prototype.$loading.show( );
														let arr = [ {
															zjmc: '电子签名',
															czzt: grInfo.grqch,
															czztdm: grInfo.zjhm,
															suffix: 'png',
															imgdata: base64.split( ',' )[ 1 ]
														} ]
														if ( res1.cameraImage ) {
															arr.unshift( {
																zjmc: '现场照',
																czzt: grInfo.grqch,
																czztdm: grInfo.zjhm,
																imgdata: res1.cameraImage
															} )
														}
														await autoUpLoadFn( arr, ywbh ).then( res2 => {
															resolve( res2 );
														} )
													} ).catch( err => {
														Vue.prototype.$loading.hide( );
														reject( err );
													} );
												}
											})
										}else{
											Vue.prototype.$signature( {
												ywbh: ywbh,
												hddy: hddy
											} ).then( async base64 => {
												await Vue.prototype.$loading.show( );
												let arr = [ {
													zjmc: '电子签名',
													czzt: grInfo.grqch,
													czztdm: grInfo.zjhm,
													suffix: 'png',
													imgdata: base64.split( ',' )[ 1 ]
												} ]
												if ( res1.cameraImage ) {
													arr.unshift( {
														zjmc: '现场照',
														czzt: grInfo.grqch,
														czztdm: grInfo.zjhm,
														imgdata: res1.cameraImage
													} )
												}
												await autoUpLoadFn( arr, ywbh ).then( res2 => {
													resolve( res2 );
												} )
											} ).catch( err => {
												Vue.prototype.$loading.hide( );
												reject( err );
											} );
										}
									} )
								})
							}else{
								bitFaceFn( grInfo, opts, signType, grType, async ( res1 ) => {
									if ( window.baseConfig.versionType.indexOf( '邢台' ) != -1  &&( hddy.sjywmc.indexOf( '现房买卖' ) >= 0 || hddy.sjywmc.indexOf( '存量房' ) >= 0 || hddy.sjywmc.indexOf( '期房买卖' ) >= 0 || hddy.sjywmc.indexOf( '期房开发企业更内容' ) >= 0 )) {
										resolve( '1' )
										return false
									}
									if(window.baseConfig.versionType.indexOf( 'xxx' ) != -1){//没有城市需要取消签名 暂时用xxx代替
										Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {
											ywbh:ywbh
										}).then(response=>{
											if(response.ywsfxyqz == '是'){
												//铜陵 开启电子签章则不需要系统签字了
												resolve('1')
											}else{
												Vue.prototype.$signature( {
													ywbh: ywbh,
													hddy: hddy
												} ).then( async base64 => {
													await Vue.prototype.$loading.show( );
													let arr = [ {
														zjmc: '电子签名',
														czzt: grInfo.grqch,
														czztdm: grInfo.zjhm,
														suffix: 'png',
														imgdata: base64.split( ',' )[ 1 ]
													} ]
													if ( res1.cameraImage ) {
														arr.unshift( {
															zjmc: '现场照',
															czzt: grInfo.grqch,
															czztdm: grInfo.zjhm,
															imgdata: res1.cameraImage
														} )
													}
													await autoUpLoadFn( arr, ywbh ).then( res2 => {
														resolve( res2 );
													} )
												} ).catch( err => {
													Vue.prototype.$loading.hide( );
													reject( err );
												} );
											}
										})
									}else{
										Vue.prototype.$signature( {
											ywbh: ywbh,
											hddy: hddy
										} ).then( async base64 => {
											await Vue.prototype.$loading.show( );
											let arr = [ {
												zjmc: '电子签名',
												czzt: grInfo.grqch,
												czztdm: grInfo.zjhm,
												suffix: 'png',
												imgdata: base64.split( ',' )[ 1 ]
											} ]
											if ( res1.cameraImage ) {
												arr.unshift( {
													zjmc: '现场照',
													czzt: grInfo.grqch,
													czztdm: grInfo.zjhm,
													imgdata: res1.cameraImage
												} )
											}
											await autoUpLoadFn( arr, ywbh ).then( res2 => {
												resolve( res2 );
											} )
										} ).catch( err => {
											Vue.prototype.$loading.hide( );
											reject( err );
										} );
									}
								} )
							}
						} else {
							Vue.prototype.$loading.hide( );
							Vue.prototype.$confirm( '请在移动设备上完成人脸识别!004WXT', [ {
								text: '知道了',
								onPress: ( ) => {
									reject( );
								}
							} ] )
						}
					} else {
						/*不人脸识别但是要签名*/
						if ( window.baseConfig.versionType.indexOf( '重庆' ) != -1 ) {
							resolve( '1' )
						} 
						else if ( window.baseConfig.versionType.indexOf( '邢台' ) != -1 &&( hddy.sjywmc.indexOf( '现房买卖' ) >= 0 || hddy.sjywmc.indexOf( '存量房' ) >= 0 || hddy.sjywmc.indexOf( '期房买卖' ) >= 0|| hddy.sjywmc.indexOf( '期房开发企业更内容' ) >= 0)  ) {
							resolve( '1' )
						} 
						else {
							console.log(523,bjspxwupload)
							if(bjspxwupload){
								Vue.prototype.$videoUpload(ywbh,grInfo,spxwwjxh,spxwwjmc).then(res2=>{
									if(window.baseConfig.versionType.indexOf( 'xxx' ) != -1){//没有城市需要取消签名 暂时用xxx代替
										Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {
											ywbh:ywbh
										}).then(response=>{
											if(response.ywsfxyqz == '是'){
												//铜陵 开启电子签章则不需要系统签字了
												resolve('1')
											}else{
												Vue.prototype.$signature( {
													ywbh: ywbh,
													hddy: hddy
												} ).then( async base64 => {
													console.log( 3 )
													await Vue.prototype.$loading.show( );
													let arr = [ {
														zjmc: '电子签名',
														czzt: grInfo.grqch,
														czztdm: grInfo.zjhm,
														suffix: 'png',
														imgdata: base64.split( ',' )[ 1 ]
													} ]
													await autoUpLoadFn( arr, ywbh ).then( res2 => {
														resolve( res2 );
													} )
												} ).catch( err => {
													Vue.prototype.$loading.hide( );
													reject( err );
												} );
											}
										})
									}
									else{
										Vue.prototype.$signature( {
											ywbh: ywbh,
											hddy: hddy
										} ).then( async base64 => {
											console.log( 3 )
											await Vue.prototype.$loading.show( );
											let arr = [ {
												zjmc: '电子签名',
												czzt: grInfo.grqch,
												czztdm: grInfo.zjhm,
												suffix: 'png',
												imgdata: base64.split( ',' )[ 1 ]
											} ]
											await autoUpLoadFn( arr, ywbh ).then( res2 => {
												resolve( res2 );
											} )
										} ).catch( err => {
											Vue.prototype.$loading.hide( );
											reject( err );
										} );
									}
								})
							}else{
								if(window.baseConfig.versionType.indexOf( 'xxx' ) != -1){//没有城市需要取消签名 暂时用xxx代替
									Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {
										ywbh:ywbh
									}).then(response=>{
										if(response.ywsfxyqz == '是'){
											//铜陵 开启电子签章则不需要系统签字了
											resolve('1')
										}else{
											Vue.prototype.$signature( {
												ywbh: ywbh,
												hddy: hddy
											} ).then( async base64 => {
												console.log( 3 )
												await Vue.prototype.$loading.show( );
												let arr = [ {
													zjmc: '电子签名',
													czzt: grInfo.grqch,
													czztdm: grInfo.zjhm,
													suffix: 'png',
													imgdata: base64.split( ',' )[ 1 ]
												} ]
												await autoUpLoadFn( arr, ywbh ).then( res2 => {
													resolve( res2 );
												} )
											} ).catch( err => {
												Vue.prototype.$loading.hide( );
												reject( err );
											} );
										}
									})
								}else{
									Vue.prototype.$signature( {
										ywbh: ywbh,
										hddy: hddy
									} ).then( async base64 => {
										console.log( 3 )
										await Vue.prototype.$loading.show( );
										let arr = [ {
											zjmc: '电子签名',
											czzt: grInfo.grqch,
											czztdm: grInfo.zjhm,
											suffix: 'png',
											imgdata: base64.split( ',' )[ 1 ]
										} ]
										await autoUpLoadFn( arr, ywbh ).then( res2 => {
											resolve( res2 );
										} )
									} ).catch( err => {
										Vue.prototype.$loading.hide( );
										reject( err );
									} );
								}
							}
						}
					}
				}
			} )
		}
	} )
}

// const bitFaceSignUpload = async (ywbh, hddy, grData,options) => {
// 	await document.activeElement.blur();
// 	return new Promise((resolve, reject) => {
// 		//由于北海 业务不同 取消掉身份证固化
// 		if(window.baseConfig.versionType.indexOf('北海')!=-1){
// 			let grInfo;
// 			if (grData == void 0) {
// 				grInfo = JSON.parse(storage.getItem('_userinfo'));
// 			} else {
// 				grInfo = grData
// 			}
// 			if (hddy.sfsmrz == 1) {
// 				if (deviceType == 'Mobile') {
// 					let opts;
// 					if (options == void 0) {
// 						opts = {};
// 					} else {
// 						opts = options;
// 					}
// 					window.bitPlugins.bitKyc({ grqch: grInfo.grqch, zjhm: grInfo.zjhm,...opts }).then(async res1 => {
// 						if (res1.msg == '活体核验成功') {
// 							// resolve(res1)
// 							Vue.prototype.$message.success('人体核验通过!');
// 							Vue.prototype.$signature({ywbh:ywbh,hddy:hddy}).then(async base64 => {
// 								await Vue.prototype.$loading.show();
// 								let arr = [{
// 									zjmc: '电子签名',
// 									czzt: grInfo.grqch,
// 									czztdm: grInfo.zjhm,
// 									suffix: 'png',
// 									imgdata: base64.split(',')[1]
// 								}]
// 								if (res1.cameraImage) {
// 									arr.unshift({
// 										zjmc: '现场照',
// 										czzt: grInfo.grqch,
// 										czztdm: grInfo.zjhm,
// 										imgdata: res1.cameraImage
// 									})
// 								}
// 								await autoUpLoadFn(arr, ywbh).then(res2 => {
// 									resolve(res2);
// 								})
// 							}).catch(err => {
// 								Vue.prototype.$loading.hide();
// 								reject(err);
// 							});

// 						} else {
// 							Vue.prototype.$loading.hide();
// 							Vue.prototype.$message.error(res1.msg);
// 							reject(res1);
// 						}
// 					}).catch(err => {
// 						Vue.prototype.$loading.hide();
// 						Vue.prototype.$message.error(err);
// 						reject(err);
// 					});
// 				} else {
// 					Vue.prototype.$loading.hide();
// 					Vue.prototype.$confirm('请在移动设备上完成人脸识别!004WXT', [{
// 						text: '知道了', onPress: () => {
// 							reject();
// 						}
// 					}])
// 				}
// 			} else {
// 				/*不人脸识别但是要签名*/
// 				Vue.prototype.$signature({ywbh:ywbh,hddy:hddy}).then(async base64 => {
// 					await Vue.prototype.$loading.show();
// 					let arr = [{
// 						zjmc: '电子签名',
// 						czzt: grInfo.grqch,
// 						czztdm: grInfo.zjhm,
// 						suffix: 'png',
// 						imgdata: base64.split(',')[1]
// 					}]
// 					await autoUpLoadFn(arr, ywbh).then(res2 => {
// 						resolve(res2);
// 					})
// 				}).catch(err => {
// 					Vue.prototype.$loading.hide();
// 					reject(err);
// 				});
// 			}
// 		}else{

// 			sfzable(ywbh).then(res=>{
// 				let wjxh;
// 				let wjmc;
// 				let uploadState=false
// 				let grInfo;
// 				if (grData == void 0) {
// 					grInfo = JSON.parse(storage.getItem('_userinfo'));
// 				} else {
// 					grInfo = grData
// 				}
// 				console.log(res)
// 				res.total.forEach(v=>{
// 					if(v.wjmc.indexOf('身份证')!=-1){
// 						wjxh=v.wjxh;
// 						wjmc=v.wjmc;
// 						if(v.uploadList.length>0){
// 							v.uploadList.forEach(m=>{
// 								if(m.czztdm==grInfo.zjhm){
// 									uploadState=true 
// 								}
// 							})
// 						}
// 					}
// 				})
// 				//为false则需要上传身份证
// 				if(!uploadState){
// 					//唤起
// 					Vue.prototype.$idcardUpload(ywbh,res.total,grInfo,wjxh,wjmc).then(res0=>{
// 						if(res0){
// 							if (hddy.sfsmrz == 1) {
// 								if (deviceType == 'Mobile') {
// 									let opts;
// 									if (options == void 0) {
// 										opts = {};
// 									} else {
// 										opts = options;
// 									}
// 									window.bitPlugins.bitKyc({ grqch: grInfo.grqch, zjhm: grInfo.zjhm,...opts }).then(async res1 => {
// 										if (res1.msg == '活体核验成功') {
// 											// resolve(res1)
// 											Vue.prototype.$message.success('人体核验通过!');
// 											Vue.prototype.$signature({ywbh:ywbh,hddy:hddy}).then(async base64 => {
// 												await Vue.prototype.$loading.show();
// 												let arr = [{
// 													zjmc: '电子签名',
// 													czzt: grInfo.grqch,
// 													czztdm: grInfo.zjhm,
// 													suffix: 'png',
// 													imgdata: base64.split(',')[1]
// 												}]
// 												if (res1.cameraImage) {
// 													arr.unshift({
// 														zjmc: '现场照',
// 														czzt: grInfo.grqch,
// 														czztdm: grInfo.zjhm,
// 														imgdata: res1.cameraImage
// 													})
// 												}
// 												await autoUpLoadFn(arr, ywbh).then(res2 => {
// 													resolve(res2);
// 												})
// 											}).catch(err => {
// 												Vue.prototype.$loading.hide();
// 												reject(err);
// 											});

// 										} else {
// 											Vue.prototype.$loading.hide();
// 											Vue.prototype.$message.error(res1.msg);
// 											reject(res1);
// 										}
// 									}).catch(err => {
// 										Vue.prototype.$loading.hide();
// 										Vue.prototype.$message.error(err);
// 										reject(err);
// 									});
// 								} else {
// 									Vue.prototype.$loading.hide();
// 									Vue.prototype.$confirm('请在移动设备上完成人脸识别!004WXT', [{
// 										text: '知道了', onPress: () => {
// 											reject();
// 										}
// 									}])
// 								}
// 							} else {
// 								/*不人脸识别但是要签名*/
// 								Vue.prototype.$signature({ywbh:ywbh,hddy:hddy}).then(async base64 => {
// 									console.log(3)
// 									await Vue.prototype.$loading.show();
// 									let arr = [{
// 										zjmc: '电子签名',
// 										czzt: grInfo.grqch,
// 										czztdm: grInfo.zjhm,
// 										suffix: 'png',
// 										imgdata: base64.split(',')[1]
// 									}]
// 									await autoUpLoadFn(arr, ywbh).then(res2 => {
// 										resolve(res2);
// 									})
// 								}).catch(err => {
// 									Vue.prototype.$loading.hide();
// 									reject(err);
// 								});
// 							}
// 						}
// 					})
// 				}else{
// 					if (hddy.sfsmrz == 1) {
// 						if (deviceType == 'Mobile') {
// 							let opts;
// 							if (options == void 0) {
// 								opts = {};
// 							} else {
// 								opts = options;
// 							}
// 							window.bitPlugins.bitKyc({ grqch: grInfo.grqch, zjhm: grInfo.zjhm,...opts }).then(async res1 => {
// 								if (res1.msg == '活体核验成功') {
// 									// resolve(res1)
// 									Vue.prototype.$message.success('人体核验通过!');
// 									Vue.prototype.$signature({ywbh:ywbh,hddy:hddy}).then(async base64 => {
// 										await Vue.prototype.$loading.show();
// 										let arr = [{
// 											zjmc: '电子签名',
// 											czzt: grInfo.grqch,
// 											czztdm: grInfo.zjhm,
// 											suffix: 'png',
// 											imgdata: base64.split(',')[1]
// 										}]
// 										if (res1.cameraImage) {
// 											arr.unshift({
// 												zjmc: '现场照',
// 												czzt: grInfo.grqch,
// 												czztdm: grInfo.zjhm,
// 												imgdata: res1.cameraImage
// 											})
// 										}
// 										await autoUpLoadFn(arr, ywbh).then(res2 => {
// 											resolve(res2);
// 										})
// 									}).catch(err => {
// 										Vue.prototype.$loading.hide();
// 										reject(err);
// 									});

// 								} else {
// 									Vue.prototype.$loading.hide();
// 									Vue.prototype.$message.error(res1.msg);
// 									reject(res1);
// 								}
// 							}).catch(err => {
// 								Vue.prototype.$loading.hide();
// 								Vue.prototype.$message.error(err);
// 								reject(err);
// 							});
// 						} else {
// 							Vue.prototype.$loading.hide();
// 							Vue.prototype.$confirm('请在移动设备上完成人脸识别!004WXT', [{
// 								text: '知道了', onPress: () => {
// 									reject();
// 								}
// 							}])
// 						}
// 					} else {
// 						/*不人脸识别但是要签名*/
// 						Vue.prototype.$signature({ywbh:ywbh,hddy:hddy}).then(async base64 => {
// 							await Vue.prototype.$loading.show();
// 							let arr = [{
// 								zjmc: '电子签名',
// 								czzt: grInfo.grqch,
// 								czztdm: grInfo.zjhm,
// 								suffix: 'png',
// 								imgdata: base64.split(',')[1]
// 							}]
// 							await autoUpLoadFn(arr, ywbh).then(res2 => {
// 								resolve(res2);
// 							})
// 						}).catch(err => {
// 							Vue.prototype.$loading.hide();
// 							reject(err);
// 						});
// 					}
// 				}
// 			})
// 		}
// 	})
// }
//获取证件列表
const sfzable = async ( ywbh ) => {
	return new Promise( ( resolve, reject ) => {
		Vue.prototype.$http.get( `/file/getYwZjLb/upload?ywbh=${ywbh}` ).then( res => {
			resolve( res )
		} )
	} )
}
//获取业务详情 
const getYwDetail = async ( ywbh ) => {
	return new Promise( ( resolve, reject ) => {
		Vue.prototype.$http.get( `/v2/business/queryDetailData?ywbh=${ywbh}` ).then( res => {
			resolve( res )
		} )
	} )
}
//业务确认
const ywConfirm = async ( ywbh, opt ) => {
	await document.activeElement.blur( );
	return new Promise( ( resolve, reject ) => {
		if ( opt == void 0 ) {
			opt = {}
		}
		Vue.prototype.$api.ywConfirm( {
			ywbh: ywbh,
			sfty: '同意',
			...opt
		} ).then( res => {
			resolve( res );
		} ).catch( err => {
			Vue.prototype.$loading.hide( );
			reject( err );
		} );
	} )
}


//业务保存
const saveFn = async ( modulesData, hddy, ywxh, ywbh ) => {
	await document.activeElement.blur( );
	return new Promise( ( resolve, reject ) => {
		gzfzcFn( modulesData.jd_gr, hddy, async ( ) => {
			//组装数据
			modulesData.ywxh = ywxh;
			modulesData.ywbh = ywbh;
			//20240508 铜陵 期房按揭 已登权利人可添加修改 补权利 
			if(window.baseConfig.versionType.indexOf('铜陵')!=-1&&hddy.sjywmc==='期房按揭'&&modulesData.hd.hdwzh == '首活动' && hddy.hdwzh == '首活动'){
				let lsDyqArr = [];
				let lsDyqObj = {...modulesData.yd_ql.dyq[0]};
				delete lsDyqObj.xgrmc;
				delete lsDyqObj.xgrxh;
				delete lsDyqObj.xgrzjhm;
				delete lsDyqObj.xgrzjlb;
				modulesData.yd_gr.forEach(val=>{
					if(val.grlb==='抵押人'||val.js==='抵押人'){
						lsDyqArr.push({...lsDyqObj,...val})
					}
				})
				modulesData.yd_ql.dyq = lsDyqArr;
			}

			//20251225 铜陵 存量房异议登记修改jd_ql
			if(window.baseConfig.versionType.indexOf('铜陵')!=-1&&hddy.sjywmc==='存量房异议登记'&&modulesData.hd.hdwzh == '首活动' && hddy.hdwzh == '首活动'){
				// 取 jd_ql 数组里的 xgrmc/xgrxh/xgrzjhm/xgrzjlb 覆盖 grqch/grxh/zjhm/zjlb，并去重
				if (modulesData.jd_ql && Array.isArray(modulesData.jd_ql.syq)) {
					const arr = modulesData.jd_ql.syq;
					if (arr.length > 0) {
						const replaced = arr.map(v => {
							const r = { ...v };
							if (r.xgrmc) r.grqch = r.xgrmc;
							if (r.xgrxh) r.grxh = r.xgrxh;
							if (r.xgrzjhm) r.zjhm = r.xgrzjhm;
							if (r.xgrzjlb) r.zjlb = r.xgrzjlb;
							return r;
						});
						modulesData.jd_ql.syq = objArrayUniqueFn(replaced, ['grqch','zjlb','zjhm']);
					}
				}
			}
			//目前 价格存在2个地方 单套跟多套存的地方不一样 单套要给房子赋值
			if (hddy.hdczqllb == '所有权' &&hddy.llywmc.indexOf('注销')==-1&&modulesData.yd_f&&modulesData.yd_f.zhlist&&modulesData.yd_f.zhlist.length>0) {
				if(modulesData.yd_f.zhlist.length==1&&(modulesData.yd_f.zhlist[0].hlist&&modulesData.yd_f.zhlist[0].hlist.length==1)){
					try {
						modulesData.yd_f.zhlist[0].hlist[0].cjjg = modulesData.yd_ql.syq[ 0 ].cjjg;
					} catch (error) {
						
					}
					
				}
			}
			if ( modulesData.jd_ql && modulesData.jd_ql.syq.length > 0 && hddy.hdczqllb == '所有权' &&hddy.llywmc.indexOf('注销')==-1) {
				modulesData.jd_ql.syq.forEach( val => {
					val.cjjg = val.cjjg ? val.cjjg : ((modulesData.yd_ql&&modulesData.yd_ql.syq&&modulesData.yd_ql.syq[ 0 ])?modulesData.yd_ql.syq[ 0 ].cjjg:'');
					val.pgjg = val.pgjg ? val.pgjg : ((modulesData.yd_ql&&modulesData.yd_ql.syq&&modulesData.yd_ql.syq[ 0 ])?modulesData.yd_ql.syq[ 0 ].pgjg:'');
					val.sm = val.sm ? val.sm : ((modulesData.yd_ql&&modulesData.yd_ql.syq&&modulesData.yd_ql.syq[ 0 ])?modulesData.yd_ql.syq[ 0 ].sm:'')
				} )
			}
			//限制  现在支持将登一个人
			if ( modulesData.jd_ql && modulesData.jd_ql.xzq.length > 0 && hddy.hdczqllb == '限制权'&&hddy.llywmc.indexOf('注销')==-1 ) {
				modulesData.jd_ql.xzq.forEach( val => {
					val.qlqsrq = modulesData.jd_ql.xzq[ 0 ].qlqsrq;
					val.qljsrq = modulesData.jd_ql.xzq[ 0 ].qljsrq;
					val.sm = val.sm ? val.sm : modulesData.jd_ql.xzq[ 0 ].sm;
				} )
			}

			//如果快递信息未填 全称 地址 电话
			if ( modulesData.kdxx ) {
				modulesData.kdxx.forEach( val => {
					if ( !val.grqch && !val.lxxxdz && !val.yddhhm ) {
						val.lxs = '';
						val.lxshi = '';
						val.lxqx = '';
					}
				} );
			}

			//如果资金监管没有选择监管银行表示不资金监管
			if ( modulesData.zjjg && modulesData.zjjg.jgxx) {
				if(modulesData.zjjg.jgxx.dwxh == '' || modulesData.zjjg.jgxx.dwxh == null || modulesData.zjjg.jgxx.dwxh == undefined){
					modulesData.zjjg.jgxx = {};
					modulesData.zjjg.ydzhxx = {};
					modulesData.zjjg.jdzhxx = {};
				}
				if(modulesData.zjjg.ydzhxx&&modulesData.zjjg.ydzhxx.zjhm){
					modulesData.hd.clfzjjgYhkhYdZjhm = modulesData.zjjg.ydzhxx.zjhm;
				}
				if(modulesData.zjjg.jdzhxx&&modulesData.zjjg.jdzhxx.zjhm){
					modulesData.hd.clfzjjgYhkhJdZjhm = modulesData.zjjg.jdzhxx.zjhm;
				}
				//这里需要往 预存数据表存储开户行卡号信息
				try{
					
						modulesData.hd.clfzjjgYhkhJdHm  = modulesData.zjjg.jdzhxx.grqch
						modulesData.hd.clfzjjgYhkhJdYhmc  = modulesData.zjjg.jdzhxx.khyh
						modulesData.hd.clfzjjgYhkhJdYhkh  = modulesData.zjjg.jdzhxx.yhzh

						modulesData.hd.clfzjjgYhkhYdHm = modulesData.zjjg.ydzhxx.grqch
                        modulesData.hd.clfzjjgYhkhYdYhmc = modulesData.zjjg.ydzhxx.khyh
                        modulesData.hd.clfzjjgYhkhYdYhkh = modulesData.zjjg.ydzhxx.yhzh
					
					
				}catch(e){}
			}
			//如果是期房买卖更内容
			if(hddy.sjywmc.indexOf('期房开发企业更内容')>=0){
				try{
                    modulesData.jd_f.zhlist.forEach(zh=>{
						zh.hlist.forEach(h=>{
							h.cjjg = modulesData.jd_ql.syq[0].cjjg
						})
					})
                
				}catch(e){
					console.log(e)
				}
				try{
                    modulesData.yd_f.zhlist.forEach(zh=>{
						zh.hlist.forEach(h=>{
							h.cjjg = modulesData.jd_ql.syq[0].cjjg
						})
					})
                
				}catch(e){
					console.log(e)
				}
			}
			//联动过户
			if ( modulesData.ldgh ) {
				modulesData.ldgh.forEach( ( val, index ) => {
					if ( val.accountNo == '' || val.accountNo == null || val.accountNo == undefined ) {
						val.accountNo = '';
						val.sfyx = '0';
					}
				} );
			}

			// 生成业务 限售
			if ( !ywbh || ywbh == '' || ywbh == undefined || ywbh == null ) {
				//2023 除邢台外 其他地方 期房买卖 期房买卖抵的买卖  只能选择一套房子
				if(window.baseConfig.versionType.indexOf('邢台')==-1&&(window.baseConfig.versionType.indexOf('盐城')==-1&&window.baseConfig.lb.indexOf('测试')>=0)&&hddy.hdczqllb == '所有权'&&hddy.sjywmc.indexOf('期房买卖')!=-1){
					if((modulesData.yd_f.zhlist&&modulesData.yd_f.zhlist.length>1)||(modulesData.yd_f.zhlist[0].hlist&&modulesData.yd_f.zhlist[0].hlist.length>1)){
						Vue.prototype.$loading.hide( );
						Vue.prototype.$confirm( '一个合同只能签一套房屋!', [ {
							text: '知道了'
						} ] );
						reject( '一个合同只能签一套房屋!' );
						return false;
					}
				}
				xszcFn( modulesData, hddy, async ( ) => {
					tdhzjgcfFn( modulesData, hddy, async ( ) => {
						//保存
						await Vue.prototype.$api.saveData( modulesData ).then( async res => {
							//生成业务时 期房根据业务编号获取资金监管子账户
							if(ywxh && (ywxh==15791 || ywxh==17554)){
								let getZzhData = {
									"ywbh": res,
									"hjVersion":window.baseConfig.versionType
									//"hjVersion":"盐城"
								};
								await Vue.prototype.$http.post(window.baseConfig.baseUrl+'/spfzjjg/getXnzzh', getZzhData,{ bitload: false,errorHandle: false }).then(async (r) => {
									resolve( res );
								}).catch(async (error) => {
									await Vue.prototype.$loading.show();
									resolve( res );
								});
							}else{
								resolve( res );
							}
							
						} ).catch( err => {
							Vue.prototype.$loading.hide( );
							reject( err );
						} );
					} )
				} )
			} else {
				//保存
				Vue.prototype.$api.saveData( modulesData ).then( res => {
					//Vue.prototype.$loading.hide( );
					resolve( res );
				} ).catch( err => {
					Vue.prototype.$loading.hide( );
					reject( err );
				} );
			}
		} )
	} )
}

//限售
const xszcFn = async ( data, hddy, callback ) => {
	if ( (hddy.hdczqllb == '所有权'||hddy.hdczqllb == '用益权')&&hddy.sjywmc.indexOf('注销')==-1 &&data.yd_f&&data.yd_f.zhlist.length>0&&data.yd_f.zhlist[ 0 ].hlist&&data.yd_f.zhlist[ 0 ].hlist[ 0 ].hdjdydm) {
		let qlrArr = data.yd_gr.filter( ( val ) => {
			return val.grlb == '出让方'
		} )
		Vue.prototype.$api.checkxszc( {
			llywmc:hddy.llywmc,
			sjywmc:hddy.sjywmc,
			bdcdyh: data.yd_f.zhlist[ 0 ].hlist[ 0 ].hdjdydm,
			qlr: qlrArr
		} ).then( res => {
			if ( res.status == true ) {
				if ( callback ) {
					callback( );
				}
			} else {
				Vue.prototype.$loading.hide( );
				Vue.prototype.$confirm( res.msg, [ {
					text: '知道了'
				} ] );
			}
		} ).catch( err => {
			Vue.prototype.$loading.hide( );
		} )
	} else {
		if ( callback ) {
			callback( );
		}
	}
}

//查询子账户
const getXnzzh = async ( ywbh, hddy, callback ) => {
	//重庆在存量房提交管理部门时 不获取监管资金子账号
	//20220514 除了盐城 其他地方不再调用
	if ( hddy.llywmc.indexOf( '存量房' ) != -1 && (window.baseConfig.versionType.indexOf( '盐城' )!=-1)) {
		Vue.prototype.$api.getXnzzh( {
			ywbh: ywbh
		} ).then( res => {
			if ( callback ) {
				callback( );
			}
		} ).catch( err => {
			Vue.prototype.$loading.hide( );
		} )
	} else {
		if ( callback ) {
			callback( );
		}
	}
}

//限购
const xgzcFn = async ( ywbh, hddy, callback ) => {
	if ( hddy.hdczqllb == '所有权'&&hddy.sjywmc.indexOf('注销')==-1) {
		Vue.prototype.$api.checkxgzc( {
			ywbh: ywbh
		} ).then( res => {
			if ( res.status == true ) {
				if ( callback ) {
					callback( );
				}
			} else {
				Vue.prototype.$loading.hide( );
				Vue.prototype.$confirm( res.msg, [ {
					text: '知道了'
				} ] );
			}
		} ).catch( err => {
			Vue.prototype.$loading.hide( );
		} )
	} else {
		if ( callback ) {
			callback( );
		}
	}
}

//公租房 所有权 受让方 验证 &&isGRFn(gr.zjlb)
const gzfzcFn = ( grList, hddy, callback ) => {
	if ( hddy.hdczqllb == '所有权' ) {
		let grzjhmArr = [ ];
		let checkCount = 0;
		//计算新增个人的数目
		grList.forEach( val => {
			if ( val.sfyx && +val.sfyx == 1 && val.qllb == '所有权' && val.grlb == '受让方' && isGRFn( val.zjlb ) ) {
				grzjhmArr.push( val );
			}
		} )
		if ( grzjhmArr.length > 0 ) {
			Vue.prototype.$loading.show( );
			for ( var i = 0; i < grzjhmArr.length; i++ ) {
				Vue.prototype.$api.checkgzfzc( {
					zjhm: grzjhmArr[ i ].zjhm
				} ).then( res => {
					if ( +res.sfxg != 0 ) {
						i = grzjhmArr.length + 1;
						checkCount = grzjhmArr.length + 1;
						Vue.prototype.$loading.hide( );
						Vue.prototype.$confirm( res.msg, [ {
							text: '知道了'
						} ] );
					}
					checkCount++;
					if ( +checkCount == +grzjhmArr.length ) {
						if ( callback ) {
							callback( );
						}
					}
				} ).catch( err => {
					Vue.prototype.$loading.hide( );
				} )
			}
		} else {
			if ( callback ) {
				callback( );
			}
		}
	} else {
		if ( callback ) {
			callback( );
		}
	}
}

//20210927 盐城的资金监管，预售许可，期房买卖，要加校验接口，查抵押和查封
//资金监管：资金监管协议备案
//预售许可：预售许可新建
//期房买卖：期房买卖  期房买卖抵
const tdhzjgcfFn = async ( modulesData, hddy, callback ) => {
	if ( window.baseConfig.versionType.indexOf( '盐城' ) != -1 ) {
		let sfInterface = false;
		let postData = {
			dwqch: '',
			zjlb: '',
			zjhm: '',
			bdcdyh: '',
			zddm: ''
		};
		let postHttpArr = [ ];
		if ( hddy.sjywmc.indexOf( '资金监管协议备案' ) != -1 && hddy.llywmc.indexOf( '注销' ) == -1 ) {
			sfInterface = true;
			for ( let val of modulesData.jd_gr ) {
				if ( val.js == '开发企业' ) {
					postData.dwqch = val.dwqch;
					postData.zjhm = val.zjhm;
					postData.zjlb = val.zjlb;
					break;
				}
			}
			postData.zddm = modulesData.yd_f.zddm;
			postHttpArr = modulesData.yd_f.zhlist.map( val => {
				return Vue.prototype.$api.tdhzjgc( {
					...postData,
					...{
						bdcdyh: val.hlist[ 0 ].hdjdydm
					}
				} )
			} )
		} else if ( hddy.sjywmc.indexOf( '预售许可新建' ) != -1 && hddy.llywmc.indexOf( '注销' ) == -1 ) {
			sfInterface = true;
			for ( let val of modulesData.jd_gr ) {
				if ( val.js == '开发企业' ) {
					postData.dwqch = val.dwqch;
					postData.zjhm = val.zjhm;
					postData.zjlb = val.zjlb;
					break;
				}
			}
			postData.zddm = modulesData.jd_f.zddm;
			postHttpArr = modulesData.jd_f.zhlist.map( val => {
				return Vue.prototype.$api.tdhzjgc( {
					...postData,
					...{
						bdcdyh: val.hlist[ 0 ].hdjdydm
					}
				} )
			} )
		} else if ( hddy.sjywmc.indexOf( '期房买卖' ) != -1 && hddy.llywmc.indexOf( '注销' ) == -1 ) {
			sfInterface = true;
			for ( let val of modulesData.yd_gr ) {
				if ( val.qllb == hddy.hdczqllb && val.grlb == '出让方' ) {
					postData.dwqch = val.dwqch;
					postData.zjhm = val.zjhm;
					postData.zjlb = val.zjlb;
					break;
				}
			}
			postData.zddm = modulesData.yd_f.zddm;
			postHttpArr = modulesData.yd_f.zhlist.map( val => {
				return Vue.prototype.$api.tdhzjgc( {
					...postData,
					...{
						bdcdyh: val.hlist[ 0 ].hdjdydm
					}
				} )
			} )
		}
		if ( sfInterface && postHttpArr.length > 0 ) {
			await Vue.prototype.$http.all( postHttpArr ).then( res => {
				let canNext = true;
				res.forEach( val => {
					if ( !val.sfcf || val.sfcf != '否' || !val.sfdy || val.sfdy != '否' ) {
						canNext = false;
					}
				} )
				if ( canNext ) {
					if ( callback ) {
						callback( )
					}
				} else {
					Vue.prototype.$loading.hide( );
					Vue.prototype.$confirm( '存在查封或抵押,暂不能办理业务!', [ {
						text: '知道了'
					} ] );
				}
			} ).catch( async err => {
				Vue.prototype.$loading.hide( );
			} )
		} else {
			if ( callback ) {
				callback( )
			}
		}
	} else {
		if ( callback ) {
			callback( )
		}
	}
}

//业务提交流程  &&window.baseConfig.lb=='II测试服务器'
//20220406 新增提交节流 避免二次提交
let throttleMark = 0;
const submitFn = async ( modulesData, ywxh, ywbh, hddy ) => {
	let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
	await document.activeElement.blur( );
	await fileCheck(ywbh,modulesData)
	if ( window.baseConfig.versionType.indexOf( '北海' ) <0){
        await zjjgComFn( modulesData, ywxh, ywbh, hddy );
	}
	if( window.baseConfig.versionType.indexOf( '北海' ) >=0){
		if(hddy.sjywmc == '期房买卖'){
			await gyfejy(modulesData)
		}
		if(hddy.sjywmc.indexOf('现房买卖')>=0 ){
			await gyfejy(modulesData)
		}
	}
	if(window.baseConfig.versionType.indexOf('延安')!=-1&&(hddy.ywdyxh==17949||hddy.ywdyxh==17984)){
		await Vue.prototype.$http.post(`/v1/business/updateFwzkb`, {
			ywbh: ywbh
		})
	}
	if(window.baseConfig.versionType.indexOf('延安')!=-1&&(hddy.ywdyxh==16071||hddy.ywdyxh==15991||hddy.ywdyxh==17869||hddy.ywdyxh==18019)){
		await Vue.prototype.$http.post(`/jgdzqz/yaXzDzqz`, {
			ywbh: ywbh
		})
	}
	if ( window.baseConfig.versionType.indexOf( '铜陵' ) != -1  ) {
		if(( hddy.sjywmc.indexOf( '现房买卖' ) != -1 || hddy.sjywmc.indexOf( '期房买卖' ) != -1)&&window.baseConfig.lb.indexOf( '测试' ) == -1){
			await DianZiQianZi( ywbh )
			Vue.prototype.$loading.show( )
		}
		if (  hddy.sjywmc.indexOf( '存量房' ) != -1&& hddy.sjywmc.indexOf('补证换证')<0&& hddy.sjywmc.indexOf('存量房主更物')<0&& hddy.sjywmc.indexOf('存量房主更名')<0) {
			if(grInfo.dqdwlb.indexOf('有房家庭')<0||(hddy.sjywmc != '存量房转移（买卖）'&&hddy.sjywmc != '存量房抵押'&&hddy.sjywmc != '存量房最高额抵押'&&hddy.sjywmc != '存量房抵押变更')){
				await DianZiQianZi( ywbh )
			}
			Vue.prototype.$loading.show( )
		}
	}
	if ( window.baseConfig.versionType.indexOf( '邢台' ) != -1&&window.baseConfig.lb.indexOf( '测试' ) == -1 ) {
		//邢台市 继承和法院判决都不需要签字 住建不发起三方签字
		let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
		// if(modulesData.hd.ywxlxh=='18221'||modulesData.hd.ywxlxh=='18200'){
        
		// }
		if(grInfo.dqdwlb.indexOf('住建/房管')>=0){}
		else if ( hddy.sjywmc.indexOf( '期房买卖注销' ) < 0&&(hddy.sjywmc.indexOf( '期房开发企业更内容' ) != -1|| hddy.sjywmc.indexOf( '现房买卖' ) != -1 || hddy.sjywmc.indexOf( '期房买卖' ) != -1 || hddy.sjywmc.indexOf( '存量房' ) >= 0) ) {
			let shifoubaocun = await Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {ywbh: ywbh} )
			if(shifoubaocun&&shifoubaocun.ywsfxyqz!='否'){
				await Vue.prototype.$http.post( '/jgdzqz/bcywsfxyqz', {ywbh: ywbh,ywsfxyqz: '是'} )
			}
			await DianZiQianZi( ywbh )
			Vue.prototype.$loading.show( )
		}
	}
	return new Promise( ( resolve, reject ) => {
		zftcValidateFn(modulesData, hddy, async()=>{
			sfczValidateFn( modulesData, hddy, async ( ) => {
				//20210623提交前查询子账户  存量房
				getXnzzh( ywbh, hddy, async ( ) => {
					xgzcFn( ywbh, hddy, async ( ) => {
						sqzxrValidateFn( modulesData, hddy, async ( ) => {
							await saveFn( modulesData, hddy, ywxh, ywbh ).then( async res => {
								judgeJtfcmxInfoFn(ywbh, hddy,async ()=>{
									await jyBhYhk(modulesData,ywbh).then(async res=>{
										/*电子云签*/
										if ( window.baseConfig.versionType.indexOf( '盐城' ) != -1) {
											//调用张永胜接口获取业务签章状态-8.24
											await Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {
												ywbh: ywbh
											}, {bitload: false} ).then( async res => {
												//判断此业务是否调用过电子签章弹窗 没调用过则res={}
												//此业务不需要签章 直接提交
												if ( res.ywsfxyqz == '否' || !res.ywsfxyqz ) {
													//是否需要文件加签时间
													await Vue.prototype.$api.getAdi('dsj-dzyq-wjjq',{
														ywbh:ywbh
													}).then(async res1=>{
														if(Number(res1.jqsj)){//0830 加签时间改回原来
															//发送签章时间
															var date=new Date()
															var year=date.getFullYear()
															var month=date.getMonth()
															var day=date.getDate()
															var time=year+'年'+(month+1)+'月'+day+'日'
															await Vue.prototype.$http.post('/jgdzqz/saveSubmitDate',{
																ywbh:ywbh,
																date:time
															}, {
																bitload: false
															} ).then(async res4=>{
																await Vue.prototype.$http.post('/jgdzqz/tlbcdzqzflowid',{
																	ywbh: ywbh,
																	flowId: 'defaultFlowId'
																}, {
																	bitload: false
																} ).then(async res5=>{
																	//电子签章文件下载 
																	//为了把时间已图片形式附到PDF上 需要调两次tldzqzxz(刘帅)
																	await Vue.prototype.$http.post( '/jgdzqz/tldzqzxz', {
																		ywbh: ywbh,
																	}, {
																		bitload: false
																	} ).then( async res6 => {
																		if(!throttleMark){
																			throttleMark = 1;
																			await Vue.prototype.$api.submitData( {
																				hdxh: ywxh,
																				ywbh: ywbh,
																				yijian: '同意'
																			} ).then( res7 => {
																				throttleMark = 0;
																				resolve( res7 );
																			} ).catch( err => {
																				throttleMark = 0;
																				Vue.prototype.$loading.hide( );
																				reject( err );
																			} );
																		}else{
																			await Vue.prototype.$loading.hide( );
																			await Vue.prototype.$message.warning('操作太频繁了,请过会儿再试!');	
																		}
																		
																	} )
																})
															})
														}else{
															if(!throttleMark){
																throttleMark = 1;
																await Vue.prototype.$api.submitData( {
																	hdxh: ywxh,
																	ywbh: ywbh,
																	yijian: '同意'
																} ).then( res7 => {
																	throttleMark = 0;
																	resolve( res7 );
																} ).catch( err => {
																	throttleMark = 0;
																	Vue.prototype.$loading.hide( );
																	reject( err );
																} );
															}else{
																await Vue.prototype.$loading.hide( );
																await Vue.prototype.$message.warning('操作太频繁了,请过会儿再试!');	
															}
														}
													})											
												} else if ( res.ywsfxyqz == '是') {
													//此业务已经签章完成
													if ( res.ywsfyjqz == '是') {
														await Vue.prototype.$http.post( '/adiAllPost/dsj-dzyq-scqzwj', {
															ywbh: ywbh,
														}, {
															bitload: false
														} ).then( async res1 => {
															await Vue.prototype.$http.post( '/jgdzqz/tlbcdzqzflowid', {
																ywbh: ywbh,
																flowId: res1.flowId
															}, {
																bitload: false
															} ).then( async res2 => {
																await Vue.prototype.$http.post('/jgdzqz/tldzqzxz',{
																	ywbh:ywbh
																}, {
																	bitload: false
																} ).then(async res3=>{
																	//是否需要文件加签时间
																	await Vue.prototype.$api.getAdi('dsj-dzyq-wjjq',{
																		ywbh:ywbh
																	}).then(async res4=>{
																		if(Number(res4.jqsj)){
																			//发送签章时间
																			var date=new Date()
																			var year=date.getFullYear()
																			var month=date.getMonth()
																			var day=date.getDate()
																			var time=year+'年'+(month+1)+'月'+day+'日'
																			await Vue.prototype.$http.post('/jgdzqz/saveSubmitDate',{
																				ywbh:ywbh,
																				date:time
																			}, {
																				bitload: false
																			} ).then(async res5=>{
																				await Vue.prototype.$http.post('/jgdzqz/tlbcdzqzflowid',{
																					ywbh: ywbh,
																					flowId: res1.flowId
																				}, {
																					bitload: false
																				} ).then(async res6=>{
																					//电子签章文件下载 
																					//为了把时间已图片形式附到PDF上 需要调两次tldzqzxz(刘帅)
																					await Vue.prototype.$http.post( '/jgdzqz/tldzqzxz', {
																						ywbh: ywbh,
																					}, {
																						bitload: false
																					} ).then( async res7 => {
																						if(!throttleMark){
																							throttleMark = 1;
																							await Vue.prototype.$api.submitData( {
																								hdxh: ywxh,
																								ywbh: ywbh,
																								yijian: '同意'
																							} ).then( res7 => {
																								throttleMark = 0;
																								resolve( res7 );
																							} ).catch( err => {
																								throttleMark = 0;
																								Vue.prototype.$loading.hide( );
																								reject( err );
																							} );
																						}else{
																							await Vue.prototype.$loading.hide( );
																							await Vue.prototype.$message.warning('操作太频繁了,请过会儿再试!');	
																						}
																						
																					} )
																				})
																			})
																		}else{
																			if(!throttleMark){
																				throttleMark = 1;
																				await Vue.prototype.$api.submitData( {
																					hdxh: ywxh,
																					ywbh: ywbh,
																					yijian: '同意'
																				} ).then( res7 => {
																					throttleMark = 0;
																					resolve( res7 );
																				} ).catch( err => {
																					throttleMark = 0;
																					Vue.prototype.$loading.hide( );
																					reject( err );
																				} );
																			}else{
																				await Vue.prototype.$loading.hide( );
																				await Vue.prototype.$message.warning('操作太频繁了,请过会儿再试!');	
																			}
																		}
																	})
																})
															} )
														} )
													}else if ( res.ywsfyjqz == '否' ) {
														Vue.prototype.$loading.hide( );
														//此业务暂未签章
														Vue.prototype.$confirm( '请等待印章管理人员签章完成后再提交!', [ {
															text: '知道了',
															onPress: ( ) => {
																Vue.prototype.$bit.router.replace( '/list_history' )
															}
														} ] )
													}
												}
											} )
										}else if(window.baseConfig.versionType.indexOf( '济源' ) !=-1){
											if(hddy.sjywmc.indexOf('解除合同退款')>=0){
                                                await Vue.prototype.$api.submitData( {hdxh: ywxh,ywbh: ywbh,yijian: '同意'} ).then( res7 => {
													throttleMark = 0;
													resolve( res7 );
												} ).catch( err => {
													throttleMark = 0;
													Vue.prototype.$loading.hide( );
													reject( err );
												} );
												return false
											}
											//调用张永胜接口获取业务签章状态-8.24
											await Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {
												ywbh: ywbh
											}, {bitload: false} ).then( async res => {
												//判断此业务是否调用过电子签章弹窗 没调用过则res={}
												//此业务不需要签章 直接提交
												if ( res.ywsfxyqz == '否' || !res.ywsfxyqz ) {
													if(!throttleMark){
														throttleMark = 1;
														await Vue.prototype.$api.submitData( {
															hdxh: ywxh,
															ywbh: ywbh,
															yijian: '同意'
														} ).then( res7 => {
															throttleMark = 0;
															resolve( res7 );
														} ).catch( err => {
															throttleMark = 0;
															Vue.prototype.$loading.hide( );
															reject( err );
														} );
													}else{
														await Vue.prototype.$loading.hide( );
														await Vue.prototype.$message.warning('操作太频繁了,请过会儿再试!');	
													}										
												} else if ( res.ywsfxyqz == '是' ) {
													//此业务已经签章完成
													if ( res.ywsfyjqz == '是' ) {
														await Vue.prototype.$http.post( '/adiAllPost/dsj-dzyq-scqzwj', {
															ywbh: ywbh,
														}, {
															bitload: false
														} ).then( async res1 => {
															await Vue.prototype.$http.post( '/jgdzqz/tlbcdzqzflowid', {
																ywbh: ywbh,
																flowId: res1.flowId
															}, {
																bitload: false
															} ).then( async res2 => {
																await Vue.prototype.$http.post('/jgdzqz/tldzqzxz',{
																	ywbh:ywbh
																}, {
																	bitload: false
																} ).then(async res3=>{
																		if(!throttleMark){
																			throttleMark = 1;
																			await Vue.prototype.$api.submitData( {
																				hdxh: ywxh,
																				ywbh: ywbh,
																				yijian: '同意'
																			} ).then( res7 => {
																				throttleMark = 0;
																				resolve( res7 );
																			} ).catch( err => {
																				throttleMark = 0;
																				Vue.prototype.$loading.hide( );
																				reject( err );
																			} );
																		}else{
																			await Vue.prototype.$loading.hide( );
																			await Vue.prototype.$message.warning('操作太频繁了,请过会儿再试!');	
																		}
																})
															} )
														} )
													} else if ( res.ywsfyjqz == '否' ) {
														Vue.prototype.$loading.hide( );
														//此业务暂未签章
														Vue.prototype.$confirm( '请等待印章管理人员签章完成后再提交!', [ {
															text: '知道了',
															onPress: ( ) => {
																Vue.prototype.$bit.router.replace( '/list_history' )
															}
														} ] )
													}
												}
											} )
										}
										// else if(window.baseConfig.versionType.indexOf( '延安' ) !=-1&&window.baseConfig.lb.indexOf( '测试' ) != -1){
										// 	await Vue.prototype.$http.post('/jgdzqz/tlbcdzqzflowid',{
										// 		ywbh:ywbh,
										// 		flowId: 'defaultFlowId'
										// 	}).then(async res=>{
										// 		await Vue.prototype.$http.post('/jgdzqz/tldzqzxz', {
										// 			ywbh: ywbh,
										// 		}, {
										// 			bitload: false
										// 		}).then(async res1=>{
										// 			if(!throttleMark){
										// 				throttleMark = 1;
										// 				await Vue.prototype.$api.submitData( {
										// 					hdxh: ywxh,
										// 					ywbh: ywbh,
										// 					yijian: '同意'
										// 				} ).then( res7 => {
										// 					throttleMark = 0;
										// 					resolve( res7 );
										// 				} ).catch( err => {
										// 					throttleMark = 0;
										// 					Vue.prototype.$loading.hide( );
										// 					reject( err );
										// 				} );
										// 			}else{
										// 				await Vue.prototype.$loading.hide( );
										// 				await Vue.prototype.$message.warning('操作太频繁了,请过会儿再试!');	
										// 			}
										// 		})
										// 	})
										// } 
										else {
											if(!throttleMark){
												if ( window.baseConfig.versionType.indexOf( '北海' ) >=0){
													await zjjgComFn( modulesData, ywxh, ywbh, hddy );
													if(hddy.llywmc.indexOf( '存量房转移' ) >=0 && window.baseConfig.lb.indexOf( '测试' )!=-1){
														await updateExportYb(ywbh, 'justht'); //更新合同为了获取资金监管信息
													}
												}
											   //宝鸡银行提交时 校验人脸识别是否做了
												if(window.baseConfig.versionType.indexOf( '宝鸡' ) != -1&&window.baseConfig.lb.indexOf( '测试' ) == -1){
													let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
													if(grInfo.dqdwlb.indexOf('银行')!=-1){
														await (ywbh,modulesData)
													}
												}
												throttleMark = 1;
												let str = '同意'
												if( window.baseConfig.versionType.indexOf( '北海' ) >=0&&hddy.sjywmc=='存量房转移（买卖）'){
													str = '买卖双方共同申请存量房买卖合同网签备案'
												}
												if( window.baseConfig.versionType.indexOf( '北海' ) >=0&&hddy.sjywmc=='存量房买卖合同注销'){
													str = '买卖双方共同申请存量房买卖合同网签备案撤销'
												}
												if( window.baseConfig.versionType.indexOf( '北海' ) >=0&&hddy.sjywmc=='期房买卖注销'){
													str = '买卖双方共同申请商品房预售合同网签备案撤销'
												}
												if( window.baseConfig.versionType.indexOf( '北海' ) >=0&&hddy.sjywmc=='现房买卖注销'){
													str = '买卖双方共同申请商品房现售合同网签备案撤销'
												}
												await Vue.prototype.$api.submitData( {
													hdxh: ywxh,
													ywbh: ywbh,
													yijian: str
												} ).then(async  res4 => {
													throttleMark = 0;
													//连云港调用下载接口
													if ( window.baseConfig.versionType.indexOf( '连云港' ) >=0&&(hddy.sjywmc=='现房买卖'||hddy.sjywmc=='现房买卖抵(买卖)'||hddy.sjywmc=='存量房买卖抵(买卖)'||hddy.sjywmc=='存量房转移（买卖）')){
														await Vue.prototype.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:ywbh,flowId:'defaultFlowId'})
														await Vue.prototype.$http.post( '/jgdzqz/tldzqzxz', {ywbh: ywbh}, {bitload: false} )
													}
													resolve( res4 );
												} ).catch( err => {
													//这里添加删除电子签章接口
													if ( window.baseConfig.versionType.indexOf( '邢台' ) != -1 ) {
														if (  ( hddy.sjywmc.indexOf( '存量房' ) >= 0 || hddy.sjywmc.indexOf( '期房买卖' ) >= 0||hddy.sjywmc.indexOf( '现房买卖' ) >= 0 )   ) {
															Vue.prototype.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:ywbh})
														}
													}
													//北海添加存量房注销提交时同步调用接口
													if ( window.baseConfig.versionType.indexOf( '北海' ) <0&&hddy.sjywmc=='存量房买卖合同注销'){
														Vue.prototype.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:ywbh})
													}
													
													throttleMark = 0;
													Vue.prototype.$loading.hide( );
													reject( err );
												} );
											}else{
												await Vue.prototype.$loading.hide( );
												await Vue.prototype.$message.warning('操作太频繁了,请过会儿再试!');	
											}
										}
									}).catch(err=>{
										Vue.prototype.$confirm(err,[{
											text:'知道了'
										}])
									})
								})
							})	
						})
					})
				})
			})
		})
	})
}
/*宝鸡银行校验人脸识别是否都做了*/
const jyFaceList=(ywbh,modulesData)=>{
	console.log('modulesData',modulesData)
	let modulesData_jdyd_gr=[]
	//如果是代理人模式 则不需要将登/已登签字
	let dl_yd=[]
	let dl_jd=[]
	modulesData.yd_gr.forEach(r=>{
		if(r.js.indexOf('代理')!=-1){
			dl_yd.push(r)
		}
	})
	modulesData.jd_gr.forEach(t=>{
		if(t.js.indexOf('代理')!=-1){
			dl_jd.push(t)
		}
	})
	if(dl_yd.length>0&&dl_jd.length>0){
		modulesData_jdyd_gr=dl_yd.concat(dl_jd)
	}else if(dl_yd.length>0&&dl_jd.length==0){
		modulesData_jdyd_gr=dl_yd.concat(modulesData.jd_gr)
	}else if(dl_yd.length==0&&dl_jd.length>0){
		modulesData_jdyd_gr=dl_jd.concat(modulesData.yd_gr)
	}else{
		modulesData_jdyd_gr=modulesData.yd_gr.concat(modulesData.jd_gr)
	}
	let gr_data=[]
	let gr_qxdata=[]
	//去重
	modulesData_jdyd_gr.forEach(m=>{
		//债务人 不需要人脸签字 
		if(m.zjlb=='居民身份证'&&m.js!='债务人'){
			gr_data.push(m)
		}
	})
	console.log('modulesData_jdyd_gr',modulesData_jdyd_gr)
	gr_qxdata=gr_data.filter((currentValue, currentIndex, selfArr)=>{
		return selfArr.findIndex(x=>x.zjhm===currentValue.zjhm)===currentIndex
	})
	console.log('jd_gr_qxdata',gr_qxdata)
	return new Promise((resolve,reject)=>{
		Vue.prototype.$http.post('/electronicPhotoLib/dzzzsl/listRzbd',{
			ywbh:ywbh
		},{ bitload: false }).then(res=>{
			//20230111 返回的认证比对列表 排序去重
			//res = objArrayUniqueFn(res.sort((a,b)=>{return b.wjxh - a.wjxh;}),['czzt','czztdm']);
			if(res.length>0){
				//人脸识别统计结果
				let faceList=[]
				//查找对象数组的不同数据
				let result = [];
				for(var i = 0; i < gr_qxdata.length; i++){
					var obj = gr_qxdata[i];
					var zjhm = obj.zjhm;
					var isExist = false;
					for(var j = 0; j < res.length; j++){
						var aj = res[j];
						var czztdm = aj.czztdm;
						if(zjhm == czztdm){
							isExist = true;
							break;
						}
					}
					if(!isExist){
						result.push(obj);
					}
				}
				console.log('result',result)
				//查找对象数组的相同数据
				let xtresult=[]
				for(var i = 0; i < gr_qxdata.length; i++){
					var obj = gr_qxdata[i];
					var zjhm = obj.zjhm;
					var isExist = false;
					for(var j = 0; j < res.length; j++){
						var aj = res[j];
						var czztdm = aj.czztdm;
						if(zjhm == czztdm){
							isExist = true;
							break;
						}
					}
					if(isExist){
						xtresult.push(aj);
					}
				}
				console.log('xtresult',xtresult)
				//未做人脸识别的相关人员
				if(result.length>0){
					result.forEach(m=>{
						faceList.push({
							rzbd:0,
							grqch:m.grqch,
							zjhm:m.zjhm
						})
					})
				}
				//已做人脸识别的相关人员
				xtresult.forEach(v=>{
					if(v.rzbd==0){
						faceList.push({
							rzbd:v.rzbd,
							grqch:v.czzt,
							zjhm:v.czztdm
						})
					}
				})
				console.log('faceList',faceList)
				if(faceList.length>0){
					faceList.map(v=>{
						if(v.rzbd==0){
							Vue.prototype.$confirm(`${v.grqch}未通过人脸识别,请完成人脸识别后在提交管理部门!`,[{
								text:'知道了'
							}])
							return false
						}
					})
				}else{
					resolve()
				}
			}else{
				//所有人都未进行人脸识别
				Vue.prototype.$confirm('请抵押业务相关人员进行人脸识别以后,在提交管理部门!',[{
					text:'知道了'
				}])
				return false
			}
		})
	})
}
/*北海 提交管理部门时 如果选择资金监管 则转入方银行卡、转出方银行卡必填校验 莫可衡20220506-004*/
const jyBhYhk=(modulesData,ywbh)=>{
	console.log(88888,modulesData)
	/*1.判断是否为北海环境*/
	return new Promise((resolve,reject)=>{
		/*北海 提交管理部门时 去除该校验 莫可衡20220803-002*/
		if(window.baseConfig.versionType.indexOf( '北海' ) != -1&&false){
			/*2.判断业务是否选择了资金监管 如若监管金额有值 则表明选择了资金监管*/
			if(modulesData.zjjg.jgxx.cjjg){
				/*3.获取上传列表接口 看是否已经上传了转入方银行卡、转出方银行卡*/
				let zrfBankCard=false
				let zcfBankCard=false
				sfzable( ywbh ).then( res => {
					res.total.forEach( v => {
						if ( v.wjmc.indexOf( '转入方银行卡' ) != -1 ) {
							if ( v.uploadList.length > 0 ) {
								zrfBankCard=true
							}
						}
						if ( v.wjmc.indexOf( '转出方银行卡' ) != -1 ) {
							if ( v.uploadList.length > 0 ) {
								zcfBankCard=true
							}
						}
					} )
					if(zrfBankCard&&zcfBankCard){
						resolve('1')
					}else{
						if(!zrfBankCard&&!zcfBankCard){
							reject('请在资料页上传转入方银行卡/转出方银行卡后再进行提交!')
						}
						if(!zrfBankCard){
							reject('请在资料页上传转入方银行卡后再进行提交!')
						}
						if(!zcfBankCard){
							reject('请在资料页上传转出方银行卡后再进行提交!')
						}
					}
				})
			}else{
				resolve('1')
			}
		}else{
			resolve('1')
		}
	})
}
//20220929 判断是否为同一家庭
const zftcValidateFn = async(modulesData, hddy, callback)=>{
	if(modulesData.jd_gr.length>1&&Vue.prototype.$bitconfig.showZFTC(hddy)&&hddy.hdczqllb=='所有权'&&hddy.hdbgdnr.indexOf('转移')!=-1&&hddy.sjywmc.indexOf('注销')==-1){
		let ls_jd_gr = [ ];
		modulesData.jd_gr.forEach( val => {
			if ( val.qllb == hddy.hdczqllb && ( val.grlb == '受让方' || val.grlb == '抵押权人' || val.grlb == '承租方' || val.grlb == '限制方' ) ) {
				ls_jd_gr.push( val );
			}
		} )
		if(ls_jd_gr.length>1&&window.baseConfig.versionType.indexOf( '北海' ) < 0){
			let sfyz = true;
			ls_jd_gr.every((val,index)=>{
				ls_jd_gr.every((val1,index1)=>{
					if(val1.jtcy&&val1.jtcy.length>0){
						val1.jtcy.every((val2,index2)=>{
							if(val2.grqch==val.grqch&&val2.zjhm==val.zjhm){
								console.log(val1.jtzfts,val.jtzfts)
								if(val1.jtzfts!=val.jtzfts){
									sfyz = false;
									return false;
								}
							}else{
								return true;
							}
						})
					}
					if(!sfyz){
						return false;
					}else{
								return true;
							}
				})
				if(!sfyz){
					return false;
				}else{
								return true;
							}
			})
			if(sfyz){
				if ( callback ) {
					callback( )
				}
			}else{
				Vue.prototype.$loading.hide( );
				Vue.prototype.$confirm( '家庭住房套数存在不一致!', [ {
					text: '知道了'
				} ] );
			}
		}else{
			if ( callback ) {
				callback( )
			}
		}
	}else{
		if ( callback ) {
			console.log(333333333333)
			callback( )
		}
	}
}
//20220222 所有权  将登  是否持证 验证
//规则:一个人 必须是 “是”  多个人  要么都是  “是” 要么有且仅有一个是 "是"

const sfczValidateFn = async ( modulesData, hddy, callback ) => {
	console.log(hddy)
	let returnValidate = false;
	let ls_jd_gr = [ ];
	let sCount = 0;
	let fCount = 0;
	if ( modulesData.jd_gr.length > 0 && hddy.hdczqllb == '所有权' && hddy.sjywmc.indexOf( '注销' ) == -1&&window.baseConfig.versionType.indexOf( '延安' ) == -1 ) {
		modulesData.jd_gr.forEach( val => {
			if ( val.qllb == hddy.hdczqllb && ( val.grlb == '受让方' || val.grlb == '抵押权人' || val.grlb == '承租方' || val.grlb == '限制方' ) ) {
				ls_jd_gr.push( val );
			}
		} )
		ls_jd_gr.forEach( val => {
			if ( val.sfcz == '是' ) {
				sCount++;
			} else {
				fCount++;
			}
		} )
		if ( sCount == ls_jd_gr.length || sCount == 1 ) {
			returnValidate = true;
		} else {
			returnValidate = false;
		}
	} else {
		returnValidate = true;
	}
	if(hddy.sjywmc.indexOf('首次登记')!=-1||hddy.sjywmc.indexOf('补证换证')!=-1||hddy.fjywdyxh==9260||hddy.sjywmc.indexOf('存量房主更物')!=-1||hddy.sjywmc.indexOf('存量房主更名')!=-1||hddy.sjywmc.indexOf('存量房异议登记')!=-1||hddy.sjywmc.indexOf('存量房预告登记')!=-1){
		returnValidate = true;
	}
	if ( returnValidate ) {
		console.log( returnValidate, ls_jd_gr.length, sCount, fCount )
		if ( callback ) {
			callback( )
		}
	} else {
		Vue.prototype.$loading.hide( );
		Vue.prototype.$confirm( '是否持证人数不正确!', [ {
			text: '知道了'
		} ] );
	}
}

//邢台 限制 司法限制时 申请执行人 必填
const sqzxrValidateFn = async ( modulesData, hddy, callback ) => {
	if ( window.baseConfig.versionType.indexOf( '邢台' ) != -1 && hddy.hdczqllb == '限制权' && hddy.llywmc.indexOf( '注销' ) == -1 && modulesData.hd.ywxlxh == '18345' ) {
		let returnValidate = false;
		for ( let item of modulesData.jd_gr ) {
			if ( ( item.grlb && item.grlb == '申请执行人' ) || ( item.js && item.js == '申请执行人' ) ) {
				returnValidate = true;
				break;
			}
		}
		if ( returnValidate ) {
			if ( callback ) {
				callback( )
			}
		} else {
			Vue.prototype.$loading.hide( );
			Vue.prototype.$confirm( '司法限制时，限制人页签中至少有一个申请执行人!', [ {
				text: '知道了'
			} ] );
		}
	} else {
		if ( callback ) {
			callback( )
		}
	}

}

//数据验证
const dataValidateFn = ( modulesData, hddy, validate ) => {
	if ( validate == void 0 ) {
		validate = false
	}
	if ( !validate ) {
		let returnValidate = false;
		if ( hddy.hdbgdnr.indexOf( '转移' ) != -1 ) {
			let validate1 = false;
			let validate2 = false;
			modulesData.jd_gr.forEach( val => {
				if ( hddy.hdczqllb == '所有权' && val.grlb == '受让方' ) {
					validate1 = true;
				} else if ( hddy.hdczqllb == '抵押权' && val.grlb == '抵押权人' ) {
					validate1 = true;
				} else if ( hddy.hdczqllb == '用益权' && val.grlb == '承租方' ) {
					validate1 = true;
				} else if ( hddy.hdczqllb == '限制权' && val.grlb == '限制方' ) {
					validate1 = true;
				}
			} );
			modulesData.yd_gr.forEach( val => {
				if ( hddy.hdczqllb == '所有权' && val.grlb == '出让方' ) {
					validate2 = true;
				} else if ( hddy.hdczqllb == '抵押权' && val.grlb == '抵押人' ) {
					validate2 = true;
				} else if ( hddy.hdczqllb == '用益权' && val.grlb == '出租方' ) {
					validate2 = true;
				} else if ( hddy.hdczqllb == '限制权' && val.grlb == '被限制方' ) {
					validate2 = true;
				}
			} );
			returnValidate = validate1 && validate2;
		} else {
			//其他情况暂未判断
			returnValidate = true
		}
		if(hddy.sjywmc == '存量房国有建设用地使用权及房屋所有权注销登记'){
            returnValidate = true
		}
		console.log( '数据验证:', returnValidate )
		return returnValidate;
	} else {
		console.log( '数据验证:', validate )
		return validate;
	}
}

//确认状态
const confirmDataFn = ( confirmData, modulesData, hddy ) => {
	console.log( modulesData )
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	let returnConfirmData = {
		jd_qlrsfty: '',
		yd_qlrsfty: '',
		jd_brsfty: '',
		yd_brsfty: '',
		jd_xgrsfty: '',
		yd_xgrsfty: '',
		isJD: '',
		isYD: '',
		isJDXgr: '',
		isYDXgr: '',
		isJJr: isMiddlemanFn( modulesData, hddy ),
		isFQR: isFQRFn( modulesData, hddy ),
		jdQlrLen: returnQLRLenFn( modulesData, hddy ).jdLen,
		ydQlrLen: returnQLRLenFn( modulesData, hddy ).ydLen,
		jd_hasty: '否',
		yd_hasty: '否',
		jjr: '',
		dlr: '',
		jddlr: '',
		yddlr: '',
		isStaff: '',
		
	}
	let jdXgr, ydXgr;
	if ( modulesData.xgr ) {
		if ( !modulesData.xgr.jd_xgr ) {
			returnConfirmData.has_jd_xgr = '否';
		} else {
			returnConfirmData.has_jd_xgr = '是';
		}
		jdXgr = modulesData.xgr.jd_xgr ? modulesData.xgr.jd_xgr : {};
		ydXgr = modulesData.xgr.yd_xgr ? modulesData.xgr.yd_xgr : {};
		if ( modulesData.xgr.yd_xgr && modulesData.xgr.yd_xgr.dwlb && ( modulesData.xgr.yd_xgr.dwlb.indexOf( '资规' ) != -1 || modulesData.xgr.yd_xgr.dwlb.indexOf( '住建' ) != -1 || modulesData.xgr.yd_xgr.dwlb.indexOf( '法院' ) != -1 ) ) {
			returnConfirmData.isStaff = '是';
		}
		if ( window.baseConfig.versionType.indexOf( '铜陵' ) != -1 && modulesData.xgr.yd_xgr && modulesData.xgr.yd_xgr.dwlb.indexOf( '银行' ) != -1 ) {
			let sjywmcArr = [ '期房买卖抵', '存量房抵押注销', '存量房最高额抵押', '存量房抵押' ]
			let sjywmc = ( hddy && hddy.sjywmc ) ? hddy.sjywmc : '';
			if ( sjywmc && sjywmcArr.findIndex( ( val ) => {
					return ( val.indexOf( sjywmc + '' ) != -1 || ( sjywmc + '' ).indexOf( val ) != -1 )
				} ) != -1 ) {
				returnConfirmData.isStaff = '是';
			}
		}
	} else {
		jdXgr = {};
		ydXgr = {};
	}
	returnConfirmData.isJD = isJDFn( modulesData, hddy );
	returnConfirmData.isYD = isYDFn( modulesData, hddy );

	if ( grInfo.dwinfo.dwlb.indexOf( '有房家庭' ) != -1 ) {
		if ( ydXgr.dwlb == grInfo.dwinfo.dwlb && ydXgr.grqch == grInfo.grqch && ydXgr.zjhm == grInfo.zjhm ) {
			returnConfirmData.isYDXgr = '是';
		}
		if ( jdXgr.dwlb == grInfo.dwinfo.dwlb && jdXgr.grqch == grInfo.grqch && jdXgr.zjhm == grInfo.zjhm ) {
			returnConfirmData.isJDXgr = '是';
		}
	} else {
		if ( ydXgr.dwlb == grInfo.dwinfo.dwlb && ydXgr.dwqch == grInfo.dwinfo.dwqch && ydXgr.grqch == grInfo.grqch && ydXgr.zjhm == grInfo.zjhm ) {
			returnConfirmData.isYDXgr = '是';
		}
		if ( jdXgr.dwlb == grInfo.dwinfo.dwlb && jdXgr.dwqch == grInfo.dwinfo.dwqch && jdXgr.grqch == grInfo.grqch && jdXgr.zjhm == grInfo.zjhm ) {
			returnConfirmData.isJDXgr = '是';
		}
	}
	returnConfirmData.jd_qlrsfty = '同意';
	returnConfirmData.yd_qlrsfty = '同意';

	confirmData.items.forEach( val => {
		if ( returnConfirmData.jdQlrLen == 0 ) {
			returnConfirmData.jd_qlrsfty = '';
		} else if ( val.qllb == hddy.hdczqllb && val.sfyd == '将登' && val.qlrsfty != '同意' ) {
			returnConfirmData.jd_qlrsfty = val.qlrsfty ? val.qlrsfty : '';
		}
		if ( val.qllb == hddy.hdczqllb && val.sfyd == '已登' && val.qlrsfty != '同意' ) {
			returnConfirmData.yd_qlrsfty = val.qlrsfty ? val.qlrsfty : '';
		}
		if ( val.qllb == hddy.hdczqllb && val.sfyd == '将登' && val.grqch == grInfo.grqch && val.zjhm == grInfo.zjhm ) {
			returnConfirmData.jd_brsfty = val.qlrsfty ? val.qlrsfty : '';
		}
		if ( val.qllb == hddy.hdczqllb && val.sfyd == '已登' && val.grqch == grInfo.grqch && val.zjhm == grInfo.zjhm ) {
			returnConfirmData.yd_brsfty = val.qlrsfty ? val.qlrsfty : '';
		}
		if ( val.qllb == hddy.hdczqllb && val.sfyd == '将登' && val.grqch == jdXgr.grqch && val.zjhm == jdXgr.zjhm ) {
			returnConfirmData.jd_xgrsfty = val.qlrsfty ? val.qlrsfty : '';
		}
		if ( val.qllb == hddy.hdczqllb && val.sfyd == '已登' && val.grqch == ydXgr.grqch && val.zjhm == ydXgr.zjhm ) {
			returnConfirmData.yd_xgrsfty = val.qlrsfty ? val.qlrsfty : '';
		}
		if ( val.qllb == hddy.hdczqllb && val.sfyd == '将登' && val.qlrsfty == '同意' ) {
			returnConfirmData.jd_hasty = '是';
		}
		if ( val.qllb == hddy.hdczqllb && val.sfyd == '已登' && val.qlrsfty == '同意' ) {
			returnConfirmData.yd_hasty = '是';
		}
	} )
	if ( modulesData.zjr.length > 0 ) {
		returnConfirmData.haszjr = '是';
		modulesData.zjr.forEach( val => {
			if ( val.zjrlb == '经纪人' ) {
				returnConfirmData.jjr = '是';
			}
			if ( val.zjrlb == '代理人' ) {
				returnConfirmData.dlr = '是';
			}
			if ( val.zjrlb == '将登代理人' ) {
				returnConfirmData.jddlr = '是';
			}
			if ( val.zjrlb == '已登代理人' ) {
				returnConfirmData.yddlr = '是';
			}
		} )
	}
	return returnConfirmData
}

//是否可编辑
const canEditJDFn = ( data, confirm ) => {
	
	let canEditBoolean = false;
	if ( data.hd.hdwzh == '首活动' ) {
		if ( ( confirm.isJDXgr == '是' && confirm.jd_xgrsfty != '同意' && confirm.jd_qlrsfty != '同意' ) || ( confirm.isValidatecode == true && confirm.isJD == '是' ) ) {
			canEditBoolean = true;
		} else {
			canEditBoolean = false;
		}
	} else {
		canEditBoolean = false;
	}
	return canEditBoolean
}
const canEditYDFn = ( data, confirm ) => {
	let canEditBoolean = false;
	if ( data.hd.hdwzh == '首活动' ) {
		if ( confirm.isYDXgr == '是' && confirm.yd_xgrsfty != '同意' && confirm.yd_qlrsfty != '同意' && confirm.jd_qlrsfty != '同意' ) {
			canEditBoolean = true;
		} else {
			canEditBoolean = false;
		}
	} else {
		canEditBoolean = false;
	}
	return canEditBoolean;
}

//====20201211 修改人====
//期房 所有权：开发企业  抵押权：银行  用益权：租主 限制权： 法院
//现房 所有权：开发企业  抵押权：银行  用益权：租主 限制权： 法院
//存量房 所有权：存量房主  抵押权：银行  用益权：租主 限制权： 法院
//====20201211 修改人====
const canEditFn = ( data, confirm, ywdy ) => {
	let canEditBoolean = false;
	if ( data.hd.hdwzh == '首活动' && ywdy.hddy.hdwzh == '首活动' && data.hd.wqzt != '已网签' ) {
		if ( ywdy.hddy.hdczqllb == '所有权' ) {
			if ( confirm.isYDXgr == '是' && confirm.yd_xgrsfty != '同意' && confirm.yd_qlrsfty != '同意' && confirm.jd_qlrsfty != '同意' ) {
				canEditBoolean = true;
			}
		}
		if ( ywdy.hddy.hdczqllb == '抵押权' ) {
			if ( ((confirm.isYDXgr == '是'&&confirm.has_jd_xgr=='否')||confirm.isJDXgr == '是') && confirm.jd_xgrsfty != '同意' && confirm.jd_qlrsfty != '同意' ) {
				canEditBoolean = true;
			}
		}
		if ( ywdy.hddy.hdczqllb == '用益权' ) {
			if ( confirm.isYDXgr == '是' && confirm.yd_xgrsfty != '同意' && confirm.yd_qlrsfty != '同意' ) {
				canEditBoolean = true;
			}
		}
		if ( ywdy.hddy.hdczqllb == '限制权' ) {
			//限制权的还没做
		}
	} else {
		canEditBoolean = false;
	}
	return canEditBoolean;
}

//判断是否一致 目前只判断了，/的情况
const isAequalB = ( a, b ) => {
	let returnBoolean = false;
	if ( a == b ) {
		returnBoolean = true;
	} else if ( a.indexOf( '/' ) != -1 || a.indexOf( ',' ) != -1 || a.indexOf( '，' ) != -1 ) {
		let equalCount = 0;
		let aArr = [ ];
		let bArr = [ ];
		if ( a.indexOf( '/' ) != -1 ) {
			aArr = a.split( '/' );
			bArr = b.split( '/' );
		} else if ( a.indexOf( ',' ) != -1 ) {
			aArr = a.split( ',' );
			bArr = b.split( ',' );
		} else if ( a.indexOf( '，' ) != -1 ) {
			aArr = a.split( '，' );
			bArr = b.split( '，' );
		}
		aArr = [ ...new Set( aArr ) ];
		bArr = [ ...new Set( bArr ) ];
		if ( aArr.length > 0 && bArr.length > 0 && aArr.length === bArr.length ) {
			bArr.forEach( val => {
				if ( aArr.includes( val ) ) {
					equalCount++;
				}
			} );
			if ( equalCount === aArr.length ) {
				returnBoolean = true;
			} else {
				returnBoolean = false;
			}
		} else {
			returnBoolean = false;
		}
	}
	return returnBoolean
}

//签名、人脸识别 上传
// const autoUpLoadFn = async ( arr, ywbh ) => {
// 	return new Promise( ( resolve, reject ) => {
// 		//根据ywbh获取文件列表 获取文件序号
// 		Vue.prototype.$api.getZjList( {
// 			ywbh: ywbh
// 		} ).then( async reszjlb => {
// 			arr.map( v1 => {
// 				reszjlb.total.map( v2 => {
// 					if ( v1.zjmc == v2.wjmc ) {
// 						v1.zjxh = v2.wjxh;
// 						v1.ywbh = ywbh;
// 						return v1;
// 					}
// 				} )
// 			} );
// 			//判断没有zjxh 表示不上传
// 			arr = arr.filter( val => {
// 				return val.zjmc && val.zjxh && val.ywbh
// 			} );
// 			if ( arr.length > 0 ) {
// 				//上传
// 				await Vue.prototype.$http.all( arr.map( val => {
// 					return Vue.prototype.$http.post( "/file/upload", val, {
// 						bitload: false
// 					} )
// 				} ) ).then( res => {
// 					console.log( res )
// 					resolve( res );
// 				} ).catch( err => {
// 					Vue.prototype.$loading.hide( );
// 					Vue.prototype.$message.error( err );
// 					reject( err );
// 				} )
// 			} else {
// 				//不上传
// 				resolve( );
// 			}

// 		} )
// 	} )
// }
const autoUpLoadFn = async (arr, ywbh) => {
    try {
        // 显示 Loading（如果需要）
        Vue.prototype.$loading.show();

        // 获取文件列表
        const reszjlb = await Vue.prototype.$api.getZjList({ ywbh });

        // 匹配文件序号
        arr.forEach(v1 => {
            const matchedFile = reszjlb.total.find(v2 => v1.zjmc === v2.wjmc);
            if (matchedFile) {
                v1.zjxh = matchedFile.wjxh;
                v1.ywbh = ywbh;
            }
        });

        // 过滤无效项
        const validArr = arr.filter(val => val.zjmc && val.zjxh && val.ywbh);

        if (validArr.length === 0) {
            return; // 无文件需上传
        }
		console.log(888,validArr)
        // 并行上传
        const results = await Promise.all(
            validArr.map(val => 
                Vue.prototype.$http.post("/file/upload", val, { bitload: false })
            )
        );

        return results;
    } catch (err) {
        // 统一错误处理
        Vue.prototype.$loading.hide();
        Vue.prototype.$message.error(err.message);
        throw err; // 重新抛出以供外部处理
    } finally {
        Vue.prototype.$loading.hide(); // 确保隐藏 Loading
    }
};
//图片压缩方法
const dealImage = async ( base64, w, callback ) => {
	console.log( '压缩前', base64.length / 1024 )
	if ( base64.length / 1024 < 1000 ) {//祥哥说低于1M 不压缩
		callback( base64.split( "," )[ 1 ] ); //必须通过回调函数返回，否则无法及时拿到该值
	} else {
		var newImage = new Image( );
		var quality = 0.6; //压缩系数0-1之间
		newImage.src = base64;
		newImage.setAttribute( "crossOrigin", "Anonymous" ); //url为外域时需要
		var imgWidth, imgHeight;
		newImage.onload = function( ) {
			imgWidth = this.width;
			imgHeight = this.height;
			var canvas = document.createElement( "canvas" );
			var ctx = canvas.getContext( "2d" );
			if ( Math.max( imgWidth, imgHeight ) > w ) {
				if ( imgWidth > imgHeight ) {
					canvas.width = w;
					canvas.height = ( w * imgHeight ) / imgWidth;
				} else {
					canvas.height = w;
					canvas.width = ( w * imgWidth ) / imgHeight;
				}
			} else {
				canvas.width = imgWidth;
				canvas.height = imgHeight;
				quality = 0.6;
			}
			ctx.clearRect( 0, 0, canvas.width, canvas.height );
			ctx.drawImage( this, 0, 0, canvas.width, canvas.height );
			var base64 = canvas.toDataURL( "image/jpeg", quality ); //压缩语句
			console.log( '压缩中', base64.length / 1024 )
			// 如想确保图片压缩到自己想要的尺寸,如要求在100-200kb之间，请加以下语句，quality初始值根据情况自定
			while ( base64.length / 1024 > 200 ) {
				quality -= 0.02;
				base64 = canvas.toDataURL( "image/jpeg", quality );
			}
			// 防止最后一次压缩低于最低尺寸，只要quality递减合理，无需考虑
			while ( base64.length / 1024 < 100) {
				quality += 0.02;
				base64 = canvas.toDataURL( "image/jpeg", quality );
			}
			console.log( '压缩后', base64.length / 1024 )
			callback( base64.split( "," )[ 1 ] ); //必须通过回调函数返回，否则无法及时拿到该值
		};
	}
}
//图片合并方法
/**
 * 合并多张图片，返回新的图片
 * @param {Array} list 图片url/base64数组 传入url数组可能存在跨域的问题
 * @param {Number} cwith 画布宽度 默认500
 * @param {Number} cheight 画布高度 默认500
 */
// const list = [
// 	'https://img0.baidu.com/it/u=3340111814,1006675052&fm=26&fmt=auto',
// 	'https://img1.baidu.com/it/u=2409709248,1378023310&fm=26&fmt=auto',
// ]
const mergeImgs = ( list, cwith = 500, cheight = 500 ) => {
	return new Promise( ( resolve, reject ) => {
		const baseList = [ ]
		const canvas = document.createElement( 'canvas' )
		canvas.width = cwith
		canvas.height = cheight * list.length
		const context = canvas.getContext( '2d' )
		list.map( ( item, index ) => {
			const img = new Image()
			img.src = item
			// 跨域
			img.crossOrigin = 'Anonymous'
			img.onload = ( ) => {
				context.drawImage( img, 0, cheight * index, cwith, cheight )
				const base64 = canvas.toDataURL( 'image/png' )
				baseList.push( base64 )
				if ( baseList[ list.length - 1 ] ) {
					dealImage( baseList[ list.length - 1 ], 1400, ( dataurl ) => {
						// 返回新的图片
						resolve( dataurl )
					} )
				}
			}
		} )
	} )
}

//对象数组去重 去重字段
const objArrayUniqueFn = ( objArr, keyArr,tlql ) => {
	let returnArr = objArr ? objArr : [ ];
	if(tlql == void 0){
		tlql = false;
	}
	if ( keyArr.length > 0 ) {
		//只返回第一条 20230107
		if(tlql){
			returnArr = objArr ? [objArr[0]] : [ ];
		}else{
			let arrids = [ ];
			returnArr.forEach( ( item, i ) => {
				let keyStr1 = '';
				keyArr.forEach( key => {
					keyStr1 += item[ key ];
				} )
				arrids.push( keyStr1 )
			} )
			returnArr = returnArr.filter( ( val, index ) => {
				let keyStr2 = '';
				keyArr.forEach( key => {
					keyStr2 += val[ key ];
				} )
				return arrids.indexOf( keyStr2 ) === index;
			} )
		}	
	}
	return returnArr;
}

//撤件
const revokeFn = async ( ywbh, ywxh, hddy, isFQR, shareObj ) => {
	await document.activeElement.blur( );
	return new Promise( ( resolve, reject ) => {
		if ( isFQR == '工作人员' ) {
			if ( hddy.hdwzh === '首活动' ) {
				Vue.prototype.$api.ywCancel( {
					ywbh: ywbh,
					ywmcxh: ywxh
				} ).then( async res => {
					resolve( res );
				} ).catch( err => {
					Vue.prototype.$loading.hide( );
					reject( err )
				} );
			} else {
				Vue.prototype.$api.ywRevoke( {
					ywbh: ywbh,
					ywmcxh: ywxh
				} ).then( async res => {
					resolve( res );
				} ).catch( err => {
					Vue.prototype.$loading.hide( );
					reject( err )
				} );
			}
		} else {
			Vue.prototype.$api.getRightHolderConfirmData( {
				ywbh: ywbh
			} ).then( async res => {
				//是否都撤件同意
				let isAll = true;
				for ( let i = 0; i < res.items.length; i++ ) {
					let _item = res.items[ i ];
					if ( _item.qllb === hddy.hdczqllb ) {
						if ( _item.qlrsfty !== '撤件同意' ) {
							isAll = false;
							break;
						}
					}
				}
				console.log( '全部撤件同意:', isAll )
				//全部同意 调用取消/撤件
				if ( isAll ) {
					if ( hddy.hdwzh === '首活动' ) {
						Vue.prototype.$api.ywCancel( {
							ywbh: ywbh,
							ywmcxh: ywxh
						} ).then( async res => {
							resolve( res );
						} ).catch( err => {
							Vue.prototype.$loading.hide( );
							reject( err )
						} );
					} else {
						Vue.prototype.$api.ywRevoke( {
							ywbh: ywbh,
							ywmcxh: ywxh
						} ).then( async res => {
							resolve( res );
						} ).catch( err => {
							Vue.prototype.$loading.hide( );
							reject( err )
						} );
					}
				} else {
					if ( isFQR === '是' ) {
						let shareUrl = '';
						if ( hddy.llywmc.indexOf( '存量房' ) != -1 ) {
							shareUrl = '/detail_clf';
						} else if ( hddy.llywmc.indexOf( '期房' ) != -1 ) {
							shareUrl = '/detail_qf';
						} else if ( hddy.llywmc.indexOf( '现房' ) != -1 ) {
							shareUrl = '/detail_xf';
						}
						Vue.prototype.$loading.hide( );
						Vue.prototype.$bit.shareCodeFn( shareObj, shareUrl, `ywbh=${ywbh}&ywxh=${ywxh}&type=revoke`, false );
					} else {
						Vue.prototype.$loading.hide( );
						Vue.prototype.$confirm( '意见提交成功!', [ {
							text: '知道了',
							onPress: ( ) => {
								Vue.prototype.$bit.router.back( );
							}
						} ] );
					}
				}
			} )
		}
	} );
}

//根据18位身份证号 计算性别 年龄 
const analyzeIDCard = ( IDCard ) => {
	let returnData = {
		sex: '',
		age: ''
	}
	if ( IDCard && IDCard.length === 18 ) {
		//获取性别
		if ( parseInt( IDCard.substr( 16, 1 ) ) % 2 == 1 ) {
			returnData.sex = '男';
		} else {
			returnData.sex = '女';
		}
		//计算年龄
		let yearBirth = IDCard.substring( 6, 10 );
		let monthBirth = IDCard.substring( 10, 12 );
		let dayBirth = IDCard.substring( 12, 14 );
		//获取当前年月日并计算年龄
		let myDate = new Date( );
		let monthNow = myDate.getMonth( ) + 1;
		let dayNow = myDate.getDay( );
		let age = myDate.getFullYear( ) - yearBirth;
		if ( monthNow < monthBirth || ( monthNow == monthBirth && dayNow < dayBirth ) ) {
			age--;
		}
		returnData.age = age <= 0 ? 0 : age;
	}
	return returnData;

}

//加减乘除 20210915
const bitMath = {
	//加法
	addFn( a, b ) {
		let m, n, x;
		try {
			m = a.toString( ).split( "." )[ 1 ].length;
		} catch ( e ) {
			m = 0;
		}
		try {
			n = b.toString( ).split( "." )[ 1 ].length;
		} catch ( e ) {
			n = 0;
		}
		x = Math.max( m, n );
		const transform = ( num ) => +num.toFixed( x ).toString( ).replace( ".", "" );
		return ( transform( +a ) + transform( +b ) ) / 10 ** x;
	},
	// 减法
	subFn( a, b ) {
		return this.addFn( a, -b );
	},
	// 乘法
	mulFn( a, b ) {
		let x = 0,
			a_str = a.toString( ),
			b_str = b.toString( );
		try {
			x += a_str.split( "." )[ 1 ].length;
		} catch ( e ) {}
		try {
			x += b_str.split( "." )[ 1 ].length;
		} catch ( e ) {}

		return ( +a_str.replace( ".", "" ) * +b_str.replace( ".", "" ) ) / 10 ** x;
	},
	// 除法
	divFn( a, b ) {
		let x = 0,
			y = 0,
			a_str = a.toString( ),
			b_str = b.toString( ),
			a_mul = +a_str.replace( ".", "" ),
			b_mul = +b_str.replace( ".", "" );
		try {
			x = a_str.split( "." )[ 1 ].length;
		} catch ( e ) {}
		try {
			y = b_str.split( "." )[ 1 ].length;
		} catch ( e ) {}
		return ( a_mul / b_mul ) * 10 ** ( y - x );
	},
}

//修改的算法 20210602
const canEditFn2 = ( data, confirm, ywdy, modules, zd ) => {
	//modules 取值：'hd','yd_f','jd_f','yd_ql','jd_ql','yd_gr','jd_gr','gh','ems','zjjg','yd_add_del','jd_add_del'
	let returnBoolean = false;
	if ( data.hd.type && data.hd.type === 'revoke' ) {
		returnBoolean = false;
	} else {
		switch ( modules ) {
			case 'hd':
				// 'ywbh','ywxlxh','cjjg','fkfs','sfkje','sm'

				break;
			case 'yd_f':
				break;
			case 'jd_f':
				break;
			case 'yd_ql':
				break;
			case 'jd_ql':
				break;
			case 'yd_gr':
				break;
			case 'jd_gr':
				break;
			case 'gh':
				break;
			case 'ems':
				break;
			case 'zjjg':
				break;
			case 'yd_add_del':
				break;
			case 'jd_add_del':
				break;
			default:
				returnBoolean = false;
				break;
		}
	}
	return returnBoolean;
}
//时间戳 转换 日期 输出格式 YYYY-MM-DD HH:MM:SS
const bitDateFormat = ( timestamp ) => {
	try {
		let dateTime = (timestamp+'') ? new Date( timestamp ) : new Date( );
		let year = dateTime.getFullYear( );
		let month = dateTime.getMonth( ) + 1;
		let day = dateTime.getDate( );
		let h = dateTime.getHours( );
		let m = dateTime.getMinutes( );
		let s = dateTime.getSeconds( );
		month = month > 9 ? month : ( '0' + month );
		day = day > 9 ? day : ( '0' + day );
		h = h > 9 ? h : ( '0' + h );
		m = m > 9 ? m : ( '0' + m );
		s = s > 9 ? s : ( '0' + s );
		return `${year}-${month}-${day} ${h}:${m}:${s}`;
	} catch ( e ) {
		return timestamp + '';
	}
}
//根据行政区划 返回省市区县
const returnAddressDataFn = ( area ) => {
	let returnAreaData = {
		sheng: {
			text: '',
			value: ''
		},
		shi: {
			text: '',
			value: ''
		},
		qx: {
			text: '',
			value: ''
		}
	}
	try {
		let provinceData = JSON.parse( storage.getItem( 'allXZQH' ) );
		for ( let province of provinceData ) {
			if ( province.dicvalue == area.sheng ) {
				returnAreaData.sheng.value = province.dicvalue;
				returnAreaData.sheng.text = province.dickey;
				for ( let shi of province.shiList ) {
					if ( shi.dicvalue == area.shi ) {
						returnAreaData.shi.value = shi.dicvalue;
						returnAreaData.shi.text = shi.dickey;
						for ( let qx of shi.qxList ) {
							if ( qx.dicvalue == area.qx ) {
								returnAreaData.qx.value = qx.dicvalue;
								returnAreaData.qx.text = qx.dickey;
								break;
							}
						}
						break;
					}
				}
				break;
			}
		}
	} catch ( e ) {
		return returnAreaData;
	}

	return returnAreaData;
}
//判断是否要走电子签名签章的流程
const isScanBegin = ()=>{
    if ( window.baseConfig.versionType.indexOf( '重庆' ) != -1){
		return true
	}else{
        return false
	}
}
//参数列表 参数1 校验业务类型 参数2 不动产权证号 参数3业务编号
const  cqvalidateHouse = (type,bdcqzh,ywbh,csgrqch,cszjhm)=>{
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	let qc = csgrqch?csgrqch:grInfo.grqch
	let grzjhm = cszjhm?cszjhm:grInfo.zjhm
    return new Promise((resolove)=>{
		let parameter = JSON.stringify({grqch:qc,zjhm:grzjhm,bdcqzh:bdcqzh})
		Vue.prototype.$http.post('/validate/validate/byContext',{ywbh:ywbh,type:type,parameter:parameter}).then(res=>{
			resolove(res)
		})
	})
}
//创建变更注销之间的关系
const biangengguanxi = (ywbh,sjywmc)=>{
    return new Promise(resolove=>{
        Vue.prototype.$http.post('/v2/business/create/sup/trade',{ywbh:ywbh,name:sjywmc})
    })
}

const kaiqiDianZi = ( ywbha, ywdy,callback ) => {
	Vue.prototype.$loading.show( )
	if ( 
		window.baseConfig.versionType.indexOf( '重庆' ) != -1
		||window.baseConfig.versionType.indexOf( '邢台' ) != -1
	) {
		Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {
			ywbh: ywbha
		},{ bitload: false } ).then( res => {
			Vue.prototype.$loading.hide( )
			if ( res.ywsfxyqz && res.ywsfyjqz ) {
				if ( callback ) {
					Vue.prototype.$loading.hide( )
					callback( )
				}
			} else {
				if ( window.baseConfig.versionType.indexOf( '重庆' ) != -1  ) {
					Vue.prototype.$http.post( '/jgdzqz/bcywsfxyqz', {
						ywbh: ywbha,
						ywsfxyqz: '是'
					} ).then( res1 => {
						Vue.prototype.$loading.hide( )
						if ( callback ) {
							callback( )
						}
					} )
				} else if( window.baseConfig.versionType.indexOf( '邢台' ) != -1){
                    if(ywdy&&( ywdy.hddy.sjywmc.indexOf( '存量房' ) >= 0||ywdy.hddy.sjywmc.indexOf( '预售许可新建' ) != -1)){
						Vue.prototype.$http.post( '/jgdzqz/bcywsfxyqz', {
							ywbh: ywbha,
							ywsfxyqz: '是'
						},{ bitload: false } ).then( res1 => {
							Vue.prototype.$loading.hide( )
							if ( callback ) {
								callback( )
							}
						} )
					}else{
						if ( callback ) {
							callback( )
						}
					}
				}
				else {
					Vue.prototype.$loading.hide( )
					Vue.prototype.$confirm( '是否启用电子签名/签章?', [ {
							text: '否',
							onPress: ( ) => {
								//调用张永胜记录是否签章状态-8.24
								Vue.prototype.$loading.show( )
								Vue.prototype.$http.post( '/jgdzqz/bcywsfxyqz', {
									ywbh: ywbha,
									ywsfxyqz: '否'
								},{ bitload: false } ).then( res1 => {
									Vue.prototype.$loading.hide( )

									if ( callback ) {
										callback( )
									}
								} )
							}
						},
						{
							text: '是',
							onPress: async ( ) => {
								Vue.prototype.$loading.show( )
								Vue.prototype.$http.post( '/jgdzqz/bcywsfxyqz', {
									ywbh: ywbha,
									ywsfxyqz: '是'
								},{ bitload: false } ).then( res1 => {
									Vue.prototype.$loading.hide( )
									Vue.prototype.$message.success( '启用电子签名/签章成功' )
									if ( callback ) {
										callback( )
									}
								} )
							}
						}
					] )
				}

			}
		} )
	} else {
		Vue.prototype.$loading.hide( )
	}

}


//参数列表  参数1 业务编号  参数2 该业务是否需要签字  参数3：调用电子签章签字之后的执行方法
const DianZiQianZi = ( ywbh ) => {
	return new Promise( async ( resolve, reject ) => {
		let qianziywbh = ywbh
		let shifoubaocun = await Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {ywbh: qianziywbh} )
		if ( !( shifoubaocun.ywsfxyqz && shifoubaocun.ywsfyjqz ) ) {
			resolve( )
		}else if(shifoubaocun&&shifoubaocun.ywsfxyqz=='否'){
			//判断业务是否需要签章 如果不需要则不电子签名签章 邢台为回退之后 不需要再次电子签名签章 可以直接提交
			resolve( )
		}else {
			await Vue.prototype.$api.queryhtpage( {ywbh: qianziywbh} )
			//查询是否有签章文件
			let qianzhang = await Vue.prototype.$http.post( '/adiAllPost/dsj-dzyq-getSignTask', {ywbh: qianziywbh} )
			let qianzhangdata = await Vue.prototype.$http.post( '/adiAllPost/dsj-dzyq-allSealkeyStatus', {ywbh: qianziywbh} )
			if ( qianzhang.isExist && qianzhangdata.type == 'fail' ) {
				//判断是否签章成果
				if ( qianzhang.signData.isFinish ) {
					//如果签章成果下载签章文件
					await Vue.prototype.$http.post( '/jgdzqz/tldzqzxz', {ywbh: qianziywbh}, {bitload: false} )

					//更新企业key的状态
					await Vue.prototype.$http.post( '/jgdzqz/update/data', {ywbh: qianziywbh} )
				}
			}

			let rest = await Vue.prototype.$http.post( '/adiAllPost/dsj-dzyq-allSealkeyStatus', {ywbh: qianziywbh} )
			if ( rest.type == 'fail' ) {
				Vue.prototype.$confirm( rest.message, [ {
					text: '前往签章',onPress: () => {
						Vue.prototype.$router.push('/hqqzywlb')
					  }
				} , {
					text: '知道了'
				} ] );
				return false
			} else {
				let resArr = await Promise.all([Vue.prototype.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:ywbh}),Vue.prototype.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:ywbh})])
				if(resArr[0].isExist&&resArr[1].type=='fail'){
					if(resArr[0].signData.isFinish){ 
						await Vue.prototype.$http.post('/jgdzqz/tldzqzxz',{ywbh:ywbh},{bitload:false})
						await Vue.prototype.$http.post('/jgdzqz/update/updateGrKey',{ywbh:ywbh})
					}
				}
				let QianZiZhuangTai = await Vue.prototype.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:ywbh})
				if(QianZiZhuangTai.status=='0'||QianZiZhuangTai.status=='1'){
                    //上传需要电子签字的文件
					let res = await Vue.prototype.$http.post( '/adiAllPost/dsj-dzyq-scqzwj', {ywbh: qianziywbh,signusertype: 1} )
					await Vue.prototype.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:ywbh,flowId:res.flowId})
					await Vue.prototype.$http.post('/jgdzqz/saveGrKey',{ywbh:ywbh})
					let name = []
					try{
						res.signUrlData.forEach(item=>{name.push(item.userName)})
						name = name.toString()
					}catch(e){}
					let shareConfig = {
						config1: `前往签字确认页面:`,
						config2: '有待签署的文件',
						config11: '业务编号:',
						config22: qianziywbh,
						config3: `请${name}扫码签字`
					}
					Vue.prototype.$bit.shareCodeFn( shareConfig, '/qianziiframe', `ywbh=${qianziywbh}&signusertype=1`, false )
					return false
				}else{
					resolve( )
				}
			}
		}
	} )
}
//扫码验证扫码人信息，并提示
const scanValidateFn = async ( hddy, autofill ) => {
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	return new Promise( ( resolve, reject ) => {
		if ( hddy.llywmc.indexOf( '注销' ) == -1 && grInfo ) {
			if ( hddy.hdczqllb == '所有权' ) {
				// if ( autofill.indexOf( 'jd_syq' ) != -1 ) {
				// 	if ( grInfo.dwinfo.dwlb.indexOf( '有房家庭' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '有房单位' ) != -1 ) {
				// 		resolve( );
				// 	} else {
				// 		Vue.prototype.$loading.hide( );
				// 		Vue.prototype.$confirm( '您当前登录单位不是有房家庭或有房单位!', [ {
				// 			text: '返回',
				// 			onPress: ( ) => {
				// 				router.back( );
				// 			}
				// 		} ] )
				// 	}
				// } else {
				// 	resolve( );
				// }
				resolve( );
			} else if ( hddy.hdczqllb == '抵押权' ) {
				// if ( autofill.indexOf( 'jd_dyq' ) != -1 ) {
				// 	if ( grInfo.dwinfo.dwlb.indexOf( '银行' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '公积金中心' ) != -1 ) {
				// 		resolve( );
				// 	} else {
				// 		Vue.prototype.$loading.hide( );
				// 		Vue.prototype.$confirm( '您当前登录单位不是银行或公积金中心!', [ {
				// 			text: '返回',
				// 			onPress: ( ) => {
				// 				router.back( );
				// 			}
				// 		} ] )
				// 	}
				// } else {
				// 	resolve( );
				// }
				resolve( );
			} else if ( hddy.hdczqllb == '用益权' ) {
				resolve( );
			} else if ( hddy.hdczqllb == '限制权' ) {
				resolve( );
			} else {
				resolve( );
			}
		} else {
			resolve( );
		}
	} )
}
// 返回房屋列表和房屋信息url
// 买卖注销业务列表：/zxyw/business/house/list
// 买卖注销业务详情：/zxyw/business/house/info

// 期房抵押注销列表：/zxyw/business/dyzx/dyzx
// 期房抵押注销列表：/zxyw/business/dyzx/info

// 期房买卖注销列表：/zxyw/business/mmzx/dyzx
// 期房买卖注销列表：/zxyw/business/mmzx/info

// 存量房、现房抵押注销列表（查询个人房屋列表）包括限制

// 存量房、现房抵押注销详情（查询个人房屋详情）包括限制

// 返回数组的字段值
//objArr 返回的数组 object的数组
//zd 返回数组每项的字段
//zdfh 每条字段拼接的符号默认,
//fh 每条的拼接符号;
const returnArrStringFn = ( objArr, zdArr, zdfh, fh ) => {
	if ( objArr === void 0 ) {
		objArr = [ ]
	};
	if ( zdArr === void 0 ) {
		zdArr = [ ]
	};
	if ( zdfh === void 0 ) {
		zdfh = ','
	};
	if ( fh === void 0 ) {
		fh = ';'
	};
	let returnStr = '';
	for ( let item of objArr ) {
		let lsStr = '';
		zdArr.forEach( val => {
			let lsVal = '';
			if ( val === 'grqch' ) {
				lsVal = item[ 'grqch' ] ? item[ 'grqch' ] : item[ 'dwqch' ];
			} else {
				lsVal = item[ val ];
			}
			lsStr += ( lsStr ? zdfh : '' ) + lsVal;
		} );
		returnStr += ( returnStr ? fh : '' ) + lsStr;
	}
	return returnStr;
}

//存量房资金监管
//20220419 北海重庆
//提交管理部门之前 
//1.根据七大段的zjjg来判断是否需要资金监管
//2.需要时，查询是否已创建、已到账，未创建则创建

//创建存量资金监管业务：/clfzjjg/createZjjgByMmywbh  post传买卖业务号{ywbh:XXX}  ;  
//查询是否创建了资金监管业务： /clfzjjg/ checkZjjgByMmywbh post传买卖业务号{ywbh:XXX}
 const zjjgComFn = (modulesData, ywxh, ywbh, hddy)=>{
	 return new Promise(async (resolve, reject)=>{
		let dqArr = ['盐城','重庆','北海','体验区','邢台'];
		if(window.baseConfig.lb.indexOf('测试')>=0){
			dqArr.push('延安')
			
		}
		let versionType = window.baseConfig.versionType.replace('测试','').replace('市','').replace('县','');
		 if(hddy.llywmc.indexOf('存量房')!=-1&&hddy.hdczqllb=='所有权'&&hddy.sjywmc.indexOf('注销')==-1&&dqArr.indexOf(versionType)!=-1){
				 if(modulesData.zjjg&&modulesData.zjjg.jgxx&&(modulesData.zjjg.jgxx.dwqch||modulesData.zjjg.jgxx.cjjg)){
					 //查询是否创建了资金监管业务
					 Vue.prototype.$http.post('/clfzjjg/checkZjjgByMmywbh',{ywbh:ywbh},{ bitload: false }).then(async res=>{
					 					if(res.zjjgYwbh&&res.zjjgXnzzh){
					 						 //已创建
					 						 resolve()
					 					}else{
					 						 //未创建 保存预存数据到资金监管业务当中去
					 						let hd  = {
					 							clfzjjgYhkhJdLianHangHao:modulesData.hd.clfzjjgYhkhJdLianHangHao ,
					 							clfzjjgYhkhYdLianHangHao: modulesData.hd.clfzjjgYhkhYdLianHangHao ,
					 							clfzjjgYhkhJdZjhm: modulesData.hd.clfzjjgYhkhJdZjhm ,
					 							clfzjjgYhkhYdZjhm: modulesData.hd.clfzjjgYhkhYdZjhm ,

												clfzjjgYhkhJdHm: modulesData.hd.clfzjjgYhkhJdHm ,
					 							clfzjjgYhkhJdYhmc: modulesData.hd.clfzjjgYhkhJdYhmc ,
												clfzjjgYhkhJdYhkh: modulesData.hd.clfzjjgYhkhJdYhkh ,

					 							clfzjjgYhkhYdHm: modulesData.hd.clfzjjgYhkhYdHm ,
												clfzjjgYhkhYdYhmc: modulesData.hd.clfzjjgYhkhYdYhmc ,
												clfzjjgYhkhYdYhkh: modulesData.hd.clfzjjgYhkhYdYhkh ,

												zjjgydjkrq : modulesData.hd.zjjgydjkrq ,
					 						}
					 						Vue.prototype.$http.post('/clfzjjg/createZjjgByMmywbh',{ywbh:ywbh,hd:{...hd}},{ bitload: false }).then(async res1=>{
					 							resolve()
					 						})
											
					 					 }
					 })
				 }else{
					 resolve();
				 }
		 		 
		 }else{
		 		 resolve();
		 }
	 })
 }
 
 //20220425
 //延安，马鞍山 连云港 期房买卖/期房买卖抵，需要手动录入合同号
 
 const inputDataPopFn = async (hddy,inputConfig,back)=>{
 	 return new Promise((resolve, reject)=>{
 		 if(back === void 0){
 			 back = true;
 		 }
 		 if((inputConfig === void 0)||inputConfig.length==0){
 		 		inputConfig = [{text:'合同号',value:'jyywzmhm',type:'input'}]
 		 }
 		 let dqArr = ['延安','马鞍山','连云港'];
 		 let versionType = window.baseConfig.versionType.replace('测试','').replace('市','').replace('县','');
 		 let defaultObj = {};
 		 if(versionType.indexOf('延安')!=-1){ 
 			let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
 		 	inputConfig.push({text:'证件号码',value:'bahtmfzjhm',type:'input',placeholder:'请输入任意一位买方证件号码',ocr:true});
 			if(grInfo.dwinfo.dwlb.indexOf( '资规' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '住建' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '法院' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '审批' ) != -1){
 				defaultObj.xzqhdm = grInfo.dwinfo.xzqhxh;
 			}else{
 				inputConfig.unshift({text:'区划',value:'xzqhdm',type:'select',items:returnQXArrFn('610600'),itemText:'dickey',itemValue:'dicvalue'});
 			}
 		 }
 		 if(dqArr.indexOf(versionType)!=-1&&(hddy.llywmc.indexOf('期房')!=-1||(versionType.indexOf('延安')!=-1&&hddy.llywmc.indexOf('现房')!=-1))&&hddy.llywmc.indexOf('转移')!=-1&&hddy.hdczqllb==='所有权'&&hddy.sjywmc.indexOf('注销')==-1){ 
 			 Vue.prototype.$inputDialog(inputConfig,async res=>{
 				 resolve({...defaultObj,...res});
 			 },async colse=>{
 				 if(back){
 					 await Vue.prototype.$bit.router.back();
 				 }else{
 					return false; 
 				 }
 			 })
 		 }else{
 			 resolve({});
 		 }
 	 })
 }
 

//合并七大段
const mergeModulesDataFn = async(modulesDataArr)=>{
	let returnData = {};
	if(modulesDataArr.length==1){
		returnData = modulesDataArr[0];
	}else if(modulesDataArr.length>1){
		//多个房屋合并七大段
		let ydqlsyqArr =[];
		let ydqldyqArr =[];
		let ydqlyyqArr =[];
		let ydqlxzqArr =[];
		let jdqlsyqArr =[];
		let jdqldyqArr =[];
		let jdqlyyqArr =[];
		let jdqlxzqArr =[];
		let ydgrArr =[];
		let jdgrArr =[];
		let zhlist = [];
		modulesDataArr.forEach(modulesData=>{
			//已登权利人
			if(modulesData.yd_gr&&modulesData.yd_gr.length>0){
				modulesData.yd_gr.forEach(gr=>{
					if(gr.qllb&&gr.grlb.indexOf('代理')==-1&&((gr.js&&gr.js.indexOf('代理')==-1)||!gr.js)){
						ydgrArr.push(gr)
					}
				})
			}
			//将登权利人
			if(modulesData.jd_gr&&modulesData.jd_gr.length>0){
				modulesData.jd_gr.forEach(gr=>{
					if(gr.qllb&&gr.grlb.indexOf('代理')==-1&&((gr.js&&gr.js.indexOf('代理')==-1)||!gr.js)){
						jdgrArr.push(gr)
					}
				})
			}
			//已登所有权
			if(modulesData.yd_ql&&modulesData.yd_ql.syq&&modulesData.yd_ql.syq.length>0){
				modulesData.yd_ql.syq.forEach(syq=>{
					modulesData.yd_f.zhlist.forEach(zh=>{
						zh.hlist.forEach(h=>{
							if((h.hdjdydm&&h.hdjdydm===syq.hdjdydm)||(h.zl&&h.zl===syq.zl)||(h.fbm&&h.fbm===syq.fbm)){
								syq.hdjdydm = h.hdjdydm;
								syq.zl = h.zl;
								syq.fbm = h.fbm;
								syq.qcmask = `${syq.hdjdydm}${syq.zl}${syq.fbm}`;
							}
						})
					})
					ydqlsyqArr.push(syq);
				})
			}
			//已登抵押权
			if(modulesData.yd_ql&&modulesData.yd_ql.dyq&&modulesData.yd_ql.dyq.length>0){
				modulesData.yd_ql.dyq.forEach(dyq=>{
					modulesData.yd_f.zhlist.forEach(zh=>{
						zh.hlist.forEach(h=>{
							if((h.hdjdydm&&h.hdjdydm===dyq.hdjdydm)||(h.zl&&h.zl===dyq.zl)||(h.fbm&&h.fbm===dyq.fbm)){
								dyq.hdjdydm = h.hdjdydm;
								dyq.zl = h.zl;
								dyq.fbm = h.fbm;
								dyq.qcmask = `${dyq.hdjdydm}${dyq.zl}${dyq.fbm}`;
							}
						})
					})
					ydqldyqArr.push(dyq);
				})
			}
			//已登用益权
			if(modulesData.yd_ql&&modulesData.yd_ql.yyq&&modulesData.yd_ql.yyq.length>0){
				modulesData.yd_ql.yyq.forEach(yyq=>{
					modulesData.yd_f.zhlist.forEach(zh=>{
						zh.hlist.forEach(h=>{
							if((h.hdjdydm&&h.hdjdydm===yyq.hdjdydm)||(h.zl&&h.zl===yyq.zl)||(h.fbm&&h.fbm===yyq.fbm)){
								yyq.hdjdydm = h.hdjdydm;
								yyq.zl = h.zl;
								yyq.fbm = h.fbm;
								yyq.qcmask = `${yyq.hdjdydm}${yyq.zl}${yyq.fbm}`;
							}
						})
					})
					ydqlyyqArr.push(yyq);
				})
			}
			//已登限制权
			if(modulesData.yd_ql&&modulesData.yd_ql.xzq&&modulesData.yd_ql.xzq.length>0){
				modulesData.yd_ql.xzq.forEach(xzq=>{
					modulesData.yd_f.zhlist.forEach(zh=>{
						zh.hlist.forEach(h=>{
							if((h.hdjdydm&&h.hdjdydm===xzq.hdjdydm)||(h.zl&&h.zl===xzq.zl)||(h.fbm&&h.fbm===xzq.fbm)){
								xzq.hdjdydm = h.hdjdydm;
								xzq.zl = h.zl;
								xzq.fbm = h.fbm;
								xzq.qcmask = `${xzq.hdjdydm}${xzq.zl}${xzq.fbm}`;
							}
						})
					})
					ydqlxzqArr.push(xzq);
				})
			}
			//将登所有权
			if(modulesData.jd_ql&&modulesData.jd_ql.syq&&modulesData.jd_ql.syq.length>0){
				modulesData.jd_ql.syq.forEach(syq=>{
					modulesData.yd_f.zhlist.forEach(zh=>{
						zh.hlist.forEach(h=>{
							if((h.hdjdydm&&h.hdjdydm===syq.hdjdydm)||(h.zl&&h.zl===syq.zl)||(h.fbm&&h.fbm===syq.fbm)){
								syq.hdjdydm = h.hdjdydm;
								syq.zl = h.zl;
								syq.fbm = h.fbm;
								syq.qcmask = `${syq.hdjdydm}${syq.zl}${syq.fbm}`;
							}
						})
					})
					jdqlsyqArr.push(syq);
				})
			}
			//将登抵押权
			if(modulesData.jd_ql&&modulesData.jd_ql.dyq&&modulesData.jd_ql.dyq.length>0){
				modulesData.jd_ql.dyq.forEach(dyq=>{
					modulesData.yd_f.zhlist.forEach(zh=>{
						zh.hlist.forEach(h=>{
							if((h.hdjdydm&&h.hdjdydm===dyq.hdjdydm)||(h.zl&&h.zl===dyq.zl)||(h.fbm&&h.fbm===dyq.fbm)){
								dyq.hdjdydm = h.hdjdydm;
								dyq.zl = h.zl;
								dyq.fbm = h.fbm;
								dyq.qcmask = `${dyq.hdjdydm}${dyq.zl}${dyq.fbm}`;
							}
						})
					})
					jdqldyqArr.push(dyq);
				})
			}
			//将登用益权
			if(modulesData.jd_ql&&modulesData.jd_ql.yyq&&modulesData.jd_ql.yyq.length>0){
				modulesData.jd_ql.yyq.forEach(yyq=>{
					modulesData.yd_f.zhlist.forEach(zh=>{
						zh.hlist.forEach(h=>{
							if((h.hdjdydm&&h.hdjdydm===yyq.hdjdydm)||(h.zl&&h.zl===yyq.zl)||(h.fbm&&h.fbm===yyq.fbm)){
								yyq.hdjdydm = h.hdjdydm;
								yyq.zl = h.zl;
								yyq.fbm = h.fbm;
								yyq.qcmask = `${yyq.hdjdydm}${yyq.zl}${yyq.fbm}`;
							}
						})
					})
					jdqlyyqArr.push(yyq);
				})
			}
			//将登限制权
			if(modulesData.jd_ql&&modulesData.jd_ql.xzq&&modulesData.jd_ql.xzq.length>0){
				modulesData.jd_ql.xzq.forEach(xzq=>{
					modulesData.yd_f.zhlist.forEach(zh=>{
						zh.hlist.forEach(h=>{
							if((h.hdjdydm&&h.hdjdydm===xzq.hdjdydm)||(h.zl&&h.zl===xzq.zl)||(h.fbm&&h.fbm===xzq.fbm)){
								xzq.hdjdydm = h.hdjdydm;
								xzq.zl = h.zl;
								xzq.fbm = h.fbm;
								xzq.qcmask = `${xzq.hdjdydm}${xzq.zl}${xzq.fbm}`;
							}
						})
					})
					jdqlxzqArr.push(xzq);
				})
			}
			//已登房
			if(modulesData.yd_f&&modulesData.yd_f.zhlist){
				zhlist = [...zhlist,...modulesData.yd_f.zhlist]
			}	
		})
		returnData = await modulesDataFn(modulesDataArr[0]);
		returnData.yd_gr = objArrayUniqueFn(ydgrArr,['qllb','grqch','zjlb','zjhm']);
		returnData.jd_gr = objArrayUniqueFn(jdgrArr,['qllb','grqch','zjlb','zjhm']);
		returnData.yd_ql.syq = objArrayUniqueFn(ydqlsyqArr,['qcmask','grqch','zjlb','zjhm']);
		returnData.yd_ql.dyq = objArrayUniqueFn(ydqldyqArr,['qcmask','grqch','zjlb','zjhm']);
		returnData.yd_ql.yyq = objArrayUniqueFn(ydqlyyqArr,['qcmask','grqch','zjlb','zjhm']);
		returnData.yd_ql.xzq = objArrayUniqueFn(ydqlxzqArr,['qcmask','grqch','zjlb','zjhm']);
		returnData.jd_ql.syq = objArrayUniqueFn(jdqlsyqArr,['qcmask','grqch','zjlb','zjhm']);
		returnData.jd_ql.dyq = objArrayUniqueFn(jdqldyqArr,['qcmask','grqch','zjlb','zjhm']);
		returnData.jd_ql.yyq = objArrayUniqueFn(jdqlyyqArr,['qcmask','grqch','zjlb','zjhm']);
		returnData.jd_ql.xzq = objArrayUniqueFn(jdqlxzqArr,['qcmask','grqch','zjlb','zjhm']);
		returnData.yd_f.zhlist = zhlist;
	}
	return returnData;
}

//20220902 校验家庭房产明细
const  judgeJtfcmxInfoFn = async(ywbh,hddy,callback)=>{
	await Vue.prototype.$http.post('/v1/business/judgeJtfcmxInfo',{ywbh:ywbh},{ bitload: false }).then(async res=>{
		if (res && res.doNextOP && res.doNextOP=="YES"){
			if(callback){
				callback();
			}
		}
	})
}


//20220902 校验附件修改
const fileCheck = (ywbh,data)=>{
	return new Promise(resolve=>{
		Vue.prototype.$api.getZjList({ ywbh: ywbh }).then(res=>{
			let file = res
			let fileCheck = {
				isPass:true,
				fileName:[]
			}
			if(window.baseConfig.versionType.indexOf( '盐城' ) >=0){
				if(data.businessinfo.fwxzqhdm&&data.businessinfo.sfhhmzrc&&data.businessinfo.sfhhmzrc == 1){
					file.total.forEach(item=>{
						if(item.wjmc=='黄海明珠人才购房凭证'){
                            item.sfbc = 1
						}
					})
				}
				
				if(data.businessinfo.sfhxg&&data.businessinfo.sfhxg == 1){
					file.total.forEach(item=>{
						if(item.wjmc=='换新购结算凭证'){
                            item.sfbc = 1
						}
					})
				}
			}
			if(window.baseConfig.versionType.indexOf( '北海' ) >=0){
				console.log(!(data.zjjg&&data.zjjg.jgxx&&data.zjjg.jgxx.cjjg))
				if(!(data.zjjg&&data.zjjg.jgxx&&data.zjjg.jgxx.cjjg)){
					file.total.forEach(item=>{
						if(item.wjmc=='出卖人银行卡'){
                            item.sfbc = 0
						}
						if(item.wjmc=='买受人银行卡'){
							item.sfbc = 0
						}
					})
				}
				if(data.zjjg&&data.zjjg.jgxx&&data.zjjg.jgxx.zzhye&&data.zjjg.jgxx.zzhye>0&&data.hd.sjywmc == '存量房买卖合同注销'){
					file.total.forEach(item=>{
						if(item.wjmc=='转入方银行卡'){
                            item.sfbc = 1
						}
						
					})
				}
				if(data.businessinfo&&data.businessinfo.gjjtqje&&data.businessinfo.gjjtqje>0){
					file.total.forEach(item=>{
						if(item.wjmc=='公积金支付购房首付款确认表'){
                            item.sfbc = 0
						}
					})
				}
			}
			file.total.forEach(item=>{
				if(item.sfbc&&item.sfbc==1&&item.uploadList.length<=0){
					fileCheck.isPass = false
					fileCheck.fileName.push(item.wjmc)
				}
			})

			if(fileCheck.isPass){
				resolve()
			}else{
				Vue.prototype.$loading.hide( );
                Vue.prototype.$confirm( `附件未上传完成，请先上传${fileCheck.fileName.toString()}`, [ {
					text: '知道了'
				} ] );
			}
			return false
		})
	})
}




const  qzqzzt = async (ywbh,callback)=>{
    let qianzhang =  await Vue.prototype.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:ywbh})
    let qianzhangdata = await Vue.prototype.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:ywbh})
    if(qianzhang.isExist&&qianzhangdata.type=='fail'){
        if(qianzhang.signData.isFinish){ 
        await Vue.prototype.$http.post('/jgdzqz/tldzqzxz',{ywbh:ywbh},{bitload:false})
        await Vue.prototype.$http.post('/jgdzqz/update/data',{ywbh:ywbh})
        }
    }
    let qianZhangObj = await Vue.prototype.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:ywbh})
	if ( qianZhangObj.type == 'fail' ) {
		Vue.prototype.$confirm( qianZhangObj.message, [ {
			text: '知道了'
		} ] );
		return false
	}
    if(qianZhangObj.status=='2'){
        let resArr = await Promise.all([Vue.prototype.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:ywbh}),
                                Vue.prototype.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:ywbh})])
        if(resArr[0].isExist&&resArr[1].type=='fail'){
            if(resArr[0].signData.isFinish){ 
                await Vue.prototype.$http.post('/jgdzqz/tldzqzxz',{ywbh:ywbh},{bitload:false})
                await Vue.prototype.$http.post('/jgdzqz/update/updateGrKey',{ywbh:ywbh})
            }
        }
		let QianZiZhuangTai = await Vue.prototype.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:ywbh})
		if(QianZiZhuangTai.status!='2'){
			let res = await Vue.prototype.$http.post('/adiAllPost/dsj-dzyq-scqzwj', {ywbh: ywbh,signusertype: 1} )
			let name = []
			try{
				res.signUrlData.forEach(item=>{name.push(item.userName)})
				name = name.toString()
			}catch(e){}
			await Vue.prototype.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:ywbh,flowId:res.flowId})
			await Vue.prototype.$http.post('/jgdzqz/saveGrKey',{ywbh:ywbh})
			Vue.prototype.$confirm( '业务未签署完成无法更新文件,是否需要分享签字二维码给签署人员？', [
				{text: '取消',onPress:async()=>{
				  
				}},
				{text: '确定',onPress:async()=>{
					let shareConfig = {
						config1: `前往签字确认页面:`,
						config2: '有待签署的文件',
						config11: '业务编号:',
						config22: ywbh,
						config3: `请${name}扫码签字`
					}
					Vue.prototype.$bit.shareCodeFn( shareConfig, '/qianziiframe', `ywbh=${ywbh}&signusertype=1`, false )
				}},
			] )
			return false
		}
		if(callback){
			callback()
		}
    }
}

const returnQXArrFn = (qxdm)=>{
	let returnArr = [],allXZQH;
	allXZQH = (JSON.parse(Vue.prototype.$bit.storage.getItem('allXZQH'))).find(val=>val.dicvalue==(qxdm.substring(0, 2) + '0000'));
	allXZQH = allXZQH.shiList.find(val=>val.dicvalue==qxdm);
	returnArr = [...allXZQH.qxList];
	return returnArr;
}

//validateArr 需要验证的数组
//validateArr {val,rules}
const bitRulesValidateFn= (validateArr)=>{
	if(!(validateArr instanceof Array)&&(validateArr instanceof Object)){
		validateArr = [validateArr];
	}
	if(validateArr instanceof Array){
		let returnVal = true,text = '';
		if(validateArr&&validateArr.length>0){
			for (let item of validateArr) {
				for (let rule of item.rules) {
					if(rule(item.val)!==true){
						returnVal = rule(item.val);
						text = item.text?item.text:'';
						break;
					}
				}
				if(returnVal!==true){
					break;
				}
			}
		}
		if(returnVal===true){
			return returnVal;
		}else{
			Vue.prototype.$message.warning(`${text} ${returnVal}`);
			return false;
		}
	}else{
		throw 'common.js: bitRulesValidateFn 参数错误! ';
		return false;
	}
}

//js控制图片自动缩放,实现铺满盒子,不变形,完全局中

const resizeImg = (realWidth,realHeight,w,h)=>{
	return new Promise((resolve,reject)=>{
		var re_new_size=function(r){
			//根据比率重新计算宽度
			return {w:realWidth/r,h:realHeight/r};
		};
		var re_offset=function(n){
			//根据新的宽高度返回偏移量
			return {off_l:(n.w-w)*0.5,off_t:(n.h-h)*0.5};
		};
		var re_position=function(o,n){
			//重新定位图片
			let data={o:o,n:n}
            if(data.n.h>h){
                data.n.h=h
                data.o.off_t=0
            }
			resolve(data)
		};
		var execute=function(rate){//总执行函数
			var new_size=re_new_size(rate),offset_new=re_offset(new_size);
			re_position(offset_new,new_size);
		};
		//判断变量
		var rate_of_w=realWidth/w,rate_of_h=realHeight/h,rate;
		if(rate_of_w>=1){
		//图片宽度大于显示区域宽度
			if(rate_of_h>=1){
				//且图片高度大于显示区域高度
				rate=Math.min(rate_of_w,rate_of_h);
			}else{
				//图片高度小于显示区域
				rate=realHeight/h;
			}
		}else{
		//图片宽度小于显示区域宽度
			if(rate_of_h>=1){
				//且图片高度大于显示区域高度
				rate=realWidth/w;
			}else{
				//图片高度小于显示区域高度
				rate=Math.min(rate_of_w,rate_of_h);
			}
		}
		execute(rate);
	})
}
//传需要校验的表单对象
const validateScroll = (form) =>{
	try{
        let top = 0
		let text = []
		let componentsArr = form.inputs.filter(function (input) {return !input.validate(true);})
		if(componentsArr.length>0){
			componentsArr.forEach(item=>{
				text.push(item.$props.prefix)
			})
			top  = componentsArr[0].$el.getBoundingClientRect().top
		}
		return {top:top,text:text}
	}catch(e){}
}
//校验共有份额
const  gyfejy = (data)=>{
	return new Promise(ressolve=>{
		let djdydm = []
		data.jd_ql.syq.forEach(item=>{
			if(djdydm.indexOf(item.djdydm)<0){
			djdydm.push(item.djdydm)
			}
		})
		if(djdydm.length>1){
			ressolve()
			return false
		}
		if(data.jd_ql.syq.length>1&&data.jd_ql.syq[0].gyqk=='单独所有'){
            Vue.prototype.$loading.hide()
			Vue.prototype.$message.error('共有情况异常无法提交审核!')
			return false
		}
		if(data.jd_ql.syq.length == 1&&(data.jd_ql.syq[0].gyqk!='单独所有'&&data.jd_ql.syq[0].gyqk!='其他共有')){
			Vue.prototype.$loading.hide()
			Vue.prototype.$message.error('共有情况异常无法提交审核!')
			return false
		}
		if(data.jd_ql.syq[0].gyqk!='按份共有'){
			ressolve()
			return false
		}
		let gyfe = 0
		data.jd_ql.syq.forEach(item=>{
			gyfe = Number(gyfe) + Number(item.gyfe)
		})
		if(Number(gyfe)!=100){
			Vue.prototype.$loading.hide()
			Vue.prototype.$message.error('买方共有份额之和不等于100')
			return false
		}else{ressolve()}
	
	})
}
//roundFun
const roundFun = (value,n)=>{
	return Math.round(value*Math.pow(10,n))/Math.pow(10,n);
}
//姓名脱敏

const desensitizeName=(name)=> {
	//苏服办
	let ua = navigator.userAgent
	if(ua.indexOf('hanweb') != -1){
		return name.slice(0, 1) + '*'.repeat(name.length - 1);
	}else{
		return name
	}
  }
//微信-人脸识别
const objectToUrl = (urlStr,obj)=>{
	let returnUrl = urlStr;
	let arr = [];
	for(let i in obj){
			if (obj.hasOwnProperty(i)) {
				arr.push(encodeURIComponent(i) + "=" + encodeURIComponent(obj[i]));
			}
	}
	if(arr.join("&")){
		returnUrl = (returnUrl.indexOf('?')!=-1)?(returnUrl+'&'+arr.join("&")):(returnUrl+'?'+arr.join("&"));
	}
	return returnUrl;
}
const wxface=(data,returnUrlObj={},llywmc,repalce)=>{
	if(repalce === void 0){
		repalce = true;
	}
	let return_url=objectToUrl('https://www.fangwinwin.com.cn/ii/#/wx/result',returnUrlObj)
	Vue.prototype.$confirm(return_url,[{
		text:'知道了',
		onPress:()=>{
			Vue.prototype.$http.post('/appfaceication/getFaceIDtoken',{
				return_url:return_url,
				notify_url:'https://www.fangwinwin.com.cn/ii/#/wx/result'+'/appfaceication/notifyCallback',
				action_http_method:'GET',
				idcard_name:data.grqch,
				idcard_number:data.zjhm,
				llywmc,
			}).then(res=>{
				console.log(8656565,res)
				if(repalce){
					Vue.prototype.$bit.router.replace(`/wx/face?face_token=${res.token}`)
				}else{
					Vue.prototype.$bit.router.push(`/wx/face?face_token=${res.token}`)
				}
			})
		}
	}])
}

//IM
// 创建自定义事件
var messageReceivedEvent = document.createEvent("HTMLEvents");
var conversationListUpdatedEvent = document.createEvent("HTMLEvents");
// 初始化自定义事件
messageReceivedEvent.initEvent("onMessageReceivedEvent", false, true);
conversationListUpdatedEvent.initEvent("onConversationListUpdatedEvent", false, true);

//IM监听消息
let onMessageReceived = function (event){
	event.data.forEach((message) => {
		if (message.type === chatIm.tencentCloudChat.TYPES.MSG_TEXT) {
			console.log('文本消息');
			Vue.prototype.$bitEventBus.$emit('onMessageReceivedEmit',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_IMAGE) {
			console.log('图片消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_SOUND) {
			console.log('音频消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_VIDEO) {
			console.log('视频消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_FILE) {
			console.log('文件消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_CUSTOM) {
			console.log('自定义消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_MERGER) {
			console.log('合并消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_LOCATION) {
			console.log('地理位置消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_GRP_TIP) {
			console.log('群提示消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_GRP_SYS_NOTICE) {
			console.log('群系统通知:',message);
		}
	});
}
//IM监听会话
let onConversationListUpdated = function (event){
	console.log('IM监听会话');
	Vue.prototype.$bitEventBus.$emit('oConversationListUpdatedEmit','');
}

let imSdkReady = function(){
	let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
	chatIm.chat.getGroupList().then(async list=>{
		console.log(list)
		let kfIndex = -1; 
		if(list&&list.data&&list.data.groupList&&list.data.groupList.length>0){
			kfIndex = await list.data.groupList.findIndex(val=>val.groupID===`znkf_${grInfo.grxh}`);
		}
		if(kfIndex!=-1){
			await chatIm.chat.on(chatIm.tencentCloudChat.EVENT.MESSAGE_RECEIVED, onMessageReceived);
			await chatIm.chat.on(chatIm.tencentCloudChat.EVENT.CONVERSATION_LIST_UPDATED, onConversationListUpdated);
			console.log('初始化IM结束1!');
			Vue.prototype.$loading.hide();
		}else{
			await Vue.prototype.$http.post('/chat/createGroup',{Type:'znkf',UserID:grInfo.im_UserID},{bitload: false,errorHandle:false }).then(async r=>{
				await chatIm.chat.on(chatIm.tencentCloudChat.EVENT.MESSAGE_RECEIVED, onMessageReceived);
				await chatIm.chat.on(chatIm.tencentCloudChat.EVENT.CONVERSATION_LIST_UPDATED, onConversationListUpdated);
				console.log('初始化IM结束2!');
				Vue.prototype.$loading.hide();
			})	
		}
	})
}
//IM全局
import TencentCloudChat from '@tencentcloud/chat';

const chatIm = {
	chat:null,
	tencentCloudChat:null,
	//kfUserIdList:['979cab95ca7a9d1fc51c8e7b9436af1b','cb113c72d35d57247a6ef87c896271d2'],老规则
	kfUserIdList:['8fb7240a7520ac1be4a8eec6a672bb00','e3f27e49f3910580cd4ab338c281efb6'],//新规则
	init:async ()=>{
		let grInfo = JSON.parse( storage.getItem( '_userinfo' ) );
		let userId = grInfo.im_UserID;
		let userSig = grInfo.im_UserSig;
		if(!chatIm.chat){
			chatIm.tencentCloudChat = TencentCloudChat;
			chatIm.sDKAppID = grInfo.im_SDKAppID;
			chatIm.chat = chatIm.tencentCloudChat.create({SDKAppID:chatIm.sDKAppID});
		}
		console.log(chatIm.chat.getLoginUser(),'===',userId)
		if(chatIm.chat.getLoginUser()!=userId){
			Vue.prototype.$loading.show();
			console.log('初始化IM开始!');
			if(chatIm.chat.getLoginUser()){
				await chatIm.chat.logout();
			}
			chatIm.chat.login({userID: userId, userSig: userSig}).then(async()=>{
				console.log('IM登录:',chatIm.chat.getLoginUser())
				chatIm.chat.on(chatIm.tencentCloudChat.EVENT.SDK_READY,imSdkReady);
			});
		}else{
			console.log('IM已初始化!');
		}
	}
}
const setAppName=(appname)=> {
    //苏服办
    let ua = navigator.userAgent
    if (ua.indexOf('hanweb') != -1) {
        return '苏服办内的不动产交易登记纳税平台的扫一扫'
    }else if(window.baseConfig.versionType.indexOf('盐城')!=-1){
        return '我的盐城内的不动产登记纳税平台的扫一扫'
    }else if(window.baseConfig.versionType.indexOf('铜陵')!=-1){
        return '皖事通(铜陵市)内的不动产服务一体化平台的扫一扫'
    }
    else{
        return appname
    }
}
export default {
	sm2EncryptionFn,
	session,
	storage,
	deviceType,
	geolocation,
	returnImgUrl,
	sfzduka,
	cordovaImg,
	cordovaFaceSign,
	uuid,
	router,
	subStr,
	scrollToErr,
	transformObjToUrl,
	transformUrlToObj,
	digitUppercase,
	numUppercase,
	housesGroupFn,
	modulesDataFn,
	cancellationmodulesDataFn,
	returnModulesConfigFn,
	retrunGRLBFn,
	pluginsInit,
	returnTodayFn,
	isGRFn,
	isBRFn,
	isMiddlemanOrStaffFn,
	isSCDYFn,
	isJDFn,
	isYDFn,
	isStaffFn,
	isAgentFn,
	isMiddlemanFn,
	isKFQYFn,
	returnQLRLenFn,
	addJDGRFn,
	addJDQLFn,
	addDLRFn,
	addZJRFn,
	delZJRFn,
	getLxxxFn,
	isFQRFn,
	shareCodeFn,
	returnConfigNameFn,
	initSQZXRFn,
	initKDXXFn,
	bitKycFn,
	signature,
	bitFaceSignUpload,
	ywConfirm,
	tdhzjgcfFn,
	saveFn,
	submitFn,
	dataValidateFn,
	confirmDataFn,
	canEditJDFn,
	canEditYDFn,
	canEditFn,
	isAequalB,
	autoUpLoadFn,
	dealImage,
	mergeImgs,
	objArrayUniqueFn,
	sfzable,
	getYwDetail,
	revokeFn,
	analyzeIDCard,
	bitMath,
	canEditFn2,
	bitDateFormat,
	scanValidateFn,
	returnAddressDataFn,
	DianZiQianZi,
	cqvalidateHouse,
	biangengguanxi,
	kaiqiDianZi,
	isScanBegin,
	sqzxrValidateFn,
	returnArrStringFn,
	zjjgComFn,
	jyFaceList,
	inputDataPopFn,
	mergeModulesDataFn,
	qzqzzt,
	returnQXArrFn,
	bhqzts,
	bitRulesValidateFn,
	resizeImg,
	validateScroll,
	roundFun,
	wxface,
	chatIm,
	desensitizeName,
	setAppName,
}
