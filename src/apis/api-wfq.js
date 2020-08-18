/*eslint-disable*/
import http from '@/common/http';

//申请提交 保存
const saveDataXtsx = async (data) => http.post('/v2/xtsx/saveData',data,{bitload:false});
//获取历史记录(个人)
const getxtsxlist = async (data) => http.post('/v2/xtsx/getHandleBussDataList',data,{bitload:false});
//根据业务编号获取详情
const xtsxdetail = async (data) => http.get('/v2/xtsx/queryDetailData',{params:data,bitload:false});
export default {
	saveDataXtsx,getxtsxlist,xtsxdetail
	}