//公共的方法 挂载VUE $bit
 import Router from 'vue-router';
 import Vue from 'vue';
 
 //session
 const session = window.sessionStorage||sessionStorage;
 const storage = window.localStorage||localStorage;
 
//随机uuid
const uuid = () => {
	function ran() {
		return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
	}
	return (((new Date().getTime()).toString(36).substring(1)) + ran() + ran());
}

//路由封装
const retrunRouterParamId = (param)=>{
	let paramUuid = uuid();
	let paramIdStr = `paramId_${paramUuid}`;
	session.setItem(paramIdStr,JSON.stringify(param));
	return {paramId:paramIdStr}
}



export default{
	session,
	storage,
	uuid,
	retrunRouterParamId
}