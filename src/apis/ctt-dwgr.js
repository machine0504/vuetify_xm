// CTT的单位、个人相关模块JS
import Vue from 'vue'
import http from '../common/http'
import cttbase from './ctt-base.js'

//申请单位新建
export const sqdw_add = (data) => http.post('/businesszy/dw/save', {
	ywxh: "1111",
	...data
});
//申请单位变更
export const sqdw_change = (data) => http.post('/businesszy/dw/save', {
	ywxh: "1112",
	...data
});
//申请单位注销
export const sqdw_cancel = (data) => http.post('/businesszy/dw/cancel', {
	ywxh: "1113",
	"dw": [{
		...data
	}]
});
//申请单位拆分
export const sqdw_split = (olddw, newList) => http.post('/businesszy/dw/split', {
	ywxh: "1114",
	"olddw": [{
		...olddw
	}],
	"dw": newList
});
//申请单位合并
export const sqdw_merge = (olddw, newList) => http.post('/businesszy/dw/merge', {
	ywxh: "1115",
	"olddw": [{
		...olddw
	}],
	"dw": [newList]
});

//申请个人新建
export const sqgr_add = (data) => http.post('/businesszy/gr/save', {
	ywxh: "1121",
	ywbh: null,
	...data
});
//申请个人变更
export const sqgr_change = (data) => http.post('/businesszy/gr/save', {
	ywxh: "1122",
	...data
});
//申请个人注销
export const sqgr_cancel = (data) => http.post('/businesszy/gr/cancel', {
	ywxh: "1123",
	"gr": [{
		...data
	}]
});

//申请单位列表查询-创建者
export const zy_querybycjr = (zy, pageNo = '1',pageSize='10',data = {}) => http.post('/businesszy/' + zy + '/querybycjr', {
    pageno : pageNo,
    pagesize: pageSize,
	query: { ...data,
		issfyx: "1"
	}
});
//申请单位列表查询
export const zy_querybypage = (zy, pageNo = '1',pageSize='10',data = {}) => http.post('/businesszy/' + zy + '/query', {
    pageno : pageNo,
    pagesize: pageSize,
	query: { ...data,
		issfyx: "1"
	}
});

//申请单位详细查询
export const zy_query = (zy, data) => http.post('/businesszy/' + zy + '/query', {
	"query": { ...data
	}
});

//单位个人模块用到的，所有数据字典的数据源：
export const dwgr_selectList = {
	//拷贝数据
	temp: [{
		id: "xxx",
		name: "xxx"
	}, {
		id: "xxx",
		name: "xxx"
	}],
	//民族
	mz: [{
		id: "汉族",
		name: "汉族"
	}, {
		id: "彝族",
		name: "彝族"
	}, {
		id: "壮族",
		name: "壮族"
	}],
	//单位类别
	dwlb: [{
		id: "出让方",
		name: "出让方"
	}, {
		id: "受让方",
		name: "受让方"
	}, {
		id: "抵押方",
		name: "抵押方"
	}, {
		id: "抵押权方",
		name: "抵押权方"
	}, {
		id: "出租方",
		name: "出租方"
	}, {
		id: "承租方",
		name: "承租方"
	}, {
		id: "被限制方",
		name: "被限制方"
	}, {
		id: "限制方",
		name: "限制方"
	}],
	//单位证件类别
	orgzjlb: [{
		id: "统一社会信用代码证",
		name: "统一社会信用代码证"
	}, {
		id: "营业执照",
		name: "营业执照"
	}, {
		id: "组织机构代码",
		name: "组织机构代码"
	}],
	//个人证件类别
	grzjlb: [{
		id: "居民身份证",
		name: "居民身份证"
	}],
	//所属行业
	sshy: [{
		id: "房地产",
		name: "房地产"
	}, {
		id: "交邮",
		name: "交邮"
	}, {
		id: "金融",
		name: "金融"
	}, {
		id: "服务",
		name: "服务"
	}],
	//个人类别
	grlb: [{
		id: "法定代表人",
		name: "法定代表人"
	}, {
		id: "股东",
		name: "股东"
	}, {
		id: "总负责人",
		name: "总负责人"
	}, {
		id: "财务负责人",
		name: "财务负责人"
	}, {
		id: "出让方",
		name: "出让方"
	}, {
		id: "受让方",
		name: "受让方"
	}, {
		id: "抵押方",
		name: "抵押方"
	}, {
		id: "抵押权方",
		name: "抵押权方"
	}, {
		id: "出租方",
		name: "出租方"
	}, {
		id: "承租方",
		name: "承租方"
	}, {
		id: "被限制方",
		name: "被限制方"
	}, {
		id: "限制方",
		name: "限制方"
	}],
	//省
	s: [{
		fid: null,
		id: "北京市",
		name: "北京市"
	}, {
		fid: null,
		id: "天津市",
		name: "天津市"
	}],
	//市
	sh: [{
			fid: 1,
			id: "东城区",
			name: "东城区"
		},
		{
			fid: 1,
			id: "新城区",
			name: "新城区"
		},
		{
			fid: 2,
			id: "和平区",
			name: "和平区"
		}, {
			fid: 2,
			id: "新港区",
			name: "新港区"
		}
	],
	//区
	qx: [{
			fid: 1,
			id: "东城区",
			name: "东城区"
		}, {
			fid: 1,
			id: "西城区",
			name: "西城区"
		},
		{
			fid: 2,
			id: "和平区",
			name: "和平区"
		}, {
			fid: 2,
			id: "新港区",
			name: "新港区"
		}
	]
};
