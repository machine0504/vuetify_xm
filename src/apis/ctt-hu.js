// CTT的户相关模块JS
import Vue from 'vue'
import http from '../common/http'
import cttbase from './ctt-base.js'

// 户新增幢信息查询
export const zy_querybycjrzh = (zy, data) => http.post('/businesszy/' + zy + '/querybycjr', {"query":{...data,"issfyx":"1"}});
// 户列表查询-创建者
export const zy_querybycjr = (zy, pageNo = '1', pageSize = '10', data) => http.post('/businesszy/' + zy +
	'/querybycjr', {
		pageno: pageNo,
		pagesize: pageSize,
		query: { ...data,
			issfyx: "1"
		}
	});

//户新建
export const zy_add = (zy, data) => http.post('/businesszy/' + zy + '/save', data);

//批量新建户
export const quickCreateHu = (data) => http.post('/businesszy/quickCreateHu', data);

//户详细查询
export const zy_query = (zy, data) => http.post('/businesszy/' + zy + '/query', data);

//户变更
export const zy_change = (zy, data) => http.post('/businesszy/' + zy + '/save', data);

//户注销
export const zy_cancel = (zy, data) => http.post('/businesszy/' + zy + '/cancel', data);

//户拆分
export const zy_split = (zy, old, newList) => http.post('/businesszy/' + zy + '/split', {
	ywxh: "1334",
	"oldh": [{
		...old
	}],
	"h": newList
});

//户合并
export const zy_merge = (zy, oldList, newhu) => http.post('/businesszy/' + zy + '/merge', {
	ywxh: "1335",
	"oldh": oldList,
	"h": [{
		...newhu
	}]
});

//业务列表查询-按业务序号
export const yw_querylist = (ywxh, pageNo = '1', pageSize = '10', data = {}) => http.post('v1/h/getAllzyyw/page', {
	currPageNo: pageNo,
	pageSize: pageSize ? pageSize : Vue.prototype.$CT.ITEMSPERPAGE,
	query: {
		ywxh: ywxh,
		...data
	}
});