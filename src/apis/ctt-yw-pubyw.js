//业务模块共用
import Vue from 'vue'
import http from '../common/http'
import cttbase from './ctt-base.js'

/**
 * 公共的界面下拉刷新，上拉加载更多
 * @param _this 当前界面this对象
 * @param listNameStr 界面这list对象的名称字符串
 * @param otherUrl 相对路径或绝对路径
 * @param paramData 1.为null时，默认添加分页、登录相关请求参数，发送POST请求；2.不为null时，需为JSON对象。
 * @param ifRefresh 是否刷新
 * @param ifFromPullRefresh 是否下拉动作触发刷新
 */
Vue.prototype.p_loadMore = async (_this, listNameStr, otherUrl, paramData, ifRefresh, ifFromPullRefresh) => {
	// console.log("p_loadMore===开始===是否刷新：" + ifRefresh + "是否下拉动作触发刷新:" + ifFromPullRefresh);
	// if (!otherUrl) {
	// 	Vue.prototype.p_showModal('调用公共加载更多函数错误：otherUrl不能为空!');
	// 	return false;
	// } else if (otherUrl.indexOf("?") > 0) {
	// 	Vue.prototype.p_showModal('调用公共加载更多函数错误：请求路径中不能拼接请求参数!');
	// 	return false;
	// } else if (paramData && !Vue.prototype.g_checkIsJson(paramData)) {
	// 	Vue.prototype.p_showModal('调用公共加载更多函数错误：请求体不是JSON对象!');
	// 	return false;
	// }
	if (ifRefresh) {
		Vue.prototype.pageNo = 1;
		_this[listNameStr] = [];
	} else {
		//下拉提示框，显示为加载中，并有转动加载效果
		_this.more_status = "loading";
	}
	if (!paramData) {
		paramData = {};
	}
	paramData.currPageNo = Vue.prototype.pageNo;
	paramData.pageSize = Vue.prototype.$CT.ITEMSPERPAGE;
	//发送请求
	await http.post(otherUrl, paramData).then(async data => {
		console.log("处理结果")
		if (ifRefresh) {
			_this[listNameStr] = data.rows;
		} else {
			_this[listNameStr] = _this[listNameStr].concat(data.rows);
		}
		if ((data && data.rows && data.rows.length < paramData.pageSize) || (data && data.currPageNo == data.pageTotal)) { //已经是最后一页
			_this.more_status = "noMore";
			Vue.prototype.pageNo = Vue.prototype.pageNo + 1;
		} else {
			_this.more_status = "more";
			Vue.prototype.pageNo = Vue.prototype.pageNo + 1;
		}
	}).catch(err => {
		//处理失败逻辑
		_this.more_status = "noMore";
	});

}

//业务列表查询-按业务序号
export const yw_querylist = (ywxh, pageNo = '1', pageSize = '10', data = {}) => http.post('v1/business/getAllyw/page', {
	currPageNo: pageNo,
	pageSize: pageSize ? pageSize : Vue.prototype.$CT.ITEMSPERPAGE,
	query: {
		ywxh: ywxh,
		...data
	}
});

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
