//页面配置 
import Vue from 'vue';


//================//
//===== 常量配置 =====//
//================//
//住房套次
const ZFTC_LIST = ['体验区','全部'];
const ZFTC_LIST_NO = ['盐城'];
//所在层
const SZC_LIST = ['体验区','铜陵'];
const SZC_LIST_NO = [];
//户籍
const HJ_LIST = [];
const HJ_LIST_NO = [];
//EMS
const EMS_LIST = ['体验区','盐城','铜陵','宝鸡','延安'];
const EMS_LIST_NO = ['连云港'];
//交易者性质
const JYZXZ_LIST = ['体验区','北海'];
const JYZXZ_LIST_NO = [];
//禁止抵押财产转让
const JZDYCCZR_LIST = ['体验区','盐城','济源'];
const JZDYCCZR_LIST_NO = [];
//显示万元
const WY_LIST = ['体验区','全部'];
const WY_LIST_NO = ['北海','盐城'];
//ES配置
const ES_LIST = ['体验区','全部'];
const ES_LIST_NO = [];
//显示微信
const WX_LIST = ['体验区','全部'];
const WX_LIST_NO = ['盐城'];
//资金监管
const ZJJG_LIST = ['体验区','全部'];
const ZJJG_LIST_NO = ['铜陵'];
//存量房多选模式
const CLFMULTIPLE_LIST = ['体验区','全部'];
const CLFMULTIPLE_LIST_NO = [];
//水电气过户
const GH_LIST = ['体验区','全部'];
const GH_LIST_NO = [];

//================//
//===== 方法 =====//
//================//
//当前versionType是否在配置List中
const containVersionTypeFn = (list,nolist)=>{
	let versionType = window.baseConfig.versionType;
	let versionTypeStr = versionType.replace('测试','').replace('市','').replace('县','');
	if(list.indexOf(versionTypeStr)!=-1||(list.indexOf('全部')!=-1&&nolist.indexOf(versionTypeStr)==-1)){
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
	let versionType = window.baseConfig.versionType;
	if((hddy.hdczqllb=='所有权'||hddy.hdczqllb=='抵押权')&&hddy.hdbgdnr.indexOf('转移')!=-1&&hddy.sjywmc!=-'补证换证'){	
		if(containVersionTypeFn(ZFTC_LIST,ZFTC_LIST_NO)){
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
	let versionType = window.baseConfig.versionType;
	if(containVersionTypeFn(SZC_LIST,SZC_LIST_NO)){
		return true;
	}else{
		return false;
	}
}
//户籍
const showHJ = ()=>{
	let versionType = window.baseConfig.versionType;
	if(containVersionTypeFn(HJ_LIST,HJ_LIST_NO)){
		return true;
	}else{
		return false;
	}
}
//EMS
const showEMS = (hddy,confirmData)=>{
	let versionType = window.baseConfig.versionType;
	if(confirmData&&confirmData.jdQlrLen>0){
		if((hddy.sjywmc.indexOf('注销')!=-1)||(versionType.indexOf('盐城')!=-1&&(hddy.sjywmc.indexOf('期房买卖')!=-1||hddy.hdczqllb==='限制权'))){
			return false;
		}else if(window.baseConfig.lb.indexOf('测试')!=-1&&(versionType.indexOf('连云港')==-1)){
			return true;
		}else{
			if(containVersionTypeFn(EMS_LIST,EMS_LIST_NO)){
				return true;
			}else{
				return false;
			}
		}
	}else{
		return false;
	}
	
}
//交易者性质
const showJYZXZ = ()=>{
	let versionType = window.baseConfig.versionType;
	if(containVersionTypeFn(JYZXZ_LIST,JYZXZ_LIST_NO)){
		return true;
	}else{
		return false;
	}
}
//禁止抵押财产转让
const showJZDYCCZR = ()=>{
	let versionType = window.baseConfig.versionType;
	if(containVersionTypeFn(JZDYCCZR_LIST,JZDYCCZR_LIST_NO)){
		return true;
	}else{
		return false;
	}
}
//显示万元 20220915 统一成元
const showWY = ()=>{
	let versionType = window.baseConfig.versionType;
	return false;
	// if(containVersionTypeFn(WY_LIST,WY_LIST_NO)){
	// 	return true;
	// }else{
	// 	return false;
	// }
}
//ES配置
const showES = ()=>{
	let versionType = window.baseConfig.versionType;
	if(containVersionTypeFn(ES_LIST,ES_LIST_NO)){
		return true;
	}else{
		return false;
	}
}
//显示微信
const showWX = ()=>{
	let versionType = window.baseConfig.versionType;
	if(containVersionTypeFn(WX_LIST,WX_LIST_NO)){
		return true;
	}else{
		return false;
	}
}
//资金监管
const showZJJG = (hddy,modulesData)=>{
	let versionType = window.baseConfig.versionType;
	if((versionType.indexOf('铜陵')!=-1&&window.baseConfig.lb.indexOf('测试')==-1)){
		return false;
	}else if(versionType.indexOf('延安')!=-1&&window.baseConfig.lb.indexOf('测试')==-1){
		return false;
	}else{
		if(containVersionTypeFn(ZJJG_LIST,ZJJG_LIST_NO)){
			if(hddy.sjywmc=='存量房买卖合同注销'){
                if(modulesData.zjjg&&modulesData.zjjg.jgzhmc){
					return true
				}else{
					return false
				}
			}
			if(hddy.sjywmc.indexOf('存量房')!=-1&&hddy.hdczqllb=='所有权'){
				return true;
			}else{
				return false;
			}
		}else{
			return false;
		}
	}
}
//存量房多选模式
const showCLFMULTIPLE = ()=>{
	let versionType = window.baseConfig.versionType;
	if(containVersionTypeFn(CLFMULTIPLE_LIST,CLFMULTIPLE_LIST_NO)){
		return true;
	}else{
		return false;
	}
}
//水电气过户
const showGH = (hddy)=>{
	let versionType = window.baseConfig.versionType;
	if(versionType.indexOf('济源')!=-1){
		return false;
	}else if(hddy.llywmc=='存量房国有建设用地使用权及房屋所有权注销登记'){
        return false;
	}else if((hddy.llywmc.indexOf('存量房')!=-1||(hddy.llywmc.indexOf('现房')!=-1&&versionType.indexOf('铜陵')!=-1))&&hddy.hdczqllb.indexOf('所有权')!=-1&&hddy.hdbgdnr.indexOf('转移')!=-1){
		if(hddy.sjywmc.indexOf('存量房主更名')==-1){
			return true;
		}else{
			return false
		}
	}else{
		return false;
	}
}
export default{
	showZFTC,
	showSZC,
	showHJ,
	showEMS,
	showJYZXZ,
	showJZDYCCZR,
	showWY,
	showES,
	showWX,
	showZJJG,
	showCLFMULTIPLE,
	showGH
}