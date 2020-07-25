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
	if (_this.llywmc.indexOf("许可") > -1) {
		_this.$bit.router.push('/detailYuShou', {
			ywxh: ywxh,
			ywbh: item.ywbh
		})
	} else {
		_this.$bit.router.push('/detail', {
			ywxh: ywxh,
			ywbh: item.ywbh
		})
	}
}

export const yw_goProcess = (_this, ywxh, item) => {
	_this.$bit.router.push('/ctt/yw/pubyw/process', {
		ywxh: ywxh,
		ywbh: item.ywbh
	})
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
	"first": [{
			text: '业务名称',
			value: 'llywmc',
			align: 'center',
			filterable: false
		},
		{
			text: '业务编号',
			value: 'ywbh',
			align: 'center',
			filterable: false
		},
		{
			text: '当前步骤',
			value: 'bzmc',
			align: 'center',
			filterable: false
		},
		{
			text: '申请时间',
			value: "cjsj",
			align: 'center',
			filterable: false
		},
	],
	"bjsj": [{
		text: '完成时间',
		value: "wcsj",
		align: 'center',
		filterable: false
	}],
	"预售许可新建": [{
		text: '权利人',
		value: 'grqch',
		align: 'center',
		filterable: false
	}],
	"预售许可注销": [{
		text: '权利人',
		value: 'yd_grqch',
		align: 'center',
		filterable: false
	}],
	"现售许可新建": [{
		text: '权利人',
		value: 'grqch',
		align: 'center',
		filterable: false
	}],
	"现售许可注销": [{
		text: '权利人',
		value: 'yd_grqch',
		align: 'center',
		filterable: false
	}],
	"88": [{
			text: '已登人',
			value: 'yd_grqch',
			align: 'center',
			filterable: false
		},
		{
			text: '将登人',
			value: 'grqch',
			align: 'center',
			filterable: false
		}, {
			text: '合同号',
			value: 'htbh',
			align: 'center',
			filterable: false
		}
	],
	"99": [{
		text: '坐落',
		value: 'zl',
		align: 'center',
		filterable: false
	}, {
		text: '操作',
		value: 'actions',
		align: 'center',
		sortable: false,
	}]
}
