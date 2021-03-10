import Vue from 'vue'
import http from '../common/http'
import store from '@/store/index.js'
import {fccxApi} from "@/apis/login-login";

const $APPCONSTANT = {
	OPER_SUCCESS: "操作成功",
	OPER_ERROR: "操作失败",
	ERR_NOT_NULL: "必填信息不能为空 010WDW",
	ERR_NULL_SPYJ: "意见内容不能为空 010WDW",
	ITEMSPERPAGE: 10,
	MERGE_MESSAGE: "请勾选要合并的资源 010WDW",
	MERGE_LESS_MESSAGE: "待合并资源不能少于2个,请确认! 010WDW",
	MERGE_MORE_MESSAGE: "待合并资源最多为5个,请确认! 010WDW",
	MERGE_SAMEFATHER_MESSAGE: "待合并资源必须在同一父级资源下,请确认! 010WDW",
	MERGE_HAVEFATHER_MESSAGE: "待合并资源没有隶属父级资源,不能合并,请确认! 010WDW",
	LIST_SIZE_0_MSG_YEWU: "没有查询到数据",
	LIST_SIZE_0_MSG_RES: "没有查询到可操作的数据",
	TITLE_YWCL: "业务处理",
	TITLE_YWFK: "业务反馈",
	PAGESIZI_YEWU: 99999,
	HU_SHOW_CARD: false,
	//行政区划名称+代码
	xzqhItem:[],
	//行政区划实体类对象
	xzqhItems:[],
	//资源业务列表操作按钮名称
	CLEAN: "清除",
	SUBMIT: "提交",
	BACK: "回退",
	DETAIL: "详细",
	YWRZ: "日志",
	//资源新建是否直接跳转新建详细界面
	ADD_GO_DETAIL:false
}
console.log("cttbase加载初始");
Vue.prototype.$CT = $APPCONSTANT;

//页面刷新导致下拉数据字典丢失时，取本地存储中的数据字典
if(!Vue.prototype.$selectList){
	Vue.prototype.$selectList = JSON.parse(localStorage.getItem('tempSelectList'));
}

if(!Vue.prototype.more_status){
	Vue.prototype.more_status = "";
}

/**
 * 公共的界面下拉刷新，上拉加载更多
 * @param _this 当前界面this对象
 * @param listNameStr 界面这list对象的名称字符串
 * @param otherUrl 相对路径或绝对路径
 * @param paramData 1.为null时，默认添加分页、登录相关请求参数，发送POST请求；2.不为null时，需为JSON对象。
 * @param ifRefresh 是否刷新
 * @param ifFromPullRefresh 是否下拉动作触发刷新
 */
Vue.prototype.p_loadMore = (_this, listNameStr, otherUrl, paramData, ifRefresh, ifFromPullRefresh) => {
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
	paramData.pageNo = Vue.prototype.pageNo;
	paramData.currPageNo = Vue.prototype.pageNo;
	paramData.pageSize = Vue.prototype.$CT.ITEMSPERPAGE;
	//发送请求
	http.post(otherUrl, paramData).then(async data => {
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

//提交
export const ctt_workflow_submit = (hdxh, ywbh, yijian) => {
	console.log("ctt_workflow_submit", hdxh, ywbh, yijian);
	return http.post('/workflow/submit', {
		"hdxh": hdxh, // * 业务序号（对应流程步骤的序号）
		"ywbh": ywbh, // * 业务编号
		"yijian": yijian ? yijian : "默认同意", // * 意见内容。
		"uuid": null //如果是提交返回提示信息（warn）的时候，二次提交需要携带该uuid.
	});
};
Vue.prototype.$ctt_workflow_submit = ctt_workflow_submit;

//回退
export const ctt_workflow_back = (hdxh, ywbh, yijian) => {
	console.log("ctt_workflow_back", hdxh, ywbh, yijian);
	return http.post('/workflow/back', {
		"hdxh": hdxh, // * 业务序号（对应流程步骤的序号）
		"ywbh": ywbh, // * 业务编号
		"yijian": yijian ? yijian : "默认不同意", // * 意见内容。
		"uuid": null //如果是提交返回提示信息（warn）的时候，二次提交需要携带该uuid.
	});
};
Vue.prototype.$ctt_workflow_back = ctt_workflow_back;

//退回申请
export const ctt_workflow_backtoshenqing = (hdxh, ywbh, yijian,sfkxg) => {
	console.log("ctt_workflow_backtoshenqing", hdxh, ywbh, yijian,sfkxg);
	return http.post('/adi/ctt/cttworkflow/backtoshenqing', {
		"hdxh": hdxh, // * 业务序号（对应流程步骤的序号）
		"ywbh": ywbh, // * 业务编号
		"yijian": yijian ? yijian : "退回申请", // * 意见内容。
		"sfkxg":sfkxg,
		"uuid": null //如果是提交返回提示信息（warn）的时候，二次提交需要携带该uuid.
	});
};
Vue.prototype.$ctt_workflow_backtoshenqing = ctt_workflow_backtoshenqing;

//省处理
export const ctt_computed_s = (_lx) => {
	// console.log("全局ctt_computed_s", _lx);
	let newItems = [];
	for (let item of Vue.prototype.$selectList.sshqx) {
		if (item.dicvalue && item.dicvalue.indexOf("0000") > 0) {
			newItems.push(item)
		}
	}
	return newItems;
};
Vue.prototype.$ctt_computed_s = ctt_computed_s;

//市处理
export const ctt_computed_sh = (_lx) => {
	// console.log("全局ctt_computed_sh", _lx);
	let newItems = [];
	if (_lx.s) {
		let s = (_lx.s + "").substr(0, 2);
		for (let item of Vue.prototype.$selectList.sshqx) {
			if (item.dicvalue && item.dicvalue.substr(0, 2) == s && item.dicvalue.substr(2, 2) != "00" && item.dicvalue.substr(
					4, 2) == "00") {
				newItems.push(item);
			}
		}
		let old_s = (_lx.sh + "").substr(0, 2);
		if (s != old_s) { //省改变了，判断子孙是否与新省在同一个省份
			_lx.sh = null;
			_lx.qx = null;
		}
	} else { //省改变为null,其他都变null
		_lx.sh = null;
		_lx.qx = null;
	}
	return newItems;
};
Vue.prototype.$ctt_computed_sh = ctt_computed_sh;

//区县处理
export const ctt_computed_qx = (_lx) => {
	// console.log("全局ctt_computed_qx", _lx);
	let newItems = [];
	if (_lx.sh) {
		let s = (_lx.s + "").substr(0, 2);
		let sh = (_lx.sh + "").substr(0, 4);
		for (let item of Vue.prototype.$selectList.sshqx) {
			if (item.dicvalue && item.dicvalue.substr(0, 2) == s && item.dicvalue.substr(0, 4) == sh && item.dicvalue.substr(
					4, 2) != "00") {
				newItems.push(item)
			}
		}
		let old_sh = (_lx.qx + "").substr(0, 4);
		if (sh != old_sh) { //判断子孙是否与新市在同一个市区
			_lx.qx = null;
		}
	} else { //市改变为null,区县变null
		_lx.qx = null;
	}
	return newItems;
};
Vue.prototype.$ctt_computed_qx = ctt_computed_qx;

/**
 * 底部导航栏点亮图标、状态标记位还原处理
 * _this：当前this对象
 * qhbtn_name：只用于标记点亮底部导航具体哪个图标的顺序值，在this对象中的属性名
 * activeBtn_name：界面查询时，实际的状态标记位，在this对象中的属性名
 */
export const ctt_dbdhl_init = (_this, qhbtn_name, activeBtn_name) => { //"qhbtn","activeBtn"
	if (Vue.prototype.bottom_navigation_light && Vue.prototype.bottom_navigation_light[_this.$route.path]) {
		console.log("ctt_dbdhl_init",
			Vue.prototype.bottom_navigation_light[_this.$route.path] - 100,
			Vue.prototype.bottom_navigation_state[_this.$route.path] - 100);
		_this[qhbtn_name] = Vue.prototype.bottom_navigation_light[_this.$route.path] - 100;
		_this[activeBtn_name] = Vue.prototype.bottom_navigation_state[_this.$route.path] - 100;
		//还原上一次的标记状态后，删除上一次的标记，刚好抵消
		Vue.prototype.bottom_navigation_light[_this.$route.path] = null;
		Vue.prototype.bottom_navigation_state[_this.$route.path] = null;
	} else {
		console.log("没有保存过底部两个状态值")
	}
};
Vue.prototype.$ctt_dbdhl_init = ctt_dbdhl_init;

/**
 * 跳转详情前，保存底部导航栏相关的两个状态值，为详情返回主界面还原点击状态做准备
 * _this：当前this对象
 * qhbtn_name：只用于标记点亮底部导航具体哪个图标的顺序值，在this对象中的属性名
 * activeBtn_name：界面查询时，实际的状态标记位，在this对象中的属性名
 */
export const ctt_dbdhl_forBack = (_this, qhbtn_name, activeBtn_name) => {
	console.log("ctt_dbdhl_forBack", _this[qhbtn_name], _this[activeBtn_name]);
	Vue.prototype.bottom_navigation_light = {};
	Vue.prototype.bottom_navigation_state = {};
	Vue.prototype.bottom_navigation_light[_this.$route.path] = _this[qhbtn_name] + 100;
	Vue.prototype.bottom_navigation_state[_this.$route.path] = _this[activeBtn_name] + 100;
};
Vue.prototype.$ctt_dbdhl_forBack = ctt_dbdhl_forBack;

/**
 * 设置导航栏标题
 */
export const setAppBar = (title) => {
	store.commit('appBar/set', {
		logoType: 2,
		title: title?title:""
	});
};
Vue.prototype.$setAppBar = setAppBar;

/**
 * 回到页面顶部
 */
export const getTop = () => {
	document.body.scrollTo( 0, 0 );
    // let timer = setInterval(() => {
    //     let top = document.documentElement.scrollTop;
    //     let speed = Math.ceil(top / 1);
    //     document.documentElement.scrollTop = top - speed;
    //     if (top === 0) {
    //       clearInterval(timer);
    //     }
    // },);
};
Vue.prototype.$getTop = getTop;

//跳转到业务日志界面
export const ctt_goYwrz = (_$router, item) => {
	_$router.push(`/ctt/yw/pubyw/process?ywxh=${item.ywxh}&ywbh=${item.ywbh}`)
};
Vue.prototype.$ctt_goYwrz = ctt_goYwrz;


//提交
export const ctt_fccxApi = (mc, zjhm) => {
	console.log('/v2/business/bdc/house/judgefc?type=true&mc='+mc+'&zjhm'+zjhm);
	return http.post('/v2/business/bdc/house/judgefc?type=true&mc='+mc+'&zjhm='+zjhm, '');
};
Vue.prototype.$ctt_fccxApi = ctt_fccxApi;

//页面 定位 报错输入框
export const scrollToError = ( selector ) => {
	if ( selector == void 0 ) {
		selector = '.bit-input-com.error--text'
	}
	document.activeElement.blur( );
	let timer = setTimeout( ( ) => {
		clearTimeout( timer );
		let el = document.querySelector( selector );
		if ( el ) {
			let h = window.screen.availHeight;
			let scrollTop1 = el.parentElement.parentElement.parentElement.parentElement.parentElement.offsetTop;
			let scrollTop2 = el.parentElement.parentElement.offsetTop;
			// window.scrollTo( 0, scrollTop1 + scrollTop2 - Math.ceil( h / 5 ) );
			document.body.scrollTo( 0, scrollTop1 + scrollTop2 - Math.ceil( h / 5 ) );
		}
	}, 0 );
}
Vue.prototype.$scrollToError = scrollToError;