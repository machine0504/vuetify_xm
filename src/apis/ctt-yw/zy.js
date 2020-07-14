// CTT的资源相关模块JS
import Vue from 'vue'
import http from '../../common/http'
import cttbase from '../ctt-base.js'

// 资源新增需要上一级的信息查询
export const zy_querybycjr_f = (zy, data) => http.post('/businesszy/' + zy + '/querybycjr', {"query":{...data,"issfyx":"1"}});
// 资源列表查询-创建者
export const zy_querybycjr = (zy, pageno, pagesize, data) => http.post('/businesszy/' + zy + '/querybycjr', {
		pageno: pageno,
		pagesize: pagesize ? pagesize : Vue.prototype.$CT.ITEMSPERPAGE,
		query: { ...data,
			issfyx: "1"
		}
	});
//资源条件查询-有效-但不分页
export const zy_query = (zy, data) => http.post('/businesszy/' + zy + '/query', {
	query: { ...data,
		issfyx: "1"
	}
});
//详细界面使用ywbh-旧(后续替代)
export const zy_query_ywbh = (zy, data) => http.post('/businesszy/' + zy + '/query', {
	query: { 
		...data
	}
});
//详细界面使用ywbh-新
export const zy_queryywdetail = (zy, data) => http.post('/businesszy/' + zy + '/queryywdetail', {
	...data
});
//资源条件查询-分页
export const zy_query_fy = (zy, pageno, pagesize, data) => http.post('/businesszy/' + zy + '/query', {
	pageno: pageno,
	pagesize: pagesize ? pagesize : Vue.prototype.$CT.ITEMSPERPAGE,
	query: { ...data,
		issfyx: "1"
	}
});
//资源新建
export const zy_add = (zy, data) => http.post('/businesszy/' + zy + '/save', data);

//*以下是业务查询*
//此接口暂时不用
// export const zyyw_querylist = (ywxh,zy, pageNo , pageSize, data = {}) => http.post('/v1/'+ zy +'/getAllzyyw/page', {
// 	currPageNo: pageNo ? pageNo : '1',
// 	pageSize: pageSize ? pageSize : Vue.prototype.$CT.ITEMSPERPAGE,
// 	query: {
// 		ywxh: ywxh,
// 		...data
// 	}
// });
//资源业务列表查询-按业务序号
export const zyyw_querylist = (ywxh, zy, pageNo , pageSize, data = {}) => http.post('/v1/business/getAllYwByYwxh/page', {
	currPageNo: pageNo ? pageNo : '1',
	pageSize: pageSize ? pageSize : Vue.prototype.$CT.ITEMSPERPAGE,
	zylx: zy,
	query: {
		ywxh: ywxh,
		...data
	}
})

export const yw_goDetail = (_this, ywxh, item) => {
	_this.$router.push("/ctt/pubyw/detail?ywxh=" + ywxh + "&ywbh=" + item.ywbh+ "&ywzt=" +item.zt+ "&ywbz=" +item.hdwzh+ "&htbh=" +item.htbh);
}

//详细界面
export const getDetail = (data) => http.post('/v1/business/query/step2', data)

//资源注销
export const zyCancel = (zy,data) => http.post('/businesszy/' + zy + '/cancel',data)

//资源注销
export const zyChange = (zy,data) => http.post('/businesszy/' + zy + '/change',data)

//资源合并
export const zyMerge = (zy,data) => http.post('/businesszy/' + zy + '/merge',data)

//资源拆分
export const zySplit = (zy,data) => http.post('/businesszy/' + zy + '/split',data)

//批量新建户
export const quickCreateHu = (data) => http.post('/businesszy/quickCreateHu', data);

//宗地合并
export const zdMerge = (oldList, newZd) => http.post('/businesszy/zd/merge',{
	ywxh: "6648",
	ywbh:null,
	"oldzd": oldList,
	"zd": [{
		...newZd
	}]
})

//幢合并
export const zh1Merge = (oldList, newZh) => http.post('/businesszy/zh1/merge',{
	ywxh: "6673",
	ywbh:null,
	"oldzh1": oldList,
	"zh1": [{
		...newZh
	}]
})

//户合并
export const zy_merge = (zy, oldList, newhu) => http.post('/businesszy/' + zy + '/merge', {
	ywxh: "6723",
	ywbh:null,
	"oldh": oldList,
	"h": [{
		...newhu
	}]
});

//单位合并
export const sqdw_merge = (ywxh, oldList, newObj) => http.post('/businesszy/dw/merge', {
	ywxh:"6533",
	ywbh:null,
	"olddw": oldList,
	"dw": [{
		...newObj
	}]
});

//宗地拆分
export const zdSplit = (oldZd, newList) => http.post('/businesszy/zd/split',{
	ywxh: "6653",
	ywbh:null,
	"oldzd": [{
		...oldZd
	}],
	"zd": newList
})

//户拆分
export const hSplit = (oldZd, newList) => http.post('/businesszy/h/split',{
	ywxh: "6728",
	ywbh:null,
	"oldh": [{
		...oldZd
	}],
	"h": newList
})

//幢拆分
export const zhSplit = (oldZh, newList) => http.post('/businesszy/zh1/split',{
	ywxh: "6678",
	ywbh:null,
	"oldzh1": [{
		...oldZh
	}],
	"zh1": newList
})

//单位拆分
export const dwSplit = (oldDw, newList) => http.post('/businesszy/dw/split',{
	ywxh: "6538",
	ywbh:null,
	"olddw": [{
		...oldDw
	}],
	"dw": newList
})
//省处理
export const ctt_computed_lxs = (_lx) => {
	// console.log("全局ctt_computed_s", _lx);
	let newItems = [];
	for (let item of Vue.prototype.$selectList.sshqx) {
		if (item.dicvalue && item.dicvalue.indexOf("0000") > 0) {
			newItems.push(item)
		}
	}
	return newItems;
};
Vue.prototype.$ctt_computed_lxs = ctt_computed_lxs;

//市处理
export const ctt_computed_lxshi = (_lx) => {
	// console.log("全局ctt_computed_lxshi", _lx);
	let newItems = [];
	if (_lx.lxs) {
		let lxs = (_lx.lxs + "").substr(0, 2);
		for (let item of Vue.prototype.$selectList.sshqx) {
			if (item.dicvalue && item.dicvalue.substr(0, 2) == lxs && item.dicvalue.substr(2, 2) != "00" && item.dicvalue.substr(
					4, 2) == "00") {
				newItems.push(item);
			}
		}
		let old_lxs = (_lx.lxshi + "").substr(0, 2);
		if(lxs != old_lxs){//省改变了，判断子孙是否与新省在同一个省份
			_lx.lxshi = null;
			_lx.lxqx = null;
		}
	} else { //省改变为null,其他都变null
		_lx.lxshi = null;
		_lx.lxqx = null;
	}
	return newItems;
};
Vue.prototype.$ctt_computed_lxshi = ctt_computed_lxshi;

//区县处理
export const ctt_computed_lxqx = (_lx) => {
	// console.log("全局ctt_computed_lxqx", _lx);
	let newItems = [];
	if (_lx.lxshi) {
		let lxs = (_lx.lxs + "").substr(0, 2);
		let lxshi = (_lx.lxshi + "").substr(0, 4);
		for (let item of Vue.prototype.$selectList.sshqx) {
			if (item.dicvalue && item.dicvalue.substr(0, 2) == lxs && item.dicvalue.substr(0, 4) == lxshi && item.dicvalue.substr(
					4, 2) != "00") {
				newItems.push(item)
			}
		}
		let old_lxshi = (_lx.lxqx + "").substr(0, 4);
		if(lxshi != old_lxshi){//判断子孙是否与新市在同一个市区
			_lx.lxqx = null;
		}
	} else { //市改变为null,区县变null
		_lx.lxqx = null;
	}
	return newItems;
};
Vue.prototype.$ctt_computed_lxqx = ctt_computed_lxqx;