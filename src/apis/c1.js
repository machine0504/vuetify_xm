// II系统登录注册相关接口
import http from '../common/http'
import cttbase from './ctt-base.js'


//层新建保存
export const c1Save = (data) => http.post('/businesszy/c1/save',data)

//层新建获得幢的信息
export const zy_querybycjrzh = (zy, data) => http.post('/businesszy/' + zy + '/querybycjr', {"query":{...data,"issfyx":"1"}});

//层列表查询
export const getC1ByCjr = (data) => http.post('/businesszy/c1/querybycjr',data)

//层条件查询
export const getC1ByTj = (data) => http.post('/businesszy/c1/query',data)

//层注销
export const c1Cancel = (data) => http.post('/businesszy/c1/cancel',data)

//层拆分
export const c1Split = (oldc1, newList) => http.post('/businesszy/c1/split',{
	ywxh: "1374",
	"oldc1": [{
		...oldc1
	}],
	"c1": newList
})

//层合并
export const c1Merge = (oldList, newc1) => http.post('/businesszy/c1/merge',{
	ywxh: "1375",
	"oldc1": oldList,
	"c1": [{
		...newc1
	}]
})