/**
 * baseUrl
 * versionUrl
 * versionType 规则：城市-版本 **-test测试   **-prod正式
 * aws-test 亚马逊测试  aws-prod 亚马逊正式 
 * */
const baseObj = window.baseObj?window.baseObj:null;

if(baseObj){
	const name = baseObj.name;
	const versionType = baseObj.versionType;
	const baseUrl = baseObj.apiUrl;
	const versionUrl = baseObj.versionurl;
	
	delete window.baseObj;
	
	//本地
	//baseUrl = 'http://192.168.125.3:8080/ii-ui';
	
	
	window.baseConfig={
		name:name,
		baseUrl:baseUrl,
		versionUrl:versionUrl,
		versionType:versionType
	}
	
	console.log('当前配置:',JSON.stringify(window.baseConfig));
}else{
	console.error('配置文件不存在或错误!');
	alert('配置文件不存在或错误!');
}

