/*eslint-disable*/
import Vue from 'vue';
import http from '@/common/http';

//获取个人信息
const getGrInfo = () => http.get('/v1/user/getSession', { bitload: false });

//获取幢列表
const getLpbZh1 = async (data) => http.post('/businesslpb/getLpbZh1', data, { bitload: false });

//获取房列表
const getClfList = async (data) => http.post('/v2/business/bdc/house/list', data, { bitload: false });

//获取pageConf
const getPageConfig = async (data) => http.get('/restGridController/getAllGridData', { params: { _code: '202007300001', ...data }, bitload: false });

//获取角色
const getGrlbDic = async (data) => http.post('/v2/business/getGrlbDic', data, { bitload: false });

//获取房屋
const getHouseDetail = async (data) => http.post('/businesslpb/getHouseDetail', data, { bitload: false });

//申请提交 保存
const saveData = async (data) => http.post('/v2/business/saveData', data, { bitload: false });

//申请确认
const ywConfirm = async (data) => http.post('/v2/business/rightHolderConfirm', data, { bitload: false });

//申请不同意
const ywDisagree = async (data) => http.post('/v2/business/rightHolderConfirm', data, { bitload: false });

//获取证件列表
const getZjList = async (data) => http.get('/file/getYwZjLb/upload', { params: data, bitload: false });

//获取分享二维码
const qRCode = async (data) => http.post('/common/QRCode', data, { bitload: false });

//根据业务编号获取详情
const queryDetailData = async (data) => {
	let ermuuid = Vue.prototype.$bit.session.getItem('ermuuid');
	Vue.prototype.$bit.session.removeItem('ermuuid');
	return http.get('/v2/business/queryDetailData', { params: {...data,...{ermuuid:ermuuid}}, bitload: false });
}

//获取历史记录(单位)(新)
const getHandleBussDataList = async (data) => http.post('/v2/business/getHandleBussDataList', data, { bitload: false });

//获取历史记录(单位)
const getGridData = async (data) => http.get('/restGridController/getGridData.do', { params: data, bitload: false });

//获取历史记录(个人)
const getMyHistory = async (data) => http.post('/v1/business/myHistory/page', data, { bitload: false });

//取消业务
const ywCancel = async (data) => http.get('/v1/business/cancel', { params: data, bitload: false });

//终止业务
const ywStop = async (data) => http.post('/v1/business/termination', data, { bitload: false });

//撤回业务
const ywRevoke = async (data) => http.get('/v1/business/cancelInterface', { params: data, bitload: false });

//获取流程进度
const getProcess = async (data) => http.get('/workflow/status/v2', { params: data, bitload: false });

//申请提交 流程 
const submitData = async (data) => http.post('/workflow/submit', data, { bitload: false });

//业务定义
const getYwdy = async (data) => http.get('/ywdy/getYwdy', { params: data, bitload: false });

//根据ywbh获取将登 已登 是否同意
const getRightHolderConfirmData = async (data) => http.post('/v2/business/getRightHolderConfirmData', data, { bitload: false });

//根据ywbh获取是否维护/预览合同
const queryhtpage = async (data) => http.post('/v1/business/queryhtpage', data, { bitload: false });

//获取资金监管企业 
const getZjjgjgList = async (data) => http.get('/organization/getZjjgjgList', { params: data, bitload: false });

//获取上手业务编号
const getSSYWBH = async (data) => http.post('/v2/business/getSSYWBH', data, { bitload: false });

//获取下手业务编号
const getXSYWBH = async (data) => http.post('/v2/business/getXSYWBH', data, { bitload: false });

//获取联系信息
const getLxxx = async (data) => http.post('/v2/business/getLxxx', data, { bitload: false, errorHandle: false });

//获取家庭成员信息
const getAllFamilyMenbers = async (data) => http.post('/organization/management/getAllFamilyMenbers', data, { bitload: false });

//限购政策
const checkxgzc = async (data) => http.get(`/xgxs/checkxgzc?huanjing=${window.baseConfig.versionType}`, { params: data, bitload: false });

//限售政策
const checkxszc = async (data) => http.post('/xgxs/checkxszc', { huanjing: window.baseConfig.versionType, ...data }, { bitload: false });

//公租房政策
const checkgzfzc = async (data) => http.post('/adiAllPost/bzxzf-check-gzf', { huanjing: window.baseConfig.versionType, ...data }, { bitload: false });

//获取公积金单位信息
const getZfgjjDwxx = async (data) => http.get('/organization/getZfgjjDwxx', { params: data, bitload: false });

//根据单位类别获取单位信息
const getDwListByDwlb = async (data) => http.post('/v1/user/getDwListByDwlb', data, { bitload: false });

//调用ADI接口 
//adiAllPost/{fxbm}
//params     JSONObject
//params    里面如果带参数名为   adiMethod   值为post  使用post方法调用adi   不写或者其他都是get请求请求adi 
const postAdi = async (fxbm, data) => http.post('/adiAllPost/' + fxbm, { ...data, ...{ adiMethod: 'post' } }, { bitload: false });
const getAdi = async (fxbm, data) => http.post('/adiAllPost/' + fxbm, { ...data }, { bitload: false });

//存量房查询子账户
const getXnzzh = async (data) => http.post('/clfzjjg/getXnzzh', { hjVersion: window.baseConfig.versionType, ...data }, { bitload: false });

// 获取单位信息
const getDwInfo = async (data) => http.post('/v2/business/query/dwRelatedInfo', data, { bitload: false });

// 获取单位信息
const queryDwListInfoByDwlb = async (data) => http.post('/v2/business/query/queryDwListInfoByDwlb', data, { bitload: false });

//不动产单元号查询省/市/区县
const xzqhByBdcdyh = async (data) => http.post('/v2/business/query/xzqhByBdcdyh', data, { bitload: false, errorHandle: false, handlerEvent: 'ycxzqh' });

//动态页签字段
const getDtyq = async (data) => http.get('/dtyq/getDtyq', { params: data, bitload: false });

//盐城的资金监管，预售许可，期房买卖，要加校验接口，查抵押和查封
const tdhzjgc = async (data) => http.post('/query/business/bdc/tdhzjgc', data, { bitload: false });



export default {
	getGrInfo,
	getLpbZh1,
	getClfList,
	getPageConfig,
	getGrlbDic,
	getHouseDetail,
	saveData,
	ywConfirm,
	ywDisagree,
	getZjList,
	qRCode,
	queryDetailData,
	getHandleBussDataList,
	getGridData,
	getMyHistory,
	ywCancel,
	ywStop,
	ywRevoke,
	getProcess,
	submitData,
	getYwdy,
	getRightHolderConfirmData,
	queryhtpage,
	getZjjgjgList,
	getSSYWBH,
	getXSYWBH,
	getLxxx,
	getAllFamilyMenbers,
	checkxgzc,
	checkxszc,
	checkgzfzc,
	getZfgjjDwxx,
	getDwListByDwlb,
	postAdi,
	getAdi,
	getXnzzh,
	getDwInfo,
	queryDwListInfoByDwlb,
	xzqhByBdcdyh,
	getDtyq,
	tdhzjgc
}