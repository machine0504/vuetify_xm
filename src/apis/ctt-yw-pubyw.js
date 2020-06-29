//业务模块共用
import Vue from 'vue'
import http from '../common/http'
import cttbase from './ctt-base.js'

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

//详细界面
export const getDetail = (data) => http.post('/v1/business/query/step2', data)

//获取证件列表
export const getZjList = (data) => http.get('/file/getYwZjLb/upload', {
	params: data
}, {
	bitload: false
});
