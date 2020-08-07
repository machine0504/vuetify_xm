//！！！！注意！！！！！！
//除了client 其他的不要修改 谢谢 

//PC还是移动端
let deviceType;
let userAgentInfo = navigator.userAgent;
let Agents = ["Android", "iPhone", "SymbianOS", "Windows Phone", "iPad", "iPod"];
let flag = true;
for (let v = 0; v < Agents.length; v++) {
	if (userAgentInfo.indexOf(Agents[v]) > 0) {
		flag = false;
		break;
	}
}
deviceType = flag ? "PC" : "Mobile";


/**
 * client 配置:
 * amazon 亚马逊
 * tls 铜陵市
 * bhs 北海市
 * lyg 连云港市
 * **/
 
const baseconf = {
	sysid: "yth",
	deviceType,
	client: 'amazon'
};

//版本配置 develop 开发  test测试
const versionType = 'develop';
//const versionType = 'test';

//baseUrl
let baseUrl;


//版本versionurl
let versionUrl;
if (versionType == 'develop') {
	//versionUrl =  'http://52.81.9.94:30987/download/apk/version.json';
	versionUrl = 'http://yth.bit-service.com:30987/download/apk/version.json';
} else if (versionType == 'test') {
	//versionUrl =  'http://52.81.9.94:30988/download/apk/version.json';
	versionUrl = 'http://yth.bit-service.com:30988/download/apk/version.json';
}


//亚马逊 baseUrl
if (baseconf.client == 'amazon') {
	if (versionType == 'develop') {
		//baseUrl =  'http://52.81.9.94:30999/ii-ui';
		//baseUrl =  'http://yth.bit-service.com:30999/ii-ui';
		baseUrl = 'http://yth.tlsbdc.cn/ii-ui';
	} else if (versionType == 'test') {
		//baseUrl =  'http://52.81.9.94:30997/ii-ui';
		baseUrl = 'http://yth.bit-service.com:30997/ii-ui'
	}
}

//铜陵
if (baseconf.client == 'tls') {
	//baseUrl = 'http://ythtest.tlsbdc.cn:8080/ii-ui'; 铜陵皖事通只有正式的 无测试环境
	baseUrl = 'http://yth.tlsbdc.cn/ii-ui';
}

//北海
if (baseconf.client == 'bhs') {
	baseUrl = 'http://180.142.131.11:8080/ii-ui';
}

//连云港市
if (baseconf.client == 'lyg') {
	//baseUrl = 'http://117.60.146.227/ii-ui';
	baseUrl = 'http://bdc.mylyg.cn/ii-ui';
}



//本地
//baseUrl = 'http://192.168.125.3:8080/ii-ui';



if(!baseUrl){
	console.error('baseUrl配置出错！')
}else{
	console.info('baseUrl配置:',baseconf.client,baseUrl)
}

window.baseConfig = {
	baseUrl,
	baseconf,
	versionUrl,
	versionType
}


//前端H5地址 亚马逊
//开发
//http://52.81.9.94:30987/ii/
//http://yth.bit-service.com:30987/ii/
//测试
//http://52.81.9.94:30988/ii/
//http://yth.bit-service.com:30988/ii/
