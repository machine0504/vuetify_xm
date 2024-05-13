
const storage = window.localStorage || localStorage;
const baseObj = window.baseObj?window.baseObj:null;
if(baseObj){
	const versionType = baseObj.versionType;
	const baseUrl = baseObj.apiUrl;
	const versionUrl = baseObj.versionurl;
	const lb = baseObj.lb;
	//是否内网
	const isnw=baseObj.isnw;
	const isapp=baseObj.isapp;
	delete window.baseObj;

	
	
	let baseConfig = {
		versionType:versionType,
		isapp:isapp,
		baseUrl:baseUrl,
		versionUrl:versionUrl,
		lb:lb,
		isnw:isnw
	}
	if(!baseConfig.isapp){
		baseConfig.baseUrl = window.location.origin + '/ii-ui';
	}
	window.baseConfig = baseConfig;
	window.bitPlugins = {};
	console.log('当前配置:',JSON.stringify(window.baseConfig));
	storage.setItem(('baseConfig', JSON.stringify(window.baseConfig)))
}else{
	console.error('配置文件不存在或错误!');
	alert('配置文件不存在或错误!');
}

