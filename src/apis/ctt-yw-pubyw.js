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
	_this.$router.push("/ctt/pubyw/detail?ywxh=" + ywxh + "&ywbh=" + item.ywbh+ "&ywzt=" +item.zt+ "&ywbz=" +item.hdwzh);
}

//详细界面
export const getDetail = (data) => http.post('/v1/business/query/step2', data)

//获取证件列表
export const getZjList = (data) => http.get('/file/getYwZjLb/upload', {
	params: data
}, {
	bitload: false
});

export const yw_headers = {
	"6110": [{
			text: '业务编号',
			value: 'ywbh',
			align: 'center',
			filterable: false
		},
		{
			text: '创建者',
			value: "cjrmc",
			align: 'center',
			filterable: false
		},
		{
			text: '申请时间',
			value: "cjsj",
			align: 'center',
			filterable: false
		},
		{
			text: '办结时间',
			value: "wcsj",
			align: 'center',
			filterable: false
		},
		{
			text: '业务状态',
			value: "ztmc",
			align: 'center',
			filterable: false
		},
		{
			text: '步骤名称',
			value: 'bzmc',
			align: 'center',
			filterable: false
		},
		{
			text: '合同号',
			value: 'htbh',
			align: 'center',
			filterable: false
		},
		{
			text: '出受人',
			value: 'yd_grqch',
			align: 'center',
			filterable: false
		},
		{
			text: '买受人',
			value: 'grqch',
			align: 'center',
			filterable: false
		},
		{
			text: '坐落',
			value: 'zl',
			align: 'center',
			filterable: false
		},
		{
			text: '操作',
			value: 'actions',
			align: 'center',
			sortable: false,
		},
	],
	"6210": [{
			text: '业务编号',
			value: 'ywbh',
			align: 'center',
			filterable: false
		},
		{
			text: '创建者',
			value: "cjrmc",
			align: 'center',
			filterable: false
		},
		{
			text: '申请时间',
			value: "cjsj",
			align: 'center',
			filterable: false
		},
		{
			text: '办结时间',
			value: "wcsj",
			align: 'center',
			filterable: false
		},
		{
			text: '业务状态',
			value: "ztmc",
			align: 'center',
			filterable: false
		},
		{
			text: '步骤名称',
			value: 'bzmc',
			align: 'center',
			filterable: false
		},
		{
			text: '合同号',
			value: 'htbh',
			align: 'center',
			filterable: false
		},
		{
			text: '出受人',
			value: 'yd_grqch',
			align: 'center',
			filterable: false
		},
		{
			text: '买受人',
			value: 'grqch',
			align: 'center',
			filterable: false
		},
		{
			text: '坐落',
			value: 'zl',
			align: 'center',
			filterable: false
		},
		{
			text: '操作',
			value: 'actions',
			align: 'center',
			sortable: false,
		},
	],
	"6310": [{
			text: '业务编号',
			value: 'ywbh',
			align: 'center',
			filterable: false
		},
		{
			text: '创建者',
			value: "cjrmc",
			align: 'center',
			filterable: false
		},
		{
			text: '申请时间',
			value: "cjsj",
			align: 'center',
			filterable: false
		},
		{
			text: '办结时间',
			value: "wcsj",
			align: 'center',
			filterable: false
		},
		{
			text: '业务状态',
			value: "ztmc",
			align: 'center',
			filterable: false
		},
		{
			text: '步骤名称',
			value: 'bzmc',
			align: 'center',
			filterable: false
		},
		{
			text: '合同号',
			value: 'htbh',
			align: 'center',
			filterable: false
		},
		{
			text: '出受人',
			value: 'yd_grqch',
			align: 'center',
			filterable: false
		},
		{
			text: '买受人',
			value: 'grqch',
			align: 'center',
			filterable: false
		},
		{
			text: '坐落',
			value: 'zl',
			align: 'center',
			filterable: false
		},
		{
			text: '操作',
			value: 'actions',
			align: 'center',
			sortable: false,
		},
	],
	"6410": [{
			text: '业务编号',
			value: 'ywbh',
			align: 'center',
			filterable: false
		},
		{
			text: '创建者',
			value: "cjrmc",
			align: 'center',
			filterable: false
		},
		{
			text: '申请时间',
			value: "cjsj",
			align: 'center',
			filterable: false
		},
		{
			text: '办结时间',
			value: "wcsj",
			align: 'center',
			filterable: false
		},
		{
			text: '业务状态',
			value: "ztmc",
			align: 'center',
			filterable: false
		},
		{
			text: '步骤名称',
			value: 'bzmc',
			align: 'center',
			filterable: false
		},
		{
			text: '开发企业',
			value: 'grqch',
			align: 'center',
			filterable: false
		},
		{
			text: '坐落',
			value: 'zl',
			align: 'center',
			filterable: false
		},
		{
			text: '操作',
			value: 'actions',
			align: 'center',
			sortable: false,
		},
	],
	"6510": [{
			text: '业务编号',
			value: 'ywbh',
			align: 'center',
			filterable: false
		},
		{
			text: '创建者',
			value: "cjrmc",
			align: 'center',
			filterable: false
		},
		{
			text: '申请时间',
			value: "cjsj",
			align: 'center',
			filterable: false
		},
		{
			text: '办结时间',
			value: "wcsj",
			align: 'center',
			filterable: false
		},
		{
			text: '业务状态',
			value: "ztmc",
			align: 'center',
			filterable: false
		},
		{
			text: '步骤名称',
			value: 'bzmc',
			align: 'center',
			filterable: false
		},
		{
			text: '开发企业',
			value: 'grqch',
			align: 'center',
			filterable: false
		},
		{
			text: '坐落',
			value: 'zl',
			align: 'center',
			filterable: false
		},
		{
			text: '操作',
			value: 'actions',
			align: 'center',
			sortable: false,
		},
	]
}
