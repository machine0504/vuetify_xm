//业务模块共用
import Vue from 'vue'
import http from '../common/http'
import cttbase from './ctt-base.js'

//单位列表分页查询-创建者
export const zy_querybycjr = (zy, pageNo = '1', pageSize = '10', data = {}) => http.post('/businesszy/' + zy +
	'/querybycjr', {
		pageno: pageNo,
		pagesize: pageSize,
		query: { ...data,
			issfyx: "1"
		}
	});
//单位+个人，列表分页查询
export const zy_querybypage = (ywxh, zy, pageNo = '1', pageSize = '10', data = {}) => http.post('/businesszy/' + zy +
	'/query', {
		pageno: pageNo,
		pagesize: pageSize,
		query: { ...data,
			issfyx: "1",
			ywxh: ywxh
		}
	});

	
//业务列表查询-按业务序号
export const yw_querylist = (ywxh, pageNo = '1', pageSize = '10', data = {}) => http.post('v1/business/getAllyw/page', {
	currPageNo: pageNo,
	pageSize: pageSize ? pageSize : Vue.prototype.$CT.ITEMSPERPAGE,
	query: {
		ywxh: ywxh,
		...data
	}
});

//单位新建
export const sqdw_add = (ywxh, data) => http.post('/businesszy/dw/save', {
	ywxh: ywxh == "6518" ? "7643" : "7648",
	...data
});
//单位变更
export const sqdw_change = (ywxh, data) => http.post('/businesszy/dw/save', {
	ywxh: ywxh == "6528" ? "7663" : "7668",
	...data
});
//单位注销
export const sqdw_cancel = (ywxh, data) => http.post('/businesszy/dw/cancel', {
	ywxh: ywxh == "6523" ? "7653" : "7658",
	"dw": [{
		...data
	}]
});

export const yw_goDetail = (_this, ywxh, item) => {
	_this.$router.push("/ctt/pubyw/detail?ywxh=" + ywxh + "&ywbh=" + item.ywbh+ "&ywzt=" +item.zt+ "&ywbz=" +item.hdwzh+ "&htbh=" +item.htbh);
}


//单位详细查询
export const zy_query = (zy, data) => http.post('/businesszy/' + zy + '/query', {
	"query": { ...data
	}
});

//注销
export const zy_cancel = (zy, data) => http.post('/businesszy/' + zy + '/cancel', data);

//详细界面
export const getDetail = (data) => http.post('/v1/business/query/step2', data)

//户新建
export const zy_add = (zy, data) => http.post('/businesszy/' + zy + '/save', data);

