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
//资源条件查询
export const zy_query = (zy, data) => http.post('/businesszy/' + zy + '/query', {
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
export const zyyw_querylist = (ywxh, pageNo , pageSize, data = {}) => http.post('/v1/business/getAllYwByYwxh/page', {
	currPageNo: pageNo ? pageNo : '1',
	pageSize: pageSize ? pageSize : Vue.prototype.$CT.ITEMSPERPAGE,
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


//宗地合并
export const zdMerge = (oldList, newZd) => http.post('/businesszy/zd/merge',{
	ywxh: "1315",
	"oldzd": oldList,
	"zd": [{
		...newZd
	}]
})