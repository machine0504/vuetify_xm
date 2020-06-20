// CTT的户相关模块JS
import Vue from 'vue'
import http from '../common/http'
import cttbase from './ctt-base.js'

//户列表查询
export const zy_querybycjr = (zy, data) => http.post('/businesszy/' + zy + '/querybycjr', {"query":{...data,"issfyx":"1"}});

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

//户模块用到的，所有数据字典的数据源：
export const selectList = {
	jzjg: [{
		id: "钢结构",
		name: "钢结构"
	}, {
		id: "钢筋混凝土结构",
		name: "钢筋混凝土结构"
	}, {
		id: "钢、钢筋混凝土结构",
		name: "钢、钢筋混凝土结构"
	}, {
		id: "砖木结构",
		name: "砖木结构"
	}, {
		id: "混合结构",
		name: "混合结构"
	}, {
		id: "其他结构",
		name: "其他结构"
	}],
	ghyt: [{
		id: "住宅",
		name: "住宅"
	}, {
		id: "高档公寓",
		name: "高档公寓"
	}, {
		id: "集体宿舍",
		name: "集体宿舍"
	}, {
		id: "别墅",
		name: "别墅"
	}, {
		id: "工业",
		name: "工业"
	}, {
		id: "公共设施",
		name: "公共设施"
	}, {
		id: "铁路",
		name: "铁路"
	}, {
		id: "民航",
		name: "民航"
	}, {
		id: "航运",
		name: "航运"
	}, {
		id: "公共运输",
		name: "公共运输"
	}, {
		id: "仓储",
		name: "仓储"
	}, {
		id: "商业服务",
		name: "商业服务"
	}, {
		id: "经营",
		name: "经营"
	}, {
		id: "旅游",
		name: "旅游"
	}],
	fwlx: [{
		id: "住宅",
		name: "住宅"
	}, {
		id: "商业用房",
		name: "商业用房"
	}, {
		id: "办公用房",
		name: "办公用房"
	}, {
		id: "工业用房",
		name: "工业用房"
	}, {
		id: "仓储用房",
		name: "仓储用房"
	}, {
		id: "车库",
		name: "车库"
	}, {
		id: "其他",
		name: "其他"
	}],
	hx: [{
		id: "一居室",
		name: "一居室"
	}, {
		id: "二居室",
		name: "二居室"
	}, {
		id: "三居室",
		name: "三居室"
	}, {
		id: "四居室",
		name: "四居室"
	}, {
		id: "五居室",
		name: "五居室"
	}, {
		id: "其他户型",
		name: "其他户型"
	}],
	hxjg: [
	{
		id: "平层",
		name: "平层"
	}, {
		id: "错层",
		name: "错层"
	}, {
		id: "复式楼",
		name: "复式楼"
	}, {
		id: "跃层",
		name: "跃层"
	},	{
		id: "其他",
		name: "其他"
	},
	],
	mjdw: [{
		id: "平方米",
		name: "平方米"
	}, {
		id: "亩",
		name: "亩"
	}, {
		id: "公顷",
		name: "公顷"
	}],
	select_xx: [{
		id: 1,
		name: "选项1"
	}, {
		id: 2,
		name: "选项2"
	}],
	
};