//业务模块共用
import Vue from 'vue'
import http from '../common/http'
import cttbase from './ctt-base.js'

// 列表查询-创建者
export const zy_querybycjr = (zy, pageNo = '1', pageSize = '10', data) => http.post('/businesszy/' + zy +
	'/querybycjr', {
		pageno: pageNo,
		pagesize: pageSize,
		query: { ...data,
			issfyx: "1"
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

export const yw_goDetail = (_this, ywxh, item) => {
	_this.$router.push("/ctt/pubyw/detail?ywxh=" + ywxh + "&ywbh=" + item.ywbh+ "&ywzt=" +item.zt+ "&ywbz=" +item.hdwzh+ "&htbh=" +item.htbh);
}

export const hu_goDetail = (_this,item) => {
	_this.$router.push("/ctt/huzx/detail");
}

//详细查询
export const zy_query = (zy, data) => http.post('/businesszy/' + zy + '/query', data);

//注销
export const zy_cancel = (zy, data) => http.post('/businesszy/' + zy + '/cancel', data);

//详细界面
export const getDetail = (data) => http.post('/v1/business/query/step2', data)


