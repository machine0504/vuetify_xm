// CTT的资源相关模块JS
import Vue from 'vue'
import http from '../../common/http'
import cttbase from '../ctt-base.js'

/**
 * 查询资源是否无权利及是否有在办的业务的接口：1.成功则无权利。2.失败则有权利，会有提示【该资源存在权利，无法进行相关操作！】。
 * zy：资源名小写
 * obj: 资源对象或数组
 * ywxh: 业务序号（期转现的时候，只校验是否有在办的业务）
 */
const zy_querySfql = (zy, obj, ywxh) => {
	let temp = {ywxh};
	if (Array.isArray(obj)) {
		temp[zy] = [...obj];
	} else {
		temp[zy] = [obj];
	}
	return http.post('/businesszy/' + zy + '/querySfql', temp);
};
Vue.prototype.$zy_querySfql = zy_querySfql;

// 资源列表查询-创建者
export const zy_querybycjr = (zy, pageno, pagesize, data) => http.post('/businesszy/' + zy + '/querybycjr', {
	pageno: pageno,
	pagesize: pagesize ? pagesize : Vue.prototype.$CT.ITEMSPERPAGE,
	query: { ...data,
		issfyx: "1"
	}
});
// 资源的创建者单位查询接口
export const zy_querybycjrdwmc = (zy, pageno, pagesize, data) => http.post('/businesszy/' + zy + '/querybycjrdwmc', {
	pageno: pageno,
	pagesize: pagesize ? pagesize : Vue.prototype.$CT.ITEMSPERPAGE,
	query: { ...data,
	}
});
// 资源的创建者单位查询接口-有效全部
export const zy_querybycjrdwmc_all = (zy, data) => http.post('/businesszy/' + zy + '/querybycjrdwmc', {
	query: {
		issfyx: "1",
		...data
	}
});
//资源条件查询-有效-但不分页
export const zy_query = (zy, data) => http.post('/businesszy/' + zy + '/query', {
	query: { ...data,
		issfyx: "1"
	}
});

//资源反馈查询-有效-但不分页
export const zy_queryFkList = (zy,ywxh,data) => http.post('/queryBusinesszy/' + zy + '/queryByDwlb', {
	ywxh:ywxh,
	query: { ...data}
});

//资源反馈详细查询-此接口使用的是新的资源详细查询方法
export const zy_queryFkxx = (zy,ywxh,data) => http.post('/businesszy/' + zy + '/queryByZyxh', {
	ywxh:ywxh,
	query: { ...data}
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

//详细页面返回
export const ctt_goBack = (ly) => {
	ly.back();
};
Vue.prototype.$ctt_goBack = ctt_goBack;
	
//资源业务列表查询-按业务序号
export const zyyw_querylist = (ywxh, zy, pageNo, pageSize, data = {}) => http.post('/v1/business/getAllYwByYwxh/page', {
	currPageNo: pageNo ? pageNo : '1',
	pageSize: pageSize ? pageSize : Vue.prototype.$CT.ITEMSPERPAGE,
	zylx: zy,
	query: {
		ywxh: ywxh,
		...data
	}
})

//资源业务列表查询-按业务序号和单位名称
export const zyyw_querylistBydwmc = (ywxh, zy, pageNo, pageSize, data = {}) => http.post(
	'/v1/business/getAllYwByYwxhDwmc/page', {
		currPageNo: pageNo ? pageNo : '1',
		pageSize: pageSize ? pageSize : Vue.prototype.$CT.ITEMSPERPAGE,
		zylx: zy,
		query: {
			ywxh: ywxh,
			...data
		}
	})

//详细界面
export const getDetail = (data) => http.post('/v1/business/query/step2', data)

//详细界面
export const zy_querySjlyByBdcdyh = (data) => http.post('/businesszy/zh1/querySjlyByBdcdyh', data)

//资源删除
export const zyBusinessDelete = (zy, ywbh) => http.post('/businesszy/' + zy + '/delBusinesszy', {
	ywbh
})

//资源注销
export const zyCancel = (zy, data) => http.post('/businesszy/' + zy + '/cancel', data)

//资源变更
export const zyChange = (zy, data) => http.post('/businesszy/' + zy + '/change', data)

//资源合并
export const zyMerge = (zy, data) => http.post('/businesszy/' + zy + '/merge', data)

//资源拆分
export const zySplit = (zy, data) => http.post('/businesszy/' + zy + '/split', data)

//批量新建户
export const quickCreateHu = (data) => http.post('/businesszy/quickCreateHu', data);

//删除
export const ctt_deleteYw = (zy, ywbh, callback) => {
	Vue.prototype.$confirm("确认清除?", [{
			text: "取消",
			onPress: () => {
				console.log("取消");
			}
		},
		{
			text: "确认",
			onPress: () => {
				//调用删除接口
				zyBusinessDelete(zy, ywbh).then(resp => {
					Vue.prototype.$message.success(Vue.prototype.$CT.OPER_SUCCESS);
					if (callback !== undefined && typeof callback == 'function') {
						callback();
					}
				}).catch((error) => {
					Vue.prototype.$message.error(error)
				});
			}
		}
	]);

};
Vue.prototype.$ctt_deleteYw = ctt_deleteYw;

//检查合并资源
export const ctt_checkMerge = (zyList, zy, key) => {
	if (!zyList.length) {
		Vue.prototype.$message.error(Vue.prototype.$CT.MERGE_MESSAGE);
		return false;
	} else if (zyList.length < 2) {
		Vue.prototype.$message.error(Vue.prototype.$CT.MERGE_LESS_MESSAGE)
		return false
	} else if (zyList.length > 5) {
		Vue.prototype.$message.error(Vue.prototype.$CT.MERGE_MORE_MESSAGE);
		return false
	} else {
		if('dw'!=zy){
			for (let i = 0; i < zyList.length - 1; i++) {
				if (zyList[i][key] && zyList[i + 1][key]) {
					if (zyList[i][key] != zyList[i + 1][key]) {
						Vue.prototype.$message.error(Vue.prototype.$CT.MERGE_SAMEFATHER_MESSAGE)
						return false
					}
				} else {
					Vue.prototype.$message.error(Vue.prototype.$CT.MERGE_HAVEFATHER_MESSAGE)
					return false
				}
			}
		}
		return true
	}
};
Vue.prototype.$ctt_checkMerge = ctt_checkMerge;

//省处理
export const ctt_computed_lxs = (_lx) => {
	// console.log("全局ctt_computed_s", _lx);
	let newItems = [];
	for (let item of JSON.parse(localStorage.getItem('tempSelectList')).sshqx) {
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
		for (let item of JSON.parse(localStorage.getItem('tempSelectList')).sshqx) {
			if (item.dicvalue && item.dicvalue.substr(0, 2) == lxs && item.dicvalue.substr(2, 2) != "00" && item.dicvalue.substr(
					4, 2) == "00") {
				newItems.push(item);
			}
		}
		let old_lxs = (_lx.lxshi + "").substr(0, 2);
		if (lxs != old_lxs) { //省改变了，判断子孙是否与新省在同一个省份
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
		for (let item of JSON.parse(localStorage.getItem('tempSelectList')).sshqx) {
			if (item.dicvalue && item.dicvalue.substr(0, 2) == lxs && item.dicvalue.substr(0, 4) == lxshi && item.dicvalue.substr(
					4, 2) != "00") {
				newItems.push(item)
			}
		}
		let old_lxshi = (_lx.lxqx + "").substr(0, 4);
		if (lxshi != old_lxshi) { //判断子孙是否与新市在同一个市区
			_lx.lxqx = null;
		}
	} else { //市改变为null,区县变null
		_lx.lxqx = null;
	}
	return newItems;
};
Vue.prototype.$ctt_computed_lxqx = ctt_computed_lxqx;

//资源文件保存
export const zy_save_photo = (data) => http.post('businesszy/savePhoto', {
	...data
});

//资源文件查询
export const zy_get_photo = (data) => http.post('businesszy/getPhoto',{
	...data
})

//资源文件删除
export const zy_del_photo = (data) => http.post('businesszy/delPhoto',{
	...data
})

//楼盘表查询接口
export const zy_querylpb = (data) => http.post('QueryBusinesslpb/getlpb',{
	...data
})

//楼盘表lpb上户序号查询业务历史
export const zy_queryAllywByHxh = (data) => http.post('v1/business/getAllywByHxh/page', {
	query: { ...data}
});

//行政区划省处理
export const ctt_xzqh_lxs = (_lx) => {
	let newItems = [];
	for (let item of Vue.prototype.$CT.xzqhItem) {
		if (item.dicvalue && item.dicvalue.indexOf("0000") > 0) {
			newItems.push(item)
		}
	}
	return newItems;
};
Vue.prototype.$ctt_xzqh_lxs = ctt_xzqh_lxs;

//行政区划市处理
export const ctt_xzqh_lxshi = (_lx) => {
	let newItems = [];
	if (_lx.lxs) {
		let lxs = (_lx.lxs + "").substr(0, 2);
		for (let item of Vue.prototype.$CT.xzqhItem) {
			if (item.dicvalue && item.dicvalue.substr(0, 2) == lxs && item.dicvalue.substr(2, 2) != "00" && item.dicvalue.substr(
					4, 2) == "00") {
				newItems.push(item);
			}
		}
		let old_lxs = (_lx.lxshi + "").substr(0, 2);
		if (lxs != old_lxs) { //省改变了，判断子孙是否与新省在同一个省份
			_lx.lxshi = null;
			_lx.lxqx = null;
		}
	} else { //省改变为null,其他都变null
		_lx.lxshi = null;
		_lx.lxqx = null;
	}
	return newItems;
};
Vue.prototype.$ctt_xzqh_lxshi = ctt_xzqh_lxshi;

//行政区划区县处理
export const ctt_xzqh_lxqx = (_lx) => {
	let newItems = [];
	if (_lx.lxshi) {
		let lxs = (_lx.lxs + "").substr(0, 2);
		let	lxshi = (_lx.lxshi + "").substr(0, 4);
		for (let item of Vue.prototype.$CT.xzqhItem) {
			if (item.dicvalue && item.dicvalue.substr(0, 2) == lxs && item.dicvalue.substr(0, 4) == lxshi && item.dicvalue.substr(
					4, 2) != "00") {
				newItems.push(item)
			}
		}
		let old_lxshi = (_lx.lxqx + "").substr(0, 4);
		if (lxshi != old_lxshi) { //判断子孙是否与新市在同一个市区
			_lx.lxqx = null;
		}
	} else { //市改变为null,区县变null
		_lx.lxqx = null;
	}
	return newItems;
};
Vue.prototype.$ctt_xzqh_lxqx = ctt_xzqh_lxqx;

//初始化行政区划
export const ctt_getXzqh = () => {
	if(Vue.prototype.$CT.xzqhItem.length == 0){
		http.post("/queryBusinesszy/getAllXzqh", {}).then(res =>{
			for(let i = 0; i < res.length; i++){
				res[i].dicvalue += ''
			}
			res.forEach(item=>{
				if(item.dickey=='涪陵区'){
					console.log(item)
				}
			})
			Vue.prototype.$CT.xzqhItem = res
			Vue.prototype.$CT.allxzqhItem = res
		})
	}
	
	//行政区划实体类对象
	if(Vue.prototype.$CT.xzqhItems.length == 0){
		zy_query('xzqh').then(res => {
			let result = []
			for (let item of res.rows) {
				let text = item.qxmc
				if (item.sh2mc) {
					text = item.sh2mc + '-' + text
				}
				if (item.sh1mc) {
					text = item.sh1mc + '-' + text
				}
				result.push({
					value: item.xzqhxh,
					text: text,
					dm: item.qxdm
				})
			}
			Vue.prototype.$CT.xzqhItems = result
		})
	}
};
Vue.prototype.$ctt_getXzqh = ctt_getXzqh;

//幢资源校验
export const ctt_zh1Check = (zyList) => {
	for (let i=0;i<zyList.length;i++) {
		let dsmj = parseFloat(zyList[i].dsmj)
		let jzmj = parseFloat(zyList[i].jzmj)
		let dxmj = parseFloat(zyList[i].dxmj)
		let dsdxmj = parseFloat(parseFloat(zyList[i].dsmj) + parseFloat(zyList[i].dxmj)).toFixed(2)
		let dscs = parseInt(zyList[i].dscs)
		let zcs = parseInt(zyList[i].zcs)
		let dxcs = parseInt(zyList[i].dxcs)
		if(dscs > zcs){
			Vue.prototype.$message.error('序号'+(i+1)+'的幢的地上层数大于总层数，不合理，请确认!')
			return false
		}else if(dxcs > zcs){
			Vue.prototype.$message.error('序号'+(i+1)+'的幢的地下层数大于总层数，不合理，请确认!')
			return false
		}else if(zcs != (dscs+dxcs)){
			Vue.prototype.$message.error('序号'+(i+1)+'的幢的总层数不等于地上层数加地下层数，不合理，请确认!')
			return false
		}
		if(dsmj > jzmj){
			Vue.prototype.$message.error('序号'+(i+1)+'的幢的地上面积大于建筑面积，不合理，请确认!')
			return false
		}else if(dxmj > jzmj){
			Vue.prototype.$message.error('序号'+(i+1)+'的幢的地下面积大于建筑面积，不合理，请确认!')
			return false
		}else if(jzmj != dsdxmj){
			Vue.prototype.$message.error('序号'+(i+1)+'的幢的建筑面积不等于地上面积加地下面积，不合理，请确认!')
			return false
		}
	}
	return true
};
Vue.prototype.$ctt_zh1Check = ctt_zh1Check;