// CTT的单位、个人相关模块JS
import Vue from 'vue'
import http from '../common/http'
import cttbase from './ctt-base.js'

//单位新建
export const sqdw_add = (ywxh, data) => http.post('/businesszy/dw/save', {
	ywxh: ywxh == "1110" ? "1111" : "1131",
	...data
});
//单位变更
export const sqdw_change = (ywxh, data) => http.post('/businesszy/dw/save', {
	ywxh: ywxh == "1110" ? "1112" : "1132",
	...data
});
//单位注销
export const sqdw_cancel = (ywxh, data) => http.post('/businesszy/dw/cancel', {
	ywxh: ywxh == "1110" ? "1113" : "1133",
	"dw": [{
		...data
	}]
});
//单位拆分
export const sqdw_split = (ywxh, olddw, newList) => http.post('/businesszy/dw/split', {
	ywxh: ywxh == "1110" ? "1114" : "1134",
	"olddw": [{
		...olddw
	}],
	"dw": newList
});
//单位合并
export const sqdw_merge = (ywxh, oldList, newObj) => http.post('/businesszy/dw/merge', {
	ywxh: ywxh == "1110" ? "1115" : "1135",
	"olddw": oldList,
	"dw": [{
		...newObj
	}]
});

//某单位跳转个人列表:申请单位跳转到1120,非申请单位跳转到1140
export const dw_goGrList = (_this, ywxh, obj) => {
	_this.$bit.router.push("/ctt/sqgr", {
		dwxh: obj.dwxh,
		dwqch: obj.dwqch,
		ywxh: (ywxh == "1110" ? "1120" : "1140")
	}, true);
}

//个人新建
export const sqgr_add = (ywxh, data) => http.post('/businesszy/gr/save', {
	ywxh: ywxh == "1120" ? "1121" : "1141",
	ywbh: null,
	...data
});
//个人变更
export const sqgr_change = (ywxh, data) => http.post('/businesszy/gr/save', {
	ywxh: ywxh == "1120" ? "1122" : "1142",
	...data
});
//个人注销
export const sqgr_cancel = (ywxh, data) => http.post('/businesszy/gr/cancel', {
	ywxh: ywxh == "1120" ? "1123" : "1143",
	"gr": [{
		...data
	}]
});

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

//单位详细查询
export const zy_query = (zy, data) => http.post('/businesszy/' + zy + '/query', {
	"query": { ...data
	}
});
