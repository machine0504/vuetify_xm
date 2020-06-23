/*eslint-disable*/
import http from '@/common/http';
const storage = window.localStorage||localStorage;

//获取个人信息
const getGrInfo = () => http.get('/v1/user/getSession',{bitload:false});

//搜索房屋
const searchHouse = async (data) => http.post('/v1/business/searchHouse',data,{bitload:false});

//卖方申请提交
const sellerSubmit = async (data) => http.post('/v1/business/save/step1',data,{bitload:false});

//获取证件列表
const getZjList = async (data) => http.get('/file/getYwZjLb/upload',{params:data},{bitload:false});

//确认同意
const ywConfirm = async (data) => http.post('/v1/business/rightHolder/confirm',data,{bitload:false});

//获取分享二维码
const getQRCode = async (data) => http.post('/v1/business/share',data,{bitload:false});

//验证二维码
const validateQRCode = async (data) => http.post('/v1/business/share/validateQrCode',data,{bitload:false});

//买方申请提交
const buyerSubmit = async (data) => http.post('/v1/business/save/step2',data,{bitload:false});

//历史记录
const getMyHistory = async (data) => http.post('/v1/business/myHistory/page',data,{bitload:false});

//撤销历史记录
const revokeMyHistory = async (data) => http.get('/v1/business/cancel',{params:data},{bitload:false});

//流程进度
const getProcess = async (data) => http.get('/workflow/status/v2',{params:data},{bitload:false});

//详情
const getDetail = async (data) => http.post('/v1/business/query/step1',data,{bitload:false});

//提交审核 流程提交
const businessSubmit = async (data) => http.post('/workflow/submit',data,{bitload:false});

//提交审核 流程回退
const businessBack = async (data) => http.post('/workflow/back',data,{bitload:false});








export default {
	getGrInfo,
	searchHouse,
	sellerSubmit,
	getZjList,
	ywConfirm,
	getQRCode,
	validateQRCode,
	buyerSubmit,
	getMyHistory,
	revokeMyHistory,
	getProcess,
	getDetail,
	businessSubmit,
	businessBack
}