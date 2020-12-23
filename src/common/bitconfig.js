//页面配置 
import Vue from 'vue';



//================//
//===== 常量配置 =====//
//================//
//住房套次
const ZFTC_LIST = ['铜陵','连云港'] ;
//所在层
const SZC_LIST = ['铜陵'];
//户籍
const HJ_LIST = ['北海']

//================//
//===== 方法 =====//
//================//
//当前versionType是否在配置List中
const containVersionTypeFn = (list)=>{
	let versionType = window.baseConfig.versionType;
	versionType = versionType.replace('测试','').replace('市','').replace('县','');
	if(list.indexOf(versionType)!=-1){
		return true;
	}else{
		return false;
	}
}



//================//
//===== 功能 =====//
//================//
//住房套次
const showZFTC = (hddy)=>{
	if(hddy.hdczqllb=='所有权'&&hddy.hdbgdnr.indexOf('转移')!=-1){	
		if(containVersionTypeFn(ZFTC_LIST)){
			return true;
		}else{
			return false;
		}
	}else{
		return false;
	}
}
//所在层
const showSZC = ()=>{
	if(containVersionTypeFn(SZC_LIST)){
		return true;
	}else{
		return false;
	}
}
//户籍
const showHJ = ()=>{
	if(containVersionTypeFn(HJ_LIST)){
		return true;
	}else{
		return false;
	}
}






export default{
	showZFTC,
	showSZC,
	showHJ
}